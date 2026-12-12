// The gates of docs/STANDARD.md §7, measured on the framework and the starter content.
// One measurement for every process (structure review, entries, release), so numbers never drift between them.
// Gated metrics fail `npm run check` (tests/standard.test.ts); reported metrics wait for real entries (Phases 4 and 5).
// Usage: npm run metrics            (markdown report)
//        npm run metrics -- --json  (machine-readable)
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import {
  A1_RULING,
  DOMAINS,
  DOMAIN_REFS,
  ENTRY_REFS,
  FRAMEWORK,
  HIERARCHY,
  HIERARCHY_VERSION,
  MAPPING_SOURCES,
  MATCH_TYPES,
  NAMED_OVERLAPS,
  PLACEMENT,
  RETIRED_REFS,
  SUBDOMAIN_REFS,
  type HierarchyDomain,
} from '../shared/framework.ts';
import { PERSISTENT_IDS, RETIRED_IDS, identifierProblems, isPlaceholder, type IdentifierMaps } from '../shared/identifiers.ts';
import { AUTHORITY_LEVELS, HIERARCHICAL_RELATIONS, KINDS_FOR, ROLES, SYMMETRIC_RELATIONS, type AssetData, type Authority, type RelationType, type SourceKind } from '../shared/schema.ts';
import { starterBundle } from '../server/content/index.ts';

