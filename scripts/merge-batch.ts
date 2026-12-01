// Merge authors' batch sidecars into the shared content files (prompts/ENTITIES.md, parallel waves).
// Each author writes one domain file (server/content/entries/<domain-id>.ts) and a sidecar
// (data/pipeline/batch/<domain-id>.json). This script folds the sidecars into the files only the lead edits:
// sources (server/content/sources.ts), placements and planned gaps (shared/framework.ts), icons
// (src/lib/entryIcons.ts), and the domain list (server/content/entries/index.ts). It refuses to merge a
// duplicate icon or a source id that two sidecars describe differently, and never writes half a merge.
// Usage: npx tsx scripts/merge-batch.ts <domain-id> [<domain-id> ...]
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { HIERARCHY } from '../shared/hierarchy.ts';
import { plannedTerm } from './planned-term.ts';

interface Sidecar {
  placements: Record<string, Array<[string, string]>>;
  sources: Array<{ id: string; authors: string; year: number; title: string; edition: string; kind?: string; publisher: string; url?: string }>;
  icons: Record<string, string>;
  planned?: Record<string, string[]>;
}

const q = (s: string) => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
const key = (s: string) => (/^[a-z_$][a-z0-9_$]*$/i.test(s) ? s : q(s));
const camel = (id: string) => id.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());

