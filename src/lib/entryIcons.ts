// Designated icons for entries. Every starter entry has a unique, meaningful icon
// (tests/icons.test.ts holds this); anything else gets one neutral fallback.
// Static named imports keep the bundle to just these icons.
// PLACEHOLDER (Phase 0): icons for the placeholder entries only; Phase 5 adds one per real entry.
import { CircleDotIcon, LightbulbIcon, WrenchIcon, type LucideIcon } from 'lucide-react';

export const ENTRY_ICONS: Record<string, LucideIcon> = {
  'placeholder-concept': LightbulbIcon,
  'placeholder-technique': WrenchIcon,
};

/** The designated icon for an entry. */
export function entryIcon(id: string): LucideIcon {
  return ENTRY_ICONS[id] ?? CircleDotIcon;
}