export interface Metric {
  id: string;
  /** Every failing item, untruncated (scripts/domain-gates.ts). */
  items?: string[];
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
type Link = { fromId: string; toId: string; type: RelationType; note?: string };
type Placement = ReadonlyMap<string, { domainId: string; subdomainId: string }>;
type SourceRecord = { id: string; year?: number; edition?: string; kind?: SourceKind; authors?: string };
export interface Content {
  entries: Entry[];
  relations: Link[];
  /** Where each entry lives; defaults to the framework's placement. */
  placement?: Placement;
  /** The source registry; defaults to the starter sources. */
  sources?: SourceRecord[];
  /** The learning paths; default to the starter paths. */
  paths?: PathRecord[];
}
type PathRecord = { id: string; steps: Array<{ assetId: string }> };

/**
 * M8 and MODEL.md §7: each role has one path, its id the role's id, through entries core to that role or foundation,
 * with every foundation step before the rest, no entry twice, and every prerequisite before what requires it, even
 * through a chain of `requires` that leaves the path. Returns one line per problem.
 */
export function pathProblems(paths: PathRecord[], entries: Entry[], relations: Link[]): string[] {
  const byId = new Map(entries.map((e) => [e.id, e]));
  const needs = new Map<string, string[]>();
  for (const r of relations) if (r.type === 'requires') needs.set(r.fromId, [...(needs.get(r.fromId) ?? []), r.toId]);
  const prerequisites = (id: string) => {
    const seen = new Set<string>();
    const walk = (x: string) => {
      for (const y of needs.get(x) ?? []) {
        if (seen.has(y)) continue;
        seen.add(y);
        walk(y);
      }
    };
    walk(id);
    return seen;
  };
  const problems: string[] = [];
  for (const role of ROLES) {
    const found = paths.filter((p) => p.id === role);
    if (found.length !== 1) {
      problems.push(`${role}: ${found.length} paths`);
      continue;
    }
    const ids = found[0]!.steps.map((s) => s.assetId);
    if (new Set(ids).size !== ids.length) problems.push(`${role}: an entry appears twice`);
    let pastFoundations = false;
    ids.forEach((id, i) => {
      const e = byId.get(id);
      if (!e) return void problems.push(`${role} step ${i + 1}: no entry ${id}`);
      if (!e.foundation && !e.roles.some((r) => r.role === role && r.level === 'core')) problems.push(`${role} step ${i + 1}: ${id} is not core to the role`);
      if (!e.foundation) pastFoundations = true;
      else if (pastFoundations) problems.push(`${role} step ${i + 1}: foundation ${id} after a non-foundation step`);
      for (const p of prerequisites(id)) if (ids.indexOf(p) > i) problems.push(`${role} step ${i + 1}: ${id} comes before its prerequisite ${p}`);
    });
  }
  return problems;
}

/**
 * M8b (reported): a path step whose direct prerequisite is not on the path, so a reader meets the step without
 * the idea it rests on. M8 cannot see this, since a prerequisite that never appears is never out of order.
 * Each line names the prerequisite's standing for the role: foundation, core, adjacent, or none.
 */
export function pathGaps(paths: PathRecord[], entries: Entry[], relations: Link[]): string[] {
  const byId = new Map(entries.map((e) => [e.id, e]));
  const gaps: string[] = [];
  for (const p of paths) {
    const ids = new Set(p.steps.map((s) => s.assetId));
    for (const id of ids)
      for (const r of relations) {
        if (r.type !== 'requires' || r.fromId !== id || ids.has(r.toId)) continue;
        const q = byId.get(r.toId);
        const standing = !q ? 'missing' : q.foundation ? 'foundation' : (q.roles.find((x) => x.role === p.id)?.level ?? 'none');
        gaps.push(`${p.id}: ${id} needs ${r.toId} (${standing})`);
      }
  }
  return gaps;
}

/** The people or bodies behind a work, as lower-case surnames or body names, for the independence test. */
export function authorKeys(authors = ''): Set<string> {
  const parts = authors.replace(/\((?:eds?|ed\.)\)|et al\.?/gi, '').split(/[;,&]| and /);
  return new Set(parts.map((p) => p.trim().split(/\s+/).at(-1)?.toLowerCase() ?? '').filter((k) => k.length > 1));
}

/**
 * Whether an entry's citations pass an authority level's test (docs/MODEL.md §3.4): `standard` needs one defining
 * citation of a standard kind; `established` and `emerging` need two defining citations of the level's kinds that are
 * independent, meaning different works, no shared author, and neither taking its definition from the other.
 */
/** A section field that holds a verdict about the source rather than a location (S3). */
export const SECTION_NOTE = /^\s*\||\b(?:does not|not in|no definition|only (?:gives|discusses|mentioned)|mentioned only|quotes|credits|read (?:in|via)|says)\b/i;

export function backs(level: Authority, cites: Entry['sources'], registry: ReadonlyMap<string, SourceRecord>): boolean {
  // A definition taken from another work (MODEL §3.4) backs a level only if both works' kinds do: a standard relaying a
  // paper backs no more than the paper (k-anonymity, B07), and a third-party page quoting a standard never carries it.
  const kindBacks = (id: string) => KINDS_FOR[level].includes(registry.get(id)?.kind as SourceKind);
  const definers = cites.filter((c) => c.defines && kindBacks(c.sourceId) && (!c.after || kindBacks(c.after)));
  if (level === 'standard') return definers.length > 0;
  const origin = (c: (typeof cites)[number]) => c.after ?? c.sourceId;
  return definers.some((a, i) =>
    definers.slice(i + 1).some((b) => {
      if (origin(a) === origin(b)) return false;
      const x = authorKeys(registry.get(origin(a))?.authors ?? registry.get(a.sourceId)?.authors);
      const y = authorKeys(registry.get(origin(b))?.authors ?? registry.get(b.sourceId)?.authors);
      return ![...x].some((k) => y.has(k));
    }),
  );
}

/** Words that end a definition's leading noun phrase: the genus stops where its delimiting characteristic starts. */
const GENUS_END = new Set(
  'that which who whose whom where when whereby in of for with by used from to on at between across within over under into through as and or about against without per'.split(' '),
);
/** Lead-ins that put the genus one step later: "a kind of X" has genus X. */
const GENUS_LEAD = /^(?:kind|type|form|class|category|variety) of /;

/**
 * The entry a definition names as its genus (E15), or undefined. The genus is the noun phrase after the leading
 * article. It names an entry when that phrase, or its longest leading part that ends at a word boundary (a relative
 * pronoun, a preposition, a comma, or the end), is another entry's preferred term or alias, variants included.
 * So "A metadata repository that ..." can name "metadata repository", never "metadata".
 */
export function genusOf(definition: string, self: string, labels: ReadonlyMap<string, string>): string | undefined {
  const words = definition
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[,;:()]/g, ' , ')
    .replace(/[^a-z0-9,]+/g, ' ')
    .trim()
    .replace(/^(?:a|an|the) /, '')
    .replace(GENUS_LEAD, '')
    .split(' ');
  for (let k = Math.min(words.length, 8); k >= 1; k--) {
    const head = words.slice(0, k);
    const next = words[k];
    if (head.includes(',') || (next !== undefined && next !== ',' && !GENUS_END.has(next))) continue;
    const owner = labels.get(head.join(' '));
    if (owner && owner !== self) return owner;
  }
  return undefined;
}

