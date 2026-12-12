// Engine tests for permanent references and curation (retired references, entries, and domains).
// The frozen hierarchy gives real domain and sub-domain references. Entry references are NOT minted yet: they are
// issued after independent review (prompts/ENTITIES.md), so this file mints fixture ones for the real entries, numbered
// in placement order within each sub-domain. The real maps are gate C1c's (tests/records.test.ts), which fails until
// minting.
import { beforeEach, describe, expect, it, vi } from 'vitest';

// Fixtures: real starter entries, and the fixture references the mock below gives them.
const F = vi.hoisted(() => ({
  CONCEPT: 'data-quality', // first in DQ.DM
  CONCEPT_REF: 'DQ.DM-01',
  TECHNIQUE: 'data-quality-assessment', // second in DQ.PA
  TECHNIQUE_REF: 'DQ.PA-02',
  MOVED_REF: 'DQ.DM-99', // a fixture retirement: an entry that moved from DQ.DM to DQ.PA (a code past any live DQ.DM entry)
}));

vi.mock('../shared/framework.ts', async (importOriginal) => {
  const real = await importOriginal<typeof import('../shared/framework.ts')>();
  const { DOMAINS, DOMAIN_REFS, SUBDOMAIN_REFS } = real;
  const ENTRY_REFS: Record<string, string> = Object.fromEntries(
    DOMAINS.flatMap((d) => d.subdomains.flatMap((s) => s.entries.map(([id], i) => [id, `${DOMAIN_REFS[d.id]}.${SUBDOMAIN_REFS[s.id]}-${String(i + 1).padStart(2, '0')}`]))),
  );
  return {
    ...real,
    ENTRY_REFS,
    // The moved entry's old reference resolves to its new one; the dissolved sub-domain GV.OL has no successor.
    RETIRED_REFS: { [F.MOVED_REF]: F.TECHNIQUE_REF, 'GV.OL': null },
    RETIRED_ENTRIES: { 'retired-starter': F.CONCEPT, 'edited-starter': null },
    RETIRED_DOMAINS: { legacy: 'governance' },
    refOf(kind: 'domain' | 'sub' | 'entry', id: string, domainId?: string) {
      if (kind === 'entry') return ENTRY_REFS[id];
      if (kind === 'domain') return DOMAIN_REFS[id];
      const d = domainId ? DOMAIN_REFS[domainId] : undefined;
      return d && SUBDOMAIN_REFS[id] ? `${d}.${SUBDOMAIN_REFS[id]}` : undefined;
    },
  };
});

const { openDatabase } = await import('../server/db.ts');
const { checkIntegrity, ensureSeeded, syncStarter } = await import('../server/library.ts');
const { starterBundle } = await import('../server/content/index.ts');
const assets = await import('../server/assets.ts');
const catalog = await import('../server/catalog.ts');
const { getModel } = catalog;
const { assetInputSchema } = await import('../shared/schema.ts');
const { DOMAINS, DOMAIN_REFS, ENTRY_REFS, PLACEMENT, RETIRED_ENTRIES, RETIRED_REFS, SUBDOMAIN_REFS } = await import('../shared/framework.ts');
const { treeText } = await import('../scripts/blind.ts');

const { CONCEPT, CONCEPT_REF, TECHNIQUE, TECHNIQUE_REF, MOVED_REF } = F;

let db: ReturnType<typeof openDatabase>;
beforeEach(() => {
  db = openDatabase(':memory:');
  ensureSeeded(db, starterBundle);
});

const draft = (over: Record<string, unknown> = {}) =>
  assetInputSchema.parse({
    title: 'Test Concept',
    type: 'concept',
    domainId: 'governance',
    definition: 'Stand-in idea used only by this suite.',
    explanation: 'What it is.',
    use: 'How.',
    example: 'One case.',
    watchOut: 'Limits.',
    authority: 'emerging',
    roles: [{ role: 'data-steward', level: 'core' }],
    lifecycle: ['use'],
    ...over,
  });

