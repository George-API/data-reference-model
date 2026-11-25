// The gates of docs/STANDARD.md §7, measured on the framework and the starter content.
// One measurement for every process (structure review, entries, release), so numbers never drift between them.
// Gated metrics fail `npm run check` (tests/standard.test.ts); reported metrics wait for real entries (Phases 4 and 5).
// Usage: npm run metrics            (markdown report)
//        npm run metrics -- --json  (machine-readable)
import { pathToFileURL } from 'node:url';
import {
  DOMAINS,
  FRAMEWORK,
  HIERARCHY,
  HIERARCHY_VERSION,
  MAPPING_SOURCES,
  MATCH_TYPES,
  NAMED_OVERLAPS,
  PLACEMENT,
  type HierarchyDomain,
} from '../shared/framework.ts';
import { HIERARCHICAL_RELATIONS, ROLES, SYMMETRIC_RELATIONS, type AssetData, type RelationType } from '../shared/schema.ts';
import { starterBundle } from '../server/content/index.ts';

export interface Metric {
  id: string;
  name: string;
  value: string;
  threshold: string;
  pass: boolean;
  /** Gated metrics fail the check; reported ones are shown until the content exists to gate them. */
  gate: boolean;
  detail?: string;
}

/** Comparison key for terms and aliases: case, apostrophes, and punctuation do not distinguish labels (E8). */
export const labelKey = (s: string) => s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

/**
 * The model gates on the frozen hierarchy (M3, M4, M10), plus reference integrity (C1):
 * every code and id unique, and every code a boundary note names exists.
 */
export function measureModel(h: readonly HierarchyDomain[] = HIERARCHY) {
  const subs = h.flatMap((d) => d.subdomains.map((s) => ({ d, s, ref: `${d.code}.${s.code}` })));
  const nodes = [...h.map((d) => ({ ref: d.code, n: d as typeof d | (typeof subs)[number]['s'] })), ...subs.map((x) => ({ ref: x.ref, n: x.s }))];
  const known = new Set(nodes.map((x) => x.ref));
  const incomplete = nodes.filter(({ n }) => !n.question.trim().endsWith('?') || !n.scope.trim() || !n.boundary.trim() || !n.mappings.length).map((x) => x.ref);
  const badMappings = nodes.filter(({ n }) => n.mappings.some(([src, cat, match]) => !(src in MAPPING_SOURCES) || !cat.trim() || !MATCH_TYPES.includes(match))).map((x) => x.ref);
  const badSubCounts = h.filter((d) => d.subdomains.length < 3 || d.subdomains.length > 8).map((d) => `${d.code} ${d.subdomains.length}`);
  const dupes = [...new Set(nodes.map((x) => x.ref).filter((r, i, a) => a.indexOf(r) !== i))];
  const dupeIds = [...new Set(nodes.map((x) => x.n.id).filter((r, i, a) => a.indexOf(r) !== i))];
  const domainCodes = new Set(h.map((d) => d.code));
  const dangling = nodes.flatMap(({ ref, n }) =>
    [...n.boundary.matchAll(/\b([A-Z]{2})(\.[A-Z]{2})?\b/g)].filter((m) => domainCodes.has(m[1]!)).map((m) => m[0]).filter((c) => !known.has(c)).map((c) => `${ref} names ${c}`),
  );
  const metrics: Metric[] = [
    { id: 'M3', name: 'Nodes with question, scope, boundary, and mapping', value: `${nodes.length - incomplete.length} of ${nodes.length}`, threshold: '100%', pass: !incomplete.length, gate: true, detail: incomplete.join(', ') || undefined },
    { id: 'M4a', name: 'Domains', value: String(h.length), threshold: '6 to 10', pass: h.length >= 6 && h.length <= 10, gate: true },
    { id: 'M4b', name: 'Domains outside 3 to 8 sub-domains', value: String(badSubCounts.length), threshold: '0', pass: !badSubCounts.length, gate: true, detail: badSubCounts.join(', ') || undefined },
    { id: 'M10', name: 'Nodes whose mappings are all typed and sourced', value: `${nodes.length - badMappings.length} of ${nodes.length}`, threshold: '100%', pass: !badMappings.length, gate: true, detail: badMappings.join(', ') || undefined },
    { id: 'C1a', name: 'Duplicate node codes or ids', value: String(dupes.length + dupeIds.length), threshold: '0', pass: !dupes.length && !dupeIds.length, gate: true, detail: [...dupes, ...dupeIds].join(', ') || undefined },
    { id: 'C1b', name: 'Boundary notes naming an unknown node', value: String(dangling.length), threshold: '0', pass: !dangling.length, gate: true, detail: dangling.join('; ') || undefined },
  ];
  return { version: HIERARCHY_VERSION, domains: h.length, subdomains: subs.length, metrics };
}

