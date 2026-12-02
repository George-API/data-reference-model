// A deliberately tiny router: the URL is the single source of truth for navigation state,
// so search, filters, and selection survive reloads, back/forward, and deep links.
import { useSyncExternalStore } from 'react';

const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());
window.addEventListener('popstate', notify);

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}
const snapshot = () => window.location.pathname + window.location.search;

export function useLocation() {
  const href = useSyncExternalStore(subscribe, snapshot);
  const url = new URL(href, window.location.origin);
  return { path: url.pathname, params: url.searchParams, href };
}

/** How many in-app entries sit behind the current one (stored in history.state). */
const currentDepth = () => ((window.history.state as { depth?: number } | null)?.depth ?? 0);

export function navigate(to: string, opts: { replace?: boolean } = {}) {
  if (to === snapshot()) return;
  if (opts.replace) window.history.replaceState({ depth: currentDepth() }, '', to);
  else window.history.pushState({ depth: currentDepth() + 1 }, '', to);
  notify();
}

/** Go back if the previous entry is inside the app; otherwise go to a fallback. */
export function goBack(fallback = '/') {
  if (currentDepth() > 0) window.history.back();
  else navigate(fallback, { replace: true });
}

/** Build a library URL, dropping empty values. */
export function libraryHref(params: Record<string, string | undefined | null>) {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) if (v) p.set(k, v);
  const s = p.toString();
  return s ? `/library?${s}` : '/library';
}

export function match(pattern: string, path: string): Record<string, string> | null {
  const a = pattern.split('/');
  const b = path.replace(/\/+$/, '').split('/');
  if (path === '/') b.splice(1);
  if (a.length !== b.length) return null;
  const out: Record<string, string> = {};
  for (let i = 0; i < a.length; i++) {
    if (a[i]!.startsWith(':')) {
      // A malformed escape (e.g. /asset/%E0) is a page that doesn't exist, not a crash.
      try {
        out[a[i]!.slice(1)] = decodeURIComponent(b[i]!);
      } catch {
        return null;
      }
    } else if (a[i] !== b[i]) return null;
  }
  return out;
}

/** Intercept plain left-clicks on internal links so they use client-side navigation. */
export function onLinkClick(e: React.MouseEvent<HTMLAnchorElement>, opts?: { replace?: boolean }) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const href = e.currentTarget.getAttribute('href');
  if (!href || !href.startsWith('/')) return;
  e.preventDefault();
  navigate(href, opts);
}
