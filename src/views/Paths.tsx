import { useEffect } from 'react';
import { prefetch, useQuery } from '../lib/api.ts';
import { navigate, useLocation } from '../lib/router.ts';
import { Icon } from '../components/Icon.tsx';
import { ErrorNotice, Link, PageHead, Skeleton } from '../components/ui.tsx';
import type { AssetDetail, PathDetail, PathSummary } from '../../shared/vocab.ts';

/** All learning paths: each a guided route that builds one mental model step by step. */
export function PathsList() {
  const { data, error, reload } = useQuery<PathSummary[]>('/paths');
  return (
    <div className="page page-wide">
      <PageHead title="Paths" />
      {error && !data ? (
        <ErrorNotice error={error} onRetry={reload} />
      ) : !data ? (
        <Skeleton rows={6} />
      ) : (
        <ul className="path-cards">
          {data.map((p) => (
            <li key={p.id}>
              <Link className="path-card" href={`/paths/${p.id}`}>
                <span className="path-card-title">{p.title}</span>
                <span className="path-card-summary">{p.summary}</span>
                <span className="path-card-meta">{p.steps} steps</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** One path, one step at a time, with the whole route always visible. */
export function PathView({ id }: { id: string }) {
  const { params } = useLocation();
  const { data, error, reload } = useQuery<PathDetail>(`/paths/${id}`);
  const path = data?.id === id ? data : undefined;
  const stepIndex = Math.max(0, Math.min((path?.steps.length ?? 1) - 1, Number(params.get('step')) || 0));
  const step = path?.steps[stepIndex];
  const { data: asset } = useQuery<AssetDetail>(step ? `/assets/${step.asset.id}` : null);
  const entry = asset?.id === step?.asset.id ? asset : undefined;
  const next = path?.steps[stepIndex + 1];
  const prev = path?.steps[stepIndex - 1];
  const go = (i: number) => {
    navigate(`/paths/${id}?step=${i}`, { replace: true });
    // The step title is always rendered, so focus can follow the step at once.
    requestAnimationFrame(() => document.getElementById('path-step-title')?.focus({ preventScroll: true }));
  };

  // Load the neighbouring steps' entries ahead, so Previous and Next show their content at once.
  useEffect(() => {
    prefetch([prev, next].flatMap((s) => (s ? [`/assets/${s.asset.id}`] : [])));
  }, [prev, next]);

  if (error && !path)
    return (
      <div className="page">
        <ErrorNotice error={error} onRetry={reload} />
      </div>
    );
  if (!path || !step)
    return (
      <div className="page page-wide path-page">
        <Skeleton rows={8} />
      </div>
    );

  // The typed link between this step and the next, if the library records one.
  const bridge = next && entry?.related.find((r) => r.asset.id === next.asset.id);

  return (
    <div className="page page-wide path-page">
      <div className="page-bar">
        <Link className="btn btn-quiet" href="/paths">
          <Icon name="back" /> All paths
        </Link>
      </div>
      <h1>{path.title}</h1>

      <div className="path-layout">
        <ol className="stepper" aria-label="Steps">
          {path.steps.map((s, i) => (
            <li key={s.position} className={i === stepIndex ? 'current' : undefined}>
              <button type="button" onClick={() => go(i)} aria-current={i === stepIndex ? 'step' : undefined}>
                <span className="step-num" aria-hidden="true">
                  {i + 1}
                </span>
                <span className="step-title">{s.asset.title}</span>
              </button>
            </li>
          ))}
        </ol>

        <article className="path-step" aria-labelledby="path-step-title">
          <h2 id="path-step-title" className="step-heading" tabIndex={-1}>
            {step.asset.title}
          </h2>
          <p className="step-why">{step.note}</p>
          {/* Only the step body waits for its entry; the route and controls stay in place. */}
          {entry ? (
            <div className="sections step-sections">
              <section className="section">
                <h3>Definition</h3>
                <p>{entry.definition}</p>
              </section>
              <section className="section">
                <h3>Use</h3>
                <p>{entry.use}</p>
              </section>
            </div>
          ) : (
            <Skeleton rows={4} />
          )}
          {bridge && (
            <p className="step-bridge">
              {bridge.label} {next.asset.title}: {bridge.note}
            </p>
          )}
          <div className="step-nav">
            <button type="button" className="btn" disabled={!prev} onClick={() => go(stepIndex - 1)}>
              <Icon name="back" /> Previous
            </button>
            <Link className="btn btn-quiet" href={`/asset/${step.asset.id}`}>
              Open full entry
            </Link>
            {next ? (
              <button type="button" className="btn btn-primary" onClick={() => go(stepIndex + 1)}>
                Next step <Icon name="chevron" />
              </button>
            ) : (
              <Link className="btn btn-primary" href="/paths">
                Finish path
              </Link>
            )}
          </div>
        </article>
      </div>
    </div>
  );
}
