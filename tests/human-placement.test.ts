import { describe, expect, it } from 'vitest';
import { humanSample, score } from '../scripts/human-placement.ts';
import { DOMAINS, refOf } from '../shared/framework.ts';

describe('human placement pack', () => {
  it('samples 60 distinct terms, six per domain, deterministically', () => {
    const a = humanSample('t');
    expect(a).toHaveLength(60);
    expect(new Set(a.map((t) => t.title)).size).toBe(60);
    for (const d of DOMAINS) expect(a.filter((t) => t.home.startsWith(`${refOf('domain', d.id)}.`))).toHaveLength(6);
    expect(humanSample('t')).toEqual(a);
  });

  it('scores domain and sub-domain agreement and names majority misses', () => {
    const key = [
      { x: 'H1', title: 'a', home: 'GV.SM' },
      { x: 'H2', title: 'b', home: 'DQ.DM' },
    ];
    const out = score(key, [
      ['p1', new Map([['H1', 'GV.SM'], ['H2', 'DQ.PA']])],
      ['p2', new Map([['H1', 'GV.DR'], ['H2', 'MS.VO']])],
    ]);
    expect(out).toContain('p1: domain 2/2 (100.0%), sub-domain 1/2 (50.0%)');
    expect(out).toContain('Pooled (2 placers): domain 3/4 (75.0%), sub-domain 1/4 (25.0%)');
    expect(out).toContain('H2 b: key DQ.DM; placed DQ.PA, MS.VO');
    expect(out).not.toContain('H1 a: key');
  });
});
