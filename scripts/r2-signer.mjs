import crypto from 'node:crypto';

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

export function signR2Request({
  method,
  endpointUrl,
  bucket,
  key = '',
  query = '',
  region = 'auto',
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
