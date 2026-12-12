import { useQuery } from '../lib/api.ts';
import { ErrorNotice, Link, PageHead, Skeleton } from '../components/ui.tsx';
import { A1_RULING, HIERARCHY, MAPPING_SOURCES, MATCH_TYPES, type MappingSource, type MatchType } from '../../shared/framework.ts';
import { AUTHORITY_HINT, AUTHORITY_LABEL, AUTHORITY_LEVELS, SOURCE_KINDS, SOURCE_KIND_LABEL, type ModelGraph, type Source } from '../../shared/vocab.ts';
import { Bars } from './About.tsx';

/*
 * Evidence: why the model can be trusted, shown rather than claimed. The frameworks it is mapped to (from the
 * hierarchy's typed mappings), how independent readers placed ideas in it (MODEL.md §2, validation M5), what backs
 * each definition (authority and source kinds), and the sources cited most. Every figure is live or quoted from the
 * model's own record; nothing here is a claim without its evidence.
 */

const MATCH_MARK: Record<MatchType, string> = { exact: 'E', close: 'C', broad: 'B', narrow: 'N', related: 'R' };

/** MODEL.md §2, validation M5: blind placement by a fresh reader, 60 unseen terms per round. */
const ROUNDS: ReadonlyArray<[round: number, domain: string, subdomain: string]> = [
  [1, '59/60 (98.3%)', '57/60 (95.0%)'],
  [2, '58/60 (96.7%)', '55/60 (91.7%)'],
  [3, '57/60 (95.0%)', '54/60 (90.0%)'],
  [4, '55/60 (91.7%)', '50/60 (83.3%)'],
  [5, '58/60 (96.7%)', '51/60 (85.0%)'],
];

/** How the model is checked, each step named with where its rule lives. */
const METHOD: ReadonlyArray<[step: string, how: string]> = [
  ['Study first', 'The field’s bodies of knowledge, standards, terminology rules, and skills frameworks were read from their primary sources before anything was designed.'],
  ['Map, do not copy', 'Every domain and sub-domain records how it corresponds to each framework category, typed with SKOS mapping properties.'],
  ['Place blind', 'Fresh readers place unseen terms using only the questions and boundaries. The gate is 90% agreement on domains.'],
  ['Admit by value', 'A concept becomes an entry only if it earns it: scored 1 to 3 on breadth, consequence, frequency, authority, and distinctness by two independent scorers, and admitted at 10 or more. Gaps are left open rather than filled.'],
  ['Source every definition', 'Each published entry is backed by the defining sources its authority level needs, each cited with edition, year, and section. An entry still waiting on one is held as a draft.'],
  ['Verify independently', 'Every batch of entries passes the standard’s gates and a verifier who never sees the author’s reasoning, who opens each cited section.'],
  ['Identify for good', 'Each published entry is given a permanent identifier and a reference, recorded in a ledger row that cites the findings behind it. Identifiers are never reused, and a retired entry points to its successor.'],
  ['Say where authorities disagree', 'Contested points are stated in the entry, never smoothed over.'],
];

/** Every domain and sub-domain mapping, flattened. */
const MAPPINGS = HIERARCHY.flatMap((d) => [
  ...d.mappings.map(([source, category, match]) => ({ source, category, match, domainId: d.id, nodeId: d.id, level: 'domain' as const })),
  ...d.subdomains.flatMap((s) => s.mappings.map(([source, category, match]) => ({ source, category, match, domainId: d.id, nodeId: s.id, level: 'subdomain' as const }))),
]);
/** Distinct domains or sub-domains with at least one mapping to a framework (a node may map to two of its categories). */
const nodesMapped = (k: MappingSource, level: 'domain' | 'subdomain') => new Set(MAPPINGS.filter((m) => m.source === k && m.level === level).map((m) => m.nodeId)).size;
const FRAMEWORKS = (Object.keys(MAPPING_SOURCES) as MappingSource[]).filter((k) => MAPPINGS.some((m) => m.source === k));

