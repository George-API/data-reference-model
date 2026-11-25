import { createElement, Fragment, useEffect, useRef, useState, type ReactNode } from 'react';
import { onLinkClick } from '../lib/router.ts';
import { dismiss, toast, useToasts } from '../lib/toast.ts';
import { Icon, type IconName } from './Icon.tsx';
import { entryIcon } from '../lib/entryIcons.ts';
import { useQuery, type ApiError } from '../lib/api.ts';
import { setSaved } from '../lib/actions.ts';
import { ASSET_TYPE_LABEL, AUTHORITY_HINT, AUTHORITY_LABEL, type AssetType, type Authority, type Domain, type Meta } from '../../shared/vocab.ts';

export function Link({ href, replace, children, ...rest }: { href: string; replace?: boolean; children: ReactNode } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>) {
  return (
    <a href={href} onClick={(e) => onLinkClick(e, { replace })} {...rest}>
      {children}
    </a>
  );
}

/** Render text containing \u0002…\u0003 highlight markers as <mark> elements, safely. */
export function Highlighted({ text }: { text: string }) {
  // eslint-disable-next-line no-control-regex -- \u0002/\u0003 are our own highlight delimiters
  const parts = text.split(/(\u0002[^\u0003]*\u0003)/);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('\u0002') ? <mark key={i}>{p.slice(1, -1)}</mark> : <Fragment key={i}>{p}</Fragment>,
      )}
    </>
  );
}

/** Lower-case and strip diacritics, so “Évaluation” matches “eval”. */
const fold = (s: string) => s.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase();

/** Highlight query-token prefixes inside plain text (titles, summaries). */
export function HighlightQuery({ text, query }: { text: string; query?: string }) {
  const tokens = fold(query ?? '')
    .split(/[^\p{L}\p{N}]+/u)
    .filter((t) => t.length > 1);
  if (!tokens.length) return <>{text}</>;
  const marked = text.replace(/[\p{L}\p{N}]+/gu, (w) => {
    const plain = fold(w);
    return tokens.some((t) => plain.startsWith(t)) ? `\u0002${w}\u0003` : w;
  });
  return <Highlighted text={marked} />;
}

const NO_DOMAINS: Domain[] = [];
const domainIndex = new WeakMap<Domain[], Map<string, Domain>>();

/** The domain list, with an id lookup built once per response rather than once per caller. */
export function useMeta() {
  const { data, error } = useQuery<Meta>('/meta');
  const domains = data?.domains ?? NO_DOMAINS;
  let byId = domainIndex.get(domains);
  if (!byId) domainIndex.set(domains, (byId = new Map(domains.map((d) => [d.id, d]))));
  const index = byId;
  return { domains, domainById: (id: string) => index.get(id), error };
}

/** Save toggle for an entry; shared by the inspector and the focus view. */
export function SaveButton({ asset }: { asset: { id: string; saved: boolean } }) {
  return (
    <button className="btn btn-sm" aria-pressed={asset.saved} onClick={() => void setSaved(asset.id, !asset.saved)}>
      <Icon name="star" filled={asset.saved} /> {asset.saved ? 'Saved' : 'Save'}
    </button>
  );
}

export function domainColor(d: Domain | undefined) {
  return d ? `var(--d${(d.position % 10) + 1})` : 'var(--text-3)';
}

/** Domain chip: a pill tinted with the domain's (validated) colour; the text stays in ink for legibility. */
export function DomainTag({ id }: { id: string }) {
  const { domainById } = useMeta();
  const d = domainById(id);
  return (
    <span className="chip-domain" style={{ '--dc': domainColor(d) } as React.CSSProperties} title={d?.name ?? id}>
      <span className="chip-dot" aria-hidden="true" />
      <span className="chip-text">{d?.name ?? id}</span>
    </span>
  );
}

/** Type chip: neutral and squared, with a glyph per type, so classification never competes with domain colour. */
export function TypeTag({ type }: { type: AssetType }) {
  return (
    <span className="chip-type">
      <Icon name={type} />
      <span className="chip-text">{ASSET_TYPE_LABEL[type]}</span>
    </span>
  );
}

