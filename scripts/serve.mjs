// Minimal static server for dist/, close to Cloudflare Pages behaviour:
// "/path/" serves path/index.html, "/path" redirects to "/path/" when that
// folder exists, and a miss serves the nearest 404.html with status 404.
// Usage: node scripts/serve.mjs [port]   (or import { serve } from it)
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
};

async function isFile(p) {
  try {
    return (await stat(p)).isFile();
  } catch {
    return false;
  }
}
async function isDir(p) {
  try {
    return (await stat(p)).isDirectory();
  } catch {
    return false;
  }
}

export function serve(root, port = 4321) {
  const server = createServer(async (req, res) => {
    const url = new URL(req.url ?? '/', 'http://localhost');
    const rel = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, '');
    let file = join(root, rel);
    if (!file.startsWith(root)) {
      res.writeHead(403).end();
      return;
    }
    if (rel.endsWith('/')) file = join(file, 'index.html');
    else if (await isDir(file)) {
      res.writeHead(308, { Location: `${url.pathname}/${url.search}` }).end();
      return;
    }
    if (await isFile(file)) {
      res.writeHead(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' });
      res.end(await readFile(file));
      return;
    }
    // nearest 404.html
    let dir = dirname(join(root, rel.endsWith('/') ? join(rel, 'x') : rel));
    while (dir.startsWith(root)) {
      const nf = join(dir, '404.html');
      if (await isFile(nf)) {
        res.writeHead(404, { 'Content-Type': TYPES['.html'] });
        res.end(await readFile(nf));
        return;
      }
      if (dir === root) break;
      dir = dirname(dir);
    }
    res.writeHead(404).end('Not found');
  });
  return new Promise((resolve) => server.listen(port, '127.0.0.1', () => resolve(server)));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
  const port = Number(process.argv[2] ?? 4321);
  await serve(root, port);
  console.log(`Serving ${root} at http://127.0.0.1:${port}/`);
}
