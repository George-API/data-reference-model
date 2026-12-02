// Minimal data layer: typed fetch, a stale-while-revalidate cache, and explicit invalidation.
// Each key notifies only its own subscribers, so loading one entry never re-renders the rest of the app.
import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import { FRAMEWORK } from '../../shared/framework.ts';

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}

/** The public website has no server: its build reads the API as static files (src/lib/staticApi.ts). */
export const STATIC = import.meta.env.MODE === 'static';

export async function api<T>(path: string, init?: { method?: string; body?: unknown }): Promise<T> {
  if (STATIC) return (await import('./staticApi.ts')).staticApi<T>(path, init?.method);
  let res: Response;
  try {
    res = await fetch(`/api${path}`, {
      method: init?.method ?? 'GET',
      headers: { 'Content-Type': 'application/json' },
      body: init?.body !== undefined ? JSON.stringify(init.body) : init?.method === 'POST' || init?.method === 'PUT' ? '{}' : undefined,
    });
  } catch {
    throw new ApiError(`Can’t reach the ${FRAMEWORK.name} server. Is it still running?`, 0);
  }
  const data = (await res.json().catch(() => ({}))) as { error?: string };
  if (!res.ok) throw new ApiError(data.error ?? `Request failed (${res.status})`, res.status);
  return data as T;
}

/** What a subscriber sees for a key. Replaced (never mutated) on change, so it doubles as the snapshot. */
interface State {
  data?: unknown;
  error?: ApiError;
}
interface Entry {
  state: State;
  promise?: Promise<void>;
  stale: boolean;
  observers: number;
}
const EMPTY: State = {};
const MAX_ENTRIES = 150;
const cache = new Map<string, Entry>();
const subs = new Map<string, Set<() => void>>();
const emit = (key: string) => subs.get(key)?.forEach((s) => s());

function load(key: string): Promise<void> {
  const entry = cache.get(key) ?? { state: EMPTY, stale: true, observers: 0 };
  cache.delete(key); // re-insert to keep Map order as recency
  cache.set(key, entry);
  if (cache.size > MAX_ENTRIES) {
    for (const [k, e] of cache) {
      if (cache.size <= MAX_ENTRIES) break;
      if (e.observers === 0 && !e.promise) cache.delete(k);
    }
  }
  if (entry.promise) return entry.promise;
  entry.promise = api(key)
    .then(
      (data) => {
        entry.state = { data };
      },
      (e: unknown) => {
        entry.state = { data: entry.state.data, error: e instanceof ApiError ? e : new ApiError(String(e), 0) };
      },
    )
    .finally(() => {
      entry.promise = undefined;
      entry.stale = false;
      emit(key);
    });
  return entry.promise;
}

/**
 * Mark entries whose key starts with any prefix stale. Entries on screen refetch now (their data
 * stays visible meanwhile); the rest reload when next opened.
 */
export function invalidate(prefix: string | string[]) {
  const prefixes = Array.isArray(prefix) ? prefix : [prefix];
  for (const [key, entry] of [...cache]) {
    if (prefixes.some((p) => key.startsWith(p))) {
      entry.stale = true;
      if (entry.observers > 0) void load(key);
    }
  }
}

/** Warm the cache for keys a view is likely to need next; already-fresh entries are left alone. */
export function prefetch(keys: string[]) {
  for (const key of keys) {
    const existing = cache.get(key);
    if (!existing || (existing.stale && !existing.promise)) void load(key);
  }
}

/**
 * Subscribe to a cached GET. When the key changes (a new filter or search), the previous data
 * stays on screen until the new response lands, so the view updates in place instead of
 * flashing a loading state. `placeholder` is true while that held data is showing.
 */
export function useQuery<T>(key: string | null): { data?: T; error?: ApiError; loading: boolean; placeholder: boolean; reload: () => void } {
  const state = useSyncExternalStore(
    useCallback(
      (cb: () => void) => {
        if (!key) return () => {};
        const set = subs.get(key) ?? new Set();
        subs.set(key, set.add(cb));
        return () => {
          set.delete(cb);
          if (!set.size) subs.delete(key);
        };
      },
      [key],
    ),
    () => (key ? (cache.get(key)?.state ?? EMPTY) : EMPTY),
  );
  useEffect(() => {
    if (!key) return;
    const existing = cache.get(key);
    if (!existing || existing.stale) void load(key);
    const entry = cache.get(key)!;
    entry.observers++;
    return () => {
      entry.observers--;
    };
  }, [key]);
  // Hold the last data this hook showed, to bridge the gap while a new key loads.
  const [held, setHeld] = useState<unknown>(undefined);
  if (state.data !== undefined && state.data !== held) setHeld(state.data);
  const placeholder = Boolean(key) && state.data === undefined && !state.error && held !== undefined;
  const data = (key ? (state.data ?? (placeholder ? held : undefined)) : undefined) as T | undefined;
  const reload = useCallback(() => {
    const entry = key ? cache.get(key) : undefined;
    if (!key || !entry) return;
    entry.stale = true;
    void load(key);
  }, [key]);
  return { data, error: state.error, loading: Boolean(key) && data === undefined && !state.error, placeholder, reload };
}

/** Optimistically replace a cached value (e.g. a toggled flag) and notify its subscribers. */
export function patch<T>(key: string, update: (data: T) => T) {
  const entry = cache.get(key);
  if (entry?.state.data === undefined) return;
  entry.state = { ...entry.state, data: update(entry.state.data as T) };
  emit(key);
}
