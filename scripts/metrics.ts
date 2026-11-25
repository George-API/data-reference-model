// The model and entry metrics and model signals, measured from the starter content.
// Carried over from the engine snapshot as a working base: Phase 2 rewrites them to match docs/STANDARD.md §7.
// One measurement for every process (reviews, submission, board), so numbers never drift between them.
// Usage: npm run metrics            (markdown report)
//        npm run metrics -- --json  (machine-readable)
import { pathToFileURL } from 'node:url';
import { DOMAINS, FRAMEWORK, PLACEMENT, REVIEW, USES, interfaceBetween, refOf } from '../shared/framework.ts';
import { starterBundle } from '../server/content/index.ts';
import { purposes } from '../server/content/purposes.ts';

export interface Metric {
  id: string;
  name: string;
  value: string;
  threshold: string;
  pass: boolean;
  detail?: string;
}

/** E15: each Discover card line is one short sentence in this band, so every card reads the same length. */
const CARD_MIN = 60;
const CARD_MAX = 100;
const spread = (xs: number[]) => {
  if (!xs.length) return null;
  const s = [...xs].sort((a, b) => a - b);
  return { min: s[0]!, median: s[Math.floor(s.length / 2)]!, max: s.at(-1)! };
};

export function measure() {
  const b = starterBundle();
  const assets = b.assets as Array<{ id: string; type: string; title: string; summary: string; cardWhen?: string; cardHow?: string }>;
  const kindOf = new Map(assets.map((a) => [a.id, a.type]));
  const domainOf = (id: string) => PLACEMENT.get(id)?.domainId ?? '?';
  const subOf = (id: string) => PLACEMENT.get(id)?.subdomainId ?? '?';
  const subName = new Map(DOMAINS.flatMap((d) => d.subdomains.map((s) => [s.id, `${refOf('sub', s.id, d.id)} ${s.name}`] as const)));
  const ref = (id: string) => refOf('entry', id) ?? id;

  // Links by domain pair, sibling sub-domain pair, and per entry.
  const pairs = new Map<string, number>();
  const siblings = new Map<string, number>();
  const outward = new Map<string, { inside: number; all: number }>();
  const degree = new Map<string, number>();
  const homeLinks = new Map<string, number>();
  const awayLinks = new Map<string, number>();
  for (const r of b.relations) {
    const [da, db] = [domainOf(r.fromId), domainOf(r.toId)];
    const k = [da, db].sort().join('|');
    pairs.set(k, (pairs.get(k) ?? 0) + 1);
    const [sa, sb] = [subOf(r.fromId), subOf(r.toId)];
    if (da === db && sa !== sb) {
      const s = [sa, sb].sort().join('|');
      siblings.set(s, (siblings.get(s) ?? 0) + 1);
    }
    for (const [x, y] of [[r.fromId, r.toId], [r.toId, r.fromId]] as const) {
      degree.set(x, (degree.get(x) ?? 0) + 1);
      const m = domainOf(x) === domainOf(y) ? homeLinks : awayLinks;
      m.set(x, (m.get(x) ?? 0) + 1);
      const o = outward.get(subOf(x)) ?? { inside: 0, all: 0 };
      o.all++;
      if (subOf(x) === subOf(y)) o.inside++;
      outward.set(subOf(x), o);
    }
  }

  // Domain sizes and cohesion (same rule as the Framework page).
  const size = DOMAINS.map((d) => ({ id: d.id, n: d.subdomains.reduce((k, s) => k + s.entries.length, 0), subs: d.subdomains.length }));
  const cohesion = DOMAINS.map((d) => {
    let own = 0;
    let all = 0;
    const designed: number[] = [];
    for (const [k, n] of pairs) {
      const [a, c] = k.split('|') as [string, string];
      if (a !== d.id && c !== d.id) continue;
      if (a === c) {
        own += 2 * n;
        all += 2 * n;
      } else {
        all += n;
        if (interfaceBetween(a, c)) designed.push(n);
      }
    }
    const top = designed.sort((x, y) => y - x).slice(0, 2).reduce((k, n) => k + n, 0);
    return { id: d.id, share: all ? (own + top) / all : 1 };
  });

  const subs = DOMAINS.flatMap((d) => d.subdomains.map((s) => ({ ...s, domainId: d.id, kinds: new Set(s.entries.map(([id]) => kindOf.get(id))) })));
  const placed = DOMAINS.flatMap((d) => d.subdomains.flatMap((s) => s.entries.map(([id]) => id)));
  const placedOnce = new Set(placed).size === placed.length && assets.every((a) => PLACEMENT.has(a.id));
  const undesigned = [...pairs].map(([k, n]) => ({ pair: k.split('|') as [string, string], n })).filter((p) => p.pair[0] !== p.pair[1] && !interfaceBetween(...p.pair));
  const jobs = purposes.map((p) => ({ id: p.id, n: p.entries.length, domains: new Set(p.entries.map(domainOf)).size }));
  const weakLinks = assets.filter((a) => (degree.get(a.id) ?? 0) < 2 || !homeLinks.get(a.id));
  const pct = (x: number) => `${(x * 100).toFixed(1)}%`;
  const minCoh = Math.min(...cohesion.map((c) => c.share));
  const largest = Math.max(...size.map((s) => s.n));
  const smallest = Math.min(...size.map((s) => s.n));
  const badSize = subs.filter((s) => s.entries.length < 3 || s.entries.length > 15);
  const noTechnique = subs.filter((s) => !s.kinds.has('technique'));
  const gaps = Object.keys(REVIEW).length;
  const planned = subs.reduce((k, s) => k + s.planned.length, 0);
  const thinJobs = jobs.filter((j) => j.n < 10 || j.domains < 3);
  const busyUndesigned = undesigned.filter((p) => p.n >= 10);

  const inBand = (t?: string) => Boolean(t) && t!.length >= CARD_MIN && t!.length <= CARD_MAX;
  const badCards = assets.filter((a) => !inBand(a.cardWhen) || !inBand(a.cardHow));
  const metrics: Metric[] = [
    { id: 'L1', name: 'Starter entries', value: String(assets.length), threshold: '≤300', pass: assets.length <= 300 },
    { id: 'L2', name: 'Largest domain ÷ smallest', value: (largest / smallest).toFixed(3), threshold: '≤1.25', pass: largest / smallest <= 1.25 },
    { id: 'L4', name: 'Entries placed exactly once', value: placedOnce ? '100%' : 'no', threshold: '100%', pass: placedOnce },
    { id: 'X1', name: 'Lowest domain cohesion', value: pct(minCoh), threshold: '≥70%', pass: minCoh >= 0.7, detail: cohesion.map((c) => `${c.id} ${pct(c.share)}`).join(', ') },
    { id: 'X2', name: 'Entries not anchored at home', value: String(assets.filter((a) => !homeLinks.get(a.id) && (awayLinks.get(a.id) ?? 0) >= 3).length), threshold: '0', pass: !assets.some((a) => !homeLinks.get(a.id) && (awayLinks.get(a.id) ?? 0) >= 3) },
    { id: 'X3', name: 'Isolated entries', value: String(assets.filter((a) => !degree.get(a.id)).length), threshold: '0', pass: assets.every((a) => degree.get(a.id)) },
    { id: 'X4', name: 'Sub-domains outside 3 to 15', value: String(badSize.length), threshold: '0', pass: !badSize.length, detail: badSize.map((s) => subName.get(s.id)).join(', ') || undefined },
    { id: 'X5', name: 'Entries under review', value: String(gaps), threshold: '0', pass: !gaps, detail: planned ? `${planned} known gaps recorded as planned (reported, not gated: M3)` : undefined },
    { id: 'X6', name: 'Blind placement agreement', value: 'manual', threshold: '≥90%', pass: true, detail: 'Measured by the structure review (STRUCTURE.md step 4)' },
    { id: 'X7', name: 'Undesigned domain pairs with ≥10 links', value: String(busyUndesigned.length), threshold: '0', pass: !busyUndesigned.length, detail: busyUndesigned.map((p) => `${p.pair.join('–')} ${p.n}`).join(', ') || undefined },
    { id: 'X8', name: 'Sub-domains with a technique', value: `${subs.length - noTechnique.length} of ${subs.length}`, threshold: '100%', pass: !noTechnique.length, detail: noTechnique.map((s) => subName.get(s.id)).join(', ') || undefined },
    { id: 'X9', name: 'Jobs meeting J3 (≥10 entries, ≥3 domains)', value: `${jobs.length - thinJobs.length} of ${jobs.length}`, threshold: '100%', pass: !thinJobs.length, detail: thinJobs.map((j) => `${j.id} ${j.n} entries, ${j.domains} domains`).join(', ') || undefined },
    { id: 'X10', name: 'Entries meeting R6', value: `${assets.length - weakLinks.length} of ${assets.length}`, threshold: '100%', pass: !weakLinks.length, detail: weakLinks.map((a) => ref(a.id)).join(', ') || undefined },
    { id: 'X11', name: `Entries meeting E15 (card lines ${CARD_MIN} to ${CARD_MAX} chars)`, value: `${assets.length - badCards.length} of ${assets.length}`, threshold: '100%', pass: !badCards.length, detail: badCards.slice(0, 20).map((a) => ref(a.id)).join(', ') + (badCards.length > 20 ? `, and ${badCards.length - 20} more` : '') || undefined },
  ];

  const signals = {
    domainSizes: size.map((s) => ({ ...s, pass: s.subs >= 4 && s.subs <= 8 })),
    interfaces: [...pairs].filter(([k]) => { const [a, c] = k.split('|') as [string, string]; return a !== c && interfaceBetween(a, c); }).map(([k, n]) => ({ pair: k.replace('|', '–'), n, belowRetire: n < 5, belowTarget: n < 10 })),
    undesigned: undesigned.sort((x, y) => y.n - x.n).map((p) => ({ pair: p.pair.join('–'), n: p.n })),
    siblingLinks: [...siblings].sort((x, y) => y[1] - x[1]).slice(0, 10).map(([k, n]) => ({ pair: k.split('|').map((s) => subName.get(s)).join(' + '), n })),
    outwardSubs: [...outward].filter(([, o]) => o.all && o.inside / o.all < 0.25).map(([s, o]) => ({ sub: subName.get(s), inside: pct(o.inside / o.all) })),
    allKinds: subs.filter((s) => s.kinds.size === 4).length,
    cardLength: spread(assets.filter((a) => a.cardWhen && a.cardHow).map((a) => a.summary.length + a.cardWhen!.length + a.cardHow!.length)),
    jobs: jobs.map((j) => ({ ...j, need: USES.find((u) => u.purposes.includes(j.id))?.id })),
  };
  return { metrics, signals, counts: { entries: assets.length, subdomains: subs.length, domains: DOMAINS.length, links: b.relations.length, sources: b.sources.length } };
}

