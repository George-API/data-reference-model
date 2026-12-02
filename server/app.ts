import { Hono } from 'hono';
import type { DB } from './db.ts';
import { AppError } from './errors.ts';
import * as assets from './assets.ts';
import * as catalog from './catalog.ts';
import * as paths from './paths.ts';
import { exportLibrary } from './library.ts';
import { ASSET_TYPES, type AssetType } from '../shared/schema.ts';
import { FRAMEWORK } from '../shared/framework.ts';

const LOOPBACK = new Set(['localhost', '127.0.0.1', '[::1]']);
const safeHostname = (url: string) => {
  try {
    return new URL(url).hostname;
  } catch {
    return '';
  }
};

/**
 * JSON API for the read-only catalogue. The only writes are personal state (saved, recently viewed).
 * All handlers are synchronous; SQLite calls are fast and local.
 *
 * Two perimeters. Local (the default): loopback only, and writes need JSON from a loopback origin.
 * Public (`readOnly`, set by DRM_PUBLIC=1 for the website): any host may read, and every write is refused,
 * so the site holds no per-visitor state and nothing a visitor sends can change it.
 */
export function createApi(db: DB, { readOnly = false }: { readOnly?: boolean } = {}) {
  const api = new Hono();

  api.onError((err, c) => {
    if (err instanceof AppError) return c.json({ error: err.message, fields: err.fields }, err.status);
    console.error(err);
    return c.json({ error: 'Something went wrong. Your library was not changed.' }, 500);
  });

  // Local-only server hardening. Browsers let any website send "simple" cross-origin POSTs
  // to localhost, so writes require a JSON content type (forcing a CORS preflight we never
  // grant), a same-origin Origin header when present, and a loopback Host (DNS rebinding).
  api.use('*', async (c, next) => {
    if (readOnly) {
      if (c.req.method !== 'GET' && c.req.method !== 'HEAD') throw new AppError(405, 'This edition is read-only');
      return next();
    }
    const host = (c.req.header('host') ?? '').replace(/:\d+$/, '');
    if (!LOOPBACK.has(host)) throw new AppError(400, `${FRAMEWORK.name} only accepts local requests`);
    if (c.req.method !== 'GET' && c.req.method !== 'HEAD') {
      const origin = c.req.header('origin');
      // Any loopback origin is allowed so the Vite dev server (another port) works.
      if (origin && !LOOPBACK.has(safeHostname(origin))) throw new AppError(400, 'Cross-origin requests are not allowed');
      const hasBody = c.req.method === 'POST' || c.req.method === 'PUT';
      if (hasBody && !(c.req.header('content-type') ?? '').startsWith('application/json')) {
        throw new AppError(400, 'Requests must be JSON');
      }
    }
    await next();
  });

  api.get('/meta', (c) => c.json({ ...catalog.getMeta(db), readOnly }));
  api.get('/model', (c) => c.json(catalog.getModel(db)));

  // Assets
  api.get('/assets', (c) => {
    const q = c.req.query();
    const type = (ASSET_TYPES as readonly string[]).includes(q.type ?? '') ? (q.type as AssetType) : undefined;
    const view = q.view === 'saved' || q.view === 'recent' ? q.view : 'all';
    return c.json(assets.listAssets(db, { q: q.q?.slice(0, 200), type, domain: q.domain || undefined, view }));
  });
  api.get('/assets/:id', (c) => c.json(assets.getAsset(db, c.req.param('id'))));
  api.post('/assets/:id/view', (c) => {
    assets.recordView(db, c.req.param('id'));
    return c.json({ ok: true });
  });
  api.put('/assets/:id/saved', (c) => {
    assets.setSaved(db, c.req.param('id'), true);
    return c.json({ saved: true });
  });
  api.delete('/assets/:id/saved', (c) => {
    assets.setSaved(db, c.req.param('id'), false);
    return c.json({ saved: false });
  });

  // Learning paths
  api.get('/paths', (c) => c.json(paths.listPaths(db)));
  api.get('/paths/:id', (c) => c.json(paths.getPath(db, c.req.param('id'))));

  // Sources
  api.get('/sources', (c) => c.json(catalog.listSources(db)));

  // Library data
  api.get('/export', (c) => {
    c.header('Content-Disposition', `attachment; filename="drm-library-${new Date().toISOString().slice(0, 10)}.json"`);
    return c.json(exportLibrary(db));
  });

  api.notFound((c) => c.json({ error: 'Not found' }, 404));
  return api;
}
