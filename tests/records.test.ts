// Phase 5 plumbing: persistent identifiers and references on the REAL maps (MODEL.md §6, STANDARD.md C1), the mint
// helper, the per-domain content layout, and the records (docs/records/). Each check also proves it fails when broken.
import { describe, expect, it } from 'vitest';
import { expectedLedger, identifierMaps, measureIdentifiers, measureRecords, recordProblems, ruleIds, tableRows, type LedgerRow } from '../scripts/metrics.ts';
import { mint, move, subRef } from '../scripts/mint.ts';
import { DOMAIN_CONTENT } from '../server/content/entries/index.ts';
import { starterBundle } from '../server/content/index.ts';
import { DOMAINS, PLACEMENT } from '../shared/framework.ts';
import { identifierProblems, isPlaceholder, nextPid, nextRef, type IdentifierMaps } from '../shared/identifiers.ts';

const STANDARD = '| E1 | gate |\n| R7 | rule |\n**S3.** sources';
const rules = ruleIds(STANDARD);
const HEAD_F = '| ID | Date | Source | Ref | Rule | Severity | Finding | Evidence | Action | Status |\n|---|---|---|---|---|---|---|---|---|---|\n';
const HEAD_L = '| Ref | ID | Entry | Kind | Authority | Value | Reviewed | Verdict | Findings |\n|---|---|---|---|---|---|---|---|---|\n';
const finding = (n: number, severity = 'minor', status = 'verified', rule = 'E1') => `| F-${String(n).padStart(3, '0')} | 2026-11-25 | ENTITIES 2026-11-25 verify | GV.SM-01 | ${rule} | ${severity} | Text | Field | Edit | ${status} |\n`;
const row: LedgerRow = { ref: 'GV.SM-01', pid: 'DRM-0001', title: 'data governance', kind: 'practice', authority: 'standard', reviewed: '2026-11-25' };
const line = (r: LedgerRow, value = '13 (3 3 3 2 2)', verdict = 'pass', findings = '') => `| ${r.ref} | ${r.pid} | ${r.title} | ${r.kind} | ${r.authority} | ${value} | ${r.reviewed} | ${verdict} | ${findings} |\n`;

describe('identifiers on the real maps', () => {
  it('passes C1c: every real entry has a persistent identifier and a reference matching its placement, none reused', () => {
    const m = measureIdentifiers();
    expect(m.pass, m.detail).toBe(true);
  });

  it('gives placeholders no identifiers, and every real placed entry both', () => {
    const maps = identifierMaps();
    expect(Object.keys(maps.pids).filter(isPlaceholder)).toEqual([]);
    expect(Object.keys(maps.refs).filter(isPlaceholder)).toEqual([]);
    for (const e of maps.entries) {
      expect(maps.pids[e.id]).toMatch(/^DRM-\d{4}$/);
      expect(maps.refs[e.id]?.startsWith(`${e.sub}-`)).toBe(true);
    }
  });

  it('lists each sub-domain in reference order: published entries 01 to N, then drafts, which take the next number when published', () => {
    const maps = identifierMaps();
    for (const d of DOMAINS)
      for (const s of d.subdomains) {
        const refs = s.entries.filter(([id]) => !isPlaceholder(id)).map(([id]) => maps.refs[id]);
        const live = refs.filter(Boolean);
        expect(refs.slice(live.length).every((r) => !r), `${d.code}.${s.code}: a draft sits before a published entry`).toBe(true);
        expect(live, `${d.code}.${s.code}`).toEqual(live.map((_, i) => `${d.code}.${s.code}-${String(i + 1).padStart(2, '0')}`));
      }
  });
});

