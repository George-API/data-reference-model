// Small per-session view preferences (which entry tab, list or map). They persist while you move
// between entries so exploring a network stays in the same view, and fall back silently if storage is blocked.
import { useSyncExternalStore } from 'react';

export type EntryTab = 'overview' | 'connections' | 'details';
type ConnView = 'list' | 'map';
interface Prefs {
  tab: EntryTab;
  connView: ConnView;
}

const KEY = 'drm:prefs';
const defaults: Prefs = { tab: 'overview', connView: 'list' };

function read(): Prefs {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? { ...defaults, ...(JSON.parse(raw) as Partial<Prefs>) } : defaults;
  } catch {
    return defaults;
  }
}

let prefs = read();
const subs = new Set<() => void>();

export function setPrefs(patch: Partial<Prefs>) {
  prefs = { ...prefs, ...patch };
  try {
    sessionStorage.setItem(KEY, JSON.stringify(prefs));
  } catch {
    /* storage unavailable: keep in memory */
  }
  subs.forEach((s) => s());
}

function subscribe(cb: () => void) {
  subs.add(cb);
  return () => subs.delete(cb);
}

export function usePrefs(): Prefs {
  return useSyncExternalStore(subscribe, () => prefs);
}
