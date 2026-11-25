import { useEffect, useRef, useState } from 'react';
import { libraryHref, navigate, useLocation } from '../lib/router.ts';
import { Icon } from './Icon.tsx';

const DEBOUNCE_MS = 150;

/**
 * The one search: it lives on the Library, whose list it filters. It searches within the current
 * domain, if any. Arrow down or Enter moves into the results; Escape clears it. Typing updates the
 * field at once and the URL (and so the request) once typing pauses.
 */
export function SearchField({ query }: { query: string }) {
  const { params } = useLocation();
  const domain = params.get('domain');
  const [value, setValue] = useState(query);
  const [lastQuery, setLastQuery] = useState(query);
  const timer = useRef(0);
  // Follow URL changes made elsewhere (back/forward, clearing a search).
  if (query !== lastQuery) {
    setLastQuery(query);
    setValue(query);
  }
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const commit = (v: string) => {
    window.clearTimeout(timer.current);
    const q = v.trim() ? v : '';
    setLastQuery(q);
    // A new query is a new result list; the old selection may not be in it.
    navigate(libraryHref({ q: q || undefined, domain }), { replace: true });
  };
  const update = (v: string, now = false) => {
    setValue(v);
    window.clearTimeout(timer.current);
    if (now) commit(v);
    else timer.current = window.setTimeout(() => commit(v), DEBOUNCE_MS);
  };

  return (
    <div className="search lib-search" role="search">
      <Icon name="search" />
      <label htmlFor="global-search" className="sr-only">
        Search the library
      </label>
      <input
        id="global-search"
        type="search"
        autoComplete="off"
        spellCheck={false}
        placeholder="Search"
        value={value}
        onChange={(e) => update(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            if (value) update('', true);
            else e.currentTarget.blur();
          } else if (e.key === 'ArrowDown' || e.key === 'Enter') {
            if (value !== query) {
              // Results for what was typed land after a render; move into them then.
              e.preventDefault();
              commit(value);
              return;
            }
            const first = document.querySelector<HTMLElement>('[data-row]');
            if (first) {
              e.preventDefault();
              first.focus();
              if (e.key === 'Enter') first.click();
            }
          }
        }}
      />
      <span className="search-end">
        {value ? (
          <button
            className="btn btn-quiet btn-sm"
            aria-label="Clear search"
            onClick={() => {
              update('', true);
              document.getElementById('global-search')?.focus();
            }}
          >
            <Icon name="close" />
          </button>
        ) : null}
      </span>
    </div>
  );
}
