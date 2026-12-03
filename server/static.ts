import type { DB } from './db.ts';
import * as assets from './assets.ts';
import * as catalog from './catalog.ts';
import * as paths from './paths.ts';
import { exportLibrary } from './library.ts';
import type { SearchDoc } from '../shared/search.ts';
import type { Meta } from '../shared/vocab.ts';

/**
 * The public website's API, as files: every answer the read-only client asks for, computed once at build time
 * from the same functions the local server calls. Keys are paths under /api; the client (src/lib/staticApi.ts)
 * maps each request to one of them, and runs search over `search.json` in the browser (shared/search.ts).
 * Nothing on the website executes on a server, so there is nothing there to attack or keep running.
 */
export function staticFiles(db: DB): Map<string, unknown> {
  const files = new Map<string, unknown>();
  const meta: Meta = { ...catalog.getMeta(db), readOnly: true };
  files.set('meta.json', meta);
  files.set('model.json', catalog.getModel(db));
  files.set('sources.json', catalog.listSources(db));
  const pathList = paths.listPaths(db);
  files.set('paths.json', pathList);
  for (const p of pathList) files.set(`paths/${p.id}.json`, paths.getPath(db, p.id));

  const docs: SearchDoc[] = [];
  const list = assets.listAssets(db, {});
  // The unfiltered list, in title order: what every first visit loads. The full-text index (search.json, about
  // six times larger) loads only when a reader searches.
  files.set('assets.json', list);
  for (const item of list) {
    const a = assets.getAsset(db, item.id);
    files.set(`assets/${item.id}.json`, a);
    // The same text the FTS index holds (server/assets.ts reindexAsset), so browser ranking matches SQLite's.
    docs.push({ item, aliases: a.aliases.map((x) => x.term), body: [a.explanation, a.use, a.example, a.scopeNote ?? '', a.watchOut].join('\n') });
  }
  files.set('search.json', docs);
  files.set('export.json', exportLibrary(db));
  return files;
}
