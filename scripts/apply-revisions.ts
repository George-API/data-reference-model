// Apply revision sidecars (data/pipeline/batch/<domain>-revision.json, data/pipeline/revision-brief.md) to the shared
// source registry: append new source records, apply kind and edition fixes to existing ones, and print the
// withdrawals and cross-file requests for the lead. It refuses to write anything if two sidecars disagree about a
// source or a record is incomplete. Usage: npx tsx scripts/apply-revisions.ts <domain-id> [<domain-id> ...]
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { SOURCE_KINDS } from '../shared/vocab.ts';

interface SourceRecord { id: string; authors: string; year: number; title: string; edition: string; kind: string; publisher: string; url?: string }
interface Revision {
  sources?: SourceRecord[];
  sourceFixes?: Record<string, Partial<Pick<SourceRecord, 'kind' | 'edition'>>>;
  withdraw?: Array<[string, string]>;
  crossFile?: string[];
}

const q = (s: string) => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
const FILE = 'server/content/sources.ts';

export function applyRevisions(domains: string[]): { problems: string[]; report: string[] } {
  let text = readFileSync(FILE, 'utf8').replace(/\r\n/g, '\n');
  const known = new Set([...text.matchAll(/^\s+id: '([^']+)',$/gm)].map((m) => m[1]!));
  const problems: string[] = [];
  const report: string[] = [];
  const added = new Map<string, SourceRecord>();
  const fixes = new Map<string, { from: string; fix: Partial<SourceRecord> }>();

  for (const domain of domains) {
    const path = `data/pipeline/batch/${domain}-revision.json`;
    if (!existsSync(path)) {
      problems.push(`${domain}: no sidecar at ${path}`);
      continue;
    }
    const r = JSON.parse(readFileSync(path, 'utf8')) as Revision;
    // Text written through the wrong code page ("Â§" for "§") is refused, never merged.
    if (/Ã|Â|â€/.test(JSON.stringify(r))) problems.push(`${domain}: sidecar holds mis-encoded text (Ã, Â, or â€); rewrite it as UTF-8`);
    for (const s of r.sources ?? []) {
      const missing = (['id', 'authors', 'year', 'title', 'edition', 'kind', 'publisher'] as const).filter((k) => !s[k]);
      if (missing.length) problems.push(`${domain}: source ${s.id ?? '?'} lacks ${missing.join(', ')}`);
      if (!(SOURCE_KINDS as readonly string[]).includes(s.kind)) problems.push(`${domain}: source ${s.id} has kind '${s.kind}'`);
      if (s.title?.length > 200 || s.edition?.length > 160) problems.push(`${domain}: source ${s.id} title or edition is too long (200 / 160)`);
      const twin = added.get(s.id);
      if (known.has(s.id)) report.push(`${domain}: source ${s.id} already exists; the sidecar record is ignored`);
      else if (twin && JSON.stringify(twin) !== JSON.stringify(s)) problems.push(`${domain}: source ${s.id} is described differently by another sidecar`);
      else added.set(s.id, s);
    }
    for (const [id, fix] of Object.entries(r.sourceFixes ?? {})) {
      if (!known.has(id)) problems.push(`${domain}: sourceFix for unknown source ${id}`);
      if (fix.kind && !(SOURCE_KINDS as readonly string[]).includes(fix.kind)) problems.push(`${domain}: sourceFix ${id} kind '${fix.kind}'`);
      const prev = fixes.get(id);
      if (prev && JSON.stringify(prev.fix) !== JSON.stringify(fix)) problems.push(`${domain}: sourceFix ${id} conflicts with ${prev.from}`);
      fixes.set(id, { from: domain, fix });
    }
    for (const [id, why] of r.withdraw ?? []) report.push(`WITHDRAW ${domain}: ${id}: ${why}`);
    for (const c of r.crossFile ?? []) report.push(`CROSSFILE ${domain}: ${c}`);
  }
  if (problems.length) return { problems, report };

  for (const [id, { fix }] of fixes) {
    const at = text.indexOf(`    id: '${id}',\n`);
    const end = text.indexOf('\n  },', at);
    let block = text.slice(at, end);
    for (const [k, v] of Object.entries(fix)) {
      const re = new RegExp(`^    ${k}: '(?:[^'\\\\]|\\\\.)*',$`, 'm');
      if (!re.test(block)) {
        problems.push(`sourceFix ${id}: no ${k} field to change`);
        continue;
      }
      block = block.replace(re, `    ${k}: ${q(String(v))},`);
    }
    text = text.slice(0, at) + block + text.slice(end);
    report.push(`fixed ${id}: ${JSON.stringify(fix)}`);
  }
  if (problems.length) return { problems, report };
  const records = [...added.values()]
    .map((s) => `  {\n    id: ${q(s.id)},\n    authors: ${q(s.authors)},\n    year: ${s.year},\n    title: ${q(s.title)},\n    edition: ${q(s.edition)},\n    kind: ${q(s.kind)},\n    publisher: ${q(s.publisher)},${s.url ? `\n    url: ${q(s.url)},` : ''}\n  },`)
    .join('\n');
  if (records) {
    const end = text.lastIndexOf('\n];');
    text = `${text.slice(0, end)}\n${records}${text.slice(end)}`;
  }
  writeFileSync(FILE, text);
  report.unshift(`added ${added.size} sources, fixed ${fixes.size}`);
  return { problems, report };
}

const domains = process.argv.slice(2);
if (domains.length) {
  const { problems, report } = applyRevisions(domains);
  if (report.length) console.log(report.join('\n'));
  if (problems.length) {
    console.error(`Nothing written:\n- ${problems.join('\n- ')}`);
    process.exit(1);
  }
}
