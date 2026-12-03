// Mints identifiers for newly admitted entries, so no author numbers by hand (docs/MODEL.md §6).
// Usage: npm run mint -- <sub-domain code or id> <slug> [slug ...]      admit: new identifiers, in order of admission
//        npm run mint -- --move <sub-domain code or id> <slug>          move: a new reference; the identifier stays
//   e.g. npm run mint -- GV.SM data-governance data-strategy
// Prints the lines to add to PERSISTENT_IDS (shared/identifiers.ts) and ENTRY_REFS and RETIRED_REFS
// (shared/framework.ts). Gate C1c (npm run check) proves the result.
import { pathToFileURL } from 'node:url';
import { DOMAINS, DOMAIN_REFS, ENTRY_REFS, RETIRED_ENTRIES, RETIRED_REFS, SUBDOMAIN_REFS } from '../shared/framework.ts';
import { PERSISTENT_IDS, RETIRED_IDS, isPlaceholder, nextPid, nextRef } from '../shared/identifiers.ts';
import { ID_PATTERN } from '../shared/schema.ts';
import { DOMAIN_CONTENT } from '../server/content/entries/index.ts';

/** Entries held from release (status draft): never offered for minting. */
export const draftIds = (): Set<string> => new Set(DOMAIN_CONTENT.flatMap((d) => d.entries.filter((e) => e.status === 'draft').map((e) => e.id)));

export interface Minted {
  slug: string;
  pid: string;
  ref: string;
}

/** The sub-domain reference (`GV.SM`) for a code or a sub-domain id, or undefined. */
export function subRef(sub: string): string | undefined {
  for (const d of DOMAINS)
    for (const s of d.subdomains) {
      const ref = `${DOMAIN_REFS[d.id]}.${SUBDOMAIN_REFS[s.id]}`;
      if (sub.toUpperCase() === ref || sub === s.id) return ref;
    }
  return undefined;
}

/** Identifiers for each slug, in order, continuing from the given maps (the real ones by default). Throws on misuse. */
export function mint(
  sub: string,
  slugs: string[],
  maps = { pids: PERSISTENT_IDS, retiredIds: RETIRED_IDS, refs: ENTRY_REFS, retiredRefs: RETIRED_REFS, retiredEntries: RETIRED_ENTRIES },
  drafts: ReadonlySet<string> = draftIds(),
): Minted[] {
  const ref = subRef(sub);
  if (!ref) throw new Error(`Unknown sub-domain "${sub}": give its code (GV.SM) or id`);
  if (!slugs.length) throw new Error('Give at least one entry slug');
  const pids = { ...maps.pids };
  const refs = { ...maps.refs };
  return slugs.map((slug) => {
    if (!ID_PATTERN.test(slug)) throw new Error(`"${slug}" is not a slug (lowercase letters, numbers, hyphens)`);
    if (isPlaceholder(slug)) throw new Error(`"${slug}" is a placeholder fixture; fixtures take no identifiers`);
    if (drafts.has(slug)) throw new Error(`"${slug}" is a draft held from release; publish it (A1 passing) before minting`);
    if (slug in pids || slug in refs) throw new Error(`"${slug}" already has identifiers; a move keeps its persistent identifier and takes only a new reference`);
    if (slug in maps.retiredEntries) throw new Error(`"${slug}" is a retired entry; a slug is never reused`);
    const minted = { slug, pid: nextPid(pids, maps.retiredIds), ref: nextRef(ref, refs, maps.retiredRefs) };
    pids[slug] = minted.pid;
    refs[slug] = minted.ref;
    return minted;
  });
}

/** A moved entry's new reference in its new sub-domain, and the retirement of its old one (STANDARD.md C1). */
export function move(sub: string, slug: string, maps = { refs: ENTRY_REFS, retiredRefs: RETIRED_REFS }): { slug: string; from: string; ref: string } {
  const ref = subRef(sub);
  if (!ref) throw new Error(`Unknown sub-domain "${sub}": give its code (GV.SM) or id`);
  const from = maps.refs[slug];
  if (!from) throw new Error(`"${slug}" has no reference to move from; admit it instead`);
  if (from.startsWith(`${ref}-`)) throw new Error(`"${slug}" already lives in ${ref}`);
  return { slug, from, ref: nextRef(ref, maps.refs, maps.retiredRefs) };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const args = process.argv.slice(2);
  try {
    if (args[0] === '--move') {
      const m = move(args[1] ?? '', args[2] ?? '');
      console.log('// shared/framework.ts, replace in ENTRY_REFS:');
      console.log(`  '${m.slug}': '${m.ref}',`);
      console.log('// shared/framework.ts, add to RETIRED_REFS:');
      console.log(`  '${m.from}': '${m.ref}',`);
      process.exit(0);
    }
    const [sub = '', ...slugs] = args;
    const out = mint(sub, slugs);
    console.log('// shared/identifiers.ts, append to PERSISTENT_IDS:');
    for (const m of out) console.log(`  '${m.slug}': '${m.pid}',`);
    console.log('// shared/framework.ts, append to ENTRY_REFS:');
    for (const m of out) console.log(`  '${m.slug}': '${m.ref}',`);
  } catch (e) {
    console.error((e as Error).message);
    console.error('Usage: npm run mint -- <sub-domain code or id> <slug> [slug ...]   or   npm run mint -- --move <sub-domain> <slug>');
    process.exit(1);
  }
}
