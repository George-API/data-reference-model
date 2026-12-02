import { useEffect } from 'react';
import { useQuery } from '../lib/api.ts';
import { goBack, libraryHref } from '../lib/router.ts';
import { recordView } from '../lib/actions.ts';
import { Icon } from '../components/Icon.tsx';
import { AssetCard } from '../components/AssetCard.tsx';
import { ErrorNotice, Link, SaveButton, Skeleton, useMeta } from '../components/ui.tsx';
import type { AssetDetail } from '../../shared/vocab.ts';
import { FRAMEWORK } from '../../shared/framework.ts';

/** Full focus view: a comfortable reading layout for one asset. */
export function AssetPage({ id }: { id: string }) {
  const { data, error, reload } = useQuery<AssetDetail>(`/assets/${id}`);
  // Keyed by id in App, so any data here is this entry's.
  const asset = data;
  const { readOnly } = useMeta();

  useEffect(() => {
    if (readOnly === false) recordView(id);
  }, [id, readOnly]);
  useEffect(() => {
    if (asset) document.title = `${asset.title} · ${FRAMEWORK.name}`;
    return () => {
      document.title = FRAMEWORK.name;
    };
  }, [asset]);
  useEffect(() => {
    document.getElementById(`focus-title-${id}`)?.focus({ preventScroll: true });
  }, [id, asset?.id]);

  return (
    <div className="page">
      <div className="page-bar">
        <button className="btn btn-quiet" onClick={() => goBack(libraryHref({ sel: id }))}>
          <Icon name="back" /> Back
        </button>
        <span className="spacer" />
        {asset && <SaveButton asset={asset} />}
      </div>
      {error && !asset ? (
        error.status === 404 ? (
          <div className="empty">
            <h2>This entry isn’t available</h2>
            <p>It may have been deleted, or the link is out of date.</p>
            <Link className="btn" href="/library">
              Go to the Library
            </Link>
          </div>
        ) : (
          <ErrorNotice error={error} onRetry={reload} />
        )
      ) : !asset ? (
        <Skeleton rows={10} />
      ) : (
        <AssetCard asset={asset} variant="focus" hrefFor={(rid) => `/asset/${rid}`} titleId={`focus-title-${id}`} />
      )}
    </div>
  );
}
