// Engine tests for permanent references and curation (retired references, entries, and domains).
// The real maps in shared/framework.ts stay empty until the hierarchy is frozen (Phase 3), so this file
// swaps in a small fixture framework: the placeholder tree plus references and retirements of its own.
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('../shared/framework.ts', async (importOriginal) => {
  const real = await importOriginal<typeof import('../shared/framework.ts')>();
  const DOMAIN_REFS: Record<string, string> = { placeholder: 'PH' };
  const SUBDOMAIN_REFS: Record<string, string> = { 'placeholder-sub': 'PS' };
  const ENTRY_REFS: Record<string, string> = { 'placeholder-concept': 'PH.PS-01', 'placeholder-technique': 'PH.PS-03' };
  return {
    ...real,
    FRAMEWORK_VERSION: 2,
    DOMAIN_REFS,
    SUBDOMAIN_REFS,
    ENTRY_REFS,
    // PH.PS-02 was merged into PH.PS-03; the dissolved sub-domain PH.OL has no successor.
    RETIRED_REFS: { 'PH.PS-02': 'PH.PS-03', 'PH.OL': null },
    RETIRED_ENTRIES: { 'old-placeholder': 'placeholder-concept', 'kept-placeholder': null },
    RETIRED_DOMAINS: { legacy: 'placeholder' },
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
const { DOMAINS, DOMAIN_REFS, ENTRY_REFS, RETIRED_ENTRIES, RETIRED_REFS, SUBDOMAIN_REFS } = await import('../shared/framework.ts');
const { treeText } = await import('../scripts/blind.ts');

const CONCEPT = 'placeholder-concept';
const TECHNIQUE = 'placeholder-technique';

let db: ReturnType<typeof openDatabase>;
beforeEach(() => {
  db = openDatabase(':memory:');
  ensureSeeded(db, starterBundle);
});

const draft = (over: Record<string, unknown> = {}) =>
  assetInputSchema.parse({ title: 'Test Concept', type: 'concept', domainId: 'placeholder', summary: 'A summary.', what: 'What it is.', spot: 'Where.', use: 'How.', transfer: 'Elsewhere.', watchOut: 'Limits.', evidence: 'practice', ...over });

describe('permanent references', () => {
  it('finds an entry by its permanent reference, in any case, and follows retired references', () => {
    expect(assets.listAssets(db, { q: 'PH.PS-01' }).map((a) => a.id)).toEqual([CONCEPT]);
    expect(assets.listAssets(db, { q: ' ph.ps-01 ' }).map((a) => a.id)).toEqual([CONCEPT]);
    expect(assets.listAssets(db, { q: 'PH.PS-1' }).map((a) => a.id)).toEqual([CONCEPT]);
    expect(assets.listAssets(db, { q: 'PH.PS-02' }).map((a) => a.id)).toEqual([TECHNIQUE]);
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
    const mine = assets.insertAsset(db, draft({ domainId: 'legacy', secondaryDomainIds: [other] }));
    assets.setSaved(db, CONCEPT, true);
    db.prepare("DELETE FROM meta WHERE key = 'framework'").run();

    syncStarter(db, starterBundle);

    // Framework domains first, then user-created ones; the retired domain is gone.
    expect(catalog.listDomains(db).map((d) => d.id)).toEqual([...DOMAINS.map((d) => d.id), other]);
    const concept = assets.getAsset(db, CONCEPT);
    expect(concept.domainId).toBe('placeholder');
    expect(concept.subdomain?.id).toBe('placeholder-sub');
    expect(concept.saved).toBe(true);
    expect(assets.getAsset(db, mine).domainId).toBe('placeholder');
    expect(assets.getAsset(db, mine).secondaryDomainIds).toEqual([other]);
    expect(getModel(db).subdomains.find((x) => x.id === 'placeholder-sub')?.code).toBe('SUB-001');
    expect(catalog.listDomains(db).map((d) => d.code)[0]).toBe('DOM-001');
    expect(checkIntegrity(db).ok).toBe(true);
  });

  it('retires curated-out starter entries once, keeping any a person has edited', () => {
    const at = '2026-01-01T00:00:00.000Z';
    assets.insertAsset(db, draft({ title: 'Old Placeholder' }), { id: 'old-placeholder', origin: 'starter', createdAt: at, updatedAt: at });
    assets.insertAsset(db, draft({ title: 'Kept Placeholder' }), { id: 'kept-placeholder', origin: 'starter', createdAt: at, updatedAt: '2026-03-01T00:00:00.000Z' });
    db.prepare("UPDATE meta SET value = '1' WHERE key = 'framework'").run();

    syncStarter(db, starterBundle);

    const live = (id: string) => db.prepare('SELECT deleted_at IS NULL FROM assets WHERE id = ?').pluck().get(id);
    expect(live('old-placeholder')).toBe(0);
    expect(live('kept-placeholder')).toBe(1);
    // Retirement happens once: a later sync leaves everything as it is.
    expect(syncStarter(db, starterBundle)).toEqual({ added: 0, refreshed: 0 });
  });
});
