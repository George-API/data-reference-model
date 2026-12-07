// The performance changes keep behaviour identical: the public site's light entry list answers exactly what browser
// search would, the Explorer layout (now able to run in a worker) is deterministic and complete, and the grouped
// source-usage count equals its per-source definition. Size budgets live in scripts/budget.mjs (run by every build).
import { describe, expect, it } from 'vitest';
import { openDatabase } from '../server/db.ts';
import { ensureSeeded } from '../server/library.ts';
import { starterBundle } from '../server/content/index.ts';
import { staticFiles } from '../server/static.ts';
import { listAssets } from '../server/assets.ts';
import { getModel, listDomains, listSources } from '../server/catalog.ts';
import { createSearch, type SearchDoc } from '../shared/search.ts';
import { computeLayout, nodeRadius, type LayoutInput } from '../src/lib/graphLayout.ts';
import type { AssetListItem } from '../shared/vocab.ts';

const db = openDatabase(':memory:');
ensureSeeded(db, starterBundle);
const files = staticFiles(db);

describe('static entry list (assets.json)', () => {
  const list = files.get('assets.json') as AssetListItem[];
  const { search } = createSearch(files.get('search.json') as SearchDoc[]);

  it('is what browser search returns with no query, in the same order', () => {
    expect(list).toEqual(search({}));
    expect(list).toEqual(listAssets(db, {}));
  });

  it('filtered by type or domain, matches browser search', () => {
    for (const d of listDomains(db)) expect(list.filter((a) => a.domainId === d.id)).toEqual(search({ domain: d.id }));
    for (const t of new Set(list.map((a) => a.type))) expect(list.filter((a) => a.type === t)).toEqual(search({ type: t }));
  });

  it('is much lighter than the full-text index it spares first visits', () => {
    const size = (k: string) => JSON.stringify(files.get(k)).length;
    expect(size('assets.json') * 4).toBeLessThan(size('search.json'));
  });
});

describe('Explorer layout', () => {
  const graph = getModel(db);
  const degree: Record<string, number> = {};
  for (const r of graph.relations) for (const id of [r.fromId, r.toId]) degree[id] = (degree[id] ?? 0) + 1;
  const input: LayoutInput = {
    nodes: [...graph.entries].sort((a, b) => a.title.localeCompare(b.title)).map((e) => ({ id: e.id, domainId: e.domainId })),
    links: graph.relations.map((r) => ({ fromId: r.fromId, toId: r.toId })),
    degree,
    domainOrder: listDomains(db).map((d) => d.id),
    grouped: true,
  };
  const layout = computeLayout(input);

  it('is deterministic, so the worker and the main thread draw the same map', () => {
    expect(computeLayout(structuredClone(input))).toEqual(layout);
  });

  it('places every entry, inside its own domain region', () => {
    expect(Object.keys(layout.pos).sort()).toEqual(input.nodes.map((n) => n.id).sort());
    const region = new Map(layout.clusters.map((c) => [c.id, c]));
    expect(region.size).toBe(new Set(input.nodes.map((n) => n.domainId)).size);
    for (const n of input.nodes) {
      const c = region.get(n.domainId)!;
      const p = layout.pos[n.id]!;
      expect(Number.isFinite(p.x) && Number.isFinite(p.y)).toBe(true);
      expect(Math.hypot(p.x - c.x, p.y - c.y) + nodeRadius(degree[n.id] ?? 0)).toBeLessThanOrEqual(c.r + 1e-6);
    }
  });

  it('trial bands layout: one band per domain, two per row, every entry inside its own band', () => {
    const bands = computeLayout({ ...structuredClone(input), bands: true });
    expect(computeLayout({ ...structuredClone(input), bands: true })).toEqual(bands);
    const band = new Map(bands.clusters.map((c) => [c.id, c]));
    expect(band.size).toBe(new Set(input.nodes.map((n) => n.domainId)).size);
    const tops = new Set(bands.clusters.map((c) => c.y - c.r));
    expect(tops.size).toBe(Math.ceil(band.size / 2));
    for (const n of input.nodes) {
      const c = band.get(n.domainId)!;
      const p = bands.pos[n.id]!;
      expect(Math.abs(p.x - c.x)).toBeLessThanOrEqual(c.w! / 2);
      expect(Math.abs(p.y - c.y)).toBeLessThanOrEqual(c.h! / 2);
    }
  });
});

describe('source usage counts', () => {
  it('equal the per-source definition: citations of the source plus definitions taken from it', () => {
    const reference = db
      .prepare(
        `SELECT s.id, (SELECT count(*) FROM asset_sources x JOIN assets a ON a.id = x.asset_id
                        WHERE (x.source_id = s.id OR x.defined_after = s.id) AND a.deleted_at IS NULL) AS n
           FROM sources s ORDER BY lower(s.authors), s.year`,
      )
      .all() as Array<{ id: string; n: number }>;
    expect(listSources(db).map((s) => ({ id: s.id, n: s.usageCount }))).toEqual(reference);
  });
});
