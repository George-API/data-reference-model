// Print entries in full, with their sources and every relation that touches them, for review work.
// Usage: npx tsx scripts/_dump.ts <slug> [<slug> ...]
import { DOMAIN_CONTENT } from '../server/content/entries/index.ts';

const all = DOMAIN_CONTENT.flatMap((d) => d.entries.map((e) => ({ ...e, dom: d.domainId })));
const rels = DOMAIN_CONTENT.flatMap((d) => d.relations.map((r) => ({ r, dom: d.domainId })));
for (const id of process.argv.slice(2)) {
  const e = all.find((x) => x.id === id);
  if (!e) {
    console.log('MISSING', id);
    continue;
  }
  console.log(`\n=== ${id} [${e.dom}] "${e.title}" type=${e.type} auth=${e.authority}`);
  console.log('aliases:', JSON.stringify(e.aliases));
  console.log('DEF:', e.definition);
  console.log('SCOPE:', e.scopeNote);
  console.log('EXPL:', e.explanation);
  console.log('USE:', e.use);
  console.log('EX:', e.example);
  console.log('WATCH:', e.watchOut);
  for (const s of e.sources) console.log('  SRC', JSON.stringify(s));
  for (const { r, dom } of rels) if (r[0] === id || r[2] === id) console.log('  REL', dom, JSON.stringify(r));
}
