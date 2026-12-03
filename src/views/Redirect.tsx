import { useEffect } from 'react';
import { navigate } from '../lib/router.ts';

/*
 * Retired pages and where their links now go. Catalogue, Discover, and Experimental were archived on
 * 2026-11-24 (DOCS.md, "Archived pages"); old bookmarks
 * and citations keep resolving. Reference became Index (/index) on 2026-12-01; the Library moved to /library
 * and the landing page took / the same day.
 */

/** Where an address of a retired page now lives, or null when the address is not retired. */
export function retiredRoute(path: string, params: URLSearchParams): string | null {
  const node = params.get('node');
  const reference = node?.startsWith('e:') ? `/index?node=${encodeURIComponent(node)}` : '/index';
  if (path === '/catalogue' || path === '/framework' || path === '/reference') return reference;
  if (path === '/discover') return '/library';
  if (path === '/approach') return '/about'; // folded into About's Principles on 2026-12-01
  if (path === '/home') return '/';
  // The Data page held only the export, which became the header's Download on 2026-12-03; About carries the licence.
  if (path === '/manage') return '/about';
  // The information and data models were retired into About on 2026-12-01; their addresses lead there.
  if (path === '/model') return params.get('view') === 'guide' ? '/help' : '/about';
  if (path === '/experimental') {
    return params.get('view') === 'map' ? '/about' : reference;
  }
  return null;
}

export function Redirect({ to }: { to: string }) {
  useEffect(() => navigate(to, { replace: true }), [to]);
  return null;
}
