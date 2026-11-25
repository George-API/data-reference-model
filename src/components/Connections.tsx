import { Link } from './ui.tsx';
import { RelationMap } from './RelationMap.tsx';
import { setPrefs, usePrefs } from '../lib/prefs.ts';
import { HIERARCHICAL_RELATIONS, type AssetDetail, type RelatedAsset } from '../../shared/vocab.ts';

/** An entry's connections, as a list or a small map. The catalogue is authoritative, so they are read-only. */
export function Connections({ asset, hrefFor }: { asset: AssetDetail; hrefFor: (id: string) => string }) {
  const { connView } = usePrefs();
  const view = connView;
  // Broader and narrower ideas first (kind of, part of), then the associative links.
  const hierarchy = asset.related.filter((r) => HIERARCHICAL_RELATIONS.has(r.type));
  const associated = asset.related.filter((r) => !HIERARCHICAL_RELATIONS.has(r.type));

  const item = (r: RelatedAsset) => (
    <li key={r.relationId}>
      <span className="rel-label">{r.label}</span>
      <Link className="rel-title" href={hrefFor(r.asset.id)}>
        {r.asset.title}
      </Link>
      <span className="rel-note">{r.note}</span>
    </li>
  );

  return (
    <section className="block" aria-labelledby={`conn-${asset.id}`}>
      <div className="block-head">
        <h2 id={`conn-${asset.id}`} className="sr-only">
          Connections
        </h2>
        <span className="seg" role="group" aria-label="Show connections as">
          {(['list', 'map'] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => setPrefs({ connView: v })}
            >
              {v === 'list' ? 'List' : 'Map'}
            </button>
          ))}
        </span>
        <span style={{ display: 'flex', gap: 2 }}>
          <Link className="btn btn-quiet btn-sm" href={`/explore?focus=${asset.id}&hops=1`}>
            Explorer
          </Link>
        </span>
      </div>
      {view === 'map' && <RelationMap asset={asset} hrefFor={hrefFor} />}
      {view === 'list' && asset.related.length === 0 && <p className="sub" style={{ color: 'var(--text-3)', fontSize: 14 }}>No connections yet.</p>}
      {view === 'list' && hierarchy.length > 0 && (
        <div className="related-group">
          <p className="rel-label" style={{ fontSize: 12, color: 'var(--text-3)', margin: '0 0 2px' }}>
            Broader and narrower
          </p>
          <ul className="related">{hierarchy.map(item)}</ul>
        </div>
      )}
      {view === 'list' && associated.length > 0 && <ul className="related related-group">{associated.map(item)}</ul>}
    </section>
  );
}

