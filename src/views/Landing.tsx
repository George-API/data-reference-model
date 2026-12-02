import { useQuery } from '../lib/api.ts';
import { libraryHref } from '../lib/router.ts';
import { Link, useMeta } from '../components/ui.tsx';
import { FRAMEWORK, HIERARCHY, MAPPING_SOURCES, MODEL_VERSION } from '../../shared/framework.ts';
import { AUTHORITY_LABEL, LIFECYCLE_LABEL, type AssetDetail, type ModelGraph } from '../../shared/vocab.ts';

const SITE = 'datareferencemodel.org';

/** VISION.md §5, one line each. */
const COMMITMENTS: ReadonlyArray<[string, string]> = [
  ['Authoritative', 'Grounded in the field’s standards and bodies of knowledge. Where authorities disagree, we say so.'],
  ['Curated', 'Fewer, better entries. An idea earns its place; it is never added because it exists.'],
  ['Neutral', 'Vendor-neutral and discipline-neutral. Placement follows the question an idea answers.'],
  ['Precise', 'One concept per entry, defined to terminology standards. Distinct ideas stay distinct.'],
  ['Stable', 'Identifiers are permanent and never reused. Retired ideas redirect.'],
  ['Open', 'The model, its rules, and its reasoning are public and can be challenged.'],
  ['Current', 'Every entry carries the date it was last reviewed.'],
];

const INSTRUMENTS: ReadonlyArray<[href: string, name: string, does: string]> = [
  ['/library', 'Library', 'Find any idea by name, alias, or meaning.'],
  ['/index', 'Index', 'The whole tree: domains, sub-domains, and what each one answers.'],
  ['/explore', 'Explorer', 'See how ideas connect across the field.'],
  ['/paths', 'Paths', 'Structured routes through the field, by role.'],
];

/**
 * The landing page: what the reference is, the evidence that it can be trusted, and one way in.
 * Read like a specification sheet. Every figure is live; nothing here is written twice.
 */