/** The entry gates (E, R, S, and the content-dependent M rules), on the starter content unless given other content. */
export function measure(content?: Content, today = new Date()) {
  const b = starterBundle();
  const entries = content?.entries ?? (b.assets as unknown as Entry[]);
  const relations = content?.relations ?? (b.relations as Link[]);
  const placement: Placement = content?.placement ?? PLACEMENT;
  const sources: SourceRecord[] = content?.sources ?? b.sources;
  const domainOf = (id: string) => placement.get(id)?.domainId ?? entries.find((e) => e.id === id)?.domainId;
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
    const lifeOk = life.length >= 1 && life.length <= 2;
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
  // R7: every often-confused-with link states the difference. Its note carries it, so the note must say something.
  const r7 = relations.filter((r) => r.type === 'confused_with' && (r.note ?? '').trim().length < 20).map((r) => `${r.fromId} ~ ${r.toId}`);
  // E15: a definition whose genus is another entry has a kind of link to it (MODEL.md §4, consistency rule).
  const labels = new Map<string, string>();
  for (const e of entries) for (const t of [e.title, ...e.aliases.map((a) => a.term)]) labels.set(labelKey(t), e.id);
  const kindOf = new Set(relations.filter((r) => r.type === 'kind_of').map((r) => `${r.fromId}|${r.toId}`));
  const e15 = entries.flatMap((e) => {
    const g = genusOf(e.definition, e.id, labels);
    return g && !kindOf.has(`${e.id}|${g}`) ? [`${e.id} (genus ${g})`] : [];
  });
  // S3: every cited source records its edition and year, and every citation names its section. A section names where
  // the claim sits; a verdict about the source ("does not define", "quotes X") is a note and belongs elsewhere (F-3xx).
  const registry = new Map(sources.map((s) => [s.id, s]));
  const s3 = entries.flatMap((e) =>
    e.sources.flatMap((c) => {
      const src = registry.get(c.sourceId);
      if (!src) return [`${e.id} cites unknown ${c.sourceId}`];
      return [
        ...(!src.edition || !src.year ? [`${c.sourceId} has no edition or year`] : []),
        ...(!c.section ? [`${e.id} cites ${c.sourceId} without a section`] : []),
        ...(c.section && SECTION_NOTE.test(c.section) ? [`${e.id} cites ${c.sourceId} with a note, not a section: "${c.section}"`] : []),
      ];
    }),
  );

  // A1: the authority level rests on sources that define the concept, of the kinds and independence the level needs.
  // A2 reports entries whose citations would pass a higher level than the one they carry (assign the highest that passes).
  // A1 is a minting gate: a draft is held from release (status draft, reason in its history note) and not offered
  // for minting, so it cannot fail it; A3 reports every draft instead (ruling, F-191). The closed list A1_RULING
  // (F-516) was published short of A1 on the maintainer's ruling: A1 skips it, A3 reports each until it passes.
  const short = (e: Entry) => !backs(e.authority, e.sources, registry);
  const held = [
    ...entries.filter((e) => e.status === 'draft').map((e) => `${e.id} (${e.history?.match(/held:[^;]*/)?.[0] ?? 'no reason recorded'})`),
    ...entries.filter((e) => e.status !== 'draft' && A1_RULING.has(e.id)).map((e) => `${e.id} (${short(e) ? 'published on ruling F-516, short of A1' : 'passes A1 now: remove from A1_RULING'})`),
  ];
  const a1 = entries.filter((e) => e.status !== 'draft' && !A1_RULING.has(e.id) && short(e));
  // A4: a withdrawn standard (its edition says so) still defines its terms, but an entry it helps define states the
  // withdrawal in its watch out or explanation (MODEL.md §3.4, ruling 1.2).
  const withdrawn = new Set(sources.filter((s) => /\bwithdrawn\b/i.test(s.edition ?? '')).map((s) => s.id));
  const a4 = entries
    .filter((e) => e.status !== 'draft' && !/\bwithdrawn\b/i.test(`${e.watchOut} ${e.explanation}`))
    .flatMap((e) => e.sources.filter((c) => c.defines && withdrawn.has(c.sourceId)).map((c) => `${e.id} (${c.sourceId})`));
  const a2 = entries.filter((e) => AUTHORITY_LEVELS.slice(0, AUTHORITY_LEVELS.indexOf(e.authority)).some((l) => backs(l, e.sources, registry)));
  // E16: a definition's genus is a concept, never the bare kind ("A technique that ...").
  const e16 = entries.filter((e) => /^(?:an?|the)\s+(?:concept|technique|design|practice|idea|thing)\b/i.test(e.definition.trim())).map((e) => e.id);
  // R8: a pair of entries carries one link, of one type (MODEL.md §5 precedence picks it).
  const linksByPair = new Map<string, string[]>();
  for (const r of relations) linksByPair.set(pairKey(r.fromId, r.toId), [...(linksByPair.get(pairKey(r.fromId, r.toId)) ?? []), r.type]);
  const r8 = [...linksByPair].filter(([, t]) => t.length > 1).map(([k, t]) => `${k.replace('|', ' ~ ')} (${t.join(', ')})`);
  // R9 (reported): related to above a fifth of an entry's links is a finding (MODEL.md §5).
  const linkTypes = new Map<string, RelationType[]>();
  for (const r of relations) for (const id of [r.fromId, r.toId]) linkTypes.set(id, [...(linkTypes.get(id) ?? []), r.type]);
  const r9 = [...linkTypes].filter(([, t]) => t.length >= 3 && t.filter((x) => x === 'related_to').length / t.length > 0.2).map(([id]) => id);
  // E17 (reported): a scope note that names another entry has a reciprocal note there (MODEL.md §4, Z39.19).
  const escape = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const titleRe = new Map(entries.map((e) => [e.id, new RegExp(`(?<![\\w-])${escape(e.title)}s?(?![\\w-])`, 'i')]));
  const names = (note: string | undefined, id: string) => Boolean(note && titleRe.get(id)?.test(note));
  const e17 = entries.flatMap((e) =>
    e.scopeNote ? entries.filter((o) => o.id !== e.id && o.title.length > 5 && names(e.scopeNote, o.id) && !names(o.scopeNote, e.id)).map((o) => `${e.id} → ${o.id}`) : [],
  );

  // M4c (gated from Phase 5): a written sub-domain, one that holds any real entry, has 3 to 15. M4d reports the rest.
  const perSub = new Map<string, number>();
  for (const e of entries) {
    const sub = placement.get(e.id)?.subdomainId;
    if (sub && !isPlaceholder(e.id)) perSub.set(sub, (perSub.get(sub) ?? 0) + 1);
  }
  const subSizes = DOMAINS.flatMap((d) => d.subdomains.map((s) => ({ ref: `${d.code}.${s.code}`, n: perSub.get(s.id) ?? 0 })));
  const offSize = subSizes.filter((s) => s.n > 0 && (s.n < 3 || s.n > 15));
  const unwritten = subSizes.filter((s) => s.n === 0);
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
  const m8 = pathProblems(content?.paths ?? b.paths ?? [], entries, relations);
  const m8b = pathGaps(content?.paths ?? b.paths ?? [], entries, relations);
  const thinOverlaps = NAMED_OVERLAPS.filter(([a, c]) => tagged.filter((e) => e.roles.some((r) => r.role === a) && e.roles.some((r) => r.role === c)).length < 5);

  const list = (xs: string[], max = 12) => (xs.length ? xs.slice(0, max).join(', ') + (xs.length > max ? `, and ${xs.length - max} more` : '') : undefined);
  const items = (xs: string[]) => ({ detail: list(xs), items: xs });
  const metrics: Metric[] = [
    { id: 'E4', name: 'Entries with at least one source', value: `${entries.length - unsourced.length} of ${entries.length}`, threshold: '100%', pass: !unsourced.length, gate: true, ...items(unsourced) },
    { id: 'E8', name: 'Terms and aliases owned by more than one entry', value: String(shared.length), threshold: '0', pass: !shared.length, gate: true, ...items(shared) },
    { id: 'E14', name: 'Entries outside the facet limits', value: String(facetBreaks.length), threshold: '0', pass: !facetBreaks.length, gate: true, ...items(facetBreaks.map((e) => e.id)) },
    { id: 'R2', name: 'Reversed duplicates of symmetric links', value: String(reversed.length), threshold: '0', pass: !reversed.length, gate: true },
    { id: 'R3', name: 'Cycles in kind of, part of, or requires', value: String(Number(Boolean(hierarchyCycle)) + Number(Boolean(requiresCycle))), threshold: '0', pass: !hierarchyCycle && !requiresCycle, gate: true, detail: [hierarchyCycle, requiresCycle].filter(Boolean).map((c) => c!.join(' → ')).join('; ') || undefined },
    { id: 'R4', name: 'Entries with no link inside their own domain', value: String(isolated.length), threshold: '0', pass: !isolated.length, gate: true, ...items(isolated) },
    { id: 'R5', name: 'Hierarchical pairs that also carry an associative link', value: String(r5.length), threshold: '0', pass: !r5.length, gate: true, ...items(r5) },
    { id: 'R6', name: 'Pairs both contrasting and often confused', value: String(r6.length), threshold: '0', pass: !r6.length, gate: true, ...items(r6) },
    { id: 'R7', name: 'Often-confused links whose note states no difference (under 20 characters)', value: String(r7.length), threshold: '0', pass: !r7.length, gate: true, ...items(r7) },
    { id: 'E15', name: 'Definitions whose genus is an entry, with no kind of link to it', value: String(e15.length), threshold: '0', pass: !e15.length, gate: true, ...items(e15) },
    { id: 'S3', name: 'Citations without a section, or sources without an edition and year', value: String(s3.length), threshold: '0', pass: !s3.length, gate: true, ...items(s3) },
    { id: 'A1', name: 'Entries whose authority level its defining sources do not back', value: String(a1.length), threshold: '0', pass: !a1.length, gate: true, ...items(a1.map((e) => `${e.id} (${e.authority})`)) },
    { id: 'A4', name: 'Entries defined by a withdrawn standard that do not state the withdrawal', value: String(a4.length), threshold: '0', pass: !a4.length, gate: true, ...items(a4) },
    { id: 'A3', name: 'Entries held from release or published on ruling short of A1', value: String(held.length), threshold: '0', pass: !held.length, gate: false, ...items(held) },
    { id: 'E16', name: 'Definitions whose genus is only the kind', value: String(e16.length), threshold: '0', pass: !e16.length, gate: true, ...items(e16) },
    { id: 'R8', name: 'Pairs carrying more than one link', value: String(r8.length), threshold: '0', pass: !r8.length, gate: true, ...items(r8) },
    { id: 'M4c', name: 'Written sub-domains outside 3 to 15 entries', value: String(offSize.length), threshold: '0', pass: !offSize.length, gate: true, ...items(offSize.map((s) => `${s.ref} ${s.n}`)) },
    measureIdentifiers(),
    measureRecords(),
    { id: 'A2', name: 'Entries whose sources back a higher authority level than they carry', value: String(a2.length), threshold: '0', pass: !a2.length, gate: false, ...items(a2.map((e) => `${e.id} (${e.authority})`)) },
    { id: 'R9', name: 'Entries with related to above a fifth of their links (3 or more links)', value: String(r9.length), threshold: '0', pass: !r9.length, gate: false, ...items(r9) },
    { id: 'E17', name: 'Scope notes naming another entry without a reciprocal note there', value: String(e17.length), threshold: '0', pass: !e17.length, gate: false, ...items(e17) },
    { id: 'E13', name: 'Entries reviewed within 12 months (6 if emerging)', value: `${entries.length - stale.length} of ${entries.length}`, threshold: '100%', pass: !stale.length, gate: false, ...items(stale.map((e) => e.id)) },
    { id: 'M4d', name: 'Sub-domains with no real entries yet', value: `${unwritten.length} of ${subSizes.length}`, threshold: '0', pass: !unwritten.length, gate: false, detail: 'Phase 5 writes one sub-domain batch at a time (prompts/ENTITIES.md)' },
    { id: 'M7a', name: 'Roles whose core entries span fewer than 3 domains', value: `${narrow.length} of ${ROLES.length}`, threshold: '0', pass: !narrow.length, gate: false, detail: 'Gated from Phase 4 (roles and paths)' },
    { id: 'M7b', name: 'Domains over 80% sole-core to one role', value: String(dominated.length), threshold: '0', pass: !dominated.length, gate: false, ...items(dominated) },
    { id: 'M7c', name: 'Named overlaps sharing fewer than 5 entries', value: `${thinOverlaps.length} of ${NAMED_OVERLAPS.length}`, threshold: '0', pass: !thinOverlaps.length, gate: false },
    { id: 'M8', name: 'Path problems (one path per role, through its core entries, foundations first, ordered by requires)', value: String(m8.length), threshold: '0', pass: !m8.length, gate: true, ...items(m8) },
    { id: 'M8b', name: 'Path steps whose direct prerequisite is not on the path', value: String(m8b.length), threshold: '0', pass: !m8b.length, gate: false, ...items(m8b) },
  ];
  return { metrics, counts: { entries: entries.length, subdomains: subSizes.length, domains: DOMAINS.length, links: relations.length, sources: b.sources.length } };
}