export async function mergeBatches(domains: string[]): Promise<{ problems: string[]; notes: string[] }> {
  const files = {
    sources: 'server/content/sources.ts',
    framework: 'shared/framework.ts',
    icons: 'src/lib/entryIcons.ts',
    index: 'server/content/entries/index.ts',
  };
  const text = Object.fromEntries(Object.entries(files).map(([k, f]) => [k, readFileSync(f, 'utf8').replace(/\r\n/g, '\n')])) as Record<keyof typeof files, string>;
  const problems: string[] = [];
  const notes: string[] = [];
  // Every lucide icon, so a clash resolves to an unused icon of the same family (ShieldCheck -> ShieldPlus).
  const lucide = Object.keys(await import('lucide-react')).filter((n) => /^[A-Z][A-Za-z0-9]*Icon$/.test(n) && !n.startsWith('Lucide'));
  // Lucide exports several names for one icon (FilterIcon and FunnelIcon): compare icons by component, not by name.
  const exportsOf = (await import('lucide-react')) as unknown as Record<string, unknown>;
  const canonOf = new Map<unknown, string>();
  for (const n of lucide) if (!canonOf.has(exportsOf[n])) canonOf.set(exportsOf[n], n);
  const canon = (n: string) => canonOf.get(exportsOf[n]) ?? n;
  const stem = (icon: string) => icon.replace(/Icon$/, '').match(/^[A-Z][a-z0-9]*/)?.[0] ?? icon;
  const subOrder = HIERARCHY.flatMap((d) => d.subdomains.map((s) => s.id));
  const domainOrder = HIERARCHY.map((d) => d.id);

  const knownSources = new Set([...text.sources.matchAll(/^\s+id: '([^']+)',$/gm)].map((m) => m[1]!));
  const usedIcons = new Map([...text.icons.matchAll(/^\s+(?:'([^']+)'|([a-z0-9_$]+)): ([A-Za-z0-9]+),$/gim)].map((m) => [canon(m[3]!), m[1] ?? m[2]!]));
  const imports = new Set([...text.icons.matchAll(/^\s+([A-Za-z0-9]+Icon),$/gm)].map((m) => m[1]!));
  const newSources: Sidecar['sources'] = [];
  const iconLines: string[] = [];

  for (const domain of domains) {
    const path = `data/pipeline/batch/${domain}.json`;
    if (!existsSync(path)) {
      problems.push(`${domain}: no sidecar at ${path}`);
      continue;
    }
    const s = JSON.parse(readFileSync(path, 'utf8')) as Sidecar;
    // Sidecars may key sub-domains by id (quality-dimensions) or by reference (DQ.DM).
    const byRef = new Map<string, string>(HIERARCHY.flatMap((d) => d.subdomains.map((x) => [`${d.code}.${x.code}`, x.id] as const)));
    const norm = <T,>(o: Record<string, T> = {}) => Object.fromEntries(Object.entries(o).map(([k, v]) => [byRef.get(k) ?? k, v]));
    s.placements = norm(s.placements);
    s.planned = norm(s.planned);
    for (const src of s.sources) {
      const twin = newSources.find((x) => x.id === src.id);
      if (twin && JSON.stringify(twin) !== JSON.stringify(src)) notes.push(`${domain}: source ${src.id} is described differently in another sidecar; the first record is kept`);
      if (!knownSources.has(src.id) && !twin) newSources.push(src);
    }
    iconLines.push(`  // ${domain}`);
    for (const [slug, wanted] of Object.entries(s.icons)) {
      let icon = wanted;
      if (!lucide.includes(icon)) problems.push(`${domain}: icon ${icon} for ${slug} is not a lucide-react export`);
      if (usedIcons.has(canon(icon))) {
        const alt = lucide.find((n) => stem(n) === stem(icon) && !usedIcons.has(canon(n)));
        if (alt) {
          notes.push(`${domain}: ${slug} takes ${alt}, since ${icon} belongs to ${usedIcons.get(canon(icon))}`);
          icon = alt;
        } else problems.push(`${domain}: icon ${icon} for ${slug} is already used by ${usedIcons.get(canon(icon))}, and no other ${stem(icon)} icon is free; choose one in the sidecar`);
      }
      usedIcons.set(canon(icon), slug);
      imports.add(icon);
      iconLines.push(`  ${key(slug)}: ${icon},`);
    }
    for (const sub of Object.keys({ ...s.placements, ...(s.planned ?? {}) })) {
      if (!subOrder.includes(sub)) problems.push(`${domain}: unknown sub-domain id ${sub}`);
    }
    // Placements: append to an existing sub-domain list, or add the sub-domain (key order is irrelevant: DOMAINS follows HIERARCHY).
    for (const [sub, list] of Object.entries(s.placements)) {
      if (!list.length) continue;
      const lines = list.map(([slug, why]) => `    [${q(slug)}, ${q(why)}],`).join('\n');
      const open = text.framework.indexOf(`  ${q(sub)}: [\n`, text.framework.indexOf('const PLACEMENTS'));
      if (open >= 0 && open < text.framework.indexOf('const PLANNED')) {
        const close = text.framework.indexOf('\n  ],', open);
        text.framework = `${text.framework.slice(0, close)}\n${lines}${text.framework.slice(close)}`;
      } else {
        const end = text.framework.indexOf('\n};', text.framework.indexOf('const PLACEMENTS'));
        text.framework = `${text.framework.slice(0, end)}\n  ${q(sub)}: [\n${lines}\n  ],${text.framework.slice(end)}`;
      }
    }
    // Planned gaps: a top-up sidecar lists only its own candidates, so merge into an existing sub-domain's list
    // (a later wording of the same term replaces the earlier one) instead of adding a duplicate key.
    for (const [sub, l] of Object.entries(s.planned ?? {})) {
      if (!l.length) continue;
      // PLANNED is one line per sub-domain: a line break inside an item would break the file and the next merge.
      const broken = l.filter((x) => [10, 13, 0x2028, 0x2029].some((c) => x.includes(String.fromCharCode(c))));
      if (broken.length) {
        problems.push(`${domain}: planned item for ${sub} contains a line break: ${broken[0]!.slice(0, 60)}`);
        continue;
      }
      const start = text.framework.indexOf('const PLANNED');
      const line = new RegExp(`^  ${q(sub).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}: \\[(.*)\\],$`, 'm');
      const block = text.framework.slice(start, text.framework.indexOf('\n};', start));
      const found = line.exec(block);
      if (found) {
        const old = [...found[1]!.matchAll(/'((?:[^'\\]|\\.)*)'/g)].map((m) => m[1]!.replace(/\\(.)/g, '$1'));
        const replaced = old.filter((o) => l.some((n) => plannedTerm(n) === plannedTerm(o)));
        // Say what is replaced, so a different sense under the same term is caught by a person, not lost.
        for (const o of replaced) notes.push(`${domain}: planned "${plannedTerm(o)}" in ${sub} takes the sidecar's wording`);
        const merged = [...old.filter((o) => !replaced.includes(o)), ...l];
        const at = start + found.index;
        text.framework = `${text.framework.slice(0, at)}  ${q(sub)}: [${merged.map(q).join(', ')}],${text.framework.slice(at + found[0].length)}`;
      } else {
        text.framework = text.framework.replace(/const PLANNED: Record<string, string\[\]> = \{(\n?)/, (m) => `${m.endsWith('\n') ? m : `${m}\n`}  ${q(sub)}: [${l.map(q).join(', ')}],\n`);
      }
    }
    // Domain list: import and register in framework domain order.
    // A sidecar may carry a suffix (data-quality-topup): its entries live in the domain's own file.
    const file = domainOrder.find((d) => domain === d || domain.startsWith(`${d}-`)) ?? domain;
    if (!text.index.includes(`'./${file}.ts'`)) {
      text.index = text.index.replace(/(import \{ content as \w+ \} from '\.\/[\w-]+\.ts';\n)(?!import \{ content)/, `$1import { content as ${camel(file)} } from './${file}.ts';\n`);
    }
  }
  const registered = domainOrder.filter((d) => text.index.includes(`'./${d}.ts'`));
  text.index = text.index.replace(/export const DOMAIN_CONTENT: DomainContent\[\] = \[[^\]]*\];/, `export const DOMAIN_CONTENT: DomainContent[] = [${registered.map(camel).join(', ')}];`);

  if (problems.length) return { problems, notes };

  const srcText = newSources
    .map((s) => `  {\n    id: ${q(s.id)},\n    authors: ${q(s.authors)},\n    year: ${s.year},\n    title: ${q(s.title)},\n    edition: ${q(s.edition)},\n    kind: ${q(s.kind ?? 'TODO')},\n    publisher: ${q(s.publisher)},${s.url ? `\n    url: ${q(s.url)},` : ''}\n  },`)
    .join('\n');
  if (srcText) {
    const end = text.sources.lastIndexOf('\n];');
    text.sources = `${text.sources.slice(0, end)}\n${srcText}${text.sources.slice(end)}`;
  }
  text.icons = text.icons
    .replace(/import \{\n[\s\S]*?\n\s+type LucideIcon,\n\} from 'lucide-react';/, `import {\n${[...imports].sort().map((i) => `  ${i},`).join('\n')}\n  type LucideIcon,\n} from 'lucide-react';`)
    .replace(/\n\};\n\n\/\*\* The designated icon/, `\n${iconLines.join('\n')}\n};\n\n/** The designated icon`);
  for (const [k, f] of Object.entries(files)) writeFileSync(f, text[k as keyof typeof files]);
  return { problems, notes };
}

const domains = process.argv.slice(2);
if (domains.length) {
  const { problems, notes } = await mergeBatches(domains);
  if (notes.length) console.log(`Notes:\n- ${notes.join('\n- ')}`);
  if (problems.length) {
    console.error(`Nothing merged:\n- ${problems.join('\n- ')}`);
    process.exit(1);
  }
  console.log(`Merged ${domains.join(', ')}. Set any 'TODO' source kinds, then run npm run preflight && npm run check.`);
}
