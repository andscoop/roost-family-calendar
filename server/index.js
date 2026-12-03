import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
const port = Number(process.env.PORT) || 3000;
const dev = process.env.NODE_ENV !== 'production';

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webmanifest': 'application/manifest+json',
};

// Live reload: browsers hold an SSE connection; any change in public/ pings them.
const clients = new Set();
if (dev) {
  let timer;
  fs.watch(root, { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(() => clients.forEach((res) => res.write('data: reload\n\n')), 100);
  });
}

const reloadSnippet = `<script>new EventSource('/__reload').onmessage=()=>location.reload()</script>`;

http
  .createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');

    if (dev && url.pathname === '/__reload') {
      res.writeHead(200, {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        Connection: 'keep-alive',
      });
      res.write('retry: 1000\n\n');
      clients.add(res);
      req.on('close', () => clients.delete(res));
      return;
    }

    const rel = url.pathname === '/' ? 'index.html' : url.pathname;
    const file = path.normalize(path.join(root, rel));
    if (!file.startsWith(root)) {
      res.writeHead(403).end();
      return;
    }

    fs.readFile(file, (err, data) => {
      if (err) {
        res.writeHead(404).end('Not found');
        return;
      }
      const ext = path.extname(file);
      if (dev && ext === '.html') {
        data = Buffer.from(data.toString().replace('</body>', `${reloadSnippet}</body>`));
      }
      res.writeHead(200, { 'Content-Type': types[ext] || 'application/octet-stream' });
      res.end(data);
    });
  })
  .listen(port, '0.0.0.0', () => {
    console.log(`roost listening on http://0.0.0.0:${port} (${dev ? 'dev, live reload on' : 'production'})`);
  });
