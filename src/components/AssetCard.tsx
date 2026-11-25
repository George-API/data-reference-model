import { useId } from 'react';
import { Connections } from './Connections.tsx';
import { Icon } from './Icon.tsx';
import { EntryIcon, EvidenceBadge, IdChip, Link, formatSource, useMeta } from './ui.tsx';
import { libraryHref } from '../lib/router.ts';
import { FRAMEWORK } from '../../shared/framework.ts';
import { setPrefs, usePrefs, type EntryTab } from '../lib/prefs.ts';
import { ASSET_TYPE_HINT, ASSET_TYPE_LABEL, EVIDENCE_HINT, EVIDENCE_LABEL, type AssetDetail } from '../../shared/vocab.ts';

/** One vocabulary for every card. */
const PRACTICAL = [
  ['spot', 'When'],
  ['use', 'How'],
  ['transfer', 'Where'],
  ['watchOut', 'Watch out'],
] as const;

const fmtDate = (iso: string) => new Date(iso).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });

/**
 * A catalog entry: location path and unique ID up top, then three views of the same record.
 * Overview carries the entry card (What / Spot / Use / Transfer / Watch out), Connections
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
        <p className="card-summary">{asset.summary}</p>
        <div className="card-kicker card-meta-row">
          <EvidenceBadge evidence={asset.evidence} />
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
      {asset.aliases.length > 0 && <p className="card-aliases">Also known as {asset.aliases.join(', ')}</p>}
      <p className="card-what">{asset.what}</p>
      <dl className="card-practical">
        {PRACTICAL.map(([key, label]) => (
          <div key={key} className={key === 'watchOut' ? 'caution' : undefined}>
            <dt>{label}</dt>
            <dd>{asset[key]}</dd>
          </div>
        ))}
      </dl>

      {asset.depth && (
        <details className="disclosure" open={variant === 'focus'}>
          <summary>
            <Icon name="chevron" /> Go deeper
          </summary>
          <p>{asset.depth}</p>
        </details>
      )}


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
                  {s.note && <span className="note">{s.note}</span>}
                </li>
              );
            })}
          </ul>
        </details>
      ) : (
        <p className="card-line muted">No sources cited{asset.evidence === 'practice' || asset.evidence === 'formal' ? ': a practical method or formal idea.' : '.'}</p>
      )}
    </>
  );
}

function Details({ asset }: { asset: AssetDetail }) {
  const { domainById } = useMeta();
  const name = (id: string) => domainById(id)?.name ?? id;
  const analogies = asset.related.filter((r) => r.basis === 'analogy').length;
  const none = <span className="muted">None</span>;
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
    ['Sub-domain', asset.subdomain ? asset.subdomain.name : none],
    ['Purpose', asset.purpose ? asset.purpose.name : none],
    ['Also in', asset.secondaryDomainIds.length ? asset.secondaryDomainIds.map(name).join(', ') : none],
    [
      'Evidence',
      <>
        {EVIDENCE_LABEL[asset.evidence]} <span className="muted">· {EVIDENCE_HINT[asset.evidence]}</span>
      </>,
    ],
    ['Aliases', asset.aliases.length ? asset.aliases.join(', ') : none],
    ['Connections', `${asset.related.length - analogies} direct${analogies ? `, ${analogies} ${analogies === 1 ? 'analogy' : 'analogies'}` : ''}`],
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
