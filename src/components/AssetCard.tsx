import { useId } from 'react';
import { Connections } from './Connections.tsx';
import { Icon } from './Icon.tsx';
import { AuthorityBadge, EntryIcon, IdChip, Link, formatSource, useMeta } from './ui.tsx';
import { libraryHref } from '../lib/router.ts';
import { FRAMEWORK, refOf } from '../../shared/framework.ts';
import { setPrefs, usePrefs, type EntryTab } from '../lib/prefs.ts';
import {
  ALIAS_TYPE_LABEL,
  ASSET_TYPE_HINT,
  ASSET_TYPE_LABEL,
  AUTHORITY_HINT,
  AUTHORITY_LABEL,
  HIERARCHICAL_RELATIONS,
  LIFECYCLE_LABEL,
  ROLE_LABEL,
  type AssetDetail,
} from '../../shared/vocab.ts';

/** One vocabulary for every card (docs/MODEL.md §4): the practice block after the definition. */
const PRACTICAL = [
  ['use', 'Use'],
  ['example', 'Example'],
  ['scopeNote', 'Scope note'],
  ['watchOut', 'Watch out'],
] as const;

/** Aliases a reader sees: variants are searchable but never shown. Typed ones say what they are. */
const shownAliases = (a: AssetDetail) =>
  a.aliases.filter((x) => x.type !== 'variant').map((x) => (x.type === 'synonym' ? x.term : `${x.term} (${ALIAS_TYPE_LABEL[x.type].toLowerCase()})`));

/** A date-only value (2026-11-25) is a calendar day, so it is shown in UTC; a timestamp is shown in local time. */
const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric', ...(/^\d{4}-\d{2}-\d{2}$/.test(iso) && { timeZone: 'UTC' }) });

/**
 * A catalog entry: location path and unique ID up top, then three views of the same record.
 * Overview carries the entry card (definition, explanation, use, example, watch out), Connections
 * shows typed links as a list or a lineage-style map, and Details is the entry's metadata.
 */
