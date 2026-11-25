// Enforces the entry gates of docs/STANDARD.md §7 on the starter content, and proves each gate fails when its
// rule is broken, so a passing run means something. Model gates live in tests/model.test.ts.
import { describe, expect, it } from 'vitest';
import { findCycle, genusOf, measure, type Content } from '../scripts/metrics.ts';
import { starterBundle } from '../server/content/index.ts';
import { DOMAINS, PLACEMENT } from '../shared/framework.ts';

const base = (): Content & Required<Pick<Content, 'sources'>> => ({
  entries: structuredClone(starterBundle().assets) as unknown as Content['entries'],
  relations: structuredClone(starterBundle().relations) as Content['relations'],
  sources: structuredClone(starterBundle().sources),
});
const gate = (content: Content, id: string) => measure(content).metrics.find((m) => m.id === id)!;

describe('the standard', () => {
  const { metrics } = measure();

  it('measures every gate STANDARD.md §7 names for entries', () => {
    expect(metrics.filter((m) => m.gate).map((m) => m.id)).toEqual(['E4', 'E8', 'E14', 'R2', 'R3', 'R4', 'R5', 'R6', 'R7', 'E15', 'S3', 'M4c', 'C1c', 'C2']);
  });

  it.each(metrics.filter((m) => m.gate).map((m) => m.id))('passes gate %s', (id) => {
    const m = metrics.find((x) => x.id === id)!;
    expect(m.pass, `${m.id} ${m.name}: ${m.value} (needs ${m.threshold}) ${m.detail ?? ''}`).toBe(true);
  });

  it('fails E4 on an unsourced entry, and E8 on an alias owned twice', () => {
    const c = base();
    c.entries[0]!.sources = [];
    expect(gate(c, 'E4').pass).toBe(false);
    const d = base();
    d.entries[1]!.aliases = [{ term: 'Stand-in idea', type: 'synonym' }];
    expect(gate(d, 'E8').pass).toBe(false);
  });

  it('fails E14 outside the facet limits', () => {
    const c = base();
    c.entries[0]!.lifecycle = ['cross-cutting', 'use'];
    expect(gate(c, 'E14').pass).toBe(false);
  });

  it('fails R3 on a cycle, R4 on an isolated entry, and R5 and R6 on mixed pairs', () => {
    const [a, b] = base().entries.map((e) => e.id) as [string, string];
    const cyc = base();
    cyc.relations.push({ fromId: a, toId: b, type: 'requires' }); // the starter link already runs b → a
    expect(gate(cyc, 'R3').pass).toBe(false);
    const iso = base();
    iso.relations = [];
    expect(gate(iso, 'R4').pass).toBe(false);
    const r5 = base();
    r5.relations.push({ fromId: a, toId: b, type: 'kind_of' });
    expect(gate(r5, 'R5').pass).toBe(false);
    const r6 = base();
    r6.relations = [{ fromId: a, toId: b, type: 'contrasts_with' }, { fromId: b, toId: a, type: 'confused_with' }];
    expect(gate(r6, 'R6').pass).toBe(false);
    const r2 = base();
    r2.relations = [{ fromId: a, toId: b, type: 'related_to' }, { fromId: b, toId: a, type: 'related_to' }];
    expect(gate(r2, 'R2').pass).toBe(false);
  });

  it('fails R7 when an often-confused link states no difference', () => {
    const [a, b] = base().entries.map((e) => e.id) as [string, string];
    const c = base();
    c.relations = [{ fromId: a, toId: b, type: 'confused_with', note: 'Similar.' }];
    expect(gate(c, 'R7').pass).toBe(false);
    c.relations[0]!.note = 'One is a concept, the other a procedure applied to it.';
    expect(gate(c, 'R7').pass).toBe(true);
  });

  it('fails E15 when a definition names an entry as its genus without a kind of link, and passes with one', () => {
    const c = base();
    const [concept, technique] = c.entries as [Content['entries'][number], Content['entries'][number]];
    technique.aliases = [...technique.aliases, { term: 'stand-in entry', type: 'synonym' }];
    expect(gate(c, 'E15').pass).toBe(false); // concept: "Stand-in entry that occupies ..."
    c.relations.push({ fromId: concept.id, toId: technique.id, type: 'kind_of' });
    expect(gate(c, 'E15').pass).toBe(true);
  });

  it('reads the genus as the leading noun phrase, ending where the delimiting characteristic starts', () => {
    const labels = new Map([
      ['metadata', 'metadata'],
      ['metadata repository', 'metadata-repository'],
      ['dimension table', 'dimension-table'],
      ['agreement', 'agreement'],
    ]);
    expect(genusOf('A metadata repository that holds descriptions of data assets.', 'x', labels)).toBe('metadata-repository');
    expect(genusOf('An agreement between a data producer and its consumers.', 'x', labels)).toBe('agreement');
    expect(genusOf('A kind of dimension table, kept small.', 'x', labels)).toBe('dimension-table');
    // "metadata" is followed by "standard", so the noun phrase is not that entry.
    expect(genusOf('A metadata standard for describing datasets.', 'x', labels)).toBeUndefined();
    expect(genusOf('A metadata repository that holds descriptions.', 'metadata-repository', labels)).toBeUndefined();
  });

  it('fails S3 on a citation without a section, or a source without an edition', () => {
    const c = base();
    c.entries[0]!.sources = [{ sourceId: c.entries[0]!.sources[0]!.sourceId }];
    expect(gate(c, 'S3').pass).toBe(false);
    const d = base();
    d.sources[0]!.edition = '';
    expect(gate(d, 'S3').pass).toBe(false);
    const e = base();
    e.entries[0]!.sources = [{ sourceId: 'unknown-source', section: 'ch. 1' }];
    expect(gate(e, 'S3').pass).toBe(false);
  });

  it('fails M4c when a written sub-domain holds fewer than 3 real entries, and ignores placeholders and empty ones', () => {
    const c = base();
    expect(gate(c, 'M4c').pass).toBe(true);
    const placed = new Set([...PLACEMENT.values()].map((p) => p.subdomainId));
    const empty = DOMAINS.flatMap((d) => d.subdomains.map((s) => ({ domainId: d.id, subdomainId: s.id }))).find((s) => !placed.has(s.subdomainId))!;
    c.entries.push({ ...c.entries[0]!, id: 'real-entry', title: 'Real entry', aliases: [] });
    c.placement = new Map([...PLACEMENT, ['real-entry', empty]]);
    expect(gate(c, 'M4c').pass).toBe(false);
  });

  it('finds cycles of any length, and none in a chain', () => {
    expect(findCycle([['a', 'b'], ['b', 'c'], ['c', 'a']])).toEqual(['a', 'b', 'c', 'a']);
    expect(findCycle([['a', 'b'], ['b', 'c']])).toBeNull();
  });
});
