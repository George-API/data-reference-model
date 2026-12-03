// Domain vocabulary and API types shared by server and client. No runtime dependencies,
// so the client bundle stays small; validation schemas live in schema.ts.
// The vocabulary is the information model's (docs/MODEL.md §3 to §5); change it only through a model change.

/** Kind facet (MODEL.md §3.1): what an idea primarily is. Assign the first that fits, in this order. */
export const ASSET_TYPES = ['practice', 'technique', 'design', 'concept'] as const;
export type AssetType = (typeof ASSET_TYPES)[number];
export const ASSET_TYPE_LABEL: Record<AssetType, string> = {
  practice: 'Practice',
  technique: 'Technique',
  design: 'Design',
  concept: 'Concept',
};
/** What each kind of idea is, in one line. */
export const ASSET_TYPE_HINT: Record<AssetType, string> = {
  practice: 'Who does what: roles, decisions, and agreements',
  technique: 'A procedure performed on data or models',
  design: 'A structure, system, or architecture you build or adopt',
  concept: 'A kind of data, property, measure, or principle',
};

/** Authority facet (MODEL.md §3.4): what backs the adopted definition. Shown on every card. */
export const AUTHORITY_LEVELS = ['standard', 'established', 'emerging'] as const;
export type Authority = (typeof AUTHORITY_LEVELS)[number];
export const AUTHORITY_LABEL: Record<Authority, string> = {
  standard: 'Standard',
  established: 'Established',
  emerging: 'Emerging',
};
export const AUTHORITY_HINT: Record<Authority, string> = {
  standard: 'Defined in a formal standard or a recognised body of knowledge.',
  established: 'Defined consistently in two or more independent books or peer-reviewed papers.',
  emerging: 'Defined consistently in credible non-vendor sources, with no standard yet.',
};

/** Relation types (MODEL.md §5), aligned to Z39.19 and ISO 25964. Each is stored once, on side A. */
export const RELATION_TYPES = ['kind_of', 'part_of', 'requires', 'implements', 'contrasts_with', 'confused_with', 'related_to'] as const;
export type RelationType = (typeof RELATION_TYPES)[number];
/** Labels read from the perspective of the entry being viewed. */
export const RELATION_LABEL: Record<RelationType, { out: string; in: string }> = {
  kind_of: { out: 'Kind of', in: 'Has kind' },
  part_of: { out: 'Part of', in: 'Has part' },
  requires: { out: 'Requires', in: 'Prerequisite for' },
  implements: { out: 'Implements', in: 'Implemented by' },
  contrasts_with: { out: 'Contrasts with', in: 'Contrasts with' },
  confused_with: { out: 'Often confused with', in: 'Often confused with' },
  related_to: { out: 'Related to', in: 'Related to' },
};
export const SYMMETRIC_RELATIONS: ReadonlySet<RelationType> = new Set(['contrasts_with', 'confused_with', 'related_to']);
/** Generic and partitive hierarchy (SKOS broader); every other type is associative. */
export const HIERARCHICAL_RELATIONS: ReadonlySet<RelationType> = new Set(['kind_of', 'part_of']);

/** Alias types (MODEL.md §4). A variant is a spelling or hyphenation form: searchable, never shown. */
/** What kind of work a source is, which decides the authority levels its definition can back (docs/MODEL.md §3.4). */
export const SOURCE_KINDS = ['standard', 'legislation', 'body-of-knowledge', 'paper', 'book', 'guidance', 'preprint', 'practitioner', 'vendor'] as const;
export type SourceKind = (typeof SOURCE_KINDS)[number];
export const SOURCE_KIND_LABEL: Record<SourceKind, string> = {
  standard: 'Standard',
  legislation: 'Legislation',
  'body-of-knowledge': 'Body of knowledge',
  paper: 'Peer-reviewed paper',
  book: 'Book',
  guidance: 'Guidance',
  preprint: 'Preprint',
  practitioner: 'Practitioner work',
  vendor: 'Vendor work',
};
/** The source kinds whose definition backs each level: standard needs one, established and emerging two independent ones. */
export const KINDS_FOR: Record<Authority, readonly SourceKind[]> = {
  standard: ['standard', 'legislation', 'body-of-knowledge'],
  established: ['paper', 'book'],
  emerging: SOURCE_KINDS.filter((k) => k !== 'vendor'),
};

