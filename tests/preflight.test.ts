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

  it('matches planned items to qualified titles and the "term: note" form', () => {
    const problems = preflight({
      ...empty,
      assets: [{ id: 'cal', title: 'calibration (probability)', sources: [] }, { id: 'sd', title: 'schema drift', sources: [] }, { id: 'ev', title: 'event (data)', sources: [] }],
      placement: new Map([['cal', {}], ['sd', {}], ['ev', {}]]),
      domains: [{ subdomains: [{ id: 's', planned: ['calibration (probability) (one source read)', 'schema drift: no source', 'event (UML) (a different sense)'] }] }],
    });
    expect(problems).toEqual([expect.stringContaining('already the entry cal'), expect.stringContaining('already the entry sd')]);
  });

  it('fails duplicate entry and source ids, and names a seed failure that is not a validation error', () => {
    const twice = { id: 'x', title: 'x', sources: [] };
    expect(preflight({ ...empty, assets: [twice, twice], placement: new Map([['x', {}]]) })).toEqual([expect.stringContaining('x: defined by more than one entry')]);
    expect(preflight({ ...empty, sources: [{ id: 's', kind: 'book' }, { id: 's', kind: 'book' }] })).toEqual([expect.stringContaining('source s: more than one record')]);
    const bundle = () => {
      throw new Error('UNIQUE constraint failed: assets.id');
    };
    expect(preflight({ ...empty, bundle })).toEqual([expect.stringContaining('fresh seed fails: UNIQUE constraint failed')]);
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
