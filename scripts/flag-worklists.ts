// Build source-ordered worklists for the A1 defines audit (docs/STANDARD.md A1, MODEL.md §3.4). Each cited source is
// opened once, and every citation of it is judged from the same reading. Citations already flagged are skipped.
// Usage: npx tsx scripts/flag-worklists.ts <batches>   → data/pipeline/batch/flags<n>-worklist.md
import { mkdirSync, writeFileSync } from 'node:fs';
import { DOMAIN_CONTENT } from '../server/content/entries/index.ts';
import { sources } from '../server/content/sources.ts';

const n = Number(process.argv[2] ?? 3);
const registry = new Map(sources.map((s) => [s.id, s]));
const bySource = new Map<string, Array<{ entry: string; title: string; definition: string; section?: string; supports?: string }>>();
for (const d of DOMAIN_CONTENT)
  for (const e of d.entries)
    for (const [sourceId, supports, section, flag] of e.sources)
      if (!flag) bySource.set(sourceId, [...(bySource.get(sourceId) ?? []), { entry: e.id, title: e.title, definition: e.definition, section, supports }]);

// Greedy balance: biggest sources first, each to the lightest batch, so no source is split across batches.
const batches = Array.from({ length: n }, () => ({ load: 0, ids: [] as string[] }));
for (const [id, cites] of [...bySource].sort((a, b) => b[1].length - a[1].length)) {
  const b = batches.reduce((m, x) => (x.load < m.load ? x : m));
  b.load += cites.length + 2; // opening a source costs about two citations' work
  b.ids.push(id);
}
mkdirSync('data/pipeline/batch', { recursive: true });
batches.forEach((b, i) => {
  const out = b.ids.map((id) => {
    const s = registry.get(id);
    const head = s ? `## ${id}\n${s.authors} (${s.year}). ${s.title}. ${s.edition}. Kind: ${s.kind}.${s.url ? ` ${s.url}` : ''}` : `## ${id}\n(NOT IN REGISTRY)`;
    const rows = bySource.get(id)!.map((c) => `- \`${c.entry}|${id}\` **${c.title}**, section "${c.section ?? ''}". Definition: ${c.definition}`);
    return `${head}\n${rows.join('\n')}`;
  });
  writeFileSync(`data/pipeline/batch/flags${i + 1}-worklist.md`, `# Worklist ${i + 1}: ${b.ids.length} sources\n\n${out.join('\n\n')}\n`);
  console.log(`flags${i + 1}: ${b.ids.length} sources, ${b.ids.reduce((t, id) => t + bySource.get(id)!.length, 0)} citations`);
});
