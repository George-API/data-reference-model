import { useState } from 'react';
import { api } from '../lib/api.ts';
import { toast } from '../lib/toast.ts';
import { Icon } from '../components/Icon.tsx';
import { PageHead } from '../components/ui.tsx';
import type { IntegrityReport } from '../../shared/vocab.ts';

/** The catalogue is authoritative and read-only here: download it, or check that it is sound. */
export function Manage() {
  const [report, setReport] = useState<IntegrityReport | null>(null);
  const runCheck = async () => {
    try {
      setReport(await api<IntegrityReport>('/integrity'));
    } catch (e) {
      toast(e instanceof Error ? e.message : 'Check failed', { tone: 'error' });
    }
  };

  return (
    <div className="page page-wide">
      <PageHead title="Data" />
      <div className="data-grid">
        <div className="data-card">
          <h2>Export</h2>
          <p>Download the whole catalogue as a readable JSON file. Exports are deterministic, so they diff cleanly.</p>
          <span className="actions">
            <a className="btn" href="/api/export" download>
              <Icon name="download" /> Export catalogue
            </a>
          </span>
        </div>
        <div className="data-card">
          <h2>Check integrity</h2>
          <p>Verify references, the search index, and data rules.</p>
          <span className="actions">
            <button className="btn" onClick={() => void runCheck()}>
              Run check
            </button>
          </span>
          {report && (
            <div className="integrity" role="status">
              {report.ok ? (
                <span className="badge badge-good">
                  <Icon name="check" /> All checks passed
                </span>
              ) : (
                <span className="badge badge-warn">{report.problems.length} problem(s) found</span>
              )}{' '}
              <span style={{ color: 'var(--text-3)' }}>
                {report.stats.assets} entries · {report.stats.relations} connections · {report.stats.sources} sources
              </span>
              {!report.ok && (
                <ul>
                  {report.problems.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
