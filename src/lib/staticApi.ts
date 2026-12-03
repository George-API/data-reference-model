// The public website's data layer: the API as static files (server/static.ts), with search run in the browser
// (shared/search.ts). Loaded only in static builds (`vite build --mode static`); the local app talks to its server.
import { createSearch, type SearchDoc } from '../../shared/search.ts';
import type { AssetListItem, AssetType } from '../../shared/vocab.ts';
import { ApiError } from './api.ts';

const SLUG = /^[a-z0-9][a-z0-9-]*$/;

async function file<T>(rel: string, what: string): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`/api/${rel}`);
  } catch {
    throw new ApiError('Can’t reach the site. Check your connection.', 0);
  }
  // A host that answers a missing file with the app page must still read as not found.
  if (!res.ok || !res.headers.get('content-type')?.includes('json')) throw new ApiError(res.status === 404 || res.ok ? `${what} not found` : `Request failed (${res.status})`, res.ok ? 404 : res.status);
  return (await res.json()) as T;
}

let search: Promise<ReturnType<typeof createSearch>> | undefined;
let list: Promise<AssetListItem[]> | undefined;

export function staticApi<T>(path: string, method = 'GET'): Promise<T> {
  if (method !== 'GET') return Promise.reject(new ApiError('This edition is read-only', 405));
  const url = new URL(path, 'http://x');
  const parts = url.pathname.split('/').filter(Boolean);
  if (parts.length === 1 && ['meta', 'model', 'sources', 'paths'].includes(parts[0]!)) return file<T>(`${parts[0]}.json`, 'Page');
  if (parts.length === 2 && (parts[0] === 'assets' || parts[0] === 'paths')) {
    const what = parts[0] === 'assets' ? 'Entry' : 'Path';
    // Only slugs become file paths, so a crafted id can never point anywhere else.
    if (!SLUG.test(parts[1]!)) return Promise.reject(new ApiError(`${what} not found`, 404));
    return file<T>(`${parts[0]}/${parts[1]}.json`, what);
  }
  if (parts.length === 1 && parts[0] === 'assets') {
    const p = url.searchParams;
    const q = p.get('q')?.trim().slice(0, 200);
    const type = (p.get('type') || undefined) as AssetType | undefined;
    const domain = p.get('domain') || undefined;
    // No query: the light list (already in title order, as search returns it), so browsing never fetches the index.
    if (!q) {
      list ??= file<AssetListItem[]>('assets.json', 'Entry list').catch((e: unknown) => {
        list = undefined;
        throw e;
      });
      return list.then((items) => items.filter((a) => (!type || a.type === type) && (!domain || a.domainId === domain)).map((a) => ({ ...a })) as T);
    }
    search ??= file<SearchDoc[]>('search.json', 'Search index').then(createSearch, (e: unknown) => {
      search = undefined;
      throw e;
    });
    return search.then((s) => s.search({ q, type, domain }) as T);
  }
  return Promise.reject(new ApiError('Not found', 404));
}
