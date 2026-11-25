import { useQuery } from '../lib/api.ts';
import { navigate, useLocation } from '../lib/router.ts';
import { ErrorNotice, PageHead, Skeleton, useMeta } from '../components/ui.tsx';
import type { ModelGraph } from '../../shared/vocab.ts';
import { ReferenceView } from './FrameworkReference.tsx';

/** Reference: the whole catalogue as one compact table of icons, rows by sub-domain, columns by lifecycle stage. */
export function Reference() {
  const { data, error, reload } = useQuery<ModelGraph>('/model');
  const { domains } = useMeta();
  const { params } = useLocation();
  if (error && !data)
    return (
      <div className="page">
        <ErrorNotice error={error} onRetry={reload} />
      </div>
    );
  // Loading takes the page's own full-width frame, so the table never jumps sideways when it arrives.
  if (!data || !domains.length)
    return (
      <div className="fw">
        <Skeleton rows={10} />
      </div>
    );
  const set = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params);
    for (const [k, v] of Object.entries(patch)) {
      if (v === null) next.delete(k);
      else next.set(k, v);
    }
    const s = next.toString();
    navigate(s ? `/reference?${s}` : '/reference', { replace: true });
  };
  return (
    <div className="fw">
      <PageHead title="Reference" readout={`${data.entries.length} entries · ${data.subdomains.length} sub-domains`} />
      <ReferenceView graph={data} domains={domains} params={params} set={set} />
    </div>
  );
}
