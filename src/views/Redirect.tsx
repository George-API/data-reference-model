import { useEffect } from 'react';
import { navigate } from '../lib/router.ts';

/*
 * Retired pages and where their links now go. Catalogue, Discover, and Experimental were archived on
 * 2026-11-24 (DOCS.md, "Archived pages"), and Model and Approach became About's tabs; old bookmarks
 * and citations keep resolving. Reference became Index (/index) on 2026-12-01.
 */

/** Where an address of a retired page now lives, or null when the address is not retired. */
export function retiredRoute(path: string, params: URLSearchParams): string | null {
  const node = params.get('node');
  const reference = node?.startsWith('e:') ? `/index?node=${encodeURIComponent(node)}` : '/index';
  if (path === '/catalogue' || path === '/framework' || path === '/reference') return reference;
  if (path === '/discover') return '/';
  if (path === '/approach') return '/about';
  if (path === '/model') {
    const v = params.get('view');
    if (v === 'guide') return '/help';
    const next = new URLSearchParams(params);
    next.set('view', v === 'data' ? 'data' : 'information');
    return `/about?${next}`;
  }
  if (path === '/experimental') {
    if (params.get('view') !== 'map') return reference;
    const part = params.get('part');
    return part ? `/about?view=information&part=${encodeURIComponent(part)}` : '/about?view=information';
  }
  return null;
}

export function Redirect({ to }: { to: string }) {
  useEffect(() => navigate(to, { replace: true }), [to]);
  return null;
}
