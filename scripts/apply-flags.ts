// Apply A1 audit verdicts (data/pipeline/batch/flags<n>-revision.json, key "flags") to the domain files: set each
// citation's defines/after element and corrected section, then set each touched entry's authority to the highest level
// its flagged citations back (A2), reporting entries that no level backs. Run apply-revisions.ts first, so sources and
// kind fixes from the same sidecars are in the registry. Usage: npx tsx scripts/apply-flags.ts flags1 [flags2 ...]
import { readFileSync, writeFileSync } from 'node:fs';
import { DOMAIN_CONTENT } from '../server/content/entries/index.ts';
import { sources } from '../server/content/sources.ts';
import { backs } from './metrics.ts';
import { AUTHORITY_LEVELS } from '../shared/vocab.ts';

type Verdict = { flag: 'defines' | 'none' | 'unverified' | `after:${string}`; section?: string };
const q = (s: string) => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;

type Cite = [string, string, string, string?];
// --relevel recomputes every entry's authority from its flags, as after a change to the registry or to the A1 rule.
const RELEVEL = process.argv.includes('--relevel');
const verdicts = new Map<string, Verdict>();
const additions = new Map<string, Cite[]>();
for (const name of process.argv.slice(2).filter((a) => !a.startsWith('--'))) {
  const r = JSON.parse(readFileSync(`data/pipeline/batch/${name}-revision.json`, 'utf8')) as { flags?: Record<string, Verdict>; addCites?: Record<string, Cite[]> };
  if (/Ã|Â|â€/.test(JSON.stringify(r))) throw new Error(`${name}: sidecar holds mis-encoded text (Ã, Â, or â€); rewrite it as UTF-8`);
  for (const [k, v] of Object.entries(r.flags ?? {})) verdicts.set(k, v);
  for (const [k, v] of Object.entries(r.addCites ?? {})) additions.set(k, [...(additions.get(k) ?? []), ...v]);
}
const registry = new Map(sources.map((s) => [s.id, s] as const)) as unknown as Parameters<typeof backs>[2];
const problems: string[] = [];
const report: string[] = [];
const writes: Array<[string, string]> = [];

/** The end of the array literal that starts at `from` (a '['), skipping quoted strings. */
function arrayEnd(text: string, from: number): number {
  let depth = 0;
  for (let i = from; i < text.length; i++) {
    const c = text[i];
    if (c === "'" || c === '"' || c === '`') {
      for (i++; text[i] !== c; i++) if (text[i] === '\\') i++;
    } else if (c === '[') depth++;
    else if (c === ']' && --depth === 0) return i + 1;
  }
  return -1;
}

for (const d of DOMAIN_CONTENT) {
  const file = `server/content/entries/${d.domainId}.ts`;
  let text = readFileSync(file, 'utf8');
  const eol = text.includes('\r\n') ? '\r\n' : '\n';
  let changed = 0;
  for (const e of d.entries) {
    const touched = RELEVEL || additions.has(e.id) || e.sources.some(([s]) => verdicts.has(`${e.id}|${s}`));
    if (!touched) continue;
    const start = text.indexOf(`id: '${e.id}',`);
    const next = text.indexOf(`${eol}      id: '`, start + 1);
    const end = next < 0 ? text.length : next;
    let block = text.slice(start, end);
    for (const tuple of e.sources) {
      const v = verdicts.get(`${e.id}|${tuple[0]}`);
      if (!v || v.flag === 'unverified') continue;
      if (v.flag.startsWith('after:') && !registry.has(v.flag.slice(6))) {
        problems.push(`${e.id}|${tuple[0]}: after unknown source ${v.flag.slice(6)}`);
        continue;
      }
      const at = block.indexOf(`[${q(tuple[0])},`);
      const stop = at < 0 ? -1 : arrayEnd(block, at);
      if (stop < 0) {
        problems.push(`${e.id}|${tuple[0]}: citation not found in ${file}`);
        continue;
      }
      const [id, supports = '', section = '', flag] = [...tuple];
      const sec = v.section ?? section;
      if (sec.length > 120) problems.push(`${e.id}|${id}: section over 120 characters`);
      // A section names where the claim sits; reasons for a verdict belong in the sidecar, never here (F-0xx, S3).
      if (/^\s*\||^\s*$|\b(?:does not define|no definition|uses the term|describes)\b/i.test(sec)) problems.push(`${e.id}|${id}: section '${sec}' is a note, not a section`);
      const nextFlag = v.flag === 'none' ? undefined : v.flag;
      const parts = [q(id), q(supports), q(sec), ...(nextFlag ? [q(nextFlag)] : [])];
      block = block.slice(0, at) + `[${parts.join(', ')}]` + block.slice(stop);
      tuple[2] = sec;
      tuple[3] = nextFlag;
      if (flag !== nextFlag || sec !== section) changed++;
    }
    // New citations go at the end of the entry's sources array.
    for (const add of additions.get(e.id) ?? []) {
      const [id, supports, section, flag] = add;
      if (!registry.has(id)) problems.push(`${e.id}: added citation of unknown source ${id}`);
      // Re-applying a sidecar is safe: a citation already present with the same flag is skipped.
      const present = e.sources.find(([s]) => s === id);
      if (present) {
        if ((present[3] ?? '') !== (flag ?? '')) problems.push(`${e.id}: already cites ${id} with flag '${present[3] ?? ''}', sidecar says '${flag ?? ''}'`);
        continue;
      }
      if (!section || section.length > 120 || !supports || supports.length > 300) problems.push(`${e.id}|${id}: section (1-120) or supports (1-300) missing or too long`);
      const open = block.indexOf('sources: [');
      const close = open < 0 ? -1 : arrayEnd(block, open + 9) - 1;
      if (close < 0) {
        problems.push(`${e.id}: no sources array`);
        continue;
      }
      const lineStart = block.lastIndexOf(eol, close) + eol.length;
      const tuple = `        [${[id, supports, section, ...(flag ? [flag] : [])].map((x) => q(String(x))).join(', ')}],${eol}`;
      block = block.slice(0, lineStart) + tuple + block.slice(lineStart);
      e.sources.push([id, supports, section, flag as never]);
      changed++;
    }
    const cites = e.sources.map(([sourceId, , , f]) => ({ sourceId, defines: Boolean(f), after: f?.startsWith('after:') ? f.slice(6) : undefined }));
    const level = AUTHORITY_LEVELS.find((l) => backs(l, cites, registry));
    if (!level) report.push(`NO LEVEL ${e.id} (was ${e.authority})`);
    else if (level !== e.authority) {
      block = block.replace(`authority: '${e.authority}',`, `authority: '${level}',`);
      report.push(`${e.id}: ${e.authority} → ${level}`);
    }
    text = text.slice(0, start) + block + text.slice(end);
  }
  writes.push([file, text]);
  if (changed) report.push(`${file}: ${changed} citations changed`);
}
console.log(report.join('\n'));
if (!problems.length) for (const [f, t] of writes) writeFileSync(f, t);
else {
  console.error(`Nothing written:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