/** A cycle in a directed graph, as a list of ids, or null. */
export function findCycle(edges: Array<[string, string]>): string[] | null {
  const next = new Map<string, string[]>();
  for (const [a, b] of edges) next.set(a, [...(next.get(a) ?? []), b]);
  const state = new Map<string, 'open' | 'done'>();
  const stack: string[] = [];
  const visit = (n: string): string[] | null => {
    if (state.get(n) === 'done') return null;
    if (state.get(n) === 'open') return [...stack.slice(stack.indexOf(n)), n];
    state.set(n, 'open');
    stack.push(n);
    for (const m of next.get(n) ?? []) {
      const c = visit(m);
      if (c) return c;
    }
    stack.pop();
    state.set(n, 'done');
    return null;
  };
  for (const n of next.keys()) {
    const c = visit(n);
    if (c) return c;
  }
  return null;
}

type Entry = AssetData & { id: string };
type Link = { fromId: string; toId: string; type: RelationType };

/** The entry gates (E, R, and the content-dependent M rules), on the starter content unless given other content. */
export function measure(content?: { entries: Entry[]; relations: Link[] }, today = new Date()) {
  const b = starterBundle();
  const entries = content?.entries ?? (b.assets as unknown as Entry[]);
  const relations = content?.relations ?? (b.relations as Link[]);
  const domainOf = (id: string) => PLACEMENT.get(id)?.domainId ?? entries.find((e) => e.id === id)?.domainId;
  const pct = (x: number) => `${(x * 100).toFixed(0)}%`;

  // E4: every entry cites at least one source.
  const unsourced = entries.filter((e) => !e.sources.length).map((e) => e.id);
  // E8: every term and alias belongs to exactly one entry.
  const owners = new Map<string, Set<string>>();
  for (const e of entries) for (const t of [e.title, ...e.aliases.map((a) => a.term)]) owners.set(labelKey(t), new Set([...(owners.get(labelKey(t)) ?? []), e.id]));
  const shared = [...owners].filter(([, ids]) => ids.size > 1).map(([t, ids]) => `${t}: ${[...ids].join(', ')}`);
  // E13 (reported): reviewed within 12 months, or 6 for emerging entries.
  const stale = entries.filter((e) => {
    if (!e.reviewed) return true;
    const months = (today.getTime() - Date.parse(e.reviewed)) / (30.44 * 864e5);
    return months > (e.authority === 'emerging' ? 6 : 12);
  });
  // E14: facet limits. The schema enforces them on input; this proves the content honours them.
  const facetBreaks = entries.filter((e) => {
    const core = e.roles.filter((r) => r.level === 'core').length;
    const roleOk = e.foundation ? core === 0 : core >= 1 && core <= 4;
    const life = e.lifecycle;
    const lifeOk = life.length >= 1 && life.length <= 2 && (!life.includes('cross-cutting') || life.length === 1);
    return !roleOk || e.roles.length - core > 4 || !lifeOk;
  });
  // R2: no reversed duplicates of symmetric types (self-links and exact duplicates are impossible in the store).
  const seen = new Set(relations.map((r) => `${r.fromId}|${r.type}|${r.toId}`));
  const reversed = relations.filter((r) => SYMMETRIC_RELATIONS.has(r.type) && seen.has(`${r.toId}|${r.type}|${r.fromId}`));
  // R3: hierarchy and prerequisite links form no cycles.
  const hierarchyCycle = findCycle(relations.filter((r) => HIERARCHICAL_RELATIONS.has(r.type)).map((r) => [r.fromId, r.toId]));
  const requiresCycle = findCycle(relations.filter((r) => r.type === 'requires').map((r) => [r.fromId, r.toId]));
  // R4: every entry has at least one relation inside its own domain.
  const anchored = new Set(relations.filter((r) => domainOf(r.fromId) === domainOf(r.toId)).flatMap((r) => [r.fromId, r.toId]));
  const isolated = entries.filter((e) => !anchored.has(e.id)).map((e) => e.id);
  // R5 and R6: hierarchical pairs carry no associative link; a pair is never both contrasting and confused.
  const pairKey = (a: string, c: string) => [a, c].sort().join('|');
  const typesByPair = new Map<string, Set<RelationType>>();
  for (const r of relations) typesByPair.set(pairKey(r.fromId, r.toId), new Set([...(typesByPair.get(pairKey(r.fromId, r.toId)) ?? []), r.type]));
  const r5 = [...typesByPair].filter(([, t]) => [...t].some((x) => HIERARCHICAL_RELATIONS.has(x)) && [...t].some((x) => !HIERARCHICAL_RELATIONS.has(x))).map(([k]) => k);
  const r6 = [...typesByPair].filter(([, t]) => t.has('contrasts_with') && t.has('confused_with')).map(([k]) => k);

  // M4c (reported until Phase 5): entries per sub-domain, 3 to 15.
  const subSizes = DOMAINS.flatMap((d) => d.subdomains.map((s) => ({ ref: `${d.code}.${s.code}`, n: s.entries.length })));
  const offSize = subSizes.filter((s) => s.n < 3 || s.n > 15);
  // M7 (reported until Phase 4): role span, sole-core share, and named overlaps. Foundation entries are excluded.
  const tagged = entries.filter((e) => !e.foundation);
  const span = ROLES.map((role) => ({ role, n: new Set(tagged.filter((e) => e.roles.some((r) => r.role === role && r.level === 'core')).map((e) => domainOf(e.id))).size }));
  const narrow = span.filter((s) => s.n < 3);
  const dominated = DOMAINS.flatMap((d) => {
    const own = tagged.filter((e) => domainOf(e.id) === d.id);
    const sole = new Map<string, number>();
    for (const e of own) {
      const core = e.roles.filter((r) => r.level === 'core');
      if (core.length === 1) sole.set(core[0]!.role, (sole.get(core[0]!.role) ?? 0) + 1);
    }
    const share = own.length ? Math.max(0, ...sole.values()) / own.length : 0;
    return share > 0.8 ? [`${d.code} ${pct(share)} of ${own.length}`] : [];
  });
  const thinOverlaps = NAMED_OVERLAPS.filter(([a, c]) => tagged.filter((e) => e.roles.some((r) => r.role === a) && e.roles.some((r) => r.role === c)).length < 5);

  const list = (xs: string[], max = 12) => (xs.length ? xs.slice(0, max).join(', ') + (xs.length > max ? `, and ${xs.length - max} more` : '') : undefined);
  const metrics: Metric[] = [
    { id: 'E4', name: 'Entries with at least one source', value: `${entries.length - unsourced.length} of ${entries.length}`, threshold: '100%', pass: !unsourced.length, gate: true, detail: list(unsourced) },
    { id: 'E8', name: 'Terms and aliases owned by more than one entry', value: String(shared.length), threshold: '0', pass: !shared.length, gate: true, detail: list(shared) },
    { id: 'E14', name: 'Entries outside the facet limits', value: String(facetBreaks.length), threshold: '0', pass: !facetBreaks.length, gate: true, detail: list(facetBreaks.map((e) => e.id)) },
    { id: 'R2', name: 'Reversed duplicates of symmetric links', value: String(reversed.length), threshold: '0', pass: !reversed.length, gate: true },
    { id: 'R3', name: 'Cycles in kind of, part of, or requires', value: String(Number(Boolean(hierarchyCycle)) + Number(Boolean(requiresCycle))), threshold: '0', pass: !hierarchyCycle && !requiresCycle, gate: true, detail: [hierarchyCycle, requiresCycle].filter(Boolean).map((c) => c!.join(' → ')).join('; ') || undefined },
    { id: 'R4', name: 'Entries with no link inside their own domain', value: String(isolated.length), threshold: '0', pass: !isolated.length, gate: true, detail: list(isolated) },
    { id: 'R5', name: 'Hierarchical pairs that also carry an associative link', value: String(r5.length), threshold: '0', pass: !r5.length, gate: true, detail: list(r5) },
    { id: 'R6', name: 'Pairs both contrasting and often confused', value: String(r6.length), threshold: '0', pass: !r6.length, gate: true, detail: list(r6) },
    { id: 'E13', name: 'Entries reviewed within 12 months (6 if emerging)', value: `${entries.length - stale.length} of ${entries.length}`, threshold: '100%', pass: !stale.length, gate: false, detail: list(stale.map((e) => e.id)) },
    { id: 'M4c', name: 'Sub-domains outside 3 to 15 entries', value: `${offSize.length} of ${subSizes.length}`, threshold: '0', pass: !offSize.length, gate: false, detail: 'Gated from Phase 5, when each sub-domain is written' },
    { id: 'M7a', name: 'Roles whose core entries span fewer than 3 domains', value: `${narrow.length} of ${ROLES.length}`, threshold: '0', pass: !narrow.length, gate: false, detail: 'Gated from Phase 4 (roles and paths)' },
    { id: 'M7b', name: 'Domains over 80% sole-core to one role', value: String(dominated.length), threshold: '0', pass: !dominated.length, gate: false, detail: list(dominated) },
    { id: 'M7c', name: 'Named overlaps sharing fewer than 5 entries', value: `${thinOverlaps.length} of ${NAMED_OVERLAPS.length}`, threshold: '0', pass: !thinOverlaps.length, gate: false },
    { id: 'M8', name: 'Roles with a path through their core entries', value: `0 of ${ROLES.length}`, threshold: '100%', pass: false, gate: false, detail: 'Phase 4 writes one path per role' },
  ];
  return { metrics, counts: { entries: entries.length, subdomains: subSizes.length, domains: DOMAINS.length, links: relations.length, sources: b.sources.length } };
}