export const ALIAS_TYPES = ['synonym', 'abbreviation', 'vendor', 'role', 'deprecated', 'variant'] as const;
export type AliasType = (typeof ALIAS_TYPES)[number];
export const ALIAS_TYPE_LABEL: Record<AliasType, string> = {
  synonym: 'Synonym',
  abbreviation: 'Abbreviation',
  vendor: 'Vendor term',
  role: 'Role',
  deprecated: 'Deprecated',
  variant: 'Variant',
};
export interface Alias {
  term: string;
  type: AliasType;
}

/** Role facet (MODEL.md §3.2): who is expected to know an idea. */
export const ROLES = [
  'data-engineer',
  'analytics-engineer',
  'data-analyst',
  'data-scientist',
  'ml-engineer',
  'data-architect',
  'database-administrator',
  'data-steward',
  'data-governance-lead',
  'information-records-manager',
  'data-product-manager',
  'information-analyst',
] as const;
export type Role = (typeof ROLES)[number];
export const ROLE_LABEL: Record<Role, string> = {
  'data-engineer': 'Data engineer',
  'analytics-engineer': 'Analytics engineer',
  'data-analyst': 'Data analyst',
  'data-scientist': 'Data scientist',
  'ml-engineer': 'ML engineer',
  'data-architect': 'Data architect',
  'database-administrator': 'Database administrator',
  'data-steward': 'Data steward',
  'data-governance-lead': 'Data governance lead',
  'information-records-manager': 'Information and records manager',
  'data-product-manager': 'Data product manager',
  'information-analyst': 'Information analyst',
};
export const ROLE_LEVELS = ['core', 'adjacent'] as const;
export type RoleLevel = (typeof ROLE_LEVELS)[number];
export interface RoleTag {
  role: Role;
  level: RoleLevel;
}
/** Limits (MODEL.md §3.2, STANDARD.md E14). */
export const MAX_CORE_ROLES = 4;
export const MAX_ADJACENT_ROLES = 4;

/** Lifecycle facet (MODEL.md §3.3): the stage of a data asset's life an idea acts on, in life order. */
export const LIFECYCLE_STAGES = ['plan', 'acquire', 'store', 'transform', 'use', 'retire'] as const;
export type LifecycleStage = (typeof LIFECYCLE_STAGES)[number];
export const LIFECYCLE_LABEL: Record<LifecycleStage, string> = {
  plan: 'Plan',
  acquire: 'Acquire',
  store: 'Store',
  transform: 'Prepare',
  use: 'Use',
  retire: 'Retire',
};
export const LIFECYCLE_HINT: Record<LifecycleStage, string> = {
  plan: 'Deciding what data is needed and how it will be structured.',
  acquire: 'Data coming into existence or into the organisation.',
  store: 'Data at rest and how it is kept.',
  transform: 'Data being cleaned, reshaped, and combined.',
  use: 'Data being analysed, served, shared, or learned from.',
  retire: 'Data being kept for a period, archived, or destroyed.',
};

export const ASSET_STATUSES = ['draft', 'published'] as const;
export type AssetStatus = (typeof ASSET_STATUSES)[number];

