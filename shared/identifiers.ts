/*
 * Persistent identifiers (docs/MODEL.md §6). Every real entry has two:
 * - a persistent identifier, DRM- plus four digits, minted in sequence, never reused, never changed by a rename
 *   or a move; machines cite it;
 * - a reference code, DD.SS-NN (shared/framework.ts ENTRY_REFS), numbered in order of admission inside its
 *   sub-domain and never reused; people cite it. A move issues a new code and retires the old one (RETIRED_REFS).
 *
 * Never number by hand: `npm run mint -- <sub-domain> <slug> [slug ...]` prints the next free identifiers.
 * The engine's placeholder fixtures (ids starting `placeholder-`) carry neither. Gate C1c checks these maps.
 */

/** Entry slug to persistent identifier, in minting order. Append only; a retired identifier moves to RETIRED_IDS. */
export const PERSISTENT_IDS: Record<string, string> = {};

/**
 * Retired persistent identifiers, each mapped to its successor's identifier (superseded), or null (withdrawn).
 * A retired identifier is never reissued, and stays resolvable.
 */
export const RETIRED_IDS: Record<string, string | null> = {};

export const PID_PATTERN = /^DRM-(\d{4})$/;
export const REF_PATTERN = /^([A-Z]{2}\.[A-Z]{2})-(\d{2})$/;
/** Fixtures that keep the engine's tests running until real entries replace them; they carry no identifiers. */
export const isPlaceholder = (id: string) => id.startsWith('placeholder-');

const pidNumber = (pid: string) => Number(PID_PATTERN.exec(pid)?.[1] ?? NaN);
const refParts = (ref: string) => {
  const m = REF_PATTERN.exec(ref);
  return m ? { sub: m[1]!, n: Number(m[2]) } : undefined;
};

/** The next persistent identifier: one past the highest ever minted, live or retired. */
export function nextPid(pids: Record<string, string> = PERSISTENT_IDS, retired: Record<string, string | null> = RETIRED_IDS): string {
  const used = [...Object.values(pids), ...Object.keys(retired)].map(pidNumber).filter(Number.isFinite);
  const n = Math.max(0, ...used) + 1;
  if (n > 9999) throw new Error('Persistent identifiers are exhausted (DRM-9999)');
  return `DRM-${String(n).padStart(4, '0')}`;
}

/** The next reference code in a sub-domain (`GV.SM`): one past the highest ever issued there, live or retired. */
export function nextRef(sub: string, refs: Record<string, string>, retired: Record<string, string | null>): string {
  const used = [...Object.values(refs), ...Object.keys(retired)].map(refParts).filter((p) => p?.sub === sub).map((p) => p!.n);
  const n = Math.max(0, ...used) + 1;
  if (n > 99) throw new Error(`Sub-domain ${sub} has no reference numbers left`);
  return `${sub}-${String(n).padStart(2, '0')}`;
}

export interface IdentifierMaps {
  /** Every live real entry with the reference of its sub-domain (`GV.SM`), from its placement. */
  entries: Array<{ id: string; sub: string }>;
  pids: Record<string, string>;
  retiredIds: Record<string, string | null>;
  refs: Record<string, string>;
  /** Retired references; sub-domain references (`GV.OL`) may also appear here and are ignored. */
  retiredRefs: Record<string, string | null>;
}

/**
 * Everything wrong with the identifier maps (STANDARD.md C1; MODEL.md §6), as readable problems.
 * Checks: format; uniqueness; numbers contiguous from 1 counting retired ones (minted in sequence, so a gap means
 * one was hand-numbered or deleted); listed in minting order; never reused; retired ones resolve to a live
 * successor; every real entry has both identifiers and nothing else does; each reference matches its placement.
 */
export function identifierProblems(m: IdentifierMaps): string[] {
  const problems: string[] = [];
  const live = new Set(m.entries.map((e) => e.id));
  const sub = new Map(m.entries.map((e) => [e.id, e.sub]));
  const dupes = (xs: string[]) => [...new Set(xs.filter((x, i) => xs.indexOf(x) !== i))];

  // Persistent identifiers.
  const pids = Object.entries(m.pids);
  for (const [id, pid] of pids) if (!PID_PATTERN.test(pid)) problems.push(`${id}: persistent identifier "${pid}" is not DRM-NNNN`);
  for (const pid of dupes(pids.map(([, p]) => p))) problems.push(`${pid} is held by more than one entry`);
  for (const pid of Object.keys(m.retiredIds)) {
    if (!PID_PATTERN.test(pid)) problems.push(`Retired identifier "${pid}" is not DRM-NNNN`);
    if (pids.some(([, p]) => p === pid)) problems.push(`${pid} is retired but reissued`);
  }
  for (const [pid, next] of Object.entries(m.retiredIds)) if (next !== null && !pids.some(([, p]) => p === next)) problems.push(`Retired ${pid} points to ${next}, which is not live`);
  const minted = [...pids.map(([, p]) => p), ...Object.keys(m.retiredIds)].map(pidNumber).filter(Number.isFinite).sort((a, b) => a - b);
  const gap = minted.findIndex((n, i) => n !== i + 1);
  if (gap >= 0) problems.push(`Persistent identifiers are not contiguous from DRM-0001: DRM-${String(gap + 1).padStart(4, '0')} is missing or repeated`);
  const order = pids.map(([, p]) => pidNumber(p));
  if (order.some((n, i) => i > 0 && n < order[i - 1]!)) problems.push('PERSISTENT_IDS is not listed in minting order');

  // Reference codes.
  const refs = Object.entries(m.refs);
  for (const [id, ref] of refs) {
    const p = refParts(ref);
    if (!p) problems.push(`${id}: reference "${ref}" is not DD.SS-NN`);
    else if (sub.has(id) && p.sub !== sub.get(id)) problems.push(`${id}: reference ${ref} does not match its placement in ${sub.get(id)}`);
  }
  for (const ref of dupes(refs.map(([, r]) => r))) problems.push(`${ref} is held by more than one entry`);
  const retiredEntryRefs = Object.entries(m.retiredRefs).filter(([r]) => /-\d+$/.test(r));
  for (const [ref, next] of retiredEntryRefs) {
    if (!refParts(ref)) problems.push(`Retired reference "${ref}" is not DD.SS-NN`);
    if (refs.some(([, r]) => r === ref)) problems.push(`${ref} is retired but reissued`);
    if (next !== null && !refs.some(([, r]) => r === next)) problems.push(`Retired ${ref} points to ${next}, which is not live`);
  }
  const perSub = new Map<string, number[]>();
  for (const r of [...refs.map(([, r]) => r), ...retiredEntryRefs.map(([r]) => r)]) {
    const p = refParts(r);
    if (p) perSub.set(p.sub, [...(perSub.get(p.sub) ?? []), p.n]);
  }
  for (const [s, ns] of perSub) {
    const sorted = [...ns].sort((a, b) => a - b);
    if (sorted.some((n, i) => n !== i + 1)) problems.push(`References in ${s} are not contiguous from ${s}-01`);
  }

  // Coverage: every real entry has both; no identifier names anything else.
  for (const id of live) {
    if (!(id in m.pids)) problems.push(`${id} has no persistent identifier`);
    if (!(id in m.refs)) problems.push(`${id} has no reference`);
  }
  for (const id of new Set([...Object.keys(m.pids), ...Object.keys(m.refs)])) {
    if (isPlaceholder(id)) problems.push(`${id} is a placeholder fixture and takes no identifier`);
    else if (!live.has(id)) problems.push(`${id} holds an identifier but is not a live placed entry`);
  }
  return problems;
}
