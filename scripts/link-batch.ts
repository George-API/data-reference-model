// Add the cross-domain links authors recorded in their batch sidecars (data/pipeline/batch/<domain-id>.json,
// key `crossLinks`: [fromSlug, type, target term, note]). A target term is resolved against every entry's
// title and aliases (case and punctuation ignored, a trailing "(DD.SS)" hint stripped); the link is written into
// the side-A entry's domain file. Unresolved targets and duplicates are reported, never guessed.
// Usage: npx tsx scripts/link-batch.ts <domain-id> [<domain-id> ...]   then npm run check
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { DOMAIN_CONTENT } from '../server/content/entries/index.ts';
import { RELATION_TYPES, SYMMETRIC_RELATIONS, type RelationType } from '../shared/schema.ts';
import { labelKey } from './metrics.ts';

type CrossLink = [from: string, type: string, target: string, note: string];

const index = new Map<string, string>();
for (const c of DOMAIN_CONTENT)
  for (const e of c.entries) for (const label of [e.title, e.id, ...e.aliases.map((a) => a.term)]) if (!index.has(labelKey(label))) index.set(labelKey(label), e.id);
const domainOf = new Map(DOMAIN_CONTENT.flatMap((c) => c.entries.map((e) => [e.id, c.domainId] as const)));
const existing = new Set(DOMAIN_CONTENT.flatMap((c) => c.relations.map(([a, t, b]) => `${a}|${t}|${b}`)));

function resolve(target: string): string | undefined {
  const tries = [target, target.replace(/\s*\([A-Z]{2}\.[A-Z]{2}\)\s*$/, ''), target.replace(/\s*\([^)]*\)\s*$/, '')];
  for (const t of tries) {
    const hit = index.get(labelKey(t));
    if (hit) return hit;
  }
  return undefined;
}

const added = new Map<string, string[]>();
const unresolved: string[] = [];
for (const domain of process.argv.slice(2)) {
  const path = `data/pipeline/batch/${domain}.json`;
  if (!existsSync(path)) continue;
  const links = (JSON.parse(readFileSync(path, 'utf8')) as { crossLinks?: CrossLink[] }).crossLinks ?? [];
  for (const [from, type, target, note] of links) {
    const to = resolve(target);
    const home = domainOf.get(from);
    if (!home || !to || !RELATION_TYPES.includes(type as RelationType)) {
      unresolved.push(`${domain}: ${from} ${type} "${target}"${!home ? ' (no such entry)' : !to ? ' (target not found)' : ' (unknown type)'}`);
      continue;
    }
    if (to === from) continue;
    const dup = existing.has(`${from}|${type}|${to}`) || (SYMMETRIC_RELATIONS.has(type as RelationType) && existing.has(`${to}|${type}|${from}`));
    if (dup) continue;
    existing.add(`${from}|${type}|${to}`);
    const q = (s: string) => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
    added.set(home, [...(added.get(home) ?? []), `    [${q(from)}, ${q(type)}, ${q(to)}, ${q(note)}],`]);
  }
}
for (const [home, lines] of added) {
  const file = `server/content/entries/${home}.ts`;
  const text = readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const end = text.lastIndexOf('\n  ],\n};');
  if (end < 0) throw new Error(`${file}: cannot find the end of its relations list`);
  writeFileSync(file, `${text.slice(0, end)}\n    // Cross-domain links (scripts/link-batch.ts)\n${lines.join('\n')}${text.slice(end)}`);
}
const total = [...added.values()].reduce((n, l) => n + l.length, 0);
console.log(`Added ${total} cross-domain links.${unresolved.length ? `\nUnresolved (${unresolved.length}):\n- ${unresolved.join('\n- ')}` : ''}`);
