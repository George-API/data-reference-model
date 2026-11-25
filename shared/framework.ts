/*
 * The framework: the single, central definition of how knowledge is organised.
 * The server seeds domains, sub-domains, and every entry's placement from it; the client reads
 * its questions, scopes, boundaries, and facets to draw and explain the system. Change the structure
 * here and every view follows.
 *
 * Three tiers: Domain (DOM) > Sub-domain (SUB) > Entry (ENT), taken from the frozen hierarchy
 * (hierarchy.ts, docs/MODEL.md §2). Kind, role, lifecycle, and authority are facets across the tree
 * (vocab.ts, docs/MODEL.md §3), never a second tree.
 */
import { HIERARCHY, type HierarchyNode } from './hierarchy.ts';
import { LIFECYCLE_HINT, LIFECYCLE_LABEL, LIFECYCLE_STAGES, type LifecycleStage, type Role } from './vocab.ts';

export * from './hierarchy.ts';

/**
 * Bumped whenever the tree changes, so existing libraries re-adopt it once (server/library.ts).
 * 1: the Phase 0 placeholder tree. 2: the frozen v1 hierarchy (docs/MODEL.md 1.0).
 */
export const FRAMEWORK_VERSION = 2;

export const FRAMEWORK = {
  name: 'Data Reference Model',
  /** The answer, in one sentence. */
  thesis: 'Every idea in data work answers one question about data; each lives where its question lives, and role, kind, lifecycle, and authority cut across the tree.',
  /** The entry Help uses to show how every entry is organised. */
  exampleEntry: 'placeholder-concept',
} as const;

export interface FrameworkSubdomain extends HierarchyNode {
  /** Entries, foundational first, each with why it belongs here. */
  entries: Array<[id: string, why: string]>;
  /** Well-known ideas this sub-domain should cover but does not yet: the visible gaps. */
  planned: string[];
}

export interface FrameworkDomain extends HierarchyNode {
  subdomains: FrameworkSubdomain[];
}

/**
 * Where each starter entry lives, by sub-domain id, foundational first, each with why it belongs here. This order is
 * framework order, which the ledger follows (docs/records/LEDGER.md). Content: server/content/entries/<domain-id>.ts.
 * PLACEHOLDER: the two engine fixtures (server/content/assets.ts) sit in GV.SM until the first real batch retires
 * them (prompts/ENTITIES.md §7).
 */
const PLACEMENTS: Record<string, Array<[id: string, why: string]>> = {
  'strategy-maturity': [
    ['placeholder-concept', 'Placeholder: an engine fixture until Phase 5 writes real entries.'],
    ['placeholder-technique', 'Placeholder: an engine fixture until Phase 5 writes real entries.'],
  ],
  'quality-dimensions': [
    ['data-quality', 'Says what “good” means for data: conformance to the requirements of a use.'],
    ['data-quality-dimension', 'The aspects along which “good” is judged; the frame for every other entry here.'],
    ['accuracy-data-quality', 'A core dimension: whether values match the reality they describe.'],
    ['completeness', 'A core dimension: whether the data a use expects are present.'],
    ['consistency-data-quality', 'A core dimension: whether data contradict other data about the same things.'],
    ['timeliness', 'A core dimension: whether data are recent enough for the task.'],
    ['null', 'How a missing or unknown value is represented, which this sub-domain’s question names.'],
    ['data-quality-measure', 'How a dimension is measured, so that “good” can be checked.'],
    ['disguised-missing-value', 'Missing values that look valid, so they evade what counts as missing.'],
  ],
};

/** Known gaps per sub-domain id, shown as planned entries. Filled as Phase 5 plans each sub-domain. */
const PLANNED: Record<string, string[]> = {};

export const DOMAINS: FrameworkDomain[] = HIERARCHY.map((d) => ({
  ...d,
  subdomains: d.subdomains.map((s) => ({ ...s, entries: PLACEMENTS[s.id] ?? [], planned: PLANNED[s.id] ?? [] })),
}));

/** Designed relations between domains. Real connections between entries should mostly follow these. Designed in Phase 5. */
export const INTERFACES: Array<{ from: string; to: string; label: string }> = [];

