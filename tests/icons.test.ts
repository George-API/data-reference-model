import { describe, expect, it } from 'vitest';
import { ENTRY_ICONS } from '../src/lib/entryIcons.ts';
import { starterBundle } from '../server/content/index.ts';

describe('entry icons', () => {
  it('gives every starter entry its own designated icon, and none to retired entries', () => {
    const ids = starterBundle().assets.map((a) => String(a.id));
    expect(ids.filter((id) => !ENTRY_ICONS[id])).toEqual([]);
    expect(Object.keys(ENTRY_ICONS).filter((id) => !ids.includes(id))).toEqual([]);
    const icons = Object.values(ENTRY_ICONS);
    expect(new Set(icons).size).toBe(icons.length);
  });
});
