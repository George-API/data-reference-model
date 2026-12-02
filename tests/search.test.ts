// The static website searches in the browser (shared/search.ts); the local app searches with SQLite FTS5.
// On the real catalogue, both must find the same entries with the same bm25 scores, so the two editions rank alike.
import { describe, expect, it } from 'vitest';
import { openDatabase } from '../server/db.ts';
import { ensureSeeded } from '../server/library.ts';
import { starterBundle } from '../server/content/index.ts';
import { listAssets } from '../server/assets.ts';
import { staticFiles } from '../server/static.ts';
import { createSearch, phrasesOf, tokenize, type SearchDoc } from '../shared/search.ts';

const db = openDatabase(':memory:');
ensureSeeded(db, starterBundle);
const files = staticFiles(db);
const docs = files.get('search.json') as SearchDoc[];
const { search, scored } = createSearch(docs);

const ftsMatch = (q: string) =>
  phrasesOf(tokenize(q))
    .map((g) => (g.length === 1 ? `"${g[0]}"*` : `(${g.map((p) => `"${p}"*`).join(' OR ')})`))
    .join(' AND ');
const sqliteScores = (q: string) =>
  new Map(
    (db.prepare('SELECT asset_id AS id, bm25(assets_fts, 0, 10.0, 8.0, 3.0, 1.0) AS rank FROM assets_fts WHERE assets_fts MATCH ?').all(ftsMatch(q)) as Array<{ id: string; rank: number }>).map((r) => [r.id, r.rank]),
  );

// Every title, each title's first and last word, every alias, and inflected forms: a few thousand real queries.
const queries = new Set<string>(['data studies', 'studies data', 'data', 'quality', 'biases', 'studies', 'modelling', 'governed', 'lineage graph', 'schema evolution', 'zzzz-no-match']);
for (const d of docs) {
  queries.add(d.item.title);
  const words = tokenize(d.item.title);
  queries.add(words[0]!);
  queries.add(words.at(-1)!);
  for (const a of d.aliases) queries.add(a);
}

describe('browser search parity with SQLite FTS5', () => {
  it('indexes every live entry', () => {
    expect(docs.length).toBe(listAssets(db, {}).length);
    expect(docs.length).toBeGreaterThan(0);
  });

  it('lists the catalogue in the same order with no query, and filters by domain alike', () => {
    expect(search({})).toEqual(listAssets(db, {}));
    const domain = docs[0]!.item.domainId;
    expect(search({ domain }).map((x) => x.id)).toEqual(listAssets(db, { domain }).map((x) => x.id));
  });

  it(`finds the same entries with the same bm25 scores (${queries.size} queries)`, { timeout: 60_000 }, () => {
    for (const q of queries) {
      if (!tokenize(q).length) continue;
      const expected = sqliteScores(q);
      const actual = scored({ q });
      expect(new Set(actual.map((x) => x.item.id)), q).toEqual(new Set(expected.keys()));
      for (const { item, score } of actual) expect(Math.abs(score - expected.get(item.id)!), `${q} → ${item.id}`).toBeLessThan(1e-9);
      // Same ranking rule, so the first result is the same unless the top two tie.
      const server = listAssets(db, { q });
      if (server.length > 1 && actual.length > 1 && actual[0]!.score !== actual[1]!.score) expect(actual[0]!.item.id, q).toBe(server[0]!.id);
    }
  });

  it('explains matches as the server does', () => {
    for (const q of ['data', docs[3]!.item.title, docs[7]!.aliases[0] ?? 'data']) {
      const server = new Map(listAssets(db, { q }).map((x) => [x.id, x.match?.field]));
      for (const x of search({ q })) expect(x.match?.field, `${q} → ${x.id}`).toBe(server.get(x.id));
    }
  });

  it('looks up record codes and refuses unknown references', () => {
    const { code, id } = docs[0]!.item;
    expect(search({ q: code }).map((x) => x.id)).toEqual([id]);
    expect(search({ q: 'ZZ.ZZ-99' })).toEqual([]);
  });

  it('writes only slug-named files', () => {
    for (const rel of files.keys()) expect(rel).toMatch(/^[a-z0-9][a-z0-9/-]*\.json$/);
  });
});