describe('identifier rules', () => {
  const ok = (): IdentifierMaps => ({
    entries: [
      { id: 'a', sub: 'GV.SM' },
      { id: 'b', sub: 'GV.SM' },
      { id: 'c', sub: 'DQ.DM' },
    ],
    pids: { a: 'DRM-0001', b: 'DRM-0002', c: 'DRM-0004' },
    retiredIds: { 'DRM-0003': 'DRM-0001' },
    refs: { a: 'GV.SM-01', b: 'GV.SM-03', c: 'DQ.DM-01' },
    retiredRefs: { 'GV.SM-02': 'GV.SM-01', 'GV.OL': null },
  });

  it('accepts well-formed maps with retirements', () => {
    expect(identifierProblems(ok())).toEqual([]);
  });

  it.each<[string, (m: IdentifierMaps) => void]>([
    ['a bad format', (m) => (m.pids.a = 'DRM-1')],
    ['a duplicate identifier', (m) => (m.pids.b = 'DRM-0001')],
    ['a gap in the sequence', (m) => (m.pids.c = 'DRM-0005')],
    ['minting order broken', (m) => (m.pids = { b: 'DRM-0002', a: 'DRM-0001', c: 'DRM-0004' })],
    ['a reissued identifier', (m) => (m.retiredIds = { 'DRM-0003': null, 'DRM-0004': null })],
    ['a retired identifier pointing nowhere', (m) => (m.retiredIds = { 'DRM-0003': 'DRM-0009' })],
    ['a reference outside its placement', (m) => (m.refs.c = 'GV.SM-04')],
    ['a duplicate reference', (m) => (m.refs.b = 'GV.SM-01')],
    ['a reissued reference', (m) => (m.retiredRefs['GV.SM-03'] = null)],
    ['a gap in a sub-domain', (m) => (m.refs.b = 'GV.SM-04')],
    ['an entry without identifiers', (m) => delete m.refs.c],
    ['an identifier for no live entry', (m) => (m.entries = m.entries.slice(0, 2))],
    ['a placeholder with an identifier', (m) => (m.entries.push({ id: 'placeholder-x', sub: 'GV.SM' }), (m.pids['placeholder-x'] = 'DRM-0005'), (m.refs['placeholder-x'] = 'GV.SM-04'))],
  ])('fails on %s', (_, breakIt) => {
    const m = ok();
    breakIt(m);
    expect(identifierProblems(m)).not.toEqual([]);
  });

  it('mints past every identifier ever issued, live or retired', () => {
    const m = ok();
    expect(nextPid(m.pids, m.retiredIds)).toBe('DRM-0005');
    expect(nextPid({}, {})).toBe('DRM-0001');
    expect(nextRef('GV.SM', m.refs, m.retiredRefs)).toBe('GV.SM-04');
    expect(nextRef('ST.EX', m.refs, m.retiredRefs)).toBe('ST.EX-01');
  });
});

describe('the mint helper', () => {
  const maps = { pids: { a: 'DRM-0001' }, retiredIds: { 'DRM-0002': null }, refs: { a: 'GV.SM-01' }, retiredRefs: { 'GV.SM-02': null }, retiredEntries: { gone: null } };

  it('numbers a batch in order of admission, continuing every sequence', () => {
    expect(mint('GV.SM', ['b', 'c'], maps)).toEqual([
      { slug: 'b', pid: 'DRM-0003', ref: 'GV.SM-03' },
      { slug: 'c', pid: 'DRM-0004', ref: 'GV.SM-04' },
    ]);
    expect(mint('strategy-maturity', ['b'], maps)[0]?.ref).toBe('GV.SM-03');
  });

  it('refuses unknown sub-domains, bad or reused slugs, and placeholders', () => {
    expect(() => mint('ZZ.ZZ', ['b'], maps)).toThrow(/Unknown sub-domain/);
    expect(() => mint('GV.SM', ['a'], maps)).toThrow(/already has identifiers/);
    expect(() => mint('GV.SM', ['gone'], maps)).toThrow(/retired/);
    expect(() => mint('GV.SM', ['b'], maps, new Set(['b']))).toThrow(/draft held from release/);
    expect(() => mint('GV.SM', ['Bad Slug'], maps)).toThrow(/not a slug/);
    expect(() => mint('GV.SM', ['placeholder-x'], maps)).toThrow(/placeholder/);
  });

  it('moves an entry to a new reference and retires the old one, keeping its identifier', () => {
    const to = subRef('DQ.DM')!;
    expect(move(to, 'a', maps)).toEqual({ slug: 'a', from: 'GV.SM-01', ref: `${to}-01` });
    expect(() => move('GV.SM', 'a', maps)).toThrow(/already lives/);
  });
});

