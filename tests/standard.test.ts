// Enforces the entry gates of docs/STANDARD.md §7 on the starter content, and proves each gate fails when its
// rule is broken, so a passing run means something. Model gates live in tests/model.test.ts.
import { describe, expect, it } from 'vitest';
import { findCycle, measure } from '../scripts/metrics.ts';
import { starterBundle } from '../server/content/index.ts';
import type { AssetData, RelationType } from '../shared/schema.ts';

type Entry = AssetData & { id: string };
type Link = { fromId: string; toId: string; type: RelationType };
const base = () => ({
  entries: structuredClone(starterBundle().assets) as unknown as Entry[],
  relations: structuredClone(starterBundle().relations) as Link[],
});
const gate = (content: ReturnType<typeof base>, id: string) => measure(content).metrics.find((m) => m.id === id)!;

describe('the standard', () => {
  const { metrics } = measure();

  it('measures every gate STANDARD.md §7 names for entries', () => {
    expect(metrics.filter((m) => m.gate).map((m) => m.id)).toEqual(['E4', 'E8', 'E14', 'R2', 'R3', 'R4', 'R5', 'R6']);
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

  it('finds cycles of any length, and none in a chain', () => {
    expect(findCycle([['a', 'b'], ['b', 'c'], ['c', 'a']])).toEqual(['a', 'b', 'c', 'a']);
    expect(findCycle([['a', 'b'], ['b', 'c']])).toBeNull();
  });
});