describe('permanent references', () => {
  it('finds an entry by its permanent reference, in any case, and follows retired references', () => {
    expect(ENTRY_REFS[CONCEPT]).toBe(CONCEPT_REF);
    expect(ENTRY_REFS[TECHNIQUE]).toBe(TECHNIQUE_REF);
    expect(assets.listAssets(db, { q: CONCEPT_REF }).map((a) => a.id)).toEqual([CONCEPT]);
    expect(assets.listAssets(db, { q: ` ${CONCEPT_REF.toLowerCase()} ` }).map((a) => a.id)).toEqual([CONCEPT]);
    expect(assets.listAssets(db, { q: CONCEPT_REF.replace(/-0(\d)$/, '-$1') }).map((a) => a.id)).toEqual([CONCEPT]);
    expect(assets.listAssets(db, { q: MOVED_REF }).map((a) => a.id)).toEqual([TECHNIQUE]);
    expect(assets.listAssets(db, { q: 'ZZ.ZZ-99' })).toEqual([]);
  });

  it('gives every entry one permanent, unique reference that matches where it lives', () => {
    const refs = Object.values(ENTRY_REFS);
    expect(new Set(refs).size).toBe(refs.length);
    for (const d of DOMAINS)
      for (const s of d.subdomains)
        for (const [id] of s.entries) expect(ENTRY_REFS[id]).toMatch(new RegExp(`^${DOMAIN_REFS[d.id]}\\.${SUBDOMAIN_REFS[s.id]}-\\d{2}$`));
    expect(Object.keys(ENTRY_REFS).filter((id) => id in RETIRED_ENTRIES)).toEqual([]);
    const subRefs = DOMAINS.flatMap((d) => d.subdomains.map((s) => `${DOMAIN_REFS[d.id]}.${SUBDOMAIN_REFS[s.id]}`));
    expect(new Set(subRefs).size).toBe(subRefs.length);
  });

  it('never reissues a retired reference, and resolves each to a live successor', () => {
    const live = new Set([...Object.values(ENTRY_REFS), ...DOMAINS.flatMap((d) => d.subdomains.map((s) => `${DOMAIN_REFS[d.id]}.${SUBDOMAIN_REFS[s.id]}`))]);
    for (const [old, next] of Object.entries(RETIRED_REFS)) {
      expect(live.has(old)).toBe(false);
      if (next !== null) expect(live.has(next)).toBe(true);
    }
  });

  it('gives the blind review the tree of questions without any entries', () => {
    expect(treeText().split('\n').filter((l) => /^ {2}[A-Z]{2}\.[A-Z]{2} /.test(l))).toHaveLength(DOMAINS.reduce((k, d) => k + d.subdomains.length, 0));
    expect(treeText()).not.toMatch(/-\d{2}\b/);
  });
});

describe('curation', () => {
  it('moves a library built on retired domains onto the framework, keeping personal state', () => {
    // Recreate the pre-framework shape: a retired domain holding a starter entry and a user entry.
    db.prepare("INSERT INTO domains (id, name, description, position) VALUES ('legacy', 'Legacy', 'old', 99)").run();
    db.prepare("INSERT INTO subdomains (id, domain_id, name, position) VALUES ('legacy-sub', 'legacy', 'Old group', 0)").run();
    db.prepare("UPDATE assets SET domain_id = 'legacy', subdomain_id = 'legacy-sub' WHERE id = ?").run(CONCEPT);
    const other = catalog.createDomain(db, { name: 'Personal domain', description: '' });
    const mine = assets.insertAsset(db, draft({ domainId: 'legacy' }));
    assets.setSaved(db, CONCEPT, true);
    db.prepare("DELETE FROM meta WHERE key = 'framework'").run();

    syncStarter(db, starterBundle);

    // Framework domains first, then user-created ones; the retired domain is gone.
    expect(catalog.listDomains(db).map((d) => d.id)).toEqual([...DOMAINS.map((d) => d.id), other]);
    // A starter entry returns to its framework home; a person's entry follows the retired domain's successor.
    const concept = assets.getAsset(db, CONCEPT);
    expect(concept.domainId).toBe(PLACEMENT.get(CONCEPT)?.domainId);
    expect(concept.subdomain?.id).toBe(PLACEMENT.get(CONCEPT)?.subdomainId);
    expect(concept.saved).toBe(true);
    expect(assets.getAsset(db, mine).domainId).toBe('governance');
    expect(getModel(db).subdomains.find((x) => x.id === DOMAINS[0]!.subdomains[0]!.id)?.code).toBe('SUB-001');
    expect(catalog.listDomains(db).map((d) => d.code)[0]).toBe('DOM-001');
    expect(checkIntegrity(db).ok).toBe(true);
  });

  it('retires curated-out starter entries once, keeping any a person has edited', () => {
    const at = '2026-01-01T00:00:00.000Z';
    assets.insertAsset(db, draft({ title: 'Retired Starter' }), { id: 'retired-starter', origin: 'starter', createdAt: at, updatedAt: at });
    assets.insertAsset(db, draft({ title: 'Edited Starter' }), { id: 'edited-starter', origin: 'starter', createdAt: at, updatedAt: '2026-03-01T00:00:00.000Z' });
    db.prepare("UPDATE meta SET value = '1' WHERE key = 'framework'").run();

    syncStarter(db, starterBundle);

    const live = (id: string) => db.prepare('SELECT deleted_at IS NULL FROM assets WHERE id = ?').pluck().get(id);
    expect(live('retired-starter')).toBe(0);
    expect(live('edited-starter')).toBe(1);
    // Retirement happens once: a later sync leaves everything as it is.
    expect(syncStarter(db, starterBundle)).toEqual({ added: 0, refreshed: 0 });
  });
});
