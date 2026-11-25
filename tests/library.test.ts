import { beforeEach, describe, expect, it } from 'vitest';
import { completeRecordCodes, openDatabase, type DB } from '../server/db.ts';
import { checkIntegrity, ensureSeeded, exportLibrary, importLibrary, syncStarter, type LibraryBundle } from '../server/library.ts';
import { starterBundle } from '../server/content/index.ts';
import * as assets from '../server/assets.ts';
import * as relations from '../server/relations.ts';
import * as catalog from '../server/catalog.ts';
import * as paths from '../server/paths.ts';
import { getModel } from '../server/catalog.ts';
import { assetInputSchema, type AssetInput } from '../shared/schema.ts';
import { AppError } from '../server/errors.ts';
import { DOMAINS, USES } from '../shared/framework.ts';

// Engine tests, run on the placeholder content (server/content/). Fixture names, kept in one place:
const DOMAIN = 'placeholder';
const DOMAIN_NAME = 'Placeholder domain';
const CONCEPT = 'placeholder-concept'; // carries alias "stand-in idea" and the content words "lantern", "scaffold"
const TECHNIQUE = 'placeholder-technique'; // carries alias "dummy procedure"; builds on CONCEPT (analogy)
const SOURCE = 'placeholder-source';
const PATH = 'placeholder-path';
const JOB = 'placeholder-job';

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
    summary: 'A summary.',
    what: 'What it is.',
    spot: 'Where it shows up.',
    use: 'How to use it.',
    transfer: 'Elsewhere.',
    watchOut: 'Limits.',
    evidence: 'practice',
    ...over,
  });

