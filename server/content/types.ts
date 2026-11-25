import type { AssetType, Evidence } from '../../shared/schema.ts';

export interface StarterAsset {
  id: string;
  title: string;
  type: AssetType;
  /** Secondary domain ids. */
  also?: string[];
  aliases: string[];
  summary: string;
  what: string;
  spot: string;
  use: string;
  transfer: string;
  watchOut: string;
  depth?: string;
  /** Card lines (STANDARD E15): [when, how], one line each. */
  card?: [string, string];
  evidence: Evidence;
  /** [sourceId, what the source supports] */
  sources: Array<[string, string?]>;
}