function report() {
  const { metrics, signals, counts } = measure();
  const lines = [
    `# ${FRAMEWORK.name} metrics`,
    '',
    `${counts.domains} domains · ${counts.subdomains} sub-domains · ${counts.entries} entries · ${counts.links} links · ${counts.sources} sources`,
    '',
    '| ID | Metric | Value | Threshold | Result |',
    '|---|---|---|---|---|',
    ...metrics.map((m) => `| ${m.id} | ${m.name} | ${m.value} | ${m.threshold} | ${m.value === 'manual' ? 'manual' : m.pass ? 'pass' : 'FAIL'} |`),
    '',
    ...metrics.filter((m) => m.detail).map((m) => `- **${m.id}:** ${m.detail}`),
    '',
    '## Model signals',
    '',
    `- **D4 sub-domains per domain (4 to 8):** ${signals.domainSizes.map((d) => `${d.id} ${d.subs}${d.pass ? '' : ' (out of range)'}`).join(', ')}`,
    `- **Designed interfaces by links:** ${signals.interfaces.sort((x, y) => y.n - x.n).map((i) => `${i.pair} ${i.n}${i.belowRetire ? ' (below 5)' : i.belowTarget ? ' (below 10)' : ''}`).join(', ')}`,
    `- **Undesigned pairs by links:** ${signals.undesigned.map((u) => `${u.pair} ${u.n}`).join(', ') || 'none'}`,
    `- **Most-linked sibling sub-domains:** ${signals.siblingLinks.map((s) => `${s.pair} (${s.n})`).join('; ')}`,
    `- **Sub-domains whose links mostly leave them (<25% inside):** ${signals.outwardSubs.map((s) => `${s.sub} ${s.inside}`).join(', ') || 'none'}`,
    `- **SD6 sub-domains with all four kinds:** ${signals.allKinds} of ${counts.subdomains}`,
    `- **Discover card length (summary + When + How, chars):** ${signals.cardLength ? `min ${signals.cardLength.min}, median ${signals.cardLength.median}, max ${signals.cardLength.max}` : 'no card lines yet'}`,
    `- **Jobs:** ${signals.jobs.map((j) => `${j.id} ${j.n}/${j.domains}d`).join(', ')}`,
  ];
  console.log(lines.join('\n'));
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  if (process.argv.includes('--json')) console.log(JSON.stringify(measure(), null, 2));
  else report();
}
