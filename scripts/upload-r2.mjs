import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { signR2Request } from './r2-signer.mjs';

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

    const { fullUrl, fetchHeaders } = signR2Request({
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
  const { fullUrl: listUrl, fetchHeaders: listHeaders } = signR2Request({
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