export function Evidence() {
  const { data: model, error, reload } = useQuery<ModelGraph>('/model');
  const { data: sources } = useQuery<Source[]>('/sources');

  if (error && !model)
    return (
      <div className="page about">
        <ErrorNotice error={error} onRetry={reload} />
      </div>
    );
  if (!model || !sources)
    return (
      <div className="page about">
        <Skeleton rows={12} />
      </div>
    );

  const c = model.counts;
  const published = model.entries.filter((e) => e.status !== 'draft');
  const held = model.entries.filter((e) => e.status === 'draft');
  const ruled = published.filter((e) => A1_RULING.has(e.id));
  const verified = published.filter((e) => e.reviewed).length;
  const cited = [...sources].filter((s) => s.usageCount > 0).sort((a, b) => b.usageCount - a.usageCount || a.title.localeCompare(b.title));

  return (
    <div className="page about">
      <PageHead title="Evidence" />
      <header className="ab-head">
        <h2 className="ab-title">Every definition traces to a source.</h2>
        <p className="ab-lede">
          The model is mapped to the frameworks the field already trusts, tested by readers who never saw the answers, and every entry cites where its definition
          comes from.
        </p>
        <dl className="ab-meta">
          <div>
            <dt>Entries</dt>
            <dd>
              {published.length} published{held.length ? ` · ${held.length} held` : ''}
            </dd>
          </div>
          <div>
            <dt>Frameworks mapped</dt>
            <dd>{FRAMEWORKS.length}</dd>
          </div>
          <div>
            <dt>Mappings</dt>
            <dd>{MAPPINGS.length}</dd>
          </div>
          <div>
            <dt>Sources</dt>
            <dd>{c.sources.toLocaleString('en-US')}</dd>
          </div>
          <div>
            <dt>Citations</dt>
            <dd>{c.citations.toLocaleString('en-US')}</dd>
          </div>
          <div>
            <dt>Blind placement</dt>
            <dd>96.7% domains (round 5)</dd>
          </div>
          <div>
            <dt>Independently verified</dt>
            <dd>
              {verified} of {published.length}
            </dd>
          </div>
        </dl>
      </header>

      <div className="ab-main ev-main">
        <section className="ab-section" aria-labelledby="ev-frameworks">
          <h2 id="ev-frameworks">
            <span className="ab-n">01</span>Frameworks
          </h2>
          <p>Each framework, and how many of the model’s domains and sub-domains map to one of its categories.</p>
          <table className="ab-table">
            <thead>
              <tr>
                <th scope="col">Code</th>
                <th scope="col">Framework</th>
                <th scope="col" className="ab-num">
                  Domains
                </th>
                <th scope="col" className="ab-num">
                  Sub-domains
                </th>
              </tr>
            </thead>
            <tbody>
              {FRAMEWORKS.map((k) => (
                <tr key={k}>
                  <td className="ab-mono">{k}</td>
                  <th scope="row" className="ev-wrap">
                    {MAPPING_SOURCES[k]}
                  </th>
                  <td className="ab-num">{nodesMapped(k, 'domain')}</td>
                  <td className="ab-num">{nodesMapped(k, 'subdomain')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="ab-section" aria-labelledby="ev-coverage">
          <h2 id="ev-coverage">
            <span className="ab-n">02</span>Coverage
          </h2>
          <p>
            How each domain corresponds to each framework, typed with SKOS mapping properties:{' '}
            {MATCH_TYPES.map((t, i) => (
              <span key={t}>
                {i > 0 && ', '}
                <b className="ab-mono">{MATCH_MARK[t]}</b> {t}
              </span>
            ))}
            . Point at a cell for the framework’s category.
          </p>
          <div className="matrix-wrap">
            <table className="ev-matrix">
              <thead>
                <tr>
                  <td />
                  {FRAMEWORKS.map((k) => (
                    <th key={k} scope="col" title={MAPPING_SOURCES[k]}>
                      {k}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {HIERARCHY.map((d) => (
                  <tr key={d.id}>
                    <th scope="row" title={d.question}>
                      <span className="ab-mono">{d.code}</span> {d.name}
                    </th>
                    {FRAMEWORKS.map((k) => {
                      const m = MAPPINGS.filter((x) => x.domainId === d.id && x.source === k);
                      const top = m.find((x) => x.level === 'domain');
                      const subs = m.filter((x) => x.level === 'subdomain').length;
                      const tip = m.length ? m.map((x) => `${x.category} (${x.match})`).join('; ') : undefined;
                      return (
                        <td key={k} title={tip} className={m.length ? '' : 'none'}>
                          {top ? MATCH_MARK[top.match] : subs ? `${subs}` : ''}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="ab-note">A letter is the domain’s own mapping; a number counts its sub-domains mapped to that framework.</p>
        </section>

        <section className="ab-section" aria-labelledby="ev-blind">
          <h2 id="ev-blind">
            <span className="ab-n">03</span>Blind placement
          </h2>
          <p>
            Before the tree was frozen, a fresh reader placed 60 unseen terms each round using only the placement rule, the questions, and the boundaries, against an
            answer key written first. Boundaries were fixed after each round and new terms used.
          </p>
          <table className="ab-table" id="ev-blind-rounds">
            <thead>
              <tr>
                <th scope="col" className="ab-num">
                  Round
                </th>
                <th scope="col">Domain agreement</th>
                <th scope="col">Sub-domain agreement</th>
              </tr>
            </thead>
            <tbody>
              {ROUNDS.map(([r, dom, sub]) => (
                <tr key={r}>
                  <td className="ab-num ab-mono">{r}</td>
                  <td>{dom}</td>
                  <td>{sub}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="ab-note">
            Round 4 added the independent reviewer’s 15 hardest straddlers. The placers and the authors were the same model family, so agreement may run higher than
            with human placers; a human spot check is part of the maintainer’s sign-off.
          </p>
        </section>

        <section className="ab-section" aria-labelledby="ev-authority">
          <h2 id="ev-authority">
            <span className="ab-n">04</span>Authority
          </h2>
          <p>What backs each entry’s definition. A standard needs one defining source of that kind; established and emerging need two independent ones.</p>
          <h3 className="ev-sub">Entries by authority</h3>
          <Bars
            label="Entries by authority"
            items={AUTHORITY_LEVELS.map((a) => ({ key: a, label: AUTHORITY_LABEL[a], hint: AUTHORITY_HINT[a], n: published.filter((e) => e.authority === a).length }))}
          />
          {AUTHORITY_LEVELS.map((a) => {
            const list = published.filter((e) => e.authority === a);
            return list.length ? (
              <details key={a} className="ev-list">
                <summary>
                  {AUTHORITY_LABEL[a]}: every entry
                </summary>
                <ul>
                  {list.map((e) => (
                    <li key={e.id}>
                      <Link href={`/asset/${e.id}`}>{e.title}</Link>
                      {e.reviewed ? <span className="ev-by"> · verified {e.reviewed}</span> : null}
                    </li>
                  ))}
                </ul>
              </details>
            ) : null;
          })}
          {ruled.length > 0 && (
            <details className="ev-list">
              <summary>Published on the maintainer’s ruling, short of a second source: {ruled.length}</summary>
              <p className="ab-note">
                Each has fewer defining sources read than its authority level needs. They were reviewed and published on the maintainer’s ruling (finding
                F-516), and leave this list when a second defining source is read.
              </p>
              <ul>
                {ruled.map((e) => (
                  <li key={e.id}>
                    <Link href={`/asset/${e.id}`}>{e.title}</Link>
                  </li>
                ))}
              </ul>
            </details>
          )}
          {held.length > 0 && (
            <details className="ev-list">
              <summary>Held from release: {held.length}</summary>
              <p className="ab-note">Each waits on a defining source nobody has read yet. Held entries stay in the Library, marked Draft, and carry no identifier.</p>
              <ul>
                {held.map((e) => (
                  <li key={e.id}>
                    <Link href={`/asset/${e.id}`}>{e.title}</Link>
                  </li>
                ))}
              </ul>
            </details>
          )}
          <h3 className="ev-sub">Sources by kind</h3>
          <Bars
            label="Sources by kind"
            items={SOURCE_KINDS.map((k) => ({ key: k, label: SOURCE_KIND_LABEL[k], n: sources.filter((s) => s.kind === k).length })).filter((i) => i.n > 0)}
          />
        </section>

        <section className="ab-section" aria-labelledby="ev-cited">
          <h2 id="ev-cited">
            <span className="ab-n">05</span>Most cited
          </h2>
          <table className="ab-table">
            <thead>
              <tr>
                <th scope="col">Source</th>
                <th scope="col">Kind</th>
                <th scope="col" className="ab-num">
                  Entries
                </th>
              </tr>
            </thead>
            <tbody>
              {cited.slice(0, 12).map((s) => (
                <tr key={s.id}>
                  <th scope="row" className="ev-wrap">
                    {s.title}
                    <span className="ev-by">
                      {s.authors}
                      {s.year ? `, ${s.year}` : ''}
                      {s.edition ? `, ${s.edition}` : ''}
                    </span>
                  </th>
                  <td>{s.kind ? SOURCE_KIND_LABEL[s.kind] : ''}</td>
                  <td className="ab-num">{s.usageCount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="ab-section" aria-labelledby="ev-method">
          <h2 id="ev-method">
            <span className="ab-n">06</span>Method
          </h2>
          <table className="ab-table">
            <tbody>
              {METHOD.map(([step, how]) => (
                <tr key={step}>
                  <th scope="row">{step}</th>
                  <td>{how}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}
