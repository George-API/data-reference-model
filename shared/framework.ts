/*
 * The framework: the single, central definition of how knowledge is organised.
 * The server seeds domains, sub-domains, and every entry's placement from it; the client reads
 * its questions, roles, gaps, and interfaces to draw and explain the system. Change the structure
 * here and every view follows.
 *
 * Three tiers: Domain (DOM) > Sub-domain (SUB) > Entry (ENT). Function (need > job), kind, and evidence
 * are facets across the tree, never a second tree.
 *
 * PLACEHOLDER (Phase 0): one domain, one sub-domain, one need, and one job, so the engine runs. The real
 * model is decided in Phases 2 to 4 (docs/MODEL.md); nothing below is a model decision.
 */

export const FRAMEWORK_VERSION = 1;

export const FRAMEWORK = {
  name: 'Data Reference Model',
  /** The answer, in one sentence. */
  thesis: 'Placeholder thesis: the model and its thesis are decided in Phase 2.',
  /** The entry Help uses to show how every entry is organised. */
  exampleEntry: 'placeholder-concept',
} as const;

export interface FrameworkSubdomain {
  id: string;
  name: string;
  question: string;
  /** What this sub-domain contributes to its domain. */
  role: string;
  /** Entries, foundational first, each with why it belongs here. */
  entries: Array<[id: string, why: string]>;
  /** Well-known ideas this sub-domain should cover but does not yet: the visible gaps. */
  planned: string[];
}

export interface FrameworkDomain {
  id: string;
  name: string;
  question: string;
  /** The field's scope: what it covers. */
  role: string;
  /** What studying it gives you. */
  teaches: string;
  /** The established fields it draws on. */
  roots: string;
  subdomains: FrameworkSubdomain[];
}

/** Designed relations between domains. Real connections between entries should mostly follow these. */
export const INTERFACES: Array<{ from: string; to: string; label: string }> = [];

/** The designed interface between two domains, in either direction, if there is one. */
export function interfaceBetween(a: string, b: string) {
  return INTERFACES.find((i) => (i.from === a && i.to === b) || (i.from === b && i.to === a));
}

/**
 * The function facet. Domains say which field an idea belongs to; this says what a person is trying to do.
 * Each need groups the jobs entries are tagged with.
 */
export interface FrameworkUse {
  id: string;
  name: string;
  question: string;
  /** The stage of the work this need covers. */
  stage: string;
  role: string;
  purposes: string[];
}
export const USES: FrameworkUse[] = [
  { id: 'placeholder-need', name: 'Placeholder need', question: 'Placeholder: what is a person trying to do?', stage: 'Placeholder stage', role: 'Placeholder: groups the jobs entries are tagged with.', purposes: ['placeholder-job'] },
];

/** The need each job belongs to, so any view can place an entry on the function facet from its job. */
export const NEED_OF_JOB = new Map(USES.flatMap((u) => u.purposes.map((p) => [p, u] as const)));

export const DOMAINS: FrameworkDomain[] = [
  {
    id: 'placeholder',
    name: 'Placeholder domain',
    question: 'Placeholder: which broad question does this domain answer?',
    role: 'Placeholder: the domain’s scope.',
    teaches: 'Placeholder: what studying the domain gives you.',
    roots: 'Placeholder: the established fields it draws on.',
    subdomains: [
      {
        id: 'placeholder-sub',
        name: 'Placeholder sub-domain',
        question: 'Placeholder: which sharper question does this sub-domain answer?',
        role: 'Placeholder: what the sub-domain contributes to its domain.',
        entries: [
          ['placeholder-concept', 'Placeholder: why the entry belongs here.'],
          ['placeholder-technique', 'Placeholder: why the entry belongs here.'],
        ],
        planned: [],
      },
    ],
  },
];

/**
 * Permanent reference identifiers, in the style of a published standard: domain . sub-domain - number
 * (for example AB.CD-01). An identifier is never reused: an entry that moves gets a new one, and a
 * retired entry's identifier is retired with it. New entries take the next free number.
 * Empty until the hierarchy is frozen (Phase 3); until then views fall back to record codes (ENT-001).
 */
export const DOMAIN_REFS: Record<string, string> = {};
export const SUBDOMAIN_REFS: Record<string, string> = {};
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
export const RETIRED_DOMAINS: Record<string, string> = {};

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
