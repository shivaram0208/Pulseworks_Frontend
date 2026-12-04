// Bundles the React app. With --serve: watch mode plus a dev server that proxies /api.
import * as esbuild from 'esbuild';
import { cp, mkdir, readFile, rm } from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, 'dist');
const serve = process.argv.includes('--serve');

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await cp(path.join(root, 'public'), dist, { recursive: true });

const options = {
  entryPoints: [path.join(root, 'index.jsx')],
  bundle: true,
  outfile: path.join(dist, 'app.js'),
  jsx: 'automatic',
  minify: !serve,
  sourcemap: serve,
  define: { 'process.env.NODE_ENV': JSON.stringify(serve ? 'development' : 'production') },
};

if (!serve) {
  await esbuild.build(options);
  console.log('Built client/dist');
} else {
  const ctx = await esbuild.context(options);
  await ctx.watch();
  const api = new URL(process.env.API_TARGET || 'http://localhost:5000');
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.map': 'application/json', '.svg': 'image/svg+xml' };
  http
    .createServer(async (req, res) => {
      if (req.url.startsWith('/api/')) {
        const proxy = http.request(
          { hostname: api.hostname, port: api.port, path: req.url, method: req.method, headers: req.headers },
          (r) => { res.writeHead(r.statusCode, r.headers); r.pipe(res); }
        );
        proxy.on('error', () => { res.writeHead(502, { 'Content-Type': 'application/json' }); res.end('{"message":"API server is not running"}'); });
        return req.pipe(proxy);
      }
      let file = path.join(dist, path.normalize(new URL(req.url, 'http://x').pathname));
      if (!path.extname(file)) file = path.join(dist, 'index.html');
      try {
        const body = await readFile(file);
        res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
        res.end(body);
      } catch {
        res.writeHead(404);
        res.end('Not found');
      }
    })
    .listen(5173, () => console.log('PulseWorks client on http://localhost:5173'));
}