/** The designed interface between two domains, in either direction, if there is one. */
export function interfaceBetween(a: string, b: string) {
  return INTERFACES.find((i) => (i.from === a && i.to === b) || (i.from === b && i.to === a));
}

/** The named role overlaps (docs/MODEL.md §7, a closed list) that STANDARD.md M7 tests and the role lens compares. */
export const NAMED_OVERLAPS: Array<[Role, Role]> = [
  ['data-engineer', 'analytics-engineer'],
  ['analytics-engineer', 'data-analyst'],
  ['data-analyst', 'data-scientist'],
  ['data-scientist', 'ml-engineer'],
  ['data-engineer', 'data-architect'],
  ['data-engineer', 'database-administrator'],
  ['data-steward', 'data-governance-lead'],
  ['data-steward', 'information-records-manager'],
  ['data-analyst', 'information-analyst'],
  ['data-product-manager', 'data-governance-lead'],
];

/** The lifecycle facet as a list views can draw: each stage with its name and what it covers. */
export const LIFECYCLE: Array<{ id: LifecycleStage; name: string; question: string }> = LIFECYCLE_STAGES.map((id) => ({
  id,
  name: LIFECYCLE_LABEL[id],
  question: LIFECYCLE_HINT[id],
}));

/**
 * Permanent reference identifiers, in the style of a published standard: domain . sub-domain - number
 * (for example GV.SM-01). An identifier is never reused: an entry that moves gets a new one, and a
 * retired entry's identifier is retired with it. New entries take the next free number.
 * Domain and sub-domain references come from the frozen hierarchy's codes. Entry references are issued as Phase 5
 * admits entries, numbered in order of admission inside the sub-domain; views fall back to record codes (ENT-001)
 * for entries without one. Never number by hand: `npm run mint` prints the next free reference and persistent
 * identifier (shared/identifiers.ts). Gate C1c checks both maps against placement.
 */
export const DOMAIN_REFS: Record<string, string> = Object.fromEntries(HIERARCHY.map((d) => [d.id, d.code]));
export const SUBDOMAIN_REFS: Record<string, string> = Object.fromEntries(HIERARCHY.flatMap((d) => d.subdomains.map((s) => [s.id, s.code])));
/** Entry slug to reference code (DD.SS-NN). Append only; a moved or retired entry's old code goes to RETIRED_REFS. */
export const ENTRY_REFS: Record<string, string> = {};

/** The full reference of a domain, sub-domain, or entry; undefined for parts created outside the framework. */
export function refOf(kind: 'domain' | 'sub' | 'entry', id: string, domainId?: string): string | undefined {
  if (kind === 'entry') return ENTRY_REFS[id];
  if (kind === 'domain') return DOMAIN_REFS[id];
  const d = domainId ? DOMAIN_REFS[domainId] : undefined;
  return d && SUBDOMAIN_REFS[id] ? `${d}.${SUBDOMAIN_REFS[id]}` : undefined;
}

/**
 * Retired references, each mapped to the reference that now carries its content, or null
 * for a sub-domain that was dissolved. A retired reference is never reissued; a citation of it resolves to its successor.
 */
export const RETIRED_REFS: Record<string, string | null> = {};

/** Starter domains that existed before the framework, mapped to their successor for user-created entries. */
export const RETIRED_DOMAINS: Record<string, string> = { placeholder: 'governance' };

/** Lookups derived once. */
export const DOMAIN_BY_ID = new Map(DOMAINS.map((d) => [d.id, d]));
export const SUBDOMAIN_BY_ID = new Map(DOMAINS.flatMap((d) => d.subdomains.map((s) => [s.id, { ...s, domainId: d.id }] as const)));
export const PLACEMENT = new Map(DOMAINS.flatMap((d) => d.subdomains.flatMap((s) => s.entries.map(([id, why]) => [id, { domainId: d.id, subdomainId: s.id, why }] as const))));

/** Entries whose place is under review: overlaps or weak fits found while validating the framework. */
export const REVIEW: Record<string, string> = {};

/**
 * Starter entries retired by curation, each mapped to the entry that now carries its idea (null when
 * the idea is covered by its neighbours as a whole). Existing libraries retire untouched copies once,
 * as a soft delete that can be undone; entries a person has edited are kept.
 */
export const RETIRED_ENTRIES: Record<string, string | null> = {};