describe('content layout', () => {
  it('keeps each domain file to its own entries and their side-A relations', () => {
    const ids = new Set(starterBundle().assets.map((a) => a.id));
    for (const c of DOMAIN_CONTENT) {
      for (const e of c.entries) expect(PLACEMENT.get(e.id)?.domainId, e.id).toBe(c.domainId);
      for (const [from, , to] of c.relations) {
        expect(c.entries.some((e) => e.id === from), `${from} is side A in ${c.domainId}`).toBe(true);
        expect(ids.has(to), `${to} exists`).toBe(true);
      }
    }
    expect(new Set(DOMAIN_CONTENT.map((c) => c.domainId)).size).toBe(DOMAIN_CONTENT.length);
  });

  it('places only entries that exist', () => {
    const ids = new Set(starterBundle().assets.map((a) => a.id));
    expect([...PLACEMENT.keys()].filter((id) => !ids.has(id))).toEqual([]);
  });
});

describe('the records', () => {
  it('passes C2: one ledger row per live real entry, in framework order, and a well-formed findings register', () => {
    const m = measureRecords();
    expect(m.pass, m.detail).toBe(true);
    expect(expectedLedger().length).toBe(identifierMaps().entries.length);
  });

  it('reads table bodies, skipping headers and separators', () => {
    expect(tableRows(`text\n${HEAD_L}${line(row)}\nmore`)).toEqual([[row.ref, row.pid, row.title, row.kind, row.authority, '13 (3 3 3 2 2)', row.reviewed, 'pass', '']]);
  });

  it('accepts a ledger in step with the content', () => {
    expect(recordProblems(HEAD_L + line(row, '13 (3 3 3 2 2)', 'notes', 'F-001'), HEAD_F + finding(1, 'minor', 'open'), [row], rules)).toEqual([]);
  });

  it.each<[string, string, string, LedgerRow[]]>([
    ['a missing row', HEAD_L, HEAD_F, [row]],
    ['an extra row', HEAD_L + line(row), HEAD_F, []],
    ['a row out of step with the content', HEAD_L + line({ ...row, authority: 'emerging' }), HEAD_F, [row]],
    ['rows out of framework order', HEAD_L + line({ ...row, ref: 'GV.SM-02', pid: 'DRM-0002' }) + line(row), HEAD_F, [row, { ...row, ref: 'GV.SM-02', pid: 'DRM-0002' }]],
    ['a value that does not add up', HEAD_L + line(row, '14 (3 3 3 2 2)'), HEAD_F, [row]],
    ['a value below admission', HEAD_L + line(row, '9 (2 2 2 2 1)'), HEAD_F, [row]],
    ['an unknown verdict', HEAD_L + line(row, undefined, 'ok'), HEAD_F, [row]],
    ['a finding that does not exist', HEAD_L + line(row, undefined, 'pass', 'F-009'), HEAD_F, [row]],
    ['pass with a finding still open', HEAD_L + line(row, undefined, 'pass', 'F-001'), HEAD_F + finding(1, 'minor', 'open'), [row]],
    ['a live entry with an open major finding', HEAD_L + line(row, undefined, 'notes', 'F-001'), HEAD_F + finding(1, 'major', 'accepted'), [row]],
    ['findings out of sequence', HEAD_L, HEAD_F + finding(2), []],
    ['a finding citing an unknown rule', HEAD_L, HEAD_F + finding(1, 'minor', 'open', 'X9'), []],
    ['a finding with an unknown severity', HEAD_L, HEAD_F + finding(1, 'Major'), []],
    ['a finding with an unknown status', HEAD_L, HEAD_F + finding(1, 'minor', 'done'), []],
  ])('fails on %s', (_, ledger, findings, expected) => {
    expect(recordProblems(ledger, findings, expected, rules)).not.toEqual([]);
  });

  it('takes rule IDs from STANDARD.md, plus Value and Process', () => {
    expect([...rules].sort()).toEqual(['E1', 'Process', 'R7', 'S3', 'Value']);
  });
});
