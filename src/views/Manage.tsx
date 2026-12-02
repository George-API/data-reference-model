import { Icon } from '../components/Icon.tsx';
import { PageHead } from '../components/ui.tsx';
import { STATIC } from '../lib/api.ts';

/** The catalogue is authoritative and read-only here: download it whole. */
export function Manage() {
  return (
    <div className="page page-wide">
      <PageHead title="Data" />
      <div className="data-grid">
        <div className="data-card">
          <h2>Export</h2>
          <p>Download the whole catalogue as a readable JSON file. Exports are deterministic, so they diff cleanly.</p>
          <span className="actions">
            <a className="btn" href={STATIC ? '/api/export.json' : '/api/export'} download="drm-library.json">
              <Icon name="download" /> Export catalogue
            </a>
          </span>
        </div>
      </div>
    </div>
  );
}
