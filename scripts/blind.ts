// Blind inputs for the structure review (docs/prompts/STRUCTURE.md steps 2 and 4).
// entries: every entry, anonymised and in title order, so the clean-sheet rebuild never sees the tree or its grouping.
// sample:  the question tree and a stratified sample for blind placement, with the answer key in a separate file.
// Usage: npx tsx scripts/blind.ts <label> entries|sample   (writes data/pipeline/<label>/, which git ignores)
import { mkdirSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { DOMAINS, HIERARCHY, refOf } from '../shared/framework.ts';
import { starterBundle } from '../server/content/index.ts';

type Entry = { id: string; title: string; definition: string; type: string };
const entries = () => starterBundle().assets as Entry[];

export function entriesText(): string {
  return [...entries()]
    .sort((a, b) => a.title.localeCompare(b.title))
    .map((e, i) => `E${i + 1} ${e.title}: ${e.definition}`)
    .join('\n');
}

export function treeText(): string {
  return DOMAINS.map((d) =>
    [`${refOf('domain', d.id)} ${d.name}: ${d.question}`, ...d.subdomains.map((s) => `  ${refOf('sub', s.id, d.id)} ${s.name}: ${s.question}`)].join('\n'),
  ).join('\n');
}

/**
 * The decided hierarchy as a placer sees it: the placement rule, then each domain and sub-domain with its
 * question and boundary note. No scope lines, mappings, or entries, so it gives no answer away.
 */
export function hierarchyText(): string {
  const rule = 'Place each idea where the question it primarily answers lives, never by who uses it or the lifecycle stage. If two homes fit, use the one its delimiting characteristic belongs to.';
  const body = HIERARCHY.map((d) =>
    [`${d.code} ${d.name}: ${d.question}`, `  Boundary: ${d.boundary}`, ...d.subdomains.map((s) => `  ${d.code}.${s.code} ${s.name}: ${s.question} (${s.boundary})`)].join('\n'),
  ).join('\n\n');
  return `${rule}\n\n${body}`;
}

/** A deterministic sample for a label: n distinct sub-domains, one entry each, rotating through the four kinds. */
export function sample(label: string, n = 30) {
  let seed = [...label].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
  const byId = new Map(entries().map((e) => [e.id, e]));
  const subs = DOMAINS.flatMap((d) => d.subdomains.map((s) => ({ d, s })));
  for (let i = subs.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [subs[i], subs[j]] = [subs[j]!, subs[i]!];
  }
  const kinds = ['concept', 'pattern', 'framework', 'technique'];
  return subs.slice(0, n).map(({ d, s }, i) => {
    const pool = s.entries.map(([id]) => byId.get(id)!).filter(Boolean);
    const ofKind = pool.filter((e) => e.type === kinds[i % 4]);
    const from = ofKind.length ? ofKind : pool;
    const e = from[Math.floor(rand() * from.length)]!;
    return { x: `X${i + 1}`, ref: refOf('entry', e.id)!, title: e.title, definition: e.definition, home: refOf('sub', s.id, d.id)! };
  });
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const [label, mode] = process.argv.slice(2);
  if (!label || (mode !== 'entries' && mode !== 'sample' && mode !== 'hierarchy')) {
    console.error('Usage: npx tsx scripts/blind.ts <label> entries|sample|hierarchy');
    process.exit(1);
  }
  const dir = `data/pipeline/${label.replace(/[^a-z0-9-]+/gi, '-')}`;
  mkdirSync(dir, { recursive: true });
  if (mode === 'hierarchy') {
    writeFileSync(`${dir}/hierarchy.txt`, hierarchyText());
    console.log(`${dir}/hierarchy.txt (add a fresh term set; keep its key out of the placer's reach)`);
  } else if (mode === 'entries') {
    writeFileSync(`${dir}/entries.txt`, entriesText());
    console.log(`${dir}/entries.txt`);
  } else {
    const s = sample(label);
    writeFileSync(`${dir}/tree.txt`, treeText());
    writeFileSync(`${dir}/sample.txt`, s.map((e) => `${e.x} ${e.title}: ${e.definition}`).join('\n'));
    writeFileSync(`${dir}/key.json`, JSON.stringify(s.map(({ x, ref, home }) => ({ x, ref, home })), null, 2));
    console.log(`${dir}/tree.txt ${dir}/sample.txt (key: ${dir}/key.json)`);
  }
}
