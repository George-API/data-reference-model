import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { match, useLocation } from './lib/router.ts';
import { Icon } from './components/Icon.tsx';
import { Link, Skeleton, Toasts, Tooltips } from './components/ui.tsx';
import { Library } from './views/Library.tsx';
import { AssetPage } from './views/AssetPage.tsx';
import { Landing } from './views/Landing.tsx';
import { Redirect, retiredRoute } from './views/Redirect.tsx';
import { PathsList, PathView } from './views/Paths.tsx';
import { FRAMEWORK, MODEL_VERSION } from '../shared/framework.ts';
import { STATIC } from './lib/api.ts';

// The find → inspect journey (Home, Library, entry pages) ships in the first bundle. The other views load as their
// own files, fetched once the browser is idle, so the first page parses less and later navigation stays instant.
const LAZY = {
  About: () => import('./views/About.tsx').then((m) => ({ default: m.About })),
  Evidence: () => import('./views/Evidence.tsx').then((m) => ({ default: m.Evidence })),
  Explorer: () => import('./views/Explorer.tsx').then((m) => ({ default: m.Explorer })),
  Reference: () => import('./views/Reference.tsx').then((m) => ({ default: m.Reference })),
  Help: () => import('./views/Help.tsx').then((m) => ({ default: m.Help })),
};
const About = lazy(LAZY.About);
const Evidence = lazy(LAZY.Evidence);
const Explorer = lazy(LAZY.Explorer);
const Reference = lazy(LAZY.Reference);
const Help = lazy(LAZY.Help);
// Safari has no requestIdleCallback; a short delay serves there.
const idle = (f: () => void) => (typeof window.requestIdleCallback === 'function' ? window.requestIdleCallback(f, { timeout: 4000 }) : setTimeout(f, 1500));
idle(() => Object.values(LAZY).forEach((load) => void load()));
/** What a lazy view shows while its code arrives: the same skeleton the views show while their data loads. */
const viewFallback = (
  <div className="page">
    <Skeleton rows={8} />
  </div>
);

/** Primary destinations: home, then the order of the work (find, inspect the standard, connect, learn), then what it is and why to trust it. */
const NAV: ReadonlyArray<{ href: string; label: string; active: (path: string) => boolean }> = [
  { href: '/', label: 'Home', active: (p) => p === '/' },
  { href: '/library', label: 'Library', active: (p) => p === '/library' || p.startsWith('/asset') },
  { href: '/index', label: 'Index', active: (p) => p === '/index' },
  { href: '/explore', label: 'Explorer', active: (p) => p === '/explore' },
  { href: '/paths', label: 'Paths', active: (p) => p.startsWith('/paths') },
  { href: '/about', label: 'About', active: (p) => p === '/about' },
  { href: '/evidence', label: 'Evidence', active: (p) => p === '/evidence' },
];
/**
 * Quieter actions at the far end of the bar. Download is the whole catalogue in one click (the website's static
 * export, or the local server's): the data is open (CC BY 4.0), so taking it should not need a page of its own.
 */
const AUX: ReadonlyArray<{ href: string; label: string; title: string; icon: 'download' | 'help'; download?: string }> = [
  { href: STATIC ? '/api/export.json' : '/api/export', label: 'Download', title: 'Download the catalogue (JSON, CC BY 4.0)', icon: 'download', download: 'drm-catalogue.json' },
  { href: '/help', label: 'Help', title: 'Help', icon: 'help' },
];

export function App() {
  const { path, params } = useLocation();
  // On narrow screens the bar folds into a menu; it remembers the page it opened on, so any navigation closes it.
  const [menuOpenAt, setMenuOpenAt] = useState<string | null>(null);
  const menuOpen = menuOpenAt === path;
  const setMenuOpen = (open: boolean) => setMenuOpenAt(open ? path : null);
  const isLibrary = path === '/library';
  // Focus search; where the bar is folded, open the menu first.
  // New pages start at the top; the Library restores its own scroll position.
  useEffect(() => {
    if (!isLibrary) window.scrollTo(0, 0);
  }, [path, isLibrary]);

  let view: React.ReactNode;
  let m: Record<string, string> | null;
  if (isLibrary) view = <Library />;
  // The landing page; a root address with a query is an old Library link, so it follows the Library.
  else if (path === '/') view = params.size ? <Redirect to={`/library?${params}`} /> : <Landing />;
  else if ((m = match('/asset/:id', path))) view = <AssetPage key={m.id} id={m.id!} />;
  else if (path === '/about') view = <About />;
  else if (path === '/evidence') view = <Evidence />;
  else if (path === '/explore') view = <Explorer />;
  else if (path === '/index') view = <Reference />;
  else if (path === '/help') view = <Help />;
  else if (path === '/paths') view = <PathsList />;
  else if ((m = match('/paths/:id', path))) view = <PathView key={m.id} id={m.id!} />;
  else if (retiredRoute(path, params)) view = <Redirect to={retiredRoute(path, params)!} />;
  else
    view = (
      <div className="page">
        <div className="empty">
          <h2>Page not found</h2>
          <p>That address doesn’t lead anywhere in {FRAMEWORK.name}.</p>
          <Link className="btn" href="/library">
            Go to the Library
          </Link>
        </div>
      </div>
    );

  return (
    <div className="app">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header open={menuOpen} setOpen={setMenuOpen} />
      <main id="main" className="main" tabIndex={-1}>
        <Suspense fallback={viewFallback}>{view}</Suspense>
      </main>
      <Toasts />
      <Tooltips />
    </div>
  );
}

/**
 * The command bar: primary navigation and system pages in one unbranded row on the page
 * background. Below the desktop breakpoint it folds into a menu panel.
 */
function Header({ open, setOpen }: { open: boolean; setOpen: (open: boolean) => void }) {
  const { path } = useLocation();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onDown = (e: PointerEvent) => !ref.current?.parentElement?.contains(e.target as Node) && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onDown);
    };
  }, [open, setOpen]);

  return (
    <header className="hdr">
      <button type="button" className="hdr-menu" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="hdr-panel" onClick={() => setOpen(!open)}>
        <Icon name={open ? 'close' : 'menu'} />
      </button>
      <div ref={ref} id="hdr-panel" className={`hdr-panel ${open ? 'open' : ''}`}>
        <nav className="hdr-nav" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={n.active(path) ? 'page' : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
        <nav className="hdr-aux" aria-label="System">
          <span className="hdr-version">
            {FRAMEWORK.name} v{MODEL_VERSION}
          </span>
          {AUX.map((n) =>
            n.download ? (
              <a key={n.href} href={n.href} download={n.download} aria-label={n.title} title={n.title} className="hdr-icon">
                <Icon name={n.icon} />
                <span className="hdr-icon-label">{n.label}</span>
              </a>
            ) : (
              <Link key={n.href} href={n.href} aria-current={path === n.href ? 'page' : undefined} aria-label={n.title} title={n.title} className="hdr-icon">
                <Icon name={n.icon} />
                <span className="hdr-icon-label">{n.label}</span>
              </Link>
            ),
          )}
        </nav>
      </div>
    </header>
  );
}
