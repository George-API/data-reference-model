// Per-sub-domain entry targets for the next wave (docs/research/WAVE2.md §1). Reproducible from the content,
// the planned gaps (shared/framework.ts), and the landscape candidates (docs/research/LANDSCAPE.md §2.1 and §2.2).
// Usage: npx tsx scripts/quotas.ts [total=500] [floor=6] [cap=12]
// Rule: lift every sub-domain to the floor (as far as its candidate supply allows), then share what is left of the
// total in proportion to unmet supply, one entry at a time to the sub-domain with the most supply per current entry,
// never above the cap (M4 allows 15; the gap is headroom for later waves).
import { readFileSync } from 'node:fs';
import { DOMAINS } from '../shared/framework.ts';

const [total = 500, floor = 6, cap = 12] = process.argv.slice(2).map(Number);

// Landscape candidates by home code (DM.AM), from the priority 1 and 2 tables. Contested homes (*) count where proposed.
const landscape = new Map<string, number>();
const text = readFileSync('docs/research/LANDSCAPE.md', 'utf8');
const section = text.slice(text.indexOf('### 2.1'), text.indexOf('### 2.3'));
for (const m of section.matchAll(/^\| [^|]+ \| ([A-Z]{2}\.[A-Z]{2})\\?\*? \|/gm)) landscape.set(m[1]!, (landscape.get(m[1]!) ?? 0) + 1);

const rows = DOMAINS.flatMap((d) =>
  d.subdomains.map((s) => {
    const ref = `${d.code}.${s.code}`;
    const supply = s.planned.length + (landscape.get(ref) ?? 0);
    return { ref, name: s.name, now: s.entries.length, planned: s.planned.length, landscape: landscape.get(ref) ?? 0, supply, target: s.entries.length };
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