describe('starter library', () => {
  it('seeds every starter entry across the framework domains, each typed and connected', () => {
    const report = checkIntegrity(db);
    expect(report.problems).toEqual([]);
    expect(report.stats.assets).toBe(starterBundle().assets.length);
    const domains = catalog.listDomains(db);
    expect(domains).toHaveLength(DOMAINS.length);
    for (const d of domains) expect(d.assetCount).toBeGreaterThanOrEqual(1);
    // A balanced map: no domain more than 25% larger than the smallest (L2).
    const homes = domains.map((d) => d.homeCount);
    expect(Math.max(...homes) / Math.min(...homes)).toBeLessThanOrEqual(1.25);
    const unlinked = db
      .prepare('SELECT id FROM assets a WHERE NOT EXISTS (SELECT 1 FROM relations r WHERE r.from_id = a.id OR r.to_id = a.id)')
      .pluck()
      .all();
    expect(unlinked).toEqual([]);
  });

  it('cites a source for every asset that makes research claims', () => {
    const unsourced = db
      .prepare(
        `SELECT id FROM assets a WHERE evidence IN ('established','mixed')
           AND NOT EXISTS (SELECT 1 FROM asset_sources s WHERE s.asset_id = a.id)`,
      )
      .pluck()
      .all();
    expect(unsourced).toEqual([]);
  });

  it('every source is cited and has no invented URL', () => {
    for (const s of catalog.listSources(db)) {
      expect(s.usageCount, s.id).toBeGreaterThan(0);
      expect(s.url).toBeUndefined();
    }
  });

  it('preserves the analogy distinction', () => {
    const link = assets.getAsset(db, CONCEPT).related.find((r) => r.asset.id === TECHNIQUE);
    expect(link?.basis).toBe('analogy');
  });

  it('uses no em dashes in starter content', () => {
    const offenders = JSON.stringify(starterBundle()).match(/.{0,30}—.{0,30}/g);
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
    expect(ids('Placeholder Technique')[0]).toBe(TECHNIQUE);
    expect(ids('placeholder concept')[0]).toBe(CONCEPT);
  });

  it('matches aliases and explains why', () => {
    const [hit] = assets.listAssets(db, { q: 'dummy procedure' });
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
    expect(ids('placehol')).toContain(CONCEPT);
    expect(ids('scaffolds')).toContain(CONCEPT);
  });

  it('finds content matches with an excerpt', () => {
    const hit = assets.listAssets(db, { q: 'lantern' }).find((r) => r.id === CONCEPT);
    expect(hit).toBeDefined();
    expect(hit?.match?.field).toBe('content');
    expect(hit?.match?.excerpt?.toLowerCase()).toContain('\u0002lantern\u0003');
  });

  it('is safe against FTS syntax in user input', () => {
    for (const q of ['"', 'AND OR NOT', 'a*b', 'NEAR(x y)', '(', '-', ':', "'; DROP TABLE assets; --"]) {
      expect(() => assets.listAssets(db, { q })).not.toThrow();
    }
  });

  it('combines filters with search', () => {
    const r = assets.listAssets(db, { q: 'placeholder', type: 'technique' });
    expect(r.length).toBeGreaterThan(0);
    expect(r.every((x) => x.type === 'technique')).toBe(true);
    // A domain filter also finds entries that list the domain as secondary.
    const second = catalog.createDomain(db, { name: 'Second domain', description: '' });
    const id = assets.insertAsset(db, draft({ secondaryDomainIds: [second] }));
    expect(assets.listAssets(db, { domain: second }).some((x) => x.id === id)).toBe(true);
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
    expect(() => assets.insertAsset(db, draft({ title: 'placeholder concept' }))).toThrow(/already exists/);
    expect(() => assets.insertAsset(db, draft({ domainId: 'nope' }))).toThrow(/Unknown domain/);
    expect(() => assets.insertAsset(db, draft({ sources: [{ sourceId: 'nope' }] }))).toThrow(/Unknown source/);
    expect(() => assetInputSchema.parse({ ...draft(), secondaryDomainIds: [DOMAIN] })).toThrow();
  });

  it('soft-deletes from every view while keeping links for an exact undo', () => {
    const links = db.prepare('SELECT count(*) FROM relations WHERE from_id = ? OR to_id = ?').pluck();
    const kept = links.get(TECHNIQUE, TECHNIQUE);
    assets.deleteAsset(db, TECHNIQUE);
    expect(assets.listAssets(db, { q: 'placeholder technique' }).map((r) => r.id)).not.toContain(TECHNIQUE);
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
    expect(out?.label).toBe('Builds on');
    expect(back?.label).toBe('Foundation for');
    const r = relations.createRelation(db, { basis: 'direct', note: 'x', fromId: TECHNIQUE, toId: CONCEPT, type: 'applies_to' });
    expect(assets.getAsset(db, TECHNIQUE).related.find((x) => x.relationId === r.id)?.label).toBe('Applies to');
    expect(assets.getAsset(db, CONCEPT).related.find((x) => x.relationId === r.id)?.label).toBe('Applied by');
  });

  it('rejects self-links, duplicates, and reversed symmetric duplicates', () => {
    const base = { basis: 'direct' as const, note: 'x' };
    relations.createRelation(db, { ...base, fromId: TECHNIQUE, toId: CONCEPT, type: 'similar_mechanism' });
    expect(() => relations.createRelation(db, { ...base, fromId: CONCEPT, toId: CONCEPT, type: 'builds_on' })).toThrow();
    expect(() => relations.createRelation(db, { ...base, fromId: TECHNIQUE, toId: CONCEPT, type: 'similar_mechanism' })).toThrow(/already linked/);
    expect(() => relations.createRelation(db, { ...base, fromId: CONCEPT, toId: TECHNIQUE, type: 'similar_mechanism' })).toThrow(/already linked/);
    expect(() => relations.createRelation(db, { ...base, fromId: TECHNIQUE, toId: CONCEPT, type: 'builds_on' })).toThrow(/already linked/);
    const r = relations.createRelation(db, { ...base, fromId: CONCEPT, toId: TECHNIQUE, type: 'prerequisite_for' });
    expect(assets.getAsset(db, TECHNIQUE).related.find((x) => x.relationId === r.id)?.label).toBe('Requires');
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
      assets: b.assets.filter((a) => !gone.has(a.id as string)).map((a) => ({ ...a, summary: 'Old summary.' })),
      relations: b.relations.filter((r) => !gone.has(r.fromId) && !gone.has(r.toId)),
      paths: [], // older libraries predate learning paths
    };
  };

  it('adds new items and refreshes untouched ones', () => {
    const old = openDatabase(':memory:');
    ensureSeeded(old, olderBundle([TECHNIQUE]));
    const r = syncStarter(old, starterBundle);
    expect(r.added).toBeGreaterThan(0);
    expect(assets.getAsset(old, TECHNIQUE).title).toBe('Placeholder Technique');
    expect(assets.getAsset(old, CONCEPT).summary).not.toBe('Old summary.');
    expect(assets.getAsset(old, CONCEPT).updatedAt).toBe(assets.getAsset(old, CONCEPT).createdAt);
    expect(checkIntegrity(old).ok).toBe(true);
    expect(syncStarter(old, starterBundle)).toEqual({ added: 0, refreshed: 0 });
  });

  it('preserves a person’s edits and deletions', () => {
    const old = openDatabase(':memory:');
    ensureSeeded(old, olderBundle([]));
    const edited = assets.getAsset(old, CONCEPT);
    assets.updateAsset(old, CONCEPT, { ...assetInputSchema.parse(edited), summary: 'My own summary.' });
    assets.deleteAsset(old, TECHNIQUE);

    syncStarter(old, starterBundle);
    expect(assets.getAsset(old, CONCEPT).summary).toBe('My own summary.');
    expect(() => assets.getAsset(old, TECHNIQUE)).toThrow();
    expect(checkIntegrity(old).ok).toBe(true);
    // A second sync has nothing left to do.
    expect(syncStarter(old, starterBundle)).toEqual({ added: 0, refreshed: 0 });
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
    expect(paths.getPath(db, PATH).steps[0]?.asset.id).toBe(CONCEPT);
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
      return { ...b, purposes: b.purposes?.map((p) => ({ ...p, question: `${p.question} ` })) };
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
    const extra = (b: LibraryBundle, type: 'contrasts_with' | 'similar_mechanism') => ({ ...b, relations: [...b.relations, { ...b.relations[0]!, id: `${CONCEPT}--${type}--${TECHNIQUE}`, fromId: CONCEPT, toId: TECHNIQUE, type, note: 'A link the curators later dropped.' }] });
    ensureSeeded(old, () => extra(extra(starterBundle(), 'contrasts_with'), 'similar_mechanism'));
    // A person's edit stamps updated_at, which marks the link as theirs.
    old.prepare("UPDATE relations SET note = 'Edited by a person.', updated_at = '2026-06-01T00:00:00.000Z' WHERE id = ?").run(`${CONCEPT}--similar_mechanism--${TECHNIQUE}`);
    syncStarter(old, starterBundle);
    const ids = new Set(getModel(old).relations.map((r) => r.id));
    expect(ids.has(`${CONCEPT}--contrasts_with--${TECHNIQUE}`)).toBe(false);
    expect(ids.has(`${CONCEPT}--similar_mechanism--${TECHNIQUE}`)).toBe(true);
  });
});

describe('purposes', () => {
  it('gives every starter entry one purpose, and keeps them through export, import, and sync', () => {
    const m = getModel(db);
    expect(m.purposes.length).toBeGreaterThanOrEqual(1);
    expect(m.entries.every((e) => e.purposeId && m.purposes.some((p) => p.id === e.purposeId))).toBe(true);
    expect(m.purposes.every((p) => /^PUR-\d{3,}$/.test(p.code))).toBe(true);
    expect(assets.getAsset(db, TECHNIQUE).purpose?.id).toBe(JOB);
    const before = exportLibrary(db);
    importLibrary(db, JSON.parse(JSON.stringify(before)));
    expect(exportLibrary(db)).toEqual(before);
    const old = openDatabase(':memory:');
    ensureSeeded(old, () => ({ ...starterBundle(), purposes: [], purposeOf: [] }));
    syncStarter(old, starterBundle);
    expect(getModel(old).entries.every((e) => e.purposeId)).toBe(true);
  });

  it('groups every starter purpose under exactly one human need', () => {
    const grouped = USES.flatMap((u) => u.purposes);
    expect(new Set(grouped).size).toBe(grouped.length);
    expect([...grouped].sort()).toEqual(getModel(db).purposes.map((p) => p.id).sort());
  });
});
