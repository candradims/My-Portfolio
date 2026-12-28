import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { signR2Request } from './scripts/r2-signer.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function createR2Middleware(env) {
  const endpointUrl = env.R2_ENDPOINT_URL?.trim();
  const bucket = env.R2_BUCKET_NAME?.trim();
  const accessKeyId = env.R2_ACCESS_KEY_ID?.trim();
  const secretAccessKey = env.R2_SECRET_ACCESS_KEY?.trim();
  const region = env.R2_REGION?.trim() || 'auto';
  const memoryCache = new Map();

  return async (req, res, next) => {
    const rawUrl = req.url || '';
    if (!rawUrl.startsWith('/r2/')) {
      next();
      return;
    }

    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.statusCode = 405;
      res.end('Method Not Allowed');
      return;
    }

    if (!endpointUrl || !bucket || !accessKeyId || !secretAccessKey) {
      res.statusCode = 500;
      res.end('Missing R2 credentials in .env');
      return;
    }

    const pathname = rawUrl.split('?')[0];
    let key;
    try {
      key = decodeURIComponent(pathname.slice('/r2/'.length));
    } catch {
      res.statusCode = 400;
      res.end('Bad Request');
      return;
    }

    if (!key || key.includes('..') || key.startsWith('/')) {
      res.statusCode = 400;
      res.end('Invalid media key');
      return;
    }

    const cached = memoryCache.get(key);
    if (cached) {
      res.statusCode = 200;
      res.setHeader('Content-Type', cached.contentType);
      res.setHeader('Cache-Control', 'public, max-age=3600');
      res.end(req.method === 'HEAD' ? undefined : cached.buffer);
      return;
    }

    try {
      const { fullUrl, fetchHeaders } = signR2Request({
        method: 'GET',
        endpointUrl,
        bucket,
        key,
        region,
        accessKeyId,
        secretAccessKey,
      });

      const upstream = await fetch(fullUrl, { method: 'GET', headers: fetchHeaders });
      if (!upstream.ok) {
        res.statusCode = upstream.status;
        res.end(`R2 error: ${upstream.status}`);
        return;
      }

      const contentType = upstream.headers.get('content-type') || 'application/octet-stream';
      const buffer = Buffer.from(await upstream.arrayBuffer());
      memoryCache.set(key, { contentType, buffer });

      res.statusCode = 200;
      res.setHeader('Content-Type', contentType);
      res.setHeader('Cache-Control', 'public, max-age=3600');
      res.end(req.method === 'HEAD' ? undefined : buffer);
    } catch (error) {
      res.statusCode = 502;
      res.end(`Failed to load R2 asset: ${error instanceof Error ? error.message : 'unknown error'}`);
    }
  };
}

function r2ProxyPlugin(env) {
  return {
    name: 'r2-dev-proxy',
    configureServer(server) {
      server.middlewares.use(createR2Middleware(env));
    },
    configurePreviewServer(server) {
      server.middlewares.use(createR2Middleware(env));
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, __dirname, '');

  return {
    plugins: [react(), tailwindcss(), r2ProxyPlugin(env)],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    server: {
      watch: {
        awaitWriteFinish: {
          stabilityThreshold: 100,
          pollInterval: 20,
        },
      },
    },
  };
});
