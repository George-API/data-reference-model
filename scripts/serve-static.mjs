// Serves the static website (dist, after `npm run build:static`) the way Vercel will: files first, then the
// rewrites and headers in vercel.json, read from that file so local runs and e2e test the real configuration.
// For previewing and testing only; it binds to loopback.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const ROOT = path.resolve('dist');
const PORT = Number(process.env.PORT ?? 4330);
const config = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
const pattern = (source) => new RegExp(`^${source}$`);
const rewrites = (config.rewrites ?? []).map((r) => ({ re: pattern(r.source), to: r.destination }));
const headerRules = (config.headers ?? []).map((h) => ({ re: pattern(h.source), headers: h.headers }));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.woff2': 'font/woff2', '.woff': 'font/woff', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8' };

/** The file a URL path names inside dist, or null; never anything outside it. */
function fileFor(urlPath) {
  let p;
  try {
    p = decodeURIComponent(urlPath);
  } catch {
    return null;
  }
  const file = path.resolve(ROOT, `.${path.posix.normalize(p)}`);
  if (file !== ROOT && !file.startsWith(ROOT + path.sep)) return null;
  return fs.existsSync(file) && fs.statSync(file).isFile() ? file : null;
}

http
  .createServer((req, res) => {
    const url = new URL(req.url ?? '/', 'http://localhost');
    for (const rule of headerRules) if (rule.re.test(url.pathname)) for (const h of rule.headers) res.setHeader(h.key, h.value);
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8', Allow: 'GET, HEAD' }).end('Method not allowed');
      return;
    }
    let file = fileFor(url.pathname);
    if (!file) {
      const rewrite = rewrites.find((r) => r.re.test(url.pathname));
      if (rewrite) file = fileFor(rewrite.to);
    }
    if (!file) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Not found');
      return;
    }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] ?? 'application/octet-stream' });
    if (req.method === 'HEAD') res.end();
    else fs.createReadStream(file).pipe(res);
  })
  .listen(PORT, '127.0.0.1', () => console.log(`Static site running at http://localhost:${PORT}`));
