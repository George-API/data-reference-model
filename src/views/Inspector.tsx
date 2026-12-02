import { useEffect, useRef, useSyncExternalStore } from 'react';
import { useQuery } from '../lib/api.ts';
import { navigate } from '../lib/router.ts';
import { recordView } from '../lib/actions.ts';
import { Icon } from '../components/Icon.tsx';
import { AssetCard } from '../components/AssetCard.tsx';
import { ErrorNotice, SaveButton, Skeleton, useMeta } from '../components/ui.tsx';
import type { AssetDetail } from '../../shared/vocab.ts';

const OVERLAY_QUERY = '(max-width: 1180px)';
function useOverlay() {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(OVERLAY_QUERY);
      m.addEventListener('change', cb);
      return () => m.removeEventListener('change', cb);
    },
    () => window.matchMedia(OVERLAY_QUERY).matches,
  );
}

/** Contextual detail panel. Side panel on wide screens; modal sheet on narrower ones. */
export function Inspector({ id, hrefFor, onClose }: { id: string; hrefFor: (id: string) => string; onClose: () => void }) {
  const { data, error, reload } = useQuery<AssetDetail>(`/assets/${id}`);
  const asset = data?.id === id ? data : undefined;
  const overlay = useOverlay();
  const panel = useRef<HTMLElement>(null);
  const titleId = `inspector-title-${id}`;
  const { readOnly } = useMeta();

  // Count a view once the entry has stayed open a moment, not for every row an arrow key passes.
  useEffect(() => {
    if (readOnly !== false) return;
    const t = window.setTimeout(() => recordView(id), 800);
    return () => window.clearTimeout(t);
  }, [id, readOnly]);

  // Overlay: move focus into the sheet and keep it there.
  useEffect(() => {
    if (!overlay) return;
    const prev = document.activeElement as HTMLElement | null;
    panel.current?.focus();
    const trap = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || !panel.current) return;
      const f = panel.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input, select, textarea, summary, [tabindex="0"]');
      if (!f.length) return;
      const first = f[0]!;
      const last = f[f.length - 1]!;
      const wrapTo = e.shiftKey && document.activeElement === first ? last : !e.shiftKey && document.activeElement === last ? first : null;
      if (wrapTo) {
        e.preventDefault();
        wrapTo.focus();
      }
    };
    document.addEventListener('keydown', trap);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', trap);
      document.body.style.overflow = '';
      if (prev && document.contains(prev)) prev.focus();
    };
  }, [overlay]);

  // Following a connection inside the panel starts at its top.
  useEffect(() => {
    panel.current?.scrollTo({ top: 0 });
  }, [id]);

  return (
    <>
      {overlay && <div className="scrim" onClick={onClose} aria-hidden="true" />}
      <aside
        ref={panel}
        className="inspector"
        tabIndex={-1}
        role={overlay ? 'dialog' : 'complementary'}
        aria-modal={overlay || undefined}
        aria-labelledby={asset ? titleId : undefined}
        aria-label={asset ? undefined : 'Inspector'}
      >
        <div className="inspector-bar">
          <button className="btn btn-quiet btn-sm" onClick={onClose} aria-label="Close inspector" title="Close (Esc)">
            <Icon name={overlay ? 'back' : 'close'} /> {overlay ? 'Back' : ''}
          </button>
          <span className="spacer" />
          {asset && (
            <>
              <SaveButton asset={asset} />
              <button className="btn btn-sm" onClick={() => navigate(`/asset/${asset.id}`)}>
                <Icon name="expand" /> Focus view
              </button>
            </>
          )}
        </div>
        <div className="inspector-body">
          {error && !asset ? (
            error.status === 404 ? (
              <div className="empty">
                <h2>Not available</h2>
                <p>This entry was deleted or doesn’t exist.</p>
                <button className="btn" onClick={onClose}>
                  Close
                </button>
              </div>
            ) : (
              <ErrorNotice error={error} onRetry={reload} />
            )
          ) : !asset ? (
            <Skeleton rows={8} />
          ) : (
            <AssetCard asset={asset} variant="inspector" hrefFor={hrefFor} titleId={titleId} />
          )}
        </div>
      </aside>
    </>
  );
}
