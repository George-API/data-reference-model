import { beforeEach, describe, expect, it } from 'vitest';
import Database from 'better-sqlite3';
import { completeRecordCodes, migrate, openDatabase, type DB } from '../server/db.ts';
import { checkIntegrity, ensureSeeded, exportLibrary, importLibrary, syncStarter, type LibraryBundle } from '../server/library.ts';
import { assets as starterAssets, starterBundle } from '../server/content/index.ts';
import * as assets from '../server/assets.ts';
import * as relations from '../server/relations.ts';
import * as catalog from '../server/catalog.ts';
import * as paths from '../server/paths.ts';
import { getModel } from '../server/catalog.ts';
import { assetInputSchema, type AssetInput } from '../shared/schema.ts';
import { AppError } from '../server/errors.ts';
import { DOMAINS, PLACEMENT, RETIRED_ENTRIES } from '../shared/framework.ts';

// Engine tests, run on the real starter content (server/content/). Fixtures, kept in one place:
const DOMAIN = 'data-quality';
const DOMAIN_NAME = 'Data quality';
const CONCEPT = 'data-quality'; // a concept with a typed alias; the second step of PATH
const CONCEPT_TITLE = 'data quality';
const TECHNIQUE = 'data-quality-assessment'; // a technique that requires CONCEPT, with no other link between the two
const TECHNIQUE_TITLE = 'data quality assessment';
const TECHNIQUE_ALIAS = 'DQ assessment';
const CONTENT_WORD = 'absolute'; // in CONCEPT's body, not its labels or definition; one other entry uses it too
const INFLECTED = 'purposes'; // CONCEPT's body says "purpose"
const PREFIX = 'qualit';
const SOURCE = 'wang-strong-1996'; // CONCEPT's first source
const PATH = 'data-analyst'; // a role path (MODEL.md §7) whose second step is CONCEPT
const PHASE0_FIXTURES = ['placeholder-concept', 'placeholder-technique']; // retired by the first real batch
const starterEntry = (id: string) => starterAssets.find((a) => a.id === id)!;

let db: DB;
beforeEach(() => {
  db = openDatabase(':memory:');
  ensureSeeded(db, starterBundle);
});

const draft = (over: Partial<AssetInput> = {}) =>
  assetInputSchema.parse({
    title: 'Test Concept',
    type: 'concept',
    domainId: DOMAIN,
    definition: 'Stand-in idea used only by this suite.',
    explanation: 'What it is.',
    use: 'How to use it.',
    example: 'One case.',
    watchOut: 'Limits.',
    authority: 'emerging',
    roles: [{ role: 'data-steward', level: 'core' }],
    lifecycle: ['use'],
    ...over,
  });

