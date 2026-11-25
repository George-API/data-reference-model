// Designated icons for entries. Every starter entry has a unique, meaningful icon
// (tests/icons.test.ts holds this); anything else gets one neutral fallback.
// Static named imports keep the bundle to just these icons.
// PLACEHOLDER (Phase 0): icons for the placeholder entries only; Phase 5 adds one per real entry.
import {
  BadgeCheckIcon,
  CircleDashedIcon,
  CircleDotIcon,
  CircleSlashIcon,
  ClockIcon,
  CrosshairIcon,
  EqualIcon,
  LayersIcon,
  LightbulbIcon,
  RulerIcon,
  VenetianMaskIcon,
  WrenchIcon,
  type LucideIcon,
} from 'lucide-react';

export const ENTRY_ICONS: Record<string, LucideIcon> = {
  'placeholder-concept': LightbulbIcon,
  'placeholder-technique': WrenchIcon,
  // DQ.DM Quality dimensions and measurement
  'data-quality': BadgeCheckIcon,
  'data-quality-dimension': LayersIcon,
  'accuracy-data-quality': CrosshairIcon,
  completeness: CircleDashedIcon,
  'consistency-data-quality': EqualIcon,
  timeliness: ClockIcon,
  null: CircleSlashIcon,
  'data-quality-measure': RulerIcon,
  'disguised-missing-value': VenetianMaskIcon,
};

/** The designated icon for an entry. */
export function entryIcon(id: string): LucideIcon {
  return ENTRY_ICONS[id] ?? CircleDotIcon;
}