export function Landing() {
  const { data: model } = useQuery<ModelGraph>('/model');
  const { domainById } = useMeta();
  const c = model?.counts;

  return (
    <div className="landing">
      <section className="ld-hero" aria-labelledby="ld-title">
        <div className="ld-hero-text">
          <p className="ld-kicker">
            {SITE} <span aria-hidden>·</span> v{MODEL_VERSION}
          </p>
          <h1 id="ld-title">The core data concepts.</h1>
          <p className="ld-lede">
            Defined once. Placed once. Sourced, linked, and permanently identified.
          </p>
          <div className="ld-actions">
            <Link className="btn btn-primary ld-btn" href="/library">
              Open the Library
            </Link>
            <Link className="btn ld-btn" href="/library">
              Read the model
            </Link>
          </div>
        </div>
        <Specimen domainName={(id) => domainById(id)?.name} />
      </section>

      <section className="ld-spec" aria-label="Specification">
        <dl className="ld-spec-grid">
          {(
            [
              ['Domains', c?.domains],
              ['Sub-domains', c?.subdomains],
              ['Entries', c?.entries],
              ['Relations', c?.relations],
              ['Sources', c?.sources],
              ['Citations', c?.citations],
            ] as const
          ).map(([label, n]) => (
            <div key={label} className="ld-spec-cell">
              <dt>{label}</dt>
              <dd>{n === undefined ? '' : n.toLocaleString('en-GB')}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Section n="01" title="Structure" note="Every idea lives where the question it answers lives. Ten domains, each a question about data.">
        <div className="ld-table" role="table" aria-label="Domains">
          {HIERARCHY.map((d) => (
            <Link key={d.id} role="row" className="ld-row" href={libraryHref({ domain: d.id })}>
              <span role="cell" className="ld-code">
                {d.code}
              </span>
              <span role="cell" className="ld-name">
                {d.name}
              </span>
              <span role="cell" className="ld-q">
                {d.question}
              </span>
              <span role="cell" className="ld-subs">
                {d.subdomains.map((s) => s.code).join(' ')}
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section n="02" title="Identifiers" note="Two identifiers per entry. People cite the reference code; machines cite the persistent one.">
        <Anatomy />
      </Section>

      <Section n="03" title="Commitments">
        <ol className="ld-commit">
          {COMMITMENTS.map(([name, text], i) => (
            <li key={name}>
              <span className="ld-code">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section n="04" title="Grounding" note="Each domain is mapped to the frameworks the field already trusts.">
        <ul className="ld-sources">
          {Object.entries(MAPPING_SOURCES).map(([k, v]) => (
            <li key={k}>
              <span className="ld-code">{k}</span>
              <span>{v}</span>
            </li>
          ))}
        </ul>
        <p className="ld-more">
          <Link href="/evidence">See the evidence</Link>: framework coverage, blind-placement results, and every source cited.
        </p>
      </Section>

      <Section n="05" title="Instruments">
        <div className="ld-tools">
          {INSTRUMENTS.map(([href, name, does]) => (
            <Link key={href} className="ld-tool" href={href}>
              <h3>{name}</h3>
              <p>{does}</p>
            </Link>
          ))}
        </div>
      </Section>

      <footer className="ld-foot">
        <span>{FRAMEWORK.name}</span>
        <span>{SITE}</span>
        <span>Open reference model</span>
      </footer>
    </div>
  );
}

function Section({ n, title, note, children }: { n: string; title: string; note?: string; children: React.ReactNode }) {
  return (
    <section className="ld-section" aria-labelledby={`ld-${n}`}>
      <header className="ld-section-head">
        <h2 id={`ld-${n}`}>
          <span className="ld-code">{n}</span> {title}
        </h2>
        {note && <p>{note}</p>}
      </header>
      {children}
    </section>
  );
}

/** One real entry, shown as the record it is: the product, not a picture of it. */
function Specimen({ domainName }: { domainName: (id: string) => string | undefined }) {
  const { data: a } = useQuery<AssetDetail>(`/assets/${FRAMEWORK.exampleEntry}`);
  return (
    <article className="ld-specimen" aria-label="Example entry" aria-busy={!a}>
      <header className="ld-specimen-bar">
        <span>Entry</span>
        <span className="ld-code">{a?.code ?? ''}</span>
      </header>
      <div className="ld-specimen-body">
        <h2>{a?.title ?? ''}</h2>
        <p className="ld-def">{a?.definition ?? ''}</p>
        <dl className="ld-fields">
          <dt>Domain</dt>
          <dd>{a ? domainName(a.domainId) : ''}</dd>
          <dt>Sub-domain</dt>
          <dd>{a?.subdomain?.name ?? ''}</dd>
          <dt>Authority</dt>
          <dd>{a ? AUTHORITY_LABEL[a.authority] : ''}</dd>
          <dt>Lifecycle</dt>
          <dd>{a ? a.lifecycle.map((s) => LIFECYCLE_LABEL[s]).join(', ') : ''}</dd>
          <dt>Sources</dt>
          <dd>{a ? a.sourceDetails.length : ''}</dd>
          <dt>Related</dt>
          <dd>{a ? a.related.length : ''}</dd>
          <dt>Reviewed</dt>
          <dd>{a?.reviewed ?? 'Not yet'}</dd>
        </dl>
      </div>
      {a && (
        <footer className="ld-specimen-foot">
          <span className="ld-code">
            Cite as {FRAMEWORK.name} v{MODEL_VERSION}, {a.code}
          </span>
          <Link href={`/asset/${a.id}`}>Open record</Link>
        </footer>
      )}
    </article>
  );
}

/** The reference code taken apart, using a real domain and sub-domain. */
function Anatomy() {
  const d = HIERARCHY.find((x) => x.subdomains.length) ?? HIERARCHY[0]!;
  const s = d.subdomains[0]!;
  const parts: Array<[string, string, string]> = [
    [d.code, 'Domain', d.name],
    ['.', '', ''],
    [s.code, 'Sub-domain', s.name],
    ['-', '', ''],
    ['01', 'Entry', 'In order of admission'],
  ];
  return (
    <div className="ld-anatomy">
      <div className="ld-anatomy-card">
        <span className="ld-anatomy-label">Reference code</span>
        <div className="ld-anatomy-code" aria-label={`${d.code}.${s.code}-01`}>
          {parts.map(([glyph, label, note], i) =>
            label ? (
              <span key={i} className="ld-part">
                <span className="ld-glyph">{glyph}</span>
                <span className="ld-part-label">{label}</span>
                <span className="ld-part-note">{note}</span>
              </span>
            ) : (
              <span key={i} className="ld-sep" aria-hidden>
                {glyph}
              </span>
            ),
          )}
        </div>
        <p>Readable and permanent. When an entry moves it gets a new code, and the old one redirects.</p>
      </div>
      <div className="ld-anatomy-card">
        <span className="ld-anatomy-label">Persistent identifier</span>
        <div className="ld-anatomy-code">
          <span className="ld-part">
            <span className="ld-glyph">DRM-nnnn</span>
            <span className="ld-part-label">Minted in sequence</span>
            <span className="ld-part-note">Never reused, never changed by a rename or a move</span>
          </span>
        </div>
        <p>For tools and AI. Exported as a SKOS concept scheme and a DCAT dataset with each release.</p>
      </div>
    </div>
  );
}
