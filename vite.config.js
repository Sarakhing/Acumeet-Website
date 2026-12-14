import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath, URL } from 'node:url';
import { MAX_BODY, ROUTES } from './server/support.js';
import { handleWordPress } from './server/wordpress.js';
import sitemap from './build/sitemap.js';

/**
 * Serves the /api/support/* handlers (server/support.js) and the blog's /api/wp proxy
 * (server/wordpress.js) from the dev and preview servers, so the
 * support forms work locally the same way they do on the host. Server-only env vars (no VITE_
 * prefix) are read from .env.local here and never reach the bundle.
 */
function supportApi(env) {
  const middleware = async (req, res, next) => {
    const handler = { ...ROUTES, '/api/wp': handleWordPress }[req.url.split('?')[0]];
    if (!handler) return next();
    const chunks = [];
    let size = 0;
    for await (const chunk of req) {
      size += chunk.length;
      if (size > MAX_BODY) {
        res.statusCode = 413;
        return res.end(JSON.stringify({ message: 'Request is too large' }));
      }
      chunks.push(chunk);
    }
    const request = new Request(new URL(req.url, 'http://localhost'), {
      method: req.method,
      headers: req.headers,
      body: req.method === 'GET' || req.method === 'HEAD' ? undefined : Buffer.concat(chunks),
    });
    const response = await handler(request, env);
    res.statusCode = response.status;
    response.headers.forEach((value, key) => res.setHeader(key, value));
    res.end(Buffer.from(await response.arrayBuffer()));
  };
  return {
    name: 'support-api',
    // Block bodies: a returned value would be treated as a post-middleware hook.
    configureServer(server) {
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware);
    },
  };
}

const alias = { '@': fileURLToPath(new URL('./src', import.meta.url)) };

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    tailwindcss(),
    supportApi({ ...process.env, ...loadEnv(mode, process.cwd(), '') }),
    sitemap({ alias }),
  ],
  resolve: { alias },
  server: {
    host: '0.0.0.0',
    port: 5173,
    // Polling makes HMR reliable through Docker bind mounts on macOS/Windows.
    watch: { usePolling: process.env.CHOKIDAR_USEPOLLING === 'true', interval: 300 },
  },
}));
