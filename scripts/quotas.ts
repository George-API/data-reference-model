// Per-sub-domain entry targets for the next wave (docs/research/WAVE2.md §1). Reproducible from the content,
// the planned gaps (shared/framework.ts), and the landscape candidates (docs/research/LANDSCAPE.md §2.1 and §2.2).
// Usage: npx tsx scripts/quotas.ts [total=500] [floor=6] [cap=12]
// Rule: lift every sub-domain to the floor (as far as its candidate supply allows). Then hand out what is left of the
// total one entry at a time, each to the sub-domain with the highest ratio of remaining room (supply-limited, capped)
// to its current target; never above the cap (M4 allows 15; the gap is headroom for later waves).
import { readFileSync } from 'node:fs';
import { DOMAINS } from '../shared/framework.ts';
import { plannedTerm } from './planned-term.ts';

const [total = 500, floor = 6, cap = 12] = process.argv.slice(2).map(Number);

// Landscape candidates by home code (DM.AM), from the priority 1 and 2 tables. Contested homes (*) count where proposed.
const landscape = new Map<string, string[]>();
const text = readFileSync('docs/research/LANDSCAPE.md', 'utf8');
const section = text.slice(text.indexOf('### 2.1'), text.indexOf('### 2.3'));
for (const m of section.matchAll(/^\| ([^|]+) \| ([A-Z]{2}\.[A-Z]{2})\\?\*? \|/gm)) landscape.set(m[2]!, [...(landscape.get(m[2]!) ?? []), plannedTerm(m[1]!)]);

// Supply counts concepts, not lines: each planned term once, and a landscape candidate only when it is not already planned there.
// (A planned item that names several concepts still counts once: read the targets as approximate.)
const rows = DOMAINS.flatMap((d) =>
  d.subdomains.map((s) => {
    const ref = `${d.code}.${s.code}`;
    const planned = [...new Set(s.planned.map(plannedTerm))];
    const fresh = (landscape.get(ref) ?? []).filter((c) => !planned.some((p) => p === c || c.startsWith(`${p} `) || p.startsWith(`${c} `)));
    const supply = planned.length + fresh.length;
    return { ref, name: s.name, now: s.entries.length, planned: planned.length, landscape: fresh.length, supply, target: s.entries.length };
  }),
);
const room = (r: (typeof rows)[number]) => Math.min(cap, r.now + r.supply) - r.target;
for (const r of rows) r.target = Math.max(r.target, Math.min(floor, r.now + r.supply));
let left = total - rows.reduce((a, r) => a + r.target, 0);
while (left > 0) {
  const open = rows.filter((r) => room(r) > 0);
  if (!open.length) break;
  // The most unmet supply relative to its current size goes next: deep backlogs in small sub-domains fill first.
  const next = open.reduce((a, b) => (room(b) / b.target > room(a) / a.target ? b : a));
  next.target++;
  left--;
}
const sum = (k: 'now' | 'target' | 'planned' | 'landscape') => rows.reduce((a, r) => a + r[k], 0);
console.log('| Sub-domain | Now | Planned | Landscape | Target | Add |');
console.log('|---|---|---|---|---|---|');
for (const r of rows) console.log(`| ${r.ref} ${r.name} | ${r.now} | ${r.planned} | ${r.landscape} | ${r.target} | ${r.target - r.now} |`);
console.log(`| **Total** | **${sum('now')}** | **${sum('planned')}** | **${sum('landscape')}** | **${sum('target')}** | **${sum('target') - sum('now')}** |`);
if (left > 0) console.log(`\nShort by ${left}: candidate supply cannot reach ${total} under a cap of ${cap}.`);
const thin = rows.filter((r) => r.target < floor);
if (thin.length) console.log(`\nBelow the floor for want of candidates: ${thin.map((r) => r.ref).join(', ')}`);
