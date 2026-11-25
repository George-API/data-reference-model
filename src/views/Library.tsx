import { useEffect, useEffectEvent, useLayoutEffect, useMemo, useRef } from 'react';
import { useQuery } from '../lib/api.ts';
import { libraryHref, navigate, useLocation } from '../lib/router.ts';
import { Icon } from '../components/Icon.tsx';
import { DomainTag, EntryIcon, ErrorNotice, Highlighted, HighlightQuery, IdTag, PageHead, Skeleton, domainColor, useMeta } from '../components/ui.tsx';
import { Inspector } from './Inspector.tsx';
import { SearchField } from '../components/Search.tsx';
import { DOMAINS, USES, refOf } from '../../shared/framework.ts';
import { ASSET_TYPES, type AssetListItem, type ModelGraph, type Purpose } from '../../shared/vocab.ts';

const scrollPositions = new Map<string, number>();

/** The standard's reading order: domain, then sub-domain, then each sub-domain's teaching order. */
const ORDER = new Map(DOMAINS.flatMap((d) => d.subdomains.flatMap((s) => s.entries.map(([id]) => id))).map((id, i) => [id, i]));
const order = (a: AssetListItem) => ORDER.get(a.id) ?? 1e6;

/** Column sorts, set by `?sort=key` (or `-key` for descending). Any sort turns grouping off. */
const DOMAIN_RANK = new Map(DOMAINS.map((d, i) => [d.id, i]));
const byTitle = (a: AssetListItem, b: AssetListItem) => a.title.localeCompare(b.title);
const SORTS = {
  name: byTitle,
  type: (a: AssetListItem, b: AssetListItem) => ASSET_TYPES.indexOf(a.type) - ASSET_TYPES.indexOf(b.type) || byTitle(a, b),
  domain: (a: AssetListItem, b: AssetListItem) => (DOMAIN_RANK.get(a.domainId) ?? 99) - (DOMAIN_RANK.get(b.domainId) ?? 99) || byTitle(a, b),
  id: (a: AssetListItem, b: AssetListItem) => (refOf('entry', a.id) ?? a.code).localeCompare(refOf('entry', b.id) ?? b.code),
} satisfies Record<string, (a: AssetListItem, b: AssetListItem) => number>;
type SortKey = keyof typeof SORTS;
const isSortKey = (k: string): k is SortKey => Object.hasOwn(SORTS, k);

/** One line of the table: a need or job group header, or an entry with its position among the entries. */
type Line = { kind: 'group'; level: 1 | 2; id: string; name: string; note?: string; count: number } | { kind: 'entry'; a: AssetListItem; level: number; i: number };

/**
 * Lay the list out. Browsing groups entries by need, then job, in framework order; a search reads
 * best as one list in relevance order. In a domain view, entries whose home is elsewhere follow.
 */
function layout(home: AssetListItem[], related: AssetListItem[], purposes: Purpose[], grouped: boolean): Line[] {
  const out: Line[] = [];
  let i = 0;
  const entry = (a: AssetListItem, level: number) => out.push({ kind: 'entry', a, level, i: i++ });
  if (!grouped) {
    for (const a of [...home, ...related]) entry(a, 0);
    return out;
  }
  const jobs = new Map(purposes.map((p) => [p.id, p]));
  const byJob = new Map<string, AssetListItem[]>();
  for (const a of home) {
    if (!a.purposeId) continue;
    const list = byJob.get(a.purposeId);
    if (list) list.push(a);
    else byJob.set(a.purposeId, [a]);
  }
  const placed = new Set<string>();
  for (const need of USES) {
    const lists: Array<[string, AssetListItem[]]> = [];
    for (const pid of need.purposes) {
      const list = (byJob.get(pid) ?? []).filter((a) => !placed.has(a.id));
      if (list.length) lists.push([pid, list.sort((a, c) => order(a) - order(c) || a.title.localeCompare(c.title))]);
    }
    if (!lists.length) continue;
    out.push({ kind: 'group', level: 1, id: `n:${need.id}`, name: need.name, note: need.stage, count: lists.reduce((n, [, l]) => n + l.length, 0) });
    for (const [pid, list] of lists) {
      out.push({ kind: 'group', level: 2, id: `p:${pid}`, name: jobs.get(pid)?.name ?? pid, count: list.length });
      for (const a of list) {
        entry(a, 2);
        placed.add(a.id);
      }
    }
  }
  // Anything not yet given a job still shows, at the end.
  const rest = home.filter((a) => !placed.has(a.id));
  if (rest.length) {
    out.push({ kind: 'group', level: 1, id: 'n:unsorted', name: 'No job yet', count: rest.length });
    for (const a of rest) entry(a, 1);
  }
  if (related.length) {
    out.push({ kind: 'group', level: 1, id: 'n:related', name: 'Related from other domains', count: related.length });
    for (const a of related) entry(a, 1);
  }
  return out;
}

