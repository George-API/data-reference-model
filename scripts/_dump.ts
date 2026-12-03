import { DOMAIN_CONTENT } from '../server/content/entries/index.ts';
const ids = process.argv.slice(2);
const all = DOMAIN_CONTENT.flatMap((d) => d.entries.map((e) => ({ ...e, dom: d.domainId })));
const rels = DOMAIN_CONTENT.flatMap((d) => d.relations.map((r: any) => ({ r, dom: d.domainId })));
for (const id of ids) {
  const e: any = all.find((x) => x.id === id);
  if (!e) { console.log('MISSING', id); continue; }
  console.log(`\n=== ${id} [${e.dom}] "${e.title}" type=${e.type} auth=${e.authority}`);
  console.log('aliases:', JSON.stringify(e.aliases));
  console.log('DEF:', e.definition);
  console.log('SCOPE:', e.scopeNote);
  console.log('EXPL:', e.explanation);
  console.log('USE:', e.use);
  console.log('EX:', e.example);
  console.log('WATCH:', e.watchOut);
  console.log('CONF:', JSON.stringify(e.confusedWith ?? e.oftenConfusedWith ?? ''));
  for (const s of e.sources) console.log('  SRC', JSON.stringify(s));
  for (const { r, dom } of rels) if (JSON.stringify(r).includes(`'${id}'`) || (Array.isArray(r) ? r[0] === id || r[2] === id : r.fromId === id || r.toId === id)) console.log('  REL', dom, JSON.stringify(r));
}