export function AssetCard({
  asset,
  variant,
  hrefFor,
  titleId,
}: {
  asset: AssetDetail;
  variant: 'inspector' | 'focus';
  hrefFor: (id: string) => string;
  titleId: string;
}) {
  const Title = variant === 'focus' ? 'h1' : 'h2';
  const { domainById } = useMeta();
  const { tab } = usePrefs();
  const uid = useId();
  const domain = domainById(asset.domainId);
  const tabs: Array<[EntryTab, string, number | null]> = [
    ['overview', 'Overview', null],
    ['connections', 'Connections', asset.related.length],
    ['details', 'Details', null],
  ];
  const onTabKey = (e: React.KeyboardEvent) => {
    const i = tabs.findIndex(([k]) => k === tab);
    const j = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
    if (j === null) return;
    const next = tabs[(j + tabs.length) % tabs.length]![0];
    setPrefs({ tab: next });
    document.getElementById(`${uid}-tab-${next}`)?.focus();
  };

  return (
    <article className={variant === 'focus' ? 'focus' : undefined}>
      <header className="card-head">
        <nav className="crumbs" aria-label="Location">
          <Link href="/">{FRAMEWORK.name}</Link>
          <span className="sep">/</span>
          <Link href={libraryHref({ domain: asset.domainId })}>{domain?.name ?? asset.domainId}</Link>
          <span className="sep">/</span>
          <span>{ASSET_TYPE_LABEL[asset.type]}</span>
          {asset.status === 'draft' && (
            <span className="badge badge-warn" style={{ marginLeft: 6 }}>
              Draft
            </span>
          )}
        </nav>
        <div className="card-title-row">
          <EntryIcon id={asset.id} size="lg" />
          <Title className="card-title" id={titleId} tabIndex={-1}>
            {asset.title}
          </Title>
        </div>
        <p className="card-summary">{asset.definition}</p>
        <div className="card-kicker card-meta-row">
          <AuthorityBadge authority={asset.authority} />
          <IdChip id={asset.code} />
        </div>
      </header>

      <div className="entry-tabs" role="tablist" aria-label="Entry views" onKeyDown={onTabKey}>
        {tabs.map(([key, label, count]) => (
          <button
            key={key}
            id={`${uid}-tab-${key}`}
            role="tab"
            type="button"
            aria-selected={tab === key}
            aria-controls={`${uid}-panel`}
            tabIndex={tab === key ? 0 : -1}
            onClick={() => setPrefs({ tab: key })}
          >
            {label}
            {count !== null && <span className="count">{count}</span>}
          </button>
        ))}
      </div>

      <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${tab}`}>
        {tab === 'overview' && <Overview asset={asset} variant={variant} />}
        {tab === 'connections' && <Connections asset={asset} hrefFor={hrefFor} />}
        {tab === 'details' && <Details asset={asset} />}
      </div>
    </article>
  );
}

function Overview({ asset, variant }: { asset: AssetDetail; variant: 'inspector' | 'focus' }) {
  return (
    <>
      {shownAliases(asset).length > 0 && <p className="card-aliases">Also known as {shownAliases(asset).join(', ')}</p>}
      <p className="card-what">{asset.explanation}</p>
      <dl className="card-practical">
        {PRACTICAL.filter(([key]) => asset[key]).map(([key, label]) => (
          <div key={key} className={key === 'watchOut' ? 'caution' : undefined}>
            <dt>{label}</dt>
            <dd>{asset[key]}</dd>
          </div>
        ))}
      </dl>
      {variant === 'focus' && asset.history && <p className="card-line muted">History: {asset.history}</p>}


      {asset.sourceDetails.length > 0 ? (
        <details className="disclosure card-sources">
          <summary>
            <Icon name="chevron" /> Sources · {asset.sourceDetails.length}
          </summary>
          <ul className="sources">
            {asset.sourceDetails.map((s) => {
              const f = formatSource(s);
              return (
                <li key={s.id}>
                  {f.lead}
                  {s.url ? (
                    <a href={s.url} target="_blank" rel="noreferrer">
                      <cite>{f.title}</cite>
                    </a>
                  ) : (
                    <cite>{f.title}</cite>
                  )}
                  {f.tail}
                  {s.section && <span className="note">{s.section}</span>}
                  {s.note && <span className="note">{s.note}</span>}
                </li>
              );
            })}
          </ul>
        </details>
      ) : (
        <p className="card-line muted">No sources cited.</p>
      )}
    </>
  );
}

function Details({ asset }: { asset: AssetDetail }) {
  const { domainById } = useMeta();
  const name = (id: string) => domainById(id)?.name ?? id;
  const hierarchy = asset.related.filter((r) => HIERARCHICAL_RELATIONS.has(r.type)).length;
  const none = <span className="muted">None</span>;
  const core = asset.roles.filter((r) => r.level === 'core').map((r) => ROLE_LABEL[r.role]);
  const adjacent = asset.roles.filter((r) => r.level === 'adjacent').map((r) => ROLE_LABEL[r.role]);
  const subRef = asset.subdomain ? refOf('sub', asset.subdomain.id, asset.domainId) : undefined;
  const rows: Array<[string, React.ReactNode]> = [
    ['Code', <IdChip key="code" id={asset.code} />],
    ['Key', <span key="key" className="id">{asset.id}</span>],
    ['Location', `${FRAMEWORK.name} / ${name(asset.domainId)} / ${ASSET_TYPE_LABEL[asset.type]}`],
    [
      'Type',
      <>
        {ASSET_TYPE_LABEL[asset.type]} <span className="muted">· {ASSET_TYPE_HINT[asset.type]}</span>
      </>,
    ],
    ['Primary domain', name(asset.domainId)],
    ['Sub-domain', asset.subdomain ? `${subRef ? `${subRef} ` : ''}${asset.subdomain.name}` : none],
    [
      'Authority',
      <>
        {AUTHORITY_LABEL[asset.authority]} <span className="muted">· {AUTHORITY_HINT[asset.authority]}</span>
      </>,
    ],
    ['Core roles', asset.foundation ? 'Foundation: core for every role' : core.join(', ') || none],
    ['Adjacent roles', adjacent.length ? adjacent.join(', ') : none],
    ['Lifecycle', asset.lifecycle.map((l) => LIFECYCLE_LABEL[l]).join(', ')],
    ['Aliases', asset.aliases.length ? asset.aliases.map((a) => `${a.term} (${ALIAS_TYPE_LABEL[a.type].toLowerCase()})`).join(', ') : none],
    ['Connections', `${asset.related.length}${hierarchy ? `, ${hierarchy} broader or narrower` : ''}`],
    ['Reviewed', asset.reviewed ? fmtDate(asset.reviewed) : none],
    ['Sources', String(asset.sourceDetails.length)],
    ['Status', asset.status === 'draft' ? 'Draft' : 'Published'],
    ['Origin', asset.origin === 'starter' ? 'Starter library' : 'Added by you'],
  ];
  if (asset.origin === 'user' || asset.updatedAt !== asset.createdAt) {
    rows.push(['Created', fmtDate(asset.createdAt)], ['Last edited', fmtDate(asset.updatedAt)]);
  }
  return (
    <table className="kv">
      <caption className="sr-only">Details for {asset.title}</caption>
      <tbody>
        {rows.map(([k, v]) => (
          <tr key={k}>
            <th scope="row">{k}</th>
            <td>{v}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