/** The real published entries (placeholder fixtures and drafts held from release excluded), in framework order, with
 * their sub-domain reference: the entries the minting gates C1c and C2 cover. */
export function realEntries(): Array<Entry & { sub: string }> {
  const byId = new Map((starterBundle().assets as unknown as Entry[]).map((e) => [e.id, e]));
  return DOMAINS.flatMap((d) =>
    d.subdomains.flatMap((s) =>
      s.entries.flatMap(([id]) => {
        const e = byId.get(id);
        return e && !isPlaceholder(id) && e.status !== 'draft' ? [{ ...e, sub: `${DOMAIN_REFS[d.id]}.${SUBDOMAIN_REFS[s.id]}` }] : [];
      }),
    ),
  );
}

/** The real identifier maps (shared/identifiers.ts and shared/framework.ts), as the C1c gate reads them. */
export const identifierMaps = (): IdentifierMaps => ({
  entries: realEntries().map((e) => ({ id: e.id, sub: e.sub })),
  pids: PERSISTENT_IDS,
  retiredIds: RETIRED_IDS,
  refs: ENTRY_REFS,
  retiredRefs: RETIRED_REFS,
});

/** C1c: persistent identifiers and references (MODEL.md §6): formats, sequence, reuse, coverage, placement. */
export function measureIdentifiers(maps: IdentifierMaps = identifierMaps()): Metric {
  const problems = identifierProblems(maps);
  return { id: 'C1c', name: 'Identifier problems (persistent identifiers and references)', value: String(problems.length), threshold: '0', pass: !problems.length, gate: true, detail: problems.slice(0, 8).join('; ') || undefined };
}

