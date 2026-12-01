// Enforces the model gates of docs/STANDARD.md (M3, M4, M10, C1) on the decided hierarchy, and proves
// each gate fails when its rule is broken, so a passing run means something.
import { describe, expect, it } from 'vitest';
import { HIERARCHY, type HierarchyDomain } from '../shared/framework.ts';
import { measureModel } from '../scripts/metrics.ts';
import { hierarchyText } from '../scripts/blind.ts';

const gate = (h: readonly HierarchyDomain[], id: string) => measureModel(h).metrics.find((m) => m.id === id)!;
const clone = () => structuredClone(HIERARCHY) as HierarchyDomain[];

describe('the hierarchy', () => {
  it.each(['M3', 'M4a', 'M4b', 'M10', 'C1a', 'C1b'])('passes gate %s', (id) => {
    const m = gate(HIERARCHY, id);
    expect(m.pass, `${m.id} ${m.name}: ${m.value} (needs ${m.threshold}) ${m.detail ?? ''}`).toBe(true);
  });

  it('fails M3 when a node loses its boundary note', () => {
    const h = clone();
    h[0]!.subdomains[0]!.boundary = '';
    expect(gate(h, 'M3').pass).toBe(false);
  });

  it('fails M4 when a domain has too few sub-domains', () => {
    const h = clone();
    h[0]!.subdomains = h[0]!.subdomains.slice(0, 2);
    expect(gate(h, 'M4b').pass).toBe(false);
  });

  it('fails M10 when a mapping has no match type', () => {
    const h = clone();
    (h[0]!.mappings[0] as unknown as string[])[2] = 'similar';
    expect(gate(h, 'M10').pass).toBe(false);
  });

  it('fails C1 on a duplicate code or a boundary that names a missing node', () => {
    const dup = clone();
    dup[1]!.code = dup[0]!.code;
    expect(gate(dup, 'C1a').pass).toBe(false);
    const dangling = clone();
    dangling[0]!.boundary = `See ${dangling[1]!.code}.ZZ.`;
    expect(gate(dangling, 'C1b').pass).toBe(false);
  });

  it('names domains and sub-domains for subjects, never job titles (MODEL.md §2.1)', () => {
    const names = HIERARCHY.flatMap((d) => [d.name, ...d.subdomains.map((s) => s.name)]);
    expect(names.filter((n) => /\b(engineer|engineering|analyst|scientist|steward|architect|administrator)s?\b/i.test(n))).toEqual([]);
  });

  it('keeps names brief enough to read in one glance (MODEL.md §2.3)', () => {
    const words = (n: string) => n.split(/\s+/).length;
    // Domains: one to three words; sub-domains: one to three words and at most 20 characters, so /index never truncates.
    expect(HIERARCHY.filter((d) => words(d.name) > 3).map((d) => d.name)).toEqual([]);
    const long = HIERARCHY.flatMap((d) => d.subdomains).filter((s) => words(s.name) > 3 || s.name.length > 20);
    expect(long.map((s) => s.name)).toEqual([]);
    // Siblings never repeat their parent's name, so each label adds information.
    const echo = HIERARCHY.flatMap((d) => d.subdomains.filter((s) => s.name.toLowerCase() === d.name.toLowerCase()).map((s) => s.name));
    expect(echo).toEqual([]);
  });

  it('gives a blind placer questions and boundaries only, never scope or mappings', () => {
    const text = hierarchyText();
    for (const d of HIERARCHY) {
      expect(text).toContain(d.question);
      for (const s of d.subdomains) expect(text).toContain(`${d.code}.${s.code} ${s.name}: ${s.question}`);
    }
    const mapped = HIERARCHY.flatMap((d) => [...d.mappings, ...d.subdomains.flatMap((s) => s.mappings)]).map(([, category]) => category).filter((c) => c.split(' ').length >= 3); // single words like "serving" occur naturally
    expect(mapped.filter((c) => text.includes(c))).toEqual([]);
  });
});