/** Canonical entry content (MODEL.md §4), as stored and exchanged. */
export interface AssetData {
  /** Preferred term. */
  title: string;
  type: AssetType;
  /** The one home domain; the sub-domain comes from the framework's placement. */
  domainId: string;
  /** One sentence: genus plus delimiting characteristics; never uses the term. */
  definition: string;
  explanation: string;
  use: string;
  example: string;
  scopeNote?: string;
  watchOut: string;
  aliases: Alias[];
  authority: Authority;
  /** Core and adjacent roles; empty when `foundation` is set. */
  roles: RoleTag[];
  /** Core to five or more roles: counts as core for every role. */
  foundation: boolean;
  /** The one or two stages where the idea primarily acts. */
  lifecycle: LifecycleStage[];
  /** ISO date the entry was last checked against its sources. */
  reviewed?: string;
  history?: string;
  status: AssetStatus;
  /**
   * Each citation: what it supports, where (STANDARD.md S3), whether the source explicitly defines the concept,
   * and, when its definition is taken from another work, which one (so the two do not count as independent; MODEL.md §3.4).
   */
  sources: Array<{ sourceId: string; note?: string; section?: string; defines?: boolean; after?: string }>;
}
/** Input: fields with defaults may be omitted. */
export type AssetInput = Omit<AssetData, 'aliases' | 'status' | 'sources' | 'roles' | 'foundation'> &
  Partial<Pick<AssetData, 'aliases' | 'status' | 'sources' | 'roles' | 'foundation'>>;

// ---------- API response shapes ----------

export interface Domain {
  id: string;
  code: string;
  name: string;
  description: string;
  position: number;
  /** Entries whose home is this domain. */
  homeCount: number;
}

export interface Source {
  id: string;
  code: string;
  title: string;
  authors: string;
  year?: number;
  /** The edition or version read (STANDARD.md S3). */
  edition?: string;
  kind?: SourceKind;
  publisher?: string;
  url?: string;
  usageCount: number;
}

export interface SearchMatch {
  /** Which field produced the match, for "why this matched". */
  field: 'title' | 'alias' | 'summary' | 'content';
  /** Text with \u0002 … \u0003 marking highlighted ranges. */
  excerpt?: string;
}

export interface AssetListItem {
  id: string;
  code: string;
  title: string;
  type: AssetType;
  domainId: string;
  /** The entry's sub-domain inside its home domain, if classified. */
  subdomainId: string | null;
  lifecycle: LifecycleStage[];
  definition: string;
  status: AssetStatus;
  saved: boolean;
  match?: SearchMatch;
}

export interface RelatedAsset {
  relationId: string;
  direction: 'out' | 'in';
  type: RelationType;
  label: string;
  note: string;
  asset: { id: string; title: string; type: AssetType; domainId: string };
}

export interface AssetDetail extends AssetData {
  id: string;
  code: string;
  subdomain: Subdomain | null;
  origin: 'starter' | 'user';
  createdAt: string;
  updatedAt: string;
  saved: boolean;
  related: RelatedAsset[];
  sourceDetails: Array<Source & { note?: string; section?: string; defines?: boolean; after?: string }>;
}

export interface Meta {
  domains: Domain[];
  counts: { all: number; saved: number; recent: number };
  /** The public website: no personal state, so nothing to save and no views recorded. */
  readOnly?: boolean;
}

export interface IntegrityReport {
  ok: boolean;
  problems: string[];
  stats: Record<string, number>;
}

export interface ModelGraph {
  counts: Record<'domains' | 'entries' | 'aliases' | 'relations' | 'sources' | 'citations' | 'saved' | 'paths' | 'subdomains' | 'pathSteps' | 'recent', number>;
  entries: Array<{ id: string; code: string; title: string; type: AssetType; domainId: string; subdomainId: string | null; lifecycle: LifecycleStage[]; authority: Authority; definition: string; roles: RoleTag[]; foundation: boolean;
    /** ISO date an independent verifier last passed the entry, or null. */ reviewed: string | null;
    /** draft: held from release (STANDARD §7); published: offered for verification and minting. */ status: AssetStatus }>;
  subdomains: Subdomain[];
  relations: Array<{ id: string; code: string; fromId: string; toId: string; type: RelationType; note: string }>;
}

export interface PathSummary {
  id: string;
  code: string;
  title: string;
  summary: string;
  steps: number;
  domains: string[];
  entries: string[];
}

export interface PathDetail {
  id: string;
  code: string;
  title: string;
  summary: string;
  steps: Array<{
    position: number;
    note: string;
    asset: { id: string; code: string; title: string; type: AssetType; domainId: string; definition: string };
  }>;
}

/** A finer grouping inside a domain. Each entry belongs to at most one, in its home domain. */
export interface Subdomain {
  id: string;
  code: string;
  domainId: string;
  name: string;
  position: number;
}
