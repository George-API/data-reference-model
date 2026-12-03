import { useState } from 'react';
import { useQuery } from '../lib/api.ts';
import { libraryHref } from '../lib/router.ts';
import { ErrorNotice, Link, PageHead, Skeleton, useMeta } from '../components/ui.tsx';
import { FRAMEWORK, HIERARCHY, HIERARCHY_VERSION, MODEL_VERSION } from '../../shared/framework.ts';
import {
  ASSET_TYPES,
  ASSET_TYPE_HINT,
  ASSET_TYPE_LABEL,
  AUTHORITY_HINT,
  AUTHORITY_LABEL,
  AUTHORITY_LEVELS,
  LIFECYCLE_HINT,
  LIFECYCLE_LABEL,
  LIFECYCLE_STAGES,
  RELATION_LABEL,
  RELATION_TYPES,
  ROLES,
  ROLE_LABEL,
  type Domain,
  type ModelGraph,
  type RelationType,
} from '../../shared/vocab.ts';

/*
 * About: the framework's documentation page, in the shape open frameworks use, kept short. What it is, the
 * principles every choice is judged by, how it is organised, what an entry holds, how entries connect, how
 * identifiers work, what it covers, who decides, where it stands, and how to cite it. Every figure is live.
 * Sources: docs/VISION.md, docs/MODEL.md, docs/APPROACH.md. Where this page and they disagree, they win.
 * The evidence behind the model has its own page (/evidence).
 */

const SITE = 'datareferencemodel.org';

const SECTIONS = [
  ['overview', 'Overview'],
  ['principles', 'Principles'],
  ['structure', 'Structure'],
  ['facets', 'Facets'],
  ['entry', 'The entry'],
  ['relations', 'Relations'],
  ['identifiers', 'Identifiers'],
  ['scope', 'Scope'],
  ['governance', 'Governance'],
  ['status', 'Status'],
  ['cite', 'Citing and licence'],
] as const;

/** The six rules that follow from the ratio: three for the words, three for the framework they sit in (docs/VISION.md, docs/MODEL.md). */
const PRINCIPLES: ReadonlyArray<[name: string, rule: string]> = [
  ['Compress, never truncate', 'Remove everything the reader does not need for the next decision, and nothing they do.'],
  ['Defined once, placed once', 'One concept, one preferred name, one home in the tree. Nothing exists twice, so nothing contradicts itself.'],
  ['Sourced or labelled', 'Every definition traces to a named source at its edition and section. What cannot be confirmed says so.'],
  ['Connected by meaning', 'Every link has a type and a reason, so the structure shows how ideas fit, not only what each one says.'],
  ['Depth on demand', 'Simple on the path, deep at the destination. Detail is one deliberate step away, never removed.'],
  ['Stable to build on', 'Identifiers are permanent and never reused. A citation made today still resolves years from now.'],
];

/** MODEL.md §4, the fields in order, with their SKOS export. */
const ENTRY_FIELDS: ReadonlyArray<[field: string, rule: string, exportAs: string]> = [
  ['Preferred term', 'The most widely used neutral name, unique across all labels.', 'skos:prefLabel'],
  ['Aliases', 'Typed synonyms, abbreviations, vendor terms, and deprecated labels. Never shared.', 'skos:altLabel'],
  ['Definition', 'One sentence: the broader concept plus what sets this one apart.', 'skos:definition'],
  ['Explanation, use, example', 'How it works, when a practitioner reaches for it, and one vendor-neutral case.', 'skos:note, skos:example'],
  ['Often confused with', 'Each near neighbour and the difference.', 'relation'],
  ['Watch out', 'Limits, misuses, and contested points.', 'skos:note'],
  ['Sources', 'At least one at the entry’s authority level, with edition, year, and section.', 'dcterms:source'],
  ['Reviewed', 'The date it was last checked against its sources.', 'dcterms:modified'],
];