/** One glyph per domain of the frozen hierarchy (shared/hierarchy.ts). */
const DOMAIN_ICON: Record<string, IconName> = {
  governance: 'compass',
  'security-privacy': 'lock',
  'metadata-semantics': 'book',
  'data-quality': 'check',
  'data-modelling': 'map',
  'architecture-systems': 'database',
  'integration-processing': 'cycle',
  'analytics-bi': 'target',
  statistics: 'scale',
  'machine-learning': 'spark',
};
export const domainIcon = (id: string): IconName => DOMAIN_ICON[id] ?? 'database';

/** An entry's designated icon on a mint glass tile. Every starter entry has its own. */
export function EntryIcon({ id, size = 'sm' }: { id: string; size?: 'sm' | 'lg' }) {
  return (
    <span className={`entry-icon entry-icon-${size}`} aria-hidden="true">
      {createElement(entryIcon(id), { strokeWidth: 1.75, className: 'icon' })}
    </span>
  );
}

/**
 * The one page header: a single compact bar with the title, a quiet mono readout, and the page's
 * own controls on the right. No descriptive paragraphs; the content explains itself.
 */
export function PageHead({ title, readout, id, filters, children }: { title: ReactNode; readout?: ReactNode; id?: string; filters?: ReactNode; children?: ReactNode }) {
  return (
    <header className="page-head">
      <h1 id={id}>{title}</h1>
      <span className="page-readout" aria-live="polite">
        {readout ?? ''}
      </span>
      {filters && <div className="page-head-filters">{filters}</div>}
      {children && <div className="page-head-actions">{children}</div>}
    </header>
  );
}

/**
 * One tooltip for the whole site. Any element with a `title` shows it in the same small, theme-aligned
 * label instead of the browser's native box: on hover after a short pause, and at once on keyboard
 * focus. The title moves to `data-tip` while shown, so the native tooltip never doubles up.
 */
export function Tooltips() {
  const [tip, setTip] = useState<{ text: string; x: number; y: number; below: boolean } | null>(null);
  useEffect(() => {
    let timer = 0;
    let current: HTMLElement | null = null;
    const hide = () => {
      window.clearTimeout(timer);
      if (current?.dataset.tip !== undefined) {
        current.setAttribute('title', current.dataset.tip);
        delete current.dataset.tip;
      }
      current = null;
      setTip(null);
    };
    const show = (el: HTMLElement, delay: number) => {
      const text = el.getAttribute('title');
      if (!text) return;
      hide();
      current = el;
      el.dataset.tip = text;
      el.removeAttribute('title');
      timer = window.setTimeout(() => {
        const r = el.getBoundingClientRect();
        const below = r.top < 44;
        setTip({ text, x: Math.min(Math.max(r.left + r.width / 2, 12), window.innerWidth - 12), y: below ? r.bottom + 6 : r.top - 6, below });
      }, delay);
    };
    const target = (e: Event) => (e.target instanceof Element ? (e.target.closest('[title]') as HTMLElement | null) : null);
    const over = (e: PointerEvent) => {
      const el = target(e);
      if (el && el !== current) show(el, 350);
    };
    const out = (e: PointerEvent) => current && !current.contains(e.relatedTarget as Node | null) && hide();
    const focus = (e: FocusEvent) => {
      const el = target(e);
      if (el && (e.target as Element).matches(':focus-visible')) show(el, 0);
    };
    const key = (e: KeyboardEvent) => e.key === 'Escape' && hide();
    document.addEventListener('pointerover', over);
    document.addEventListener('pointerout', out);
    document.addEventListener('focusin', focus);
    document.addEventListener('focusout', hide);
    document.addEventListener('pointerdown', hide);
    document.addEventListener('keydown', key);
    window.addEventListener('scroll', hide, true);
    return () => {
      hide();
      document.removeEventListener('pointerover', over);
      document.removeEventListener('pointerout', out);
      document.removeEventListener('focusin', focus);
      document.removeEventListener('focusout', hide);
      document.removeEventListener('pointerdown', hide);
      document.removeEventListener('keydown', key);
      window.removeEventListener('scroll', hide, true);
    };
  }, []);
  if (!tip) return null;
  return (
    <div className={`tip ${tip.below ? 'below' : ''}`} role="tooltip" style={{ left: tip.x, top: tip.y }}>
      {tip.text}
    </div>
  );
}

/**
 * The one dropdown: a grey control and a grey list in the page's own type, replacing the browser's
 * native menu (which ignores the theme). Arrow keys move, Enter or Space chooses, Escape closes.
 */
