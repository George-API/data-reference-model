// Preflight: can the starter content seed a fresh library? Run after a batch merge, before `npm run check`.
// It names the problems that otherwise surface as dozens of cascading test failures (a missing placement crashes
// the server at boot; an unknown source or an invalid source record stops every fresh seed, so tests and e2e fail).
// Usage: npm run preflight   (exit 1 when anything blocks a seed; tests/preflight.test.ts gates the same in check)
import { pathToFileURL } from 'node:url';
import { assets, starterBundle } from '../server/content/index.ts';
import { sources } from '../server/content/sources.ts';
import { DOMAINS, PLACEMENT } from '../shared/framework.ts';
import { SOURCE_KINDS } from '../shared/vocab.ts';
import { openDatabase } from '../server/db.ts';
import { ensureSeeded } from '../server/library.ts';
import { AppError } from '../server/errors.ts';

import { plannedNames, plannedTerm } from './planned-term.ts';

interface Inputs {
  assets: Array<{ id: string; title: string; sources: Array<[string, ...unknown[]]> }>;
  sources: Array<{ id: string; kind: string }>;
  domains: Array<{ subdomains: Array<{ id: string; planned: string[] }> }>;
  placement: ReadonlyMap<string, unknown>;
  bundle: typeof starterBundle;
}

const CONTENT: Inputs = { assets, sources, domains: DOMAINS, placement: PLACEMENT, bundle: starterBundle };

/** Problems that block a fresh seed; empty when the content is ready for `npm run check`. Inputs are injectable for tests. */
export function preflight(input: Partial<Inputs> = {}): string[] {
  const { assets, sources, domains: DOMAINS, placement: PLACEMENT, bundle } = { ...CONTENT, ...input };
  const problems: string[] = [];
  const known = new Set(sources.map((s) => s.id));
  const kinds = new Set<string>(SOURCE_KINDS);

  const dupes = (ids: string[]) => ids.filter((id, i) => ids.indexOf(id) !== i);
  for (const id of new Set(dupes(assets.map((a) => a.id)))) problems.push(`${id}: defined by more than one entry in the content files`);
  for (const id of new Set(dupes(sources.map((s) => s.id)))) problems.push(`source ${id}: more than one record in server/content/sources.ts`);
  for (const a of assets) {
    if (!PLACEMENT.has(a.id)) problems.push(`${a.id}: no placement in shared/framework.ts (merge its sidecar: scripts/merge-batch.ts)`);
    for (const [id] of a.sources) if (!known.has(id)) problems.push(`${a.id}: cites ${id}, which has no record in server/content/sources.ts`);
  }
  for (const s of sources) if (!kinds.has(s.kind)) problems.push(`source ${s.id}: kind '${s.kind}' is not one of ${SOURCE_KINDS.join(', ')} (MODEL.md §3.4)`);

  // A planned gap that is already an entry contradicts the framework: the gap is filled.
  const placedEntries = assets.filter((a) => PLACEMENT.has(a.id));
  for (const d of DOMAINS)
    for (const s of d.subdomains)
      for (const p of s.planned) {
        const hit = placedEntries.find((a) => plannedNames(p, a.title));
        if (hit) problems.push(`${s.id}: planned item "${plannedTerm(p)}" is already the entry ${hit.id}; remove it from PLANNED`);
      }
  const placed = new Set(assets.map((a) => a.id));
  for (const id of PLACEMENT.keys()) if (!placed.has(id)) problems.push(`${id}: placed in shared/framework.ts but defined in no content file`);

  // The real test: seed a fresh library exactly as the server and e2e do. This also catches schema limits.
  if (!problems.length) {
    const db = openDatabase(':memory:');
    try {
      ensureSeeded(db, bundle);
    } catch (e) {
      // Any failure is a finding to name, not a crash: database errors (a duplicate key) too, not only validation.
      const fields = e instanceof AppError ? Object.entries(e.fields ?? {}).map(([k, v]) => `${k}: ${v}`) : [];
      const message = e instanceof Error ? e.message : String(e);
      problems.push(`fresh seed fails: ${message}${fields.length ? ` (${fields.slice(0, 10).join('; ')}${fields.length > 10 ? `; and ${fields.length - 10} more` : ''})` : ''}`);
    } finally {
      db.close();
    }
  }
  return problems;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const problems = preflight();
  if (problems.length) {
    console.error(`Preflight: ${problems.length} problem(s) block a fresh seed:\n- ${problems.join('\n- ')}`);
    process.exit(1);
  }
  console.log(`Preflight passed: ${CONTENT.assets.length} entries placed, every source known and typed, a fresh library seeds.`);
}
