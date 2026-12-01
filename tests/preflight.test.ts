import { describe, expect, it } from 'vitest';
import { preflight } from '../scripts/preflight.ts';
import { starterBundle } from '../server/content/index.ts';

const empty = { assets: [], sources: [], domains: [], placement: new Map<string, unknown>() };

describe('preflight', () => {
  it('passes the starter content: every entry placed, every source known and typed, a fresh library seeds', () => {
    expect(preflight()).toEqual([]);
  });

  it('fails an entry with no placement', () => {
    const problems = preflight({ ...empty, assets: [{ id: 'x', title: 'x', sources: [] }] });
    expect(problems).toEqual([expect.stringContaining('x: no placement')]);
  });

  it('fails a citation of an unknown source', () => {
    const problems = preflight({ ...empty, assets: [{ id: 'x', title: 'x', sources: [['nope-2020']] }], placement: new Map([['x', {}]]) });
    expect(problems).toEqual([expect.stringContaining('cites nope-2020')]);
  });

  it('fails a source whose kind is not a source kind', () => {
    expect(preflight({ ...empty, sources: [{ id: 's', kind: 'TODO' }] })).toEqual([expect.stringContaining("kind 'TODO'")]);
  });

  it('fails a planned item that is already an entry, and a placement with no content', () => {
    const problems = preflight({
      ...empty,
      assets: [{ id: 'join', title: 'join', sources: [] }],
      placement: new Map([['join', {}], ['ghost', {}]]),
      domains: [{ subdomains: [{ id: 'query-processing', planned: ['join (ISO/IEC 9075-2 paywalled)'] }] }],
    });
    expect(problems).toEqual([expect.stringContaining('planned item "join" is already the entry join'), expect.stringContaining('ghost: placed')]);
  });

  it('fails when a fresh library cannot seed, naming the field', () => {
    const bundle = () => {
      const b = starterBundle();
      b.sources[0]!.title = 'x'.repeat(300);
      return b;
    };
    expect(preflight({ ...empty, bundle })).toEqual([expect.stringMatching(/fresh seed fails: .*sources\.0\.title/)]);
  });
});