describe('starter library', () => {
  it('seeds every starter entry across the framework domains, each typed and connected', () => {
    const report = checkIntegrity(db);
    expect(report.problems).toEqual([]);
    expect(report.stats.assets).toBe(starterBundle().assets.length);
    const domains = catalog.listDomains(db);
    expect(domains).toHaveLength(DOMAINS.length);
    expect(domains.map((d) => d.id)).toEqual(DOMAINS.map((d) => d.id));
    expect(domains.reduce((k, d) => k + d.homeCount, 0)).toBe(starterBundle().assets.length);
    const unlinked = db
      .prepare('SELECT id FROM assets a WHERE NOT EXISTS (SELECT 1 FROM relations r WHERE r.from_id = a.id OR r.to_id = a.id)')
      .pluck()
      .all();
    expect(unlinked).toEqual([]);
  });

  it('cites a source for every entry (E4)', () => {
    const unsourced = db
      .prepare('SELECT id FROM assets a WHERE NOT EXISTS (SELECT 1 FROM asset_sources s WHERE s.asset_id = a.id)')
      .pluck()
      .all();
    expect(unsourced).toEqual([]);
  });

  it('every source is cited, records its edition and year (S3), and links only over https', () => {
    for (const s of catalog.listSources(db)) {
      expect(s.usageCount, s.id).toBeGreaterThan(0);
      expect([s.edition, s.year].every(Boolean), s.id).toBe(true);
      if (s.url) expect(s.url, s.id).toMatch(/^https:\/\//);
    }
  });

  it('keeps typed aliases, facets, and source sections', () => {
    const a = assets.getAsset(db, CONCEPT);
    const want = starterEntry(CONCEPT);
    expect(a.aliases.length).toBeGreaterThan(0);
    expect(a.aliases).toEqual(want.aliases);
    expect([a.authority, a.lifecycle, a.foundation]).toEqual([want.authority, want.lifecycle, want.foundation ?? false]);
    expect(a.roles).toEqual(want.roles);
    expect(a.sources[0]?.sourceId).toBe(SOURCE);
    expect(a.sources[0]?.section).toBeTruthy();
    expect(a.sources[0]?.section).toBe(want.sources[0]?.[2]);
    expect(a.sourceDetails[0]?.edition).toBe(starterBundle().sources.find((s) => s.id === SOURCE)?.edition);
    expect(a.subdomain?.id).toBe(PLACEMENT.get(CONCEPT)?.subdomainId);
  });

  it('uses no em dashes in starter content', () => {
    const offenders = JSON.stringify(starterBundle()).match(/.{0,30}—.{0,30}/g);
    expect(offenders).toBeNull();
  });

  it('carries no leftover editing instructions in starter content', () => {
    const offenders = JSON.stringify(starterBundle()).match(/.{0,30}(?:\bReplace '|\bReplace the last sentence|\bAdd(?: \(new field\))?: '|\bwith: ).{0,30}/g);
    expect(offenders).toBeNull();
  });

  it('has no mis-decoded characters in starter content (UTF-8 read as Latin-1, such as a garbled section sign)', () => {
    const offenders = JSON.stringify(starterBundle()).match(/.{0,30}(?:\u00c2[\u00a0-\u00bf]|\u00c3[\u0080-\u00bf]|\u00e2\u20ac).{0,30}/g);
    expect(offenders).toBeNull();
  });

  it('seeding is idempotent and export is deterministic', () => {
    expect(ensureSeeded(db, starterBundle)).toBe(false);
    const a = JSON.stringify(exportLibrary(db));
    const other = openDatabase(':memory:');
    ensureSeeded(other, starterBundle);
    expect(JSON.stringify(exportLibrary(other))).toBe(a);
  });

  it('round-trips through export and import without loss', () => {
    assets.setSaved(db, CONCEPT, true);
    const before = exportLibrary(db);
    importLibrary(db, JSON.parse(JSON.stringify(before)));
    expect(exportLibrary(db)).toEqual(before);
    expect(checkIntegrity(db).ok).toBe(true);
  });

  it('rejects an invalid import atomically', () => {
    const bad = exportLibrary(db);
    bad.relations.push({ ...bad.relations[0]!, id: 'x', toId: 'does-not-exist' });
    expect(() => importLibrary(db, bad)).toThrow(AppError);
    expect(checkIntegrity(db).stats.relations).toBe(bad.relations.length - 1);
  });

  it('refuses an export from another product, and an older format version', () => {
    const good = exportLibrary(db);
    expect(good.format).toBe('drm-library');
    expect(() => importLibrary(db, { ...good, format: 'atlas-library' } as unknown as LibraryBundle)).toThrow(AppError);
    expect(() => importLibrary(db, { ...good, version: 1 } as unknown as LibraryBundle)).toThrow(AppError);
    expect(exportLibrary(db)).toEqual(good);
  });
});

describe('search', () => {
  const ids = (q: string, extra = {}) => assets.listAssets(db, { q, ...extra }).map((r) => r.id);

  it('ranks an exact title first', () => {
    expect(ids(TECHNIQUE_TITLE.toUpperCase())[0]).toBe(TECHNIQUE);
    expect(ids(CONCEPT_TITLE)[0]).toBe(CONCEPT);
  });

  it('matches aliases and explains why', () => {
    const [hit] = assets.listAssets(db, { q: TECHNIQUE_ALIAS });
    expect(hit?.id).toBe(TECHNIQUE);
    expect(hit?.match?.field).toBe('alias');
    expect(hit?.match?.excerpt).toContain('\u0002');
  });

  it('lists the whole library, not a truncated page', () => {
    const live = db.prepare('SELECT count(*) FROM assets WHERE deleted_at IS NULL').pluck().get() as number;
    expect(live).toBe(starterBundle().assets.length);
    expect(assets.listAssets(db, {})).toHaveLength(live);
  });

  it('matches prefixes and inflections', () => {
    expect(ids(PREFIX)).toContain(CONCEPT);
    expect(ids(INFLECTED)).toContain(CONCEPT);
  });

  it('finds content matches with an excerpt', () => {
    const hits = assets.listAssets(db, { q: CONTENT_WORD });
    const hit = hits.find((r) => r.id === CONCEPT);
    expect(hits.length).toBeLessThan(5);
    expect(hit?.match?.field).toBe('content');
    expect(hit?.match?.excerpt?.toLowerCase()).toContain(`\u0002${CONTENT_WORD}\u0003`);
  });

  it('is safe against FTS syntax in user input', () => {
    for (const q of ['"', 'AND OR NOT', 'a*b', 'NEAR(x y)', '(', '-', ':', "'; DROP TABLE assets; --"]) {
      expect(() => assets.listAssets(db, { q })).not.toThrow();
    }
  });

  it('combines filters with search', () => {
    const r = assets.listAssets(db, { q: 'quality', type: 'technique' });
    expect(r.length).toBeGreaterThan(0);
    expect(r.every((x) => x.type === 'technique')).toBe(true);
    // One concept, one home: a domain filter finds the entries whose home it is.
    const second = catalog.createDomain(db, { name: 'Second domain', description: '' });
    const id = assets.insertAsset(db, draft({ domainId: second }));
    expect(assets.listAssets(db, { domain: second }).map((x) => x.id)).toEqual([id]);
    expect(assets.listAssets(db, { domain: DOMAIN }).map((x) => x.id)).not.toContain(id);
  });
});

describe('asset lifecycle', () => {
  it('creates with a stable slug id that survives renaming', () => {
    const id = assets.insertAsset(db, draft());
    expect(id).toBe('test-concept');
    assets.updateAsset(db, id, draft({ title: 'Renamed Concept' }));
    expect(assets.getAsset(db, id).title).toBe('Renamed Concept');
    expect(assets.listAssets(db, { q: 'renamed' })[0]?.id).toBe(id);
    expect(assets.listAssets(db, { q: 'test concept' }).map((r) => r.id)).not.toContain(id);
  });

  it('rejects duplicate titles and unknown references', () => {
    expect(() => assets.insertAsset(db, draft({ title: CONCEPT_TITLE.toUpperCase() }))).toThrow(/already exists/);
    expect(() => assets.insertAsset(db, draft({ domainId: 'nope' }))).toThrow(/Unknown domain/);
    expect(() => assets.insertAsset(db, draft({ sources: [{ sourceId: 'nope' }] }))).toThrow(/Unknown source/);
  });

  it('enforces the entry rules at the boundary (E7, E8, E14)', () => {
    const bad = (over: Record<string, unknown>) => () => assetInputSchema.parse({ ...draft(), ...over });
    expect(bad({ roles: [] })).toThrow(/core roles/);
    expect(bad({ foundation: true })).toThrow(/foundation/);
    expect(bad({ roles: [{ role: 'data-steward', level: 'core' }, { role: 'data-steward', level: 'adjacent' }] })).toThrow(/twice/);
    expect(bad({ lifecycle: ['cross-cutting'] })).toThrow(); // no such stage: every idea has a primary stage
    expect(bad({ lifecycle: ['plan', 'store', 'use'] })).toThrow();
    expect(bad({ definition: 'A test concept that defines itself.' })).toThrow(/uses the term/);
    expect(bad({ aliases: [{ term: 'test concept', type: 'synonym' }] })).toThrow(/repeats/);
    expect(bad({ type: 'pattern' })).toThrow();
    expect(() => assetInputSchema.parse({ ...draft(), foundation: true, roles: [{ role: 'data-steward', level: 'adjacent' }] })).not.toThrow();
  });

  it('soft-deletes from every view while keeping links for an exact undo', () => {
    const links = db.prepare('SELECT count(*) FROM relations WHERE from_id = ? OR to_id = ?').pluck();
    const kept = links.get(TECHNIQUE, TECHNIQUE);
    assets.deleteAsset(db, TECHNIQUE);
    expect(assets.listAssets(db, { q: TECHNIQUE_TITLE }).map((r) => r.id)).not.toContain(TECHNIQUE);
    expect(assets.getAsset(db, CONCEPT).related.map((r) => r.asset.id)).not.toContain(TECHNIQUE);
    expect(() => assets.getAsset(db, TECHNIQUE)).toThrow(/not found/);
    expect(links.get(TECHNIQUE, TECHNIQUE)).toBe(kept);
    expect(checkIntegrity(db).ok).toBe(true);
  });

  it('keeps recent history bounded and ordered', () => {
    assets.recordView(db, CONCEPT);
    assets.recordView(db, TECHNIQUE);
    assets.recordView(db, CONCEPT);
    expect(assets.listAssets(db, { view: 'recent' }).map((r) => r.id)).toEqual([CONCEPT, TECHNIQUE]);
  });
});

describe('relations', () => {
  it('shows links in both directions with perspective-correct labels', () => {
    const out = assets.getAsset(db, TECHNIQUE).related.find((r) => r.asset.id === CONCEPT);
    const back = assets.getAsset(db, CONCEPT).related.find((r) => r.asset.id === TECHNIQUE);
    expect(out?.label).toBe('Requires');
    expect(back?.label).toBe('Prerequisite for');
    const r = relations.createRelation(db, { note: 'x', fromId: TECHNIQUE, toId: CONCEPT, type: 'implements' });
    expect(assets.getAsset(db, TECHNIQUE).related.find((x) => x.relationId === r.id)?.label).toBe('Implements');
    expect(assets.getAsset(db, CONCEPT).related.find((x) => x.relationId === r.id)?.label).toBe('Implemented by');
    // Hierarchy reads first.
    relations.createRelation(db, { note: 'x', fromId: TECHNIQUE, toId: CONCEPT, type: 'kind_of' });
    expect(assets.getAsset(db, TECHNIQUE).related[0]?.type).toBe('kind_of');
  });

  it('rejects self-links, duplicates, and reversed symmetric duplicates', () => {
    const base = { note: 'x' };
    relations.createRelation(db, { ...base, fromId: TECHNIQUE, toId: CONCEPT, type: 'related_to' });
    expect(() => relations.createRelation(db, { ...base, fromId: CONCEPT, toId: CONCEPT, type: 'requires' })).toThrow();
    expect(() => relations.createRelation(db, { ...base, fromId: TECHNIQUE, toId: CONCEPT, type: 'related_to' })).toThrow(/already linked/);
    expect(() => relations.createRelation(db, { ...base, fromId: CONCEPT, toId: TECHNIQUE, type: 'related_to' })).toThrow(/already linked/);
    expect(() => relations.createRelation(db, { ...base, fromId: TECHNIQUE, toId: CONCEPT, type: 'requires' })).toThrow(/already linked/);
    const r = relations.createRelation(db, { ...base, fromId: CONCEPT, toId: TECHNIQUE, type: 'part_of' });
    expect(assets.getAsset(db, TECHNIQUE).related.find((x) => x.relationId === r.id)?.label).toBe('Has part');
  });

  it('reports a pair that is both hierarchical and associative (R5), or contrasting and confused (R6)', () => {
    relations.createRelation(db, { note: 'x', fromId: TECHNIQUE, toId: CONCEPT, type: 'kind_of' });
    expect(checkIntegrity(db).problems.join(' ')).toMatch(/hierarchical and also requires/);
    db.prepare("DELETE FROM relations WHERE type = 'kind_of'").run();
    relations.createRelation(db, { note: 'x', fromId: TECHNIQUE, toId: CONCEPT, type: 'contrasts_with' });
    relations.createRelation(db, { note: 'x', fromId: CONCEPT, toId: TECHNIQUE, type: 'confused_with' });
    expect(checkIntegrity(db).problems.join(' ')).toMatch(/both contrasts with and often confused with/);
  });
});

describe('catalog', () => {
  it('keeps domain names distinct and places a new domain last', () => {
    expect(() => catalog.createDomain(db, { name: DOMAIN_NAME.toUpperCase(), description: '' })).toThrow(/already exists/);
    const id = catalog.createDomain(db, { name: 'Ethics', description: '' });
    expect(catalog.listDomains(db).at(-1)?.id).toBe(id);
  });

  it('refuses to hard-delete a source that is still cited', () => {
    expect(() => db.prepare('DELETE FROM sources WHERE id = ?').run(SOURCE)).toThrow(/FOREIGN KEY/);
  });
});

describe('practice, retired', () => {
  it('imports an older export that still carries exercises, and stores none', () => {
    const old = { ...exportLibrary(db), practice: [{ id: 'rare-alert', code: 'PRC-001', title: 'Old', scenario: 's', question: 'q', options: [], takeaway: 't', assetIds: [CONCEPT] }] };
    importLibrary(db, JSON.parse(JSON.stringify(old)));
    expect(exportLibrary(db)).not.toHaveProperty('practice');
    expect(db.prepare("SELECT 1 FROM sqlite_master WHERE name LIKE 'practice%'").get()).toBeUndefined();
  });
});

describe('starter sync', () => {
  /** An older starter library: optionally missing one entry, with outdated text on the other. */
  const olderBundle = (dropped: string[]) => (): LibraryBundle => {
    const b = starterBundle();
    const gone = new Set(dropped);
    return {
      ...b,
      assets: b.assets.filter((a) => !gone.has(a.id as string)).map((a) => ({ ...a, definition: 'Old definition of a stand-in.' })),
      relations: b.relations.filter((r) => !gone.has(r.fromId) && !gone.has(r.toId)),
      paths: [], // older libraries predate learning paths
    };
  };

  it('adds new items and refreshes untouched ones', () => {
    const old = openDatabase(':memory:');
    ensureSeeded(old, olderBundle([TECHNIQUE]));
    const r = syncStarter(old, starterBundle);
    expect(r.added).toBeGreaterThan(0);
    expect(assets.getAsset(old, TECHNIQUE).title).toBe(TECHNIQUE_TITLE);
    expect(assets.getAsset(old, CONCEPT).definition).not.toBe('Old definition of a stand-in.');
    expect(assets.getAsset(old, CONCEPT).updatedAt).toBe(assets.getAsset(old, CONCEPT).createdAt);
    expect(checkIntegrity(old).ok).toBe(true);
    expect(syncStarter(old, starterBundle)).toEqual({ added: 0, refreshed: 0 });
  });

  it('preserves a person’s edits and deletions', () => {
    const old = openDatabase(':memory:');
    ensureSeeded(old, olderBundle([]));
    const edited = assets.getAsset(old, CONCEPT);
    assets.updateAsset(old, CONCEPT, { ...assetInputSchema.parse(edited), definition: 'My own definition of a stand-in.' });
    assets.deleteAsset(old, TECHNIQUE);

    syncStarter(old, starterBundle);
    expect(assets.getAsset(old, CONCEPT).definition).toBe('My own definition of a stand-in.');
    expect(() => assets.getAsset(old, TECHNIQUE)).toThrow();
    expect(checkIntegrity(old).ok).toBe(true);
    // A second sync has nothing left to do.
    expect(syncStarter(old, starterBundle)).toEqual({ added: 0, refreshed: 0 });
  });

  it('retires the Phase 0 fixtures and their path from a library that still holds them', () => {
    const old = openDatabase(':memory:');
    ensureSeeded(old, starterBundle);
    const at = '2026-01-01T00:00:00.000Z';
    for (const id of PHASE0_FIXTURES) {
      expect(RETIRED_ENTRIES[id]).toBeNull();
      assets.insertAsset(old, draft({ title: id.replace('-', ' ') }), { id, origin: 'starter', createdAt: at, updatedAt: at });
    }
    paths.upsertPath(old, { id: 'placeholder-path', title: 'Placeholder path', summary: 'Phase 0.', steps: PHASE0_FIXTURES.map((assetId) => ({ assetId, note: 'Phase 0 step.' })) }, 9);
    old.prepare("INSERT INTO meta (key, value) VALUES ('framework', '2') ON CONFLICT(key) DO UPDATE SET value = '2'").run();

    syncStarter(old, starterBundle);
    const live = old.prepare('SELECT id FROM assets WHERE deleted_at IS NULL').pluck().all();
    expect(PHASE0_FIXTURES.filter((id) => live.includes(id))).toEqual([]);
    expect(paths.listPaths(old).map((p) => p.id)).toEqual(starterBundle().paths!.map((p) => p.id));
    expect(checkIntegrity(old).ok).toBe(true);
  });
});

describe('learning paths', () => {
  it('seeds curated paths whose steps all exist, in order', () => {
    const list = paths.listPaths(db);
    expect(list).toHaveLength(starterBundle().paths!.length);
    for (const p of list) {
      expect(p.steps).toBeGreaterThanOrEqual(2);
      const detail = paths.getPath(db, p.id);
      expect(detail.steps.map((st) => st.position)).toEqual(detail.steps.map((_, i) => i));
      for (const st of detail.steps) expect(st.note.length).toBeGreaterThan(10);
    }
    expect(paths.getPath(db, PATH).steps[1]?.asset.id).toBe(CONCEPT);
  });

  it('carries paths through export and import', () => {
    const before = exportLibrary(db);
    expect(before.paths?.length).toBeGreaterThan(0);
    importLibrary(db, JSON.parse(JSON.stringify(before)));
    expect(exportLibrary(db)).toEqual(before);
  });

  it('imports an older export that still carries understanding, and no longer stores it', () => {
    const old = { ...exportLibrary(db), understanding: [{ assetId: CONCEPT, state: 'known', updatedAt: '2025-01-01T00:00:00.000Z' }] };
    importLibrary(db, JSON.parse(JSON.stringify(old)));
    expect(exportLibrary(db)).not.toHaveProperty('understanding');
    expect(db.prepare("SELECT 1 FROM sqlite_master WHERE name = 'understanding'").get()).toBeUndefined();
  });

  it('adds paths to an older library through the starter sync', () => {
    const old = openDatabase(':memory:');
    ensureSeeded(old, () => ({ ...starterBundle(), paths: [] }));
    expect(paths.listPaths(old)).toHaveLength(0);
    syncStarter(old, starterBundle);
    expect(paths.listPaths(old)).toHaveLength(starterBundle().paths!.length);
  });
});

describe('record codes', () => {
  it('gives every record a unique, permanent code in creation order', () => {
    const d = catalog.listDomains(db);
    expect(d.map((x) => x.code)).toEqual(d.map((_, i) => `DOM-${String(i + 1).padStart(3, '0')}`));
    const codes = getModel(db).entries.map((e) => e.code);
    expect(new Set(codes).size).toBe(codes.length);
    expect(codes).toContain('ENT-001');
    expect(paths.listPaths(db)[0]?.code).toBe('PTH-001');
    const rel = exportLibrary(db).relations.map((r) => r.code);
    expect(new Set(rel).size).toBe(rel.length);
    expect(rel.every((c) => /^REL-\d{3,}$/.test(c ?? ''))).toBe(true);
  });

  it('never reuses a code after a hard delete', () => {
    const src = catalog.createSource(db, { title: 'Temporary work', authors: 'A. Author' });
    const first = (db.prepare('SELECT code FROM sources WHERE id = ?').pluck().get(src) as string);
    db.prepare('DELETE FROM sources WHERE id = ?').run(src);
    const again = catalog.createSource(db, { title: 'Temporary work two', authors: 'A. Author' });
    const second = (db.prepare('SELECT code FROM sources WHERE id = ?').pluck().get(again) as string);
    expect(Number(second.slice(4))).toBe(Number(first.slice(4)) + 1);
  });

  it('assigns the next code to new entries and never reuses one', () => {
    const max = Math.max(...getModel(db).entries.map((e) => Number(e.code.slice(4))));
    const id = assets.insertAsset(db, draft());
    const code = assets.getAsset(db, id).code;
    expect(code).toBe(`ENT-${String(max + 1).padStart(3, '0')}`);
    assets.deleteAsset(db, id);
    const again = assets.insertAsset(db, draft({ title: 'Another fresh idea' }));
    expect(assets.getAsset(db, again).code).toBe(`ENT-${String(max + 2).padStart(3, '0')}`);
  });

  it('finds an entry by typing its code', () => {
    const second = getModel(db).entries.find((e) => e.code === 'ENT-002')!;
    expect(assets.listAssets(db, { q: 'ent2' }).map((a) => a.id)).toEqual([second.id]);
    expect(assets.listAssets(db, { q: 'ENT-002' }).map((a) => a.id)).toEqual([second.id]);
  });

  it('finds nothing for an unknown permanent reference', () => {
    expect(assets.listAssets(db, { q: 'ZZ.ZZ-99' })).toEqual([]);
  });

  it('keeps codes through export and import', () => {
    const before = getModel(db).entries.map((e) => [e.id, e.code]);
    importLibrary(db, JSON.parse(JSON.stringify(exportLibrary(db))));
    expect(getModel(db).entries.map((e) => [e.id, e.code])).toEqual(before);
  });

  it('keeps framework domain names curated', () => {
    db.prepare("UPDATE domains SET name = 'Renamed' WHERE id = ?").run(DOMAIN);
    syncStarter(db, starterBundle);
    expect(catalog.listDomains(db).find((x) => x.id === DOMAIN)?.name).toBe(DOMAIN_NAME);
  });

  it('skips the starter sync while the starter content is unchanged, and runs it when it changes', () => {
    const name = () => catalog.listDomains(db).find((x) => x.id === DOMAIN)?.name;
    const rename = db.prepare("UPDATE domains SET name = 'Renamed' WHERE id = ?");
    syncStarter(db, starterBundle);
    rename.run(DOMAIN);
    syncStarter(db, starterBundle);
    expect(name()).toBe('Renamed');
    const changed = (): LibraryBundle => {
      const b = starterBundle();
      return { ...b, paths: (b.paths ?? []).map((p) => ({ ...p, summary: `${p.summary} ` })) };
    };
    syncStarter(db, changed);
    expect(name()).toBe(DOMAIN_NAME);
    // An import clears the record, so the next boot syncs again.
    rename.run(DOMAIN);
    importLibrary(db, JSON.parse(JSON.stringify(exportLibrary(db))));
    syncStarter(db, changed);
    expect(name()).toBe(DOMAIN_NAME);
  });

  it('places every starter entry exactly where the framework says', () => {
    const model = getModel(db);
    for (const d of DOMAINS)
      for (const sub of d.subdomains)
        for (const [id] of sub.entries) {
          const e = model.entries.find((x) => x.id === id)!;
          expect([e.domainId, e.subdomainId]).toEqual([d.id, sub.id]);
        }
  });
});

describe('schema upgrades', () => {
  it('completes record codes on a library that applied the early migration 3', () => {
    const old = openDatabase(':memory:');
    ensureSeeded(old, starterBundle);
    // Recreate the early state: no codes on connections or sources, and no sequence table.
    old.pragma('foreign_keys = OFF');
    for (const t of ['relations', 'sources']) {
      old.exec(`DROP TRIGGER IF EXISTS ${t}_code; DROP INDEX IF EXISTS ${t}_code; ALTER TABLE ${t} DROP COLUMN code`);
    }
    old.exec('DROP TABLE code_seq');
    old.pragma('foreign_keys = ON');
    completeRecordCodes(old);
    expect(getModel(old).relations.every((r) => /^REL-\d{3,}$/.test(r.code))).toBe(true);
    const id = catalog.createSource(old, { title: 'Upgrade check', authors: 'A. Author' });
    // Numbering continues after the starter sources.
    expect(old.prepare('SELECT code FROM sources WHERE id = ?').pluck().get(id)).toBe(`SRC-${String(starterBundle().sources.length + 1).padStart(3, '0')}`);
  });
});

describe('sub-domains', () => {
  it('places every starter entry in exactly one sub-domain of its home domain', () => {
    const m = getModel(db);
    expect(m.subdomains).toHaveLength(DOMAINS.reduce((k, d) => k + d.subdomains.length, 0));
    const byId = new Map(m.subdomains.map((x) => [x.id, x]));
    for (const e of m.entries) {
      expect(e.subdomainId, e.id).not.toBeNull();
      expect(byId.get(e.subdomainId!)?.domainId, e.id).toBe(e.domainId);
    }
    expect(m.subdomains.every((x) => /^SUB-\d{3,}$/.test(x.code))).toBe(true);
    expect(checkIntegrity(db).ok).toBe(true);
  });

  it('clears the sub-domain when an entry moves to another domain', () => {
    const other = catalog.createDomain(db, { name: 'Second domain', description: '' });
    const a = assets.getAsset(db, CONCEPT);
    assets.updateAsset(db, CONCEPT, { ...assetInputSchema.parse({ ...a, use: a.use }), domainId: other });
    expect(assets.getAsset(db, CONCEPT).subdomain).toBeNull();
    expect(checkIntegrity(db).ok).toBe(true);
  });

  it('keeps sub-domains through export and import, and syncs them into older libraries', () => {
    const before = exportLibrary(db);
    importLibrary(db, JSON.parse(JSON.stringify(before)));
    expect(exportLibrary(db)).toEqual(before);
    const old = openDatabase(':memory:');
    ensureSeeded(old, () => ({ ...starterBundle(), subdomains: [], classification: [] }));
    expect(getModel(old).subdomains).toHaveLength(0);
    syncStarter(old, starterBundle);
    expect(getModel(old).entries.every((e) => e.subdomainId)).toBe(true);
  });
});

describe('starter link retirement', () => {
  it('removes starter links the curated content dropped, but keeps edited ones', () => {
    const old = openDatabase(':memory:');
    const extra = (b: LibraryBundle, type: 'contrasts_with' | 'related_to') => ({ ...b, relations: [...b.relations, { ...b.relations[0]!, id: `${CONCEPT}--${type}--${TECHNIQUE}`, fromId: CONCEPT, toId: TECHNIQUE, type, note: 'A link the curators later dropped.' }] });
    ensureSeeded(old, () => extra(extra(starterBundle(), 'contrasts_with'), 'related_to'));
    // A person's edit stamps updated_at, which marks the link as theirs.
    old.prepare("UPDATE relations SET note = 'Edited by a person.', updated_at = '2026-06-01T00:00:00.000Z' WHERE id = ?").run(`${CONCEPT}--related_to--${TECHNIQUE}`);
    syncStarter(old, starterBundle);
    const ids = new Set(getModel(old).relations.map((r) => r.id));
    expect(ids.has(`${CONCEPT}--contrasts_with--${TECHNIQUE}`)).toBe(false);
    expect(ids.has(`${CONCEPT}--related_to--${TECHNIQUE}`)).toBe(true);
  });
});

describe('lifecycle facet', () => {
  it('gives every starter entry a lifecycle, and keeps it through export and import', () => {
    const m = getModel(db);
    expect(m.entries.every((e) => e.lifecycle.length >= 1)).toBe(true);
    expect(assets.listAssets(db, {}).find((x) => x.id === TECHNIQUE)?.lifecycle).toEqual(starterEntry(TECHNIQUE).lifecycle);
    const before = exportLibrary(db);
    importLibrary(db, JSON.parse(JSON.stringify(before)));
    expect(exportLibrary(db)).toEqual(before);
  });
});

describe('the entry-shape migration (11)', () => {
  it('carries a version 10 library into the model 1.0 shape without losing a record', () => {
    const old = new Database(':memory:');
    old.pragma('foreign_keys = ON');
    migrate(old, 10);
    const at = '2026-01-01T00:00:00.000Z';
    old.exec(`INSERT INTO domains (id, name, description, position) VALUES ('d', 'Old domain', '', 0)`);
    const asset = old.prepare(`INSERT INTO assets (id, type, title, summary, what, spot, use_it, transfer, watch_out, evidence, origin, domain_id, created_at, updated_at)
      VALUES (?, ?, ?, 'Old summary.', 'Old what.', 'Old spot.', 'Old use.', 'Old transfer.', 'Old watch.', ?, 'user', 'd', '${at}', '${at}')`);
    asset.run('a', 'pattern', 'Alpha', 'formal');
    asset.run('b', 'framework', 'Beta', 'practice');
    old.exec(`INSERT INTO asset_aliases (asset_id, alias, position) VALUES ('a', 'alpha alias', 0);
      INSERT INTO relations (id, from_id, to_id, type, basis, note, origin, created_at, updated_at) VALUES ('r', 'a', 'b', 'prerequisite_for', 'direct', 'n', 'user', '${at}', '${at}');
      INSERT INTO relations (id, from_id, to_id, type, basis, note, origin, created_at, updated_at) VALUES ('a--builds_on--b', 'a', 'b', 'builds_on', 'analogy', 'n', 'starter', '${at}', '${at}');
      INSERT INTO saved (asset_id, saved_at) VALUES ('a', '${at}');`);
    migrate(old);
    const rows = old.prepare('SELECT id, type, authority, definition, explanation, example, code FROM assets ORDER BY id').all();
    expect(rows).toEqual([
      { id: 'a', type: 'design', authority: 'standard', definition: 'Old summary.', explanation: 'Old what.', example: 'Old spot.', code: 'ENT-001' },
      { id: 'b', type: 'practice', authority: 'emerging', definition: 'Old summary.', explanation: 'Old what.', example: 'Old spot.', code: 'ENT-002' },
    ]);
    // prerequisite_for reverses into requires: b requires a. A starter link takes the starter id scheme.
    expect(old.prepare('SELECT id, from_id, to_id, type FROM relations ORDER BY id').all()).toEqual([
      { id: 'a--requires--b', from_id: 'a', to_id: 'b', type: 'requires' },
      { id: 'r', from_id: 'b', to_id: 'a', type: 'requires' },
    ]);
    expect(old.prepare('SELECT alias, type FROM asset_aliases').get()).toEqual({ alias: 'alpha alias', type: 'synonym' });
    expect(old.prepare('SELECT asset_id FROM saved').pluck().all()).toEqual(['a']);
    expect(old.prepare("SELECT name FROM sqlite_master WHERE name IN ('purposes', 'asset_domains')").all()).toEqual([]);
    expect(old.pragma('foreign_keys', { simple: true })).toBe(1);
    expect(old.pragma('foreign_key_check')).toEqual([]);
    // New entries still take the next code.
    old.prepare(`INSERT INTO assets (id, type, title, definition, explanation, use_it, example, watch_out, authority, origin, domain_id, created_at, updated_at)
      VALUES ('c', 'concept', 'Gamma', 'd', 'e', 'u', 'x', 'w', 'emerging', 'user', 'd', '${at}', '${at}')`).run();
    expect(old.prepare("SELECT code FROM assets WHERE id = 'c'").pluck().get()).toBe('ENT-003');
  });
});