function report() {
  const { metrics, counts } = measure();
  const model = measureModel();
  const row = (m: Metric) => `| ${m.id} | ${m.name} | ${m.value} | ${m.threshold} | ${m.pass ? 'pass' : m.gate ? 'FAIL' : 'not yet'} |`;
  const head = ['| ID | Metric | Value | Threshold | Result |', '|---|---|---|---|---|'];
  const lines = [
    `# ${FRAMEWORK.name} metrics`,
    '',
    `Hierarchy ${model.version}: ${counts.domains} domains · ${counts.subdomains} sub-domains · ${counts.entries} entries · ${counts.links} links · ${counts.sources} sources`,
    '',
    '## Model (gated)',
    '',
    ...head,
    ...model.metrics.map(row),
    '',
    '## Entries (gated)',
    '',
    ...head,
    ...metrics.filter((m) => m.gate).map(row),
    '',
    '## Reported until the content exists',
    '',
    ...head,
    ...metrics.filter((m) => !m.gate).map(row),
    '',
    ...[...model.metrics, ...metrics].filter((m) => m.detail).map((m) => `- **${m.id}:** ${m.detail}`),
  ];
  console.log(lines.join('\n'));
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  if (process.argv.includes('--json')) console.log(JSON.stringify({ ...measure(), model: measureModel() }, null, 2));
  else report();
}