export function Select({ id, value, options, onChange }: { id: string; value: string; options: Array<{ value: string; label: string }>; onChange: (v: string) => void }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const index = Math.max(0, options.findIndex((o) => o.value === value));
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open]);
  const choose = (i: number) => {
    onChange(options[i]!.value);
    setOpen(false);
  };
  const toggle = () => {
    setActive(index);
    setOpen(!open);
  };
  const onKey = (e: React.KeyboardEvent) => {
    const move = (d: number) => {
      e.preventDefault();
      if (open) setActive((a) => Math.max(0, Math.min(options.length - 1, a + d)));
      else toggle();
    };
    if (e.key === 'ArrowDown') move(1);
    else if (e.key === 'ArrowUp') move(-1);
    else if ((e.key === 'Enter' || e.key === ' ') && open) {
      e.preventDefault();
      choose(active);
    } else if (e.key === 'Escape' && open) {
      e.preventDefault();
      setOpen(false);
    }
  };
  return (
    <div className="sel" ref={ref}>
      <button
        id={id}
        type="button"
        className="sel-btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? `${id}-list` : undefined}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={toggle}
        onKeyDown={onKey}
        onBlur={() => setOpen(false)}
      >
        <span>{options[index]?.label}</span>
        <Icon name="chevron" />
      </button>
      {open && (
        <ul id={`${id}-list`} className="sel-list" role="listbox">
          {options.map((o, i) => (
            <li
              key={o.value}
              id={`${id}-${i}`}
              role="option"
              aria-selected={o.value === value}
              className={i === active ? 'active' : undefined}
              onPointerEnter={() => setActive(i)}
              onPointerDown={(e) => {
                e.preventDefault();
                choose(i);
              }}
            >
              {o.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Read-only ID chip for tables: monospace key in an outlined capsule. */
export function IdTag({ id }: { id: string }) {
  return (
    <span className="chip-id">
      <span className="chip-text">{id}</span>
    </span>
  );
}

/** Authority facet (MODEL.md §3.4): three bars for a standard, two for established, one for emerging. */
const AUTHORITY_BARS: Record<Authority, number> = { standard: 3, established: 2, emerging: 1 };
export function AuthorityBadge({ authority }: { authority: Authority }) {
  const n = AUTHORITY_BARS[authority];
  return (
    <span className="evidence" title={AUTHORITY_HINT[authority]}>
      <span className="bar" aria-hidden="true">
        {[1, 2, 3].map((i) => (
          <i key={i} className={i <= n ? 'on' : ''} />
        ))}
      </span>
      {AUTHORITY_LABEL[authority]}
      <span className="sr-only">: {AUTHORITY_HINT[authority]}</span>
    </span>
  );
}

export function ErrorNotice({ error, onRetry }: { error: ApiError | Error; onRetry?: () => void }) {
  return (
    <div className="notice" role="alert">
      <span>{error.message}</span>
      {onRetry && (
        <button className="btn btn-sm" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}

export function Skeleton({ rows = 6 }: { rows?: number }) {
  return (
    <div className="skeleton" aria-busy="true" aria-label="Loading">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} style={{ width: `${70 + ((i * 37) % 30)}%` }} />
      ))}
    </div>
  );
}

export function Toasts() {
  const toasts = useToasts();
  return (
    <div className="toasts" role="status" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast ${t.tone === 'error' ? 'error' : ''}`}>
          <span>{t.message}</span>
          <button className="close" aria-label="Dismiss" onClick={() => dismiss(t.id)}>
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}

/** An entry's unique ID in monospace, with a one-click copy. */
export function IdChip({ id }: { id: string }) {
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(id);
      toast(`Copied ${id}`);
    } catch {
      toast('Could not copy; select the ID instead', { tone: 'error' });
    }
  };
  return (
    <span className="id-chip" title="Permanent record code">
      <span className="id">{id}</span>
      <button type="button" onClick={() => void copy()} aria-label={`Copy code ${id}`}>
        <Icon name="copy" />
      </button>
    </span>
  );
}

export function formatSource(s: { authors: string; year?: number; title: string; edition?: string; publisher?: string }) {
  return { lead: `${s.authors}${s.year ? ` (${s.year})` : ''}. `, title: s.title, tail: `${s.edition ? `, ${s.edition.replace(/\.$/, '')}` : ''}${s.publisher ? `. ${s.publisher}` : ''}.` };
}