/** A ledger row as the content determines it; the value score, verdict, and findings are the records' own. */
export interface LedgerRow {
  ref: string;
  pid: string;
  title: string;
  kind: string;
  authority: string;
  reviewed: string;
}

export const expectedLedger = (): LedgerRow[] =>
  realEntries().map((e) => ({ ref: ENTRY_REFS[e.id] ?? '?', pid: PERSISTENT_IDS[e.id] ?? '?', title: e.title, kind: e.type, authority: e.authority, reviewed: e.reviewed ?? '?' }));

const readDoc = (rel: string) => readFileSync(new URL(`../${rel}`, import.meta.url), 'utf8');

/** The body rows of every markdown table in a document, as trimmed cells. Cells never contain a pipe. */
export function tableRows(md: string): string[][] {
  const rows: string[][] = [];
  let inTable = false;
  for (const line of md.split(/\r?\n/)) {
    const t = line.trim();
    if (!t.startsWith('|')) {
      inTable = false;
      continue;
    }
    if (/^\|[\s|:-]+\|$/.test(t)) continue;
    if (inTable) rows.push(t.slice(1, -1).split('|').map((c) => c.trim()));
    inTable = true; // the first row of a table is its header
  }
  return rows;
}

export const FINDING_SEVERITIES = ['major', 'minor', 'note'] as const;
export const FINDING_STATUSES = ['open', 'accepted', 'rejected', 'fixed', 'verified', 'deferred'] as const;
export const LEDGER_VERDICTS = ['pass', 'notes'] as const;
/** Rule IDs a finding may cite: every ID in STANDARD.md, plus the value score and the process itself. */
export const ruleIds = (standard: string) => new Set([...standard.matchAll(/^\| ([A-Z]\d+) \|/gm), ...standard.matchAll(/\*\*([A-Z]\d+)\.\*\*/g)].map((m) => m[1]!).concat(['Value', 'Process']));

