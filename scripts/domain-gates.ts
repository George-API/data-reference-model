// The entry gates and findings for one domain's entries, in full (npm run metrics truncates details).
// Usage: npx tsx scripts/domain-gates.ts <domain-id>      e.g. npx tsx scripts/domain-gates.ts data-quality
import { DOMAINS, PLACEMENT } from '../shared/framework.ts';
import { measure } from './metrics.ts';
import { starterBundle } from '../server/content/index.ts';

const domain = process.argv[2];
if (!DOMAINS.some((d) => d.id === domain)) throw new Error(`Usage: domain-gates.ts <${DOMAINS.map((d) => d.id).join('|')}>`);
const b = starterBundle();
const mine = new Set((b.assets as Array<{ id: string }>).map((a) => a.id).filter((id) => PLACEMENT.get(id)?.domainId === domain));
// Measure on everything, so cross-domain rules (E8, R8) see the whole library, then keep this domain's problems.
const { metrics } = measure({ entries: b.assets as never, relations: b.relations as never, sources: b.sources });
let problems = 0;
for (const m of metrics) {
  const own = (m.items ?? []).filter((x) => [...mine].some((id) => new RegExp(`(^|[^\\w-])${id}([^\\w-]|$)`).test(x)));
  if (!own.length) continue;
  problems += own.length;
  console.log(`\n${m.id} ${m.name}${m.gate ? '' : ' (reported)'}: ${own.length}\n  ${own.join('\n  ')}`);
}
console.log(`\n${mine.size} entries in ${domain}; ${problems} problems.`);