/** The laid-out list, rebuilt only when its inputs change (not on selection or hover). */
function useLines(data: AssetListItem[] | undefined, domain: string | null, placeholder: boolean, purposes: Purpose[] | undefined, grouped: boolean, sort: string) {
  return useMemo(() => {
    const key = sort.replace(/^-/, '');
    const dir = sort.startsWith('-') ? -1 : 1;
    const all = isSortKey(key) ? [...(data ?? [])].sort((a, b) => dir * SORTS[key](a, b)) : (data ?? []);
    const home = domain ? all.filter((a) => a.domainId === domain) : all;
    const related = domain && !placeholder ? all.filter((a) => a.domainId !== domain) : [];
    const lines = layout(home, related, purposes ?? [], grouped);
    const items = lines.flatMap((l) => (l.kind === 'entry' ? [l.a] : []));
    return { home, related, lines, items };
  }, [data, domain, placeholder, purposes, grouped, sort]);
}

export function Library() {
  const { params } = useLocation();
  const q = params.get('q') ?? '';
  const domain = params.get('domain');
  const sel = params.get('sel');
  const sortRaw = params.get('sort') ?? '';
  const sort = isSortKey(sortRaw.replace(/^-/, '')) ? sortRaw : '';
  const state = { q: q || undefined, domain, sort: sort || undefined };
  const href = (over: Record<string, string | null | undefined>) => libraryHref({ ...state, sel, ...over });

  const listKey = `/assets?${new URLSearchParams(Object.entries({ q, domain: domain ?? '' }).filter(([, v]) => v))}`;
  const { data, error, loading, placeholder, reload } = useQuery<AssetListItem[]>(listKey);
  const { domainById, domains } = useMeta();
  const d = domain ? domainById(domain) : undefined;
  const { data: graph } = useQuery<ModelGraph>('/model');

  // Restore the scroll position for this exact list when returning to it.
  const restored = useRef<string | null>(null);
  useLayoutEffect(() => {
    if (!data || restored.current === listKey) return;
    restored.current = listKey;
    window.scrollTo(0, scrollPositions.get(listKey) ?? 0);
  }, [data, listKey]);
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => scrollPositions.set(listKey, window.scrollY));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, [listKey]);

  const select = (id: string, focus = false) => {
    navigate(href({ sel: id }), { replace: true });
    if (focus) document.getElementById(`row-${id}`)?.focus();
  };
  const closeInspector = () => {
    const id = sel;
    navigate(href({ sel: null }), { replace: true });
    if (id) requestAnimationFrame(() => document.getElementById(`row-${id}`)?.focus());
  };

  // Escape closes the inspector from anywhere on the page (unless something else handles it).
  const onEscape = useEffectEvent((e: KeyboardEvent) => {
    if (e.key !== 'Escape' || e.defaultPrevented || document.querySelector('dialog[open]')) return;
    const el = document.activeElement;
    if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement) return;
    closeInspector();
  });
  useEffect(() => {
    if (!sel) return;
    const onKey = (e: KeyboardEvent) => onEscape(e);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sel]);

  // In a domain view, entries whose home is this domain come first, then related entries from elsewhere.
  // Held data from another list would show the wrong neighbours; related rows wait for this list's own answer.
  const grouped = !q && !sort;
  const { home, related, lines, items } = useLines(data, domain, placeholder, graph?.purposes, grouped, sort);
  const onRowKey = (e: React.KeyboardEvent, i: number) => {
    const go = (j: number) => {
      const next = items[Math.max(0, Math.min(items.length - 1, j))];
      if (next) select(next.id, true);
    };
    const actions: Record<string, () => void> = {
      ArrowDown: () => go(i + 1),
      ArrowUp: () => (i === 0 ? document.getElementById('global-search')?.focus() : go(i - 1)),
      Home: () => go(0),
      End: () => go(items.length - 1),
      Enter: () => navigate(`/asset/${items[i]!.id}`),
      ' ': () => select(items[i]!.id),
    };
    const action = actions[e.key];
    if (action) {
      e.preventDefault();
      action();
    }
  };

  const heading = q ? `Results for “${q}”` : 'Library';
  const hasFilters = Boolean(domain);

  // The header's filters come from the domain list; draw the page once it is known so nothing reflows.
  if (!domains.length)
    return (
      <div className="library">
        <section className="results">
          <Skeleton />
        </section>
      </div>
    );

  return (
    <div className={`library ${sel ? 'has-inspector' : ''}`}>
      <section className="results" aria-labelledby="results-heading">
        <PageHead
          id="results-heading"
          title={heading}
          readout={data && home.length + related.length > 0 ? `${home.length + related.length} entries` : undefined}
          filters={<SearchField query={q} />}
        />
        {d && !q && <p className="dt-note">{d.description}</p>}

        {error && !data ? (
          <ErrorNotice error={error} onRetry={reload} />
        ) : loading || (grouped && !graph) ? (
          <Skeleton />
        ) : home.length + related.length === 0 ? (
          <EmptyState q={q} hasFilters={hasFilters} scope={d && q ? d.name : undefined} clear={() => navigate(libraryHref({ q: q || undefined }), { replace: true })} />
        ) : (
          <div className={`table lt ${grouped ? 'lt-grouped' : 'lt-flat'} ${placeholder ? 'lt-stale' : ''}`} aria-busy={placeholder}>
            <ul className="list lt-body" role="listbox" aria-label={heading}>
              {lines.map((l) => {
                if (l.kind === 'group')
                  return (
                    <li key={l.id} role="presentation" className={`lt-group lt-l${l.level}`}>
                      <div className="lt-group-btn lt-group-label">
                        <span className="lt-group-name">{l.name}</span>
                        {l.note && <span className="lt-group-note">{l.note}</span>}
                        <span className="lt-group-n">{l.count}</span>
                      </div>
                    </li>
                  );
                const { a, i } = l;
                const firstRelated = Boolean(domain) && !grouped && i === home.length;
                return (
                  <li key={a.id} role="presentation" className={firstRelated ? 'group-start' : undefined}>
                    {firstRelated && (
                      <p className="list-group" aria-hidden="true">
                        Related from other domains
                      </p>
                    )}
                    <div
                      id={`row-${a.id}`}
                      data-row
                      role="option"
                      aria-selected={a.id === sel}
                      tabIndex={a.id === sel || (!sel && i === 0) ? 0 : -1}
                      data-type={a.type}
                      className={`row lt-row lt-d${l.level}`}
                      style={{ '--dc': domainColor(domainById(a.domainId)) } as React.CSSProperties}
                      onClick={() => select(a.id)}
                      onDoubleClick={() => navigate(`/asset/${a.id}`)}
                      onKeyDown={(e) => onRowKey(e, i)}
                    >
                      <span className="lt-id">
                        <IdTag id={refOf('entry', a.id) ?? a.code} />
                      </span>
                      <span className="lt-name">
                        <EntryIcon id={a.id} />
                        <span className="lt-title">
                          <HighlightQuery text={a.title} query={a.match?.field === 'title' ? q : undefined} />
                        </span>
                        {a.saved && (
                          <span className="saved-mark" title="Saved">
                            <Icon name="star" filled />
                            <span className="sr-only">Saved</span>
                          </span>
                        )}
                        {a.status === 'draft' && <span className="badge badge-warn">Draft</span>}
                      </span>
                      <span className="lt-domain">
                        <DomainTag id={a.domainId} />
                      </span>
                      <span className="lt-summary">
                        {a.match?.field === 'alias' && a.match.excerpt ? (
                          <>
                            <b>Also known as</b> <Highlighted text={a.match.excerpt} />
                          </>
                        ) : a.match?.field === 'content' && a.match.excerpt ? (
                          <>
                            <b>Mentions</b> <Highlighted text={a.match.excerpt} />
                          </>
                        ) : (
                          <HighlightQuery text={a.summary} query={a.match?.field === 'summary' ? q : undefined} />
                        )}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </section>
      {sel && <Inspector id={sel} hrefFor={(id) => libraryHref({ ...state, sel: id })} onClose={closeInspector} />}
    </div>
  );
}

function EmptyState({ q, hasFilters, scope, clear }: { q: string; hasFilters: boolean; scope?: string; clear: () => void }) {
  return (
    <div className="empty">
      <h2>{q ? `No matches for “${q}”` : 'Nothing here yet'}</h2>
      <p>
        {q && hasFilters
          ? `Nothing matches within the current filters${scope ? ` (${scope})` : ''}. Try searching everything.`
          : q
            ? 'Try a shorter word, a synonym, or browse a domain.'
            : 'No entries match these filters.'}
      </p>
      <div className="actions">
        {hasFilters && (
          <button className="btn btn-primary" onClick={clear}>
            {q ? 'Search all knowledge' : 'Clear filters'}
          </button>
        )}
      </div>
    </div>
  );
}
