import { Hono } from 'hono';
import { serve } from '@hono/node-server';
import { serveStatic } from '@hono/node-server/serve-static';
import { compress } from 'hono/compress';
import fs from 'node:fs';
import path from 'node:path';
import { backupDaily, openDatabase } from './db.ts';
import { createApi } from './app.ts';
import { securityHeaders } from './security.ts';
import { ensureSeeded, syncStarter } from './library.ts';
import { starterBundle } from './content/index.ts';
import { FRAMEWORK } from '../shared/framework.ts';

const PORT = Number(process.env.PORT ?? 4317);
const DB_FILE = process.env.DRM_DB ?? path.resolve('data', 'drm.db');
const DIST = path.resolve('dist');
const dev = process.env.DRM_DEV === '1';
/** The public website: read-only, reachable on every interface, no backups written (createApi). */
const readOnly = process.env.DRM_PUBLIC === '1';

const db = openDatabase(DB_FILE);
if (ensureSeeded(db, starterBundle)) console.log('Seeded starter library.');
else {
  const sync = syncStarter(db, starterBundle);
  if (sync.added || sync.refreshed) console.log(`Starter content updated: ${sync.added} added, ${sync.refreshed} refreshed.`);
}
if (!readOnly) {
  const backup = backupDaily(db, DB_FILE);
  if (backup) console.log(`Backup written: ${path.relative(process.cwd(), backup)}`);
}

const app = new Hono();
// JSON and the bundle compress about 5 to 1 (the /model graph is ~300 KB raw).
app.use('*', compress());
// The Vite dev server needs inline scripts for hot reload, so the strict headers apply to built pages only.
if (!dev) app.use('*', securityHeaders());
app.route('/api', createApi(db, { readOnly }));

if (!dev) {
  if (!fs.existsSync(path.join(DIST, 'index.html'))) {
    console.error('No production build found. Run `npm run build` first, or `npm run dev` for development.');
    process.exit(1);
  }
  // Vite fingerprints everything under /assets, so the browser may keep it forever.
  app.use('/assets/*', async (c, next) => {
    await next();
    if (c.res.ok) c.header('Cache-Control', 'public, max-age=31536000, immutable');
  });
  app.use('/*', serveStatic({ root: path.relative(process.cwd(), DIST) }));
  // Client-side routes fall back to the app shell.
  const shell = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
  app.get('*', (c) => c.html(shell));
}

serve({ fetch: app.fetch, port: PORT, hostname: readOnly ? '0.0.0.0' : '127.0.0.1' }, () => {
  console.log(dev ? `API ready on http://127.0.0.1:${PORT}` : `${FRAMEWORK.name} running at http://localhost:${PORT}`);
});

const shutdown = () => {
  db.close();
  process.exit(0);
};
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