/**
 * Everything wrong with the records (docs/records/): the findings register is well formed (prompts/ENTITIES.md §5),
 * and the ledger has exactly one row per live real entry, in framework order, agreeing with the content, with a
 * valid value score and verdict, citing only findings that exist, and with no open major finding on a live entry.
 */
export function recordProblems(ledger: string, findings: string, expected: LedgerRow[], rules: ReadonlySet<string>): string[] {
  const problems: string[] = [];
  const found = new Map<string, { severity: string; status: string }>();
  tableRows(findings).forEach((c, i) => {
    const [id = '', date = '', , , rule = '', severity = '', , , , status = ''] = c;
    const at = id || `row ${i + 1}`;
    if (c.length !== 10) problems.push(`FINDINGS ${at}: ${c.length} columns, needs 10`);
    if (id !== `F-${String(i + 1).padStart(3, '0')}`) problems.push(`FINDINGS ${at}: IDs run F-001 upwards in order, never reused`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) problems.push(`FINDINGS ${at}: date "${date}" is not YYYY-MM-DD`);
    const unknown = rule.split(/,\s*/).filter((r) => !rules.has(r));
    if (unknown.length) problems.push(`FINDINGS ${at}: rule ${unknown.join(', ')} is not in STANDARD.md`);
    if (!(FINDING_SEVERITIES as readonly string[]).includes(severity)) problems.push(`FINDINGS ${at}: severity "${severity}" is not ${FINDING_SEVERITIES.join(', ')}`);
    const word = status.split(/[\s(]/)[0] ?? '';
    if (!(FINDING_STATUSES as readonly string[]).includes(word)) problems.push(`FINDINGS ${at}: status "${status}" does not start with ${FINDING_STATUSES.join(', ')}`);
    found.set(id, { severity, status: word });
  });

  const rows = tableRows(ledger);
  const key = (r: LedgerRow) => [r.ref, r.pid, r.title, r.kind, r.authority, r.reviewed].join(' | ');
  const actual = rows.map((c) => key({ ref: c[0] ?? '', pid: c[1] ?? '', title: c[2] ?? '', kind: c[3] ?? '', authority: c[4] ?? '', reviewed: c[6] ?? '' }));
  const want = expected.map(key);
  if (actual.length !== want.length) problems.push(`LEDGER has ${actual.length} rows for ${want.length} live real entries`);
  const firstDiff = want.findIndex((w, i) => actual[i] !== w);
  if (firstDiff >= 0) problems.push(`LEDGER row ${firstDiff + 1} should read "${want[firstDiff]}", found "${actual[firstDiff] ?? 'nothing'}"`);
  else if (actual.length > want.length) problems.push(`LEDGER row ${want.length + 1} "${actual[want.length]}" is not a live real entry`);
  for (const c of rows) {
    const [ref = '?', , , , , value = '', , verdict = '', cited = ''] = c;
    if (c.length !== 9) problems.push(`LEDGER ${ref}: ${c.length} columns, needs 9`);
    const v = /^(\d+) \(([1-3]) ([1-3]) ([1-3]) ([1-3]) ([1-3])\)$/.exec(value);
    const scores = v ? v.slice(2).map(Number) : [];
    if (!v || scores.reduce((a, b) => a + b, 0) !== Number(v[1])) problems.push(`LEDGER ${ref}: value "${value}" is not "total (breadth consequence frequency authority distinctness)"`);
    else if (Number(v[1]) < 10 || scores[4] === 1) problems.push(`LEDGER ${ref}: value ${value} is below admission (10 of 15, distinctness above 1)`);
    if (!(LEDGER_VERDICTS as readonly string[]).includes(verdict)) problems.push(`LEDGER ${ref}: verdict "${verdict}" is not ${LEDGER_VERDICTS.join(' or ')}`);
    const ids = cited ? cited.split(/,\s*/) : [];
    for (const f of ids) {
      const x = found.get(f);
      if (!x) problems.push(`LEDGER ${ref}: finding ${f} is not in FINDINGS.md`);
      else if (x.status === 'open' || x.status === 'accepted') {
        if (x.severity === 'major') problems.push(`LEDGER ${ref}: live entry with open major finding ${f}`);
        else if (verdict === 'pass') problems.push(`LEDGER ${ref}: verdict pass with finding ${f} still ${x.status}; use notes`);
      }
    }
  }
  return problems;
}

/** C2: the records agree with the content (one ledger row per live real entry; a well-formed findings register). */
export function measureRecords(ledger = readDoc('docs/records/LEDGER.md'), findings = readDoc('docs/records/FINDINGS.md'), expected = expectedLedger()): Metric {
  const problems = recordProblems(ledger, findings, expected, ruleIds(readDoc('docs/STANDARD.md')));
  return { id: 'C2', name: 'Record problems (ledger and findings)', value: String(problems.length), threshold: '0', pass: !problems.length, gate: true, detail: problems.slice(0, 8).join('; ') || undefined };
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
