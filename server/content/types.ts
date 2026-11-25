import type { Alias, AssetType, Authority, LifecycleStage, RoleTag } from '../../shared/schema.ts';

/** A starter entry in the shape of docs/MODEL.md §4. Its home comes from the framework's placement. */
export interface StarterAsset {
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
  /** [sourceId, what the source supports, section] */
  sources: Array<[string, string?, string?]>;
}
