// Domain vocabulary and API types shared by server and client. No runtime dependencies,
// so the client bundle stays small; validation schemas live in schema.ts.

export const ASSET_TYPES = ['concept', 'pattern', 'framework', 'technique'] as const;
export type AssetType = (typeof ASSET_TYPES)[number];
export const ASSET_TYPE_LABEL: Record<AssetType, string> = {
  concept: 'Concept',
  pattern: 'Pattern',
  framework: 'Framework',
  technique: 'Technique',
};
/** What each kind of idea is, in one line. */
export const ASSET_TYPE_HINT: Record<AssetType, string> = {
  concept: 'Explains a mechanism or principle',
  pattern: 'Identifies a recurring structure',
  framework: 'Organizes reasoning',
  technique: 'Provides a repeatable action',
};

/** How strongly the asset's core claim is supported. Shown on every card. */
export const EVIDENCE_LEVELS = ['established', 'formal', 'mixed', 'practice'] as const;
export type Evidence = (typeof EVIDENCE_LEVELS)[number];
export const EVIDENCE_LABEL: Record<Evidence, string> = {
  established: 'Well established',
  formal: 'Formal result',
  mixed: 'Evidence mixed',
  practice: 'Practical heuristic',
};
export const EVIDENCE_HINT: Record<Evidence, string> = {
  established: 'Supported by replicated research or long-standing consensus.',
  formal: 'Follows from mathematics or definitions; holds when its assumptions do.',
  mixed: 'Real effect or useful idea, but size, scope, or replication is debated.',
  practice: 'A useful rule or method from practice; limited formal evaluation.',
};

export const RELATION_TYPES = [
  'builds_on',
  'prerequisite_for',
  'applies_to',
  'similar_mechanism',
  'contrasts_with',
] as const;
export type RelationType = (typeof RELATION_TYPES)[number];
/** Labels read from the perspective of the asset being viewed. */
export const RELATION_LABEL: Record<RelationType, { out: string; in: string }> = {
  builds_on: { out: 'Builds on', in: 'Foundation for' },
  prerequisite_for: { out: 'Prerequisite for', in: 'Requires' },
  applies_to: { out: 'Applies to', in: 'Applied by' },
  similar_mechanism: { out: 'Similar mechanism', in: 'Similar mechanism' },
  contrasts_with: { out: 'Contrasts with', in: 'Contrasts with' },
};
export const SYMMETRIC_RELATIONS: ReadonlySet<RelationType> = new Set(['similar_mechanism', 'contrasts_with']);

/** Whether a link reflects the same underlying mechanism or is a helpful analogy. */
export const RELATION_BASES = ['direct', 'analogy'] as const;
export type RelationBasis = (typeof RELATION_BASES)[number];

export const ASSET_STATUSES = ['draft', 'published'] as const;
export type AssetStatus = (typeof ASSET_STATUSES)[number];

/** Canonical asset content, as stored and edited. */
export interface AssetData {
  title: string;
  type: AssetType;
  domainId: string;
  secondaryDomainIds: string[];
  summary: string;
  what: string;
  spot: string;
  use: string;
  transfer: string;
  watchOut: string;
  depth?: string;
  /** One-line When and How for cards (STANDARD E15); cards fall back to Spot and Use. */
  cardWhen?: string;
  cardHow?: string;
  aliases: string[];
  evidence: Evidence;
  status: AssetStatus;
  sources: Array<{ sourceId: string; note?: string }>;
}
/** Editor input: fields with defaults may be omitted. */
export type AssetInput = Omit<AssetData, 'secondaryDomainIds' | 'aliases' | 'status' | 'sources'> &
  Partial<Pick<AssetData, 'secondaryDomainIds' | 'aliases' | 'status' | 'sources'>>;

// ---------- API response shapes ----------

export interface Domain {
  id: string;
  code: string;
  name: string;
  description: string;
  position: number;
  assetCount: number;
  /** Entries whose home is this domain. */
  homeCount: number;
}

export interface Source {
  id: string;
  code: string;
  title: string;
  authors: string;
  year?: number;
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
  /** The job the entry helps with (a purpose), if classified. */
  purposeId: string | null;
  summary: string;
  status: AssetStatus;
  saved: boolean;
  match?: SearchMatch;
}

export interface RelatedAsset {
  relationId: string;
  direction: 'out' | 'in';
  type: RelationType;
  label: string;
  basis: RelationBasis;
  note: string;
  asset: { id: string; title: string; type: AssetType; domainId: string };
}

export interface AssetDetail extends AssetData {
  id: string;
  code: string;
  subdomain: Subdomain | null;
  purpose: Purpose | null;
  origin: 'starter' | 'user';
  createdAt: string;
  updatedAt: string;
  saved: boolean;
  related: RelatedAsset[];
  sourceDetails: Array<Source & { note?: string }>;
}

export interface Meta {
  domains: Domain[];
  counts: { all: number; saved: number; recent: number };
}

export interface IntegrityReport {
  ok: boolean;
  problems: string[];
  stats: Record<string, number>;
}

export interface ModelGraph {
  counts: Record<'domains' | 'entries' | 'aliases' | 'alsoIn' | 'relations' | 'sources' | 'citations' | 'saved' | 'paths' | 'subdomains' | 'purposes' | 'pathSteps' | 'recent', number>;
  entries: Array<{ id: string; code: string; title: string; type: AssetType; domainId: string; subdomainId: string | null; purposeId: string | null; evidence: Evidence; alsoIn: number; summary: string }>;
  subdomains: Subdomain[];
  purposes: Purpose[];
  relations: Array<{ id: string; code: string; fromId: string; toId: string; type: RelationType; basis: RelationBasis; note: string }>;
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
    asset: { id: string; code: string; title: string; type: AssetType; domainId: string; summary: string };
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

/** The job an entry helps with, independent of its domain. */
export interface Purpose {
  id: string;
  code: string;
  name: string;
  question: string;
  position: number;
}
