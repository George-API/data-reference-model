import type { Alias, AssetType, Authority, LifecycleStage, RelationType, RoleTag } from '../../shared/schema.ts';

/** A starter entry in the shape of docs/MODEL.md §4. Its home comes from the framework's placement. */
export interface StarterAsset {
  /** Slug: the display key (MODEL.md §6). Its persistent identifier and reference live in shared/identifiers.ts and shared/framework.ts. */
  id: string;
  /** Preferred term. */
  title: string;
  type: AssetType;
  aliases: Alias[];
  definition: string;
  explanation: string;
  use: string;
  example: string;
  scopeNote?: string;
  watchOut: string;
  authority: Authority;
  roles: RoleTag[];
  foundation?: boolean;
  lifecycle: LifecycleStage[];
  reviewed?: string;
  history?: string;
  /**
   * `draft`: held from release, so not offered for minting; the minting gates (A1, C1c, C2) skip it and metric A3
   * reports it. The reason opens the history note: "held: source unread: <sourceId>". Omitted means published.
   */
  status?: 'draft';
  /**
   * [sourceId from sources.ts, what the source supports, section (STANDARD.md S3), defines].
   * `defines`: the source gives an explicit definition or glossary entry for the concept; `after:<sourceId>`: it does,
   * but takes that definition from another work, so the two are not independent (docs/MODEL.md §3.4, gate A1).
   */
  sources: Array<[string, string?, string?, Defines?]>;
}

export type Defines = 'defines' | `after:${string}`;

/** [from, type, to, why this connection matters]. Stored once, on side A (docs/MODEL.md §5). */
export type StarterRelation = [string, RelationType, string, string];

/**
 * One domain's real entries, and the relations whose side A is one of them (docs/MODEL.md §5).
 * One file per domain in server/content/entries/, listed in entries/index.ts.
 */
export interface DomainContent {
  domainId: string;
  entries: StarterAsset[];
  relations: StarterRelation[];
}
