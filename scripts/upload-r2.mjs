import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const IMAGES_DIR = path.join(ROOT_DIR, 'src', 'assets', 'images');

function loadEnv(envPath) {
  const env = {};
  if (!fs.existsSync(envPath)) return env;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIndex = line.indexOf('=');
    if (eqIndex === -1) continue;
    const key = line.slice(0, eqIndex).trim();
    let value = line.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    env[key] = value;
  }
  return env;
}

const MIME_TYPES = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.avif': 'image/avif',
};

function sha256Hex(data) {
  return crypto.createHash('sha256').update(data).digest('hex');
}

function hmac(key, data) {
  return crypto.createHmac('sha256', key).update(data).digest();
}

function encodeS3Path(keyPath) {
  return keyPath
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');
}

function signRequest({
  method,
  endpointUrl,
  bucket,
  key,
  query = '',
  region,
  accessKeyId,
  secretAccessKey,
  body = Buffer.alloc(0),
  extraHeaders = {},
}) {
  const urlObj = new URL(endpointUrl);
  const host = urlObj.host;
  const canonicalUri = key
    ? `/${encodeURIComponent(bucket)}/${encodeS3Path(key)}`
    : `/${encodeURIComponent(bucket)}`;

  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, '');
  const dateStamp = amzDate.slice(0, 8);
  const payloadHash = sha256Hex(body);

  const headers = {
    host,
    'x-amz-content-sha256': payloadHash,
    'x-amz-date': amzDate,
    ...extraHeaders,
  };

  const sortedKeys = Object.keys(headers)
    .map((k) => k.toLowerCase())
    .sort();
  const headerMap = {};
  for (const [k, v] of Object.entries(headers)) {
    headerMap[k.toLowerCase()] = String(v).trim();
  }

  const canonicalHeaders = sortedKeys.map((k) => `${k}:${headerMap[k]}\n`).join('');
  const signedHeaders = sortedKeys.join(';');

  const canonicalRequest = [
    method,
    canonicalUri,
    query,
    canonicalHeaders,
    signedHeaders,
    payloadHash,
  ].join('\n');

  const credentialScope = `${dateStamp}/${region}/s3/aws4_request`;
  const stringToSign = [
    'AWS4-HMAC-SHA256',
    amzDate,
    credentialScope,
    sha256Hex(canonicalRequest),
  ].join('\n');

  const kDate = hmac(`AWS4${secretAccessKey}`, dateStamp);
  const kRegion = hmac(kDate, region);
  const kService = hmac(kRegion, 's3');
  const kSigning = hmac(kService, 'aws4_request');
  const signature = crypto.createHmac('sha256', kSigning).update(stringToSign).digest('hex');

  const authorization = `AWS4-HMAC-SHA256 Credential=${accessKeyId}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`;

  const fetchHeaders = { ...headerMap, authorization };
  delete fetchHeaders.host;

  const fullUrl = `${urlObj.origin}${canonicalUri}${query ? `?${query}` : ''}`;
  return { fullUrl, fetchHeaders };
}

function collectFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFiles(fullPath));
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (MIME_TYPES[ext]) {
        results.push(fullPath);
      }
    }
  }
  return results.sort();
}

async function main() {
  const fileEnv = loadEnv(path.join(ROOT_DIR, '.env'));
  const env = { ...fileEnv, ...process.env };

  const region = env.R2_REGION || 'auto';
  const endpointUrl = env.R2_ENDPOINT_URL;
  const bucket = env.R2_BUCKET_NAME;
  const accessKeyId = env.R2_ACCESS_KEY_ID;
  const secretAccessKey = env.R2_SECRET_ACCESS_KEY;

  if (!endpointUrl || !bucket || !accessKeyId || !secretAccessKey) {
    console.error('Missing required R2 environment variables in .env');
    process.exit(1);
  }

  if (!fs.existsSync(IMAGES_DIR)) {
    console.error(`Images directory not found: ${IMAGES_DIR}`);
    process.exit(1);
  }

  const files = collectFiles(IMAGES_DIR);
  console.log(`Found ${files.length} image(s) to upload to R2 bucket "${bucket}"...\n`);

  let uploaded = 0;
  let failed = 0;

  for (const filePath of files) {
    const relPath = path.relative(IMAGES_DIR, filePath).split(path.sep).join('/');
    const key = `images/${relPath}`;
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const body = fs.readFileSync(filePath);

    const { fullUrl, fetchHeaders } = signRequest({
      method: 'PUT',
      endpointUrl,
      bucket,
      key,
      region,
      accessKeyId,
      secretAccessKey,
      body,
      extraHeaders: {
        'content-type': contentType,
        'cache-control': 'public, max-age=31536000, immutable',
      },
    });

    const res = await fetch(fullUrl, {
      method: 'PUT',
      headers: fetchHeaders,
      body,
    });

    if (res.ok) {
      uploaded += 1;
      console.log(`  [OK] ${key} (${body.length} bytes, ${contentType})`);
    } else {
      failed += 1;
      const errText = await res.text();
      console.error(`  [FAIL] ${key} -> HTTP ${res.status}: ${errText.slice(0, 200)}`);
    }
  }

  console.log(`\nSummary: ${uploaded} uploaded, ${failed} failed.`);
  if (failed > 0) {
    process.exit(1);
  }

  // Verify bucket listing
  const { fullUrl: listUrl, fetchHeaders: listHeaders } = signRequest({
    method: 'GET',
    endpointUrl,
    bucket,
    key: '',
    query: 'list-type=2&prefix=images%2F',
    region,
    accessKeyId,
    secretAccessKey,
  });

  const listRes = await fetch(listUrl, { method: 'GET', headers: listHeaders });
  if (listRes.ok) {
    const xml = await listRes.text();
    const keyMatches = [...xml.matchAll(/<Key>([^<]+)<\/Key>/g)].map((m) => m[1]);
    console.log(`Verified in R2 bucket "${bucket}": ${keyMatches.length} object(s) under images/`);
  }
}

main().catch((err) => {
  console.error('Upload error:', err.message || err);
  process.exit(1);
});