/** MODEL.md §5: the test each relation must pass. */
const RELATION_TEST: Record<RelationType, string> = {
  kind_of: 'Every A is by definition a B.',
  part_of: 'A is inherently part of B in any context.',
  requires: 'A cannot be understood or applied without B.',
  implements: 'A is a way of realising B.',
  contrasts_with: 'Alternative answers to the same question.',
  confused_with: 'Distinct, but commonly conflated.',
  related_to: 'Last resort, when no type above fits.',
};

/** APPROACH.md §2. Status as of the date shown on the page. */
const PHASES: ReadonlyArray<[phase: string, output: string, status: string]> = [
  ['Set up', 'The engine running on placeholder content', 'Complete'],
  ['Frameworks study', 'The field’s authorities, mapped side by side', 'Complete'],
  ['Information model', 'Tiers, facets, entry shape, relations, and identifiers', 'Complete'],
  ['Hierarchy', 'Domains and sub-domains, blind-placement tested', 'Frozen'],
  ['Roles and paths', 'The role facet and one path per role', 'In progress'],
  ['Entries', 'Written one sub-domain at a time, independently verified', 'In progress'],
  ['Interface', 'Library, Index, Explorer, and Paths', 'In progress'],
];
const STATUS_DATE = '2 December 2026';

export function About() {
  const { data, error, reload } = useQuery<ModelGraph>('/model');
  const { domains } = useMeta();

  if (error && !data)
    return (
      <div className="page about">
        <ErrorNotice error={error} onRetry={reload} />
      </div>
    );
  if (!data || !domains.length)
    return (
      <div className="page about">
        <Skeleton rows={12} />
      </div>
    );
  const c = data.counts;

  return (
    <div className="page about">
      <PageHead title="About" />
      <header className="ab-head">
        <h2 className="ab-title">{FRAMEWORK.name}</h2>
        <p className="ab-lede">An open reference for modern data work: every core concept defined once, placed once, sourced, connected, and permanently identified.</p>
        <dl className="ab-meta">
          <div>
            <dt>Version</dt>
            <dd>v{MODEL_VERSION}</dd>
          </div>
          <div>
            <dt>Hierarchy</dt>
            <dd>v{HIERARCHY_VERSION}, frozen</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>Pre-release</dd>
          </div>
          <div>
            <dt>Licence</dt>
            <dd>MIT (code) · CC BY 4.0 (content)</dd>
          </div>
          <div>
            <dt>Site</dt>
            <dd>{SITE}</dd>
          </div>
        </dl>
      </header>

      <div className="ab-body">
        <nav className="ab-toc" aria-label="On this page">
          <ol>
            {SECTIONS.map(([id, label], i) => (
              <li key={id}>
                <a href={`#${id}`}>
                  <span className="ab-n">{String(i + 1).padStart(2, '0')}</span>
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="ab-main">
          <Section id="overview" title="Overview">
            <p>
              Data work is split across disciplines that grew up separately, each with its own vocabulary, so the same concept has several names and the same name
              covers several concepts. {FRAMEWORK.name} is one place to see the whole field and how it fits together, for practitioners, teams, educators, and the
              machines that cite them.
            </p>
            <p className="ab-test">
              <b>The test:</b> a practitioner new to an idea finds it, grasps it, trusts it, sees what it connects to and is confused with, and knows which roles use
              it, in under a minute.
            </p>
          </Section>

          <Section id="principles" title="Principles">
            <p className="ab-formula">
              <span>effectiveness</span>
              <span className="ab-eq">=</span>
              <span className="ab-frac">
                <span>useful understanding delivered</span>
                <span>attention + effort + time it costs the reader</span>
              </span>
            </p>
            <p>
              Every choice, in the content and in the interface, is judged by this ratio. Understanding comes from the words and from the framework around them: where
              an idea sits, what backs it, and how it connects. What matters is how the reader’s cost grows: a good model keeps it near constant however much sits
              behind it.
            </p>
            <table className="ab-table ab-rules">
              <tbody>
                {PRINCIPLES.map(([name, rule], i) => (
                  <tr key={name}>
                    <td className="ab-num ab-mono">{String(i + 1).padStart(2, '0')}</td>
                    <th scope="row">{name}</th>
                    <td>{rule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Section>

          <Section id="structure" title="Structure">
            <p>Three tiers. An idea lives where the question it answers lives, never by the discipline that uses it most.</p>
            <div className="ab-tiers">
              <Tier name="Domains" n={c.domains} text="The broad questions about data." />
              <Tier name="Sub-domains" n={c.subdomains} text="Sharper questions inside each." />
              <Tier name="Entries" n={c.entries} text="One concept each, in a fixed shape." />
            </div>
            <Bars
              label="Entries by domain"
              items={HIERARCHY.map((d) => ({
                key: d.id,
                code: d.code,
                label: d.name,
                n: data.entries.filter((e) => e.domainId === d.id).length,
                href: libraryHref({ domain: d.id }),
                note: `${d.subdomains.length} sub-domains`,
              }))}
            />
          </Section>

          <Section id="facets" title="Facets">
            <p>
              Facets cut across the tree, never a second tree. {ROLES.length} roles mark who uses each idea: {ROLES.map((r) => ROLE_LABEL[r].toLowerCase()).join(', ')}.
            </p>
            <div className="ab-facets">
              <Facet
                name="Kind"
                items={ASSET_TYPES.map((t) => ({ key: t, label: ASSET_TYPE_LABEL[t], hint: ASSET_TYPE_HINT[t], n: data.entries.filter((e) => e.type === t).length }))}
              />
              <Facet
                name="Lifecycle"
                items={LIFECYCLE_STAGES.map((s) => ({ key: s, label: LIFECYCLE_LABEL[s], hint: LIFECYCLE_HINT[s], n: data.entries.filter((e) => e.lifecycle.includes(s)).length }))}
              />
              <Facet
                name="Authority"
                items={AUTHORITY_LEVELS.map((a) => ({ key: a, label: AUTHORITY_LABEL[a], hint: AUTHORITY_HINT[a], n: data.entries.filter((e) => e.authority === a).length }))}
              />
            </div>
          </Section>

          <Section id="entry" title="The entry">
            <p>Every entry has the same shape, in the ISO 10241 layout, and maps to SKOS for export.</p>
            <table className="ab-table">
              <tbody>
                {ENTRY_FIELDS.map(([field, rule, exportAs]) => (
                  <tr key={field}>
                    <th scope="row">{field}</th>
                    <td>{rule}</td>
                    <td className="ab-mono">{exportAs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Section>

          <Section id="relations" title="Relations">
            <p>Seven typed relations, each with a test, aligned to ANSI/NISO Z39.19 and ISO 25964. A link exists only when it helps someone understand an entry.</p>
            <table className="ab-table">
              <tbody>
                {RELATION_TYPES.map((t) => (
                  <tr key={t}>
                    <th scope="row">{RELATION_LABEL[t].out}</th>
                    <td>{RELATION_TEST[t]}</td>
                    <td className="ab-num">{data.relations.filter((r) => r.type === t).length}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <DomainMatrix graph={data} domains={domains} />
          </Section>

          <Section id="identifiers" title="Identifiers">
            <dl className="ab-defs">
              <div>
                <dt>Persistent identifier</dt>
                <dd>
                  <code>DRM-nnnn</code>: minted in sequence, never reused or changed. Machines cite it.
                </dd>
              </div>
              <div>
                <dt>Reference code</dt>
                <dd>
                  <code>DD.SS-NN</code>: domain, sub-domain, number. People cite it; a moved entry gets a new code and the old one redirects.
                </dd>
              </div>
              <div>
                <dt>Version</dt>
                <dd>
                  <code>major.minor</code>, now v{MODEL_VERSION}. Major when a domain, facet, or the entry shape changes; minor when entries are added, moved, or retired.
                </dd>
              </div>
            </dl>
          </Section>

          <Section id="scope" title="Scope">
            <div className="ab-scope">
              <div>
                <h3>Covered</h3>
                <p>Durable, transferable ideas across the whole data lifecycle, and the practices and roles around them. Modern practice counts when it names a real concept.</p>
              </div>
              <div>
                <h3>Not covered</h3>
                <p>Products and vendors (a vendor term is only an alias), tutorials and code, news, people and organisations, and anything not stated as a reusable idea.</p>
              </div>
            </div>
          </Section>

          <Section id="governance" title="Governance">
            <table className="ab-table">
              <tbody>
                <tr>
                  <th scope="row">Maintainer</th>
                  <td>Accepts model changes, admissions, retirements, and releases. Never skips the gates.</td>
                </tr>
                <tr>
                  <th scope="row">Author</th>
                  <td>Makes the smallest change that clears a finding. Never verifies their own work.</td>
                </tr>
                <tr>
                  <th scope="row">Verifier</th>
                  <td>Checks independently against the standard, without the author’s reasoning. Never edits content.</td>
                </tr>
              </tbody>
            </table>
            <p className="ab-loop">
              Every change: <b>finding</b>, <b>accept</b>, <b>change</b>, <b>check</b>, <b>record</b>. Model changes need the maintainer and a version bump.
            </p>
          </Section>

          <Section id="status" title="Status">
            <table className="ab-table">
              <tbody>
                {PHASES.map(([phase, output, status], i) => (
                  <tr key={phase}>
                    <td className="ab-num ab-mono">{i}</td>
                    <th scope="row">{phase}</th>
                    <td>{output}</td>
                    <td className={status === 'In progress' ? 'ab-open' : undefined}>{status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="ab-note">As of {STATUS_DATE}. Each phase passes its gate before the next begins.</p>
          </Section>

          <Section id="cite" title="Citing and licence">
            <pre className="ab-code">
              {`${FRAMEWORK.name} v${MODEL_VERSION}, DD.SS-NN: preferred term.\n${FRAMEWORK.name} contributors (2026). ${FRAMEWORK.name}, v${MODEL_VERSION}. https://${SITE}`}
            </pre>
            <p>
              The content is licensed under CC BY 4.0: reuse it freely with attribution, citing the reference code and model version. The code is licensed under MIT.
              What backs every definition: <Link href="/evidence">Evidence</Link>.
            </p>
          </Section>
        </div>
      </div>
    </div>
  );
}

function Section({ id, title, children }: { id: (typeof SECTIONS)[number][0]; title: string; children: React.ReactNode }) {
  const n = SECTIONS.findIndex(([s]) => s === id) + 1;
  return (
    <section id={id} className="ab-section" aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}>
        <span className="ab-n">{String(n).padStart(2, '0')}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function Tier({ name, n, text }: { name: string; n: number; text: string }) {
  return (
    <div className="ab-tier">
      <span className="ab-tier-name">{name}</span>
      <span className="ab-tier-n">{n.toLocaleString('en-GB')}</span>
      <span className="ab-tier-text">{text}</span>
    </div>
  );
}

interface BarItem {
  key: string;
  label: string;
  n: number;
  code?: string;
  hint?: string;
  note?: string;
  href?: string;
}

/** A labelled bar per value, scaled to the largest. Rows that lead somewhere are links. */
export function Bars({ label, items }: { label: string; items: BarItem[] }) {
  const max = Math.max(1, ...items.map((i) => i.n));
  return (
    <div className="ab-bars" role="list" aria-label={label}>
      {items.map((i) => {
        const body = (
          <>
            {i.code !== undefined && <span className="ab-mono ab-bar-code">{i.code}</span>}
            <span className="ab-bar-label" title={i.hint}>
              {i.label}
            </span>
            <span className="ab-bar-track" aria-hidden="true">
              <i style={{ width: `${(i.n / max) * 100}%` }} />
            </span>
            <span className="ab-bar-n">{i.n}</span>
            {i.note !== undefined && <span className="ab-bar-note">{i.note}</span>}
          </>
        );
        return i.href ? (
          <Link key={i.key} role="listitem" className={`ab-bar ${i.code !== undefined ? 'has-code' : ''}`} href={i.href}>
            {body}
          </Link>
        ) : (
          <div key={i.key} role="listitem" className={`ab-bar ${i.code !== undefined ? 'has-code' : ''}`}>
            {body}
          </div>
        );
      })}
    </div>
  );
}

function Facet({ name, question, items }: { name: string; question?: string; items: BarItem[] }) {
  return (
    <div className="ab-facet">
      <div className="ab-facet-head">
        <h3>{name}</h3>
        {question && <p>{question}</p>}
      </div>
      <Bars label={name} items={items} />
    </div>
  );
}

// ───────────── Domain × domain connection matrix ─────────────

const shortName = (d: Domain) => d.name.split(/[ &]/)[0]!;

function DomainMatrix({ graph, domains }: { graph: ModelGraph; domains: Domain[] }) {
  const home = new Map(graph.entries.map((e) => [e.id, e.domainId]));
  const title = new Map(graph.entries.map((e) => [e.id, e.title]));
  const key = (a: string, b: string) => [a, b].sort().join('|');
  const counts = new Map<string, number>();
  for (const r of graph.relations) {
    const k = key(home.get(r.fromId)!, home.get(r.toId)!);
    counts.set(k, (counts.get(k) ?? 0) + 1);
  }
  const max = Math.max(1, ...counts.values());
  // Default to the strongest link between two different domains.
  const strongest = [...counts.entries()].filter(([k]) => k.split('|')[0] !== k.split('|')[1]).sort((a, b) => b[1] - a[1])[0]?.[0];
  const [sel, setSelRaw] = useState<string | null>(strongest ?? null);
  const [showAll, setShowAll] = useState(false);
  const setSel = (k: string) => {
    setSelRaw(k);
    setShowAll(false);
  };
  const PREVIEW = 5;
  const byId = new Map(domains.map((d) => [d.id, d]));
  const [a, b] = sel ? (sel.split('|') as [string, string]) : [null, null];
  const links = sel ? graph.relations.filter((r) => key(home.get(r.fromId)!, home.get(r.toId)!) === sel) : [];

  return (
    <div className="ab-matrix" aria-labelledby="dm-title">
      <div className="ab-facet-head">
        <h3 id="dm-title">Connections between domains</h3>
        <p>How many links join entries whose home domains are in each row and column. The diagonal counts links within a domain. Select a cell to read them.</p>
      </div>
      <div className="matrix-wrap">
        <table className="matrix">
          <thead>
            <tr>
              <td />
              {domains.map((d) => (
                <th key={d.id} scope="col" title={d.name}>
                  {shortName(d)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {domains.map((row) => (
              <tr key={row.id}>
                <th scope="row" title={row.name}>
                  {shortName(row)}
                </th>
                {domains.map((col) => {
                  const k = key(row.id, col.id);
                  const n = counts.get(k) ?? 0;
                  return (
                    <td key={col.id}>
                      <button
                        type="button"
                        className={`heat ${n === 0 ? 'zero' : ''}`}
                        style={{ '--t': n / max } as React.CSSProperties}
                        aria-pressed={sel === k}
                        disabled={n === 0}
                        title={`${row.name} and ${col.name}: ${n} link${n === 1 ? '' : 's'}`}
                        aria-label={`${row.name} and ${col.name}: ${n} links`}
                        onClick={() => setSel(k)}
                      >
                        {n}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {sel && a && b && (
        <div className="drill" aria-live="polite">
          <h3>
            {byId.get(a)?.name} {a !== b && <>and {byId.get(b)?.name}</>}
            <span className="muted"> · {links.length} links</span>
          </h3>
          <ul className="drill-list">
            {(showAll ? links : links.slice(0, PREVIEW)).map((r) => (
              <li key={r.id}>
                <Link href={libraryHref({ sel: r.fromId })}>{title.get(r.fromId)}</Link>
                <span className="drill-rel">{RELATION_LABEL[r.type].out.toLowerCase()}</span>
                <Link href={libraryHref({ sel: r.toId })}>{title.get(r.toId)}</Link>
                <span className="drill-note">{r.note}</span>
              </li>
            ))}
          </ul>
          {links.length > PREVIEW && (
            <button type="button" className="btn btn-quiet btn-sm" style={{ marginTop: 6 }} onClick={() => setShowAll(!showAll)}>
              {showAll ? 'Show fewer' : `Show all ${links.length}`}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
