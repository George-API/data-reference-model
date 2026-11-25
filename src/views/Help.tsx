import { useQuery } from '../lib/api.ts';
import { libraryHref } from '../lib/router.ts';
import { FRAMEWORK } from '../../shared/framework.ts';
import { Icon } from '../components/Icon.tsx';
import { ErrorNotice, Link, PageHead, Skeleton, domainColor, useMeta } from '../components/ui.tsx';
import {
  ASSET_TYPE_LABEL,
  AUTHORITY_LABEL,
  RELATION_LABEL,
  type AssetDetail,
  type AssetType,
  type Authority,
  type Domain,
  type ModelGraph,
  type RelationType,
} from '../../shared/vocab.ts';

/**
 * Help: how to read and use the catalogue, explained with live counts and real examples rather
 * than database structure. Five questions a reader actually has.
 */
export function Help() {
  const { data, error, reload } = useQuery<ModelGraph>('/model');
  const { domains } = useMeta();
  return (
    <div className="page page-wide model">
      <PageHead title="Help" />
      {error && !data ? (
        <ErrorNotice error={error} onRetry={reload} />
      ) : !data || !domains.length ? (
        <Skeleton rows={10} />
      ) : (
        <>
          <KindsOfIdea graph={data} />
          <AnatomyOfAnEntry />
          <TrustScale graph={data} />
          <HowIdeasConnect graph={data} />
          <DomainsAsLenses graph={data} domains={domains} />
        </>
      )}
    </div>
  );
}

const degreeOf = (graph: ModelGraph) => {
  const d = new Map<string, number>();
  for (const r of graph.relations) for (const x of [r.fromId, r.toId]) d.set(x, (d.get(x) ?? 0) + 1);
  return d;
};

// 1 ─ What kind of idea is it?

/** The kind facet (docs/MODEL.md §3.1), in the order its test is applied: the first that fits. */
const KINDS: Array<{ type: AssetType; question: string; meaning: string }> = [
  { type: 'practice', question: 'Who does what?', meaning: 'An arrangement of roles, decisions, and agreements, such as stewardship or a data contract.' },
  { type: 'technique', question: 'How is it done?', meaning: 'A procedure performed on data or models, such as change data capture.' },
  { type: 'design', question: 'What do I build or adopt?', meaning: 'A structure, system, or architecture, such as a star schema or a lakehouse.' },
  { type: 'concept', question: 'What is it?', meaning: 'A kind of data, a property, a measure, or a principle, such as lineage or ACID.' },
];

function KindsOfIdea({ graph }: { graph: ModelGraph }) {
  const degree = degreeOf(graph);
  return (
    <section className="model-section" aria-labelledby="g-kinds">
      <div className="model-head">
        <h2 id="g-kinds">1. What kind of idea is it?</h2>
        <p>Every entry is one of four kinds. Ask what an idea primarily is, and take the first kind that fits.</p>
      </div>
      <ol className="kinds">
        {KINDS.map((k, i) => {
          const ofType = graph.entries.filter((e) => e.type === k.type);
          const examples = [...ofType].sort((a, b) => (degree.get(b.id) ?? 0) - (degree.get(a.id) ?? 0)).slice(0, 3);
          return (
            <li key={k.type} className="kind">
              <div className="kind-head">
                <span className="kind-step">{i + 1}</span>
                {i < KINDS.length - 1 && <Icon name="chevron" className="icon kind-arrow" />}
              </div>
              <Link className="kind-type" href="/reference">
                <Icon name={k.type} /> {ASSET_TYPE_LABEL[k.type]}s <span className="kind-count">{ofType.length}</span>
              </Link>
              <p className="kind-q">“{k.question}”</p>
              <p className="kind-meaning">{k.meaning}</p>
              <p className="kind-eg">
                e.g.{' '}
                {examples.map((e, j) => (
                  <span key={e.id}>
                    <Link href={libraryHref({ sel: e.id })}>{e.title}</Link>
                    {j < examples.length - 1 ? ', ' : ''}
                  </span>
                ))}
              </p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

// 2 ─ How every entry is organised

/** The entry (docs/MODEL.md §4): a one-sentence definition, then the practice block. */
const SECTIONS: Array<{ key: 'definition' | 'explanation' | 'use' | 'example' | 'watchOut'; label: string; question: string; doThis: string }> = [
  { key: 'definition', label: 'Definition', question: 'What is it, in one sentence?', doThis: 'Read the broader idea it belongs to, then what sets it apart.' },
  { key: 'explanation', label: 'Explanation', question: 'How does it work, and why does it matter?', doThis: 'Grasp the mechanism, not just the name.' },
  { key: 'use', label: 'Use', question: 'When do I reach for it, and how?', doThis: 'Check whether the situation matches yours.' },
  { key: 'example', label: 'Example', question: 'What does it look like in practice?', doThis: 'Map the case onto your own data.' },
  { key: 'watchOut', label: 'Watch out', question: 'When does it fail or mislead?', doThis: 'Know the limits and contested points before relying on it.' },
];
const firstSentence = (s: string) => (s.match(/^.*?[.?!](\s|$)/)?.[0] ?? s).trim();

function AnatomyOfAnEntry() {
  const { data } = useQuery<AssetDetail>(`/assets/${FRAMEWORK.exampleEntry}`);
  return (
    <section className="model-section" aria-labelledby="g-anatomy">
      <div className="model-head">
        <h2 id="g-anatomy">2. How every entry is organised</h2>
        <p>Each entry answers the same five questions in the same order, so you can read any of them in under a minute. Its kind, roles, lifecycle stages, and authority sit beside it.</p>
      </div>
      <div className="anatomy">
        <ol className="anatomy-steps">
          {SECTIONS.map((s) => (
            <li key={s.key} className={s.key === 'watchOut' ? 'watch' : undefined}>
              <span className="anatomy-label">{s.label}</span>
              <span className="anatomy-q">{s.question}</span>
              <span className="anatomy-do">{s.doThis}</span>
            </li>
          ))}
        </ol>
        {data && (
          <div className="anatomy-example" aria-label={`Example: ${data.title}`}>
            <p className="anatomy-eg-head">
              Example · <Link href={libraryHref({ sel: data.id })}>{data.title}</Link>
            </p>
            {SECTIONS.map((s) => (
              <p key={s.key} className={s.key === 'watchOut' ? 'watch' : undefined}>
                <b>{s.label}</b> {firstSentence(data[s.key])}
              </p>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

// 3 ─ How much to trust it

/** The authority facet (docs/MODEL.md §3.4): what backs the adopted definition. */
const TRUST: Array<{ level: Authority; bars: number; howToUse: string }> = [
  { level: 'standard', bars: 3, howToUse: 'Defined in a formal standard or body of knowledge. Use the term exactly as defined.' },
  { level: 'established', bars: 2, howToUse: 'Defined the same way in independent books or papers. A safe shared vocabulary.' },
  { level: 'emerging', bars: 1, howToUse: 'Converging, credible use with no standard yet. Agree the meaning before relying on it.' },
];

function TrustScale({ graph }: { graph: ModelGraph }) {
  const total = graph.entries.length || 1;
  return (
    <section className="model-section" aria-labelledby="g-trust">
      <div className="model-head">
        <h2 id="g-trust">3. How much to trust it</h2>
        <p>Every entry shows what backs its definition beside the title. It tells you how firmly to hold the term.</p>
      </div>
      <ul className="trust">
        {TRUST.map((t) => {
          const n = graph.entries.filter((e) => e.authority === t.level).length;
          return (
            <li key={t.level}>
              <span className="trust-name">
                <span className="evidence-bars" aria-hidden="true">
                  {[1, 2, 3].map((b) => (
                    <i key={b} className={b <= t.bars ? 'on' : ''} />
                  ))}
                </span>
                {AUTHORITY_LABEL[t.level]}
              </span>
              <span className="trust-bar" aria-hidden="true">
                <span style={{ width: `${(n / total) * 100}%` }} />
              </span>
              <span className="trust-count">{n} entries</span>
              <span className="trust-use">{t.howToUse}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

// 4 ─ How ideas connect

/** The relation types (docs/MODEL.md §5), grouped by what a reader does with them. */
const LINK_KINDS: Array<{ title: string; types: RelationType[]; meaning: string; read: string }> = [
  { title: 'Broader and narrower', types: ['kind_of', 'part_of'], meaning: 'One idea is a kind of another, or part of it.', read: 'Climb to the broader idea to see the family; descend for the variants.' },
  { title: 'Prerequisites', types: ['requires'], meaning: 'One idea cannot be understood or applied without another.', read: 'Read the prerequisite first; paths follow this order.' },
  { title: 'Realisations', types: ['implements'], meaning: 'A technique, design, or practice realises a concept.', read: 'When you need the concept, reach for one of its realisations.' },
  { title: 'Choices', types: ['contrasts_with'], meaning: 'Two ideas answer the same question differently.', read: 'Ask which one fits the situation in front of you.' },
  { title: 'Distinctions', types: ['confused_with'], meaning: 'Two ideas are distinct but often mixed up.', read: 'Read the difference in both entries before using either term.' },
  { title: 'Related', types: ['related_to'], meaning: 'One idea helps explain the other, and no closer type fits.', read: 'Follow it for context.' },
];

function HowIdeasConnect({ graph }: { graph: ModelGraph }) {
  const byId = new Map(graph.entries.map((e) => [e.id, e]));
  return (
    <section className="model-section" aria-labelledby="g-links">
      <div className="model-head">
        <h2 id="g-links">4. How ideas connect</h2>
        <p>Every connection has a type and a one-line reason. The type tells you what to do with the link.</p>
      </div>
      <ul className="linkkinds">
        {LINK_KINDS.map((k) => {
          const of = graph.relations.filter((r) => k.types.includes(r.type));
          // Show a cross-domain example where there is one: the kind of link that teaches the most.
          const eg = of.find((r) => byId.get(r.fromId)?.domainId !== byId.get(r.toId)?.domainId) ?? of[0];
          return (
            <li key={k.title}>
              <div className="lk-head">
                <h3>{k.title}</h3>
                <span className="lk-count">{of.length}</span>
              </div>
              <p className="lk-meaning">{k.meaning}</p>
              {eg && (
                <p className="lk-eg">
                  <Link href={libraryHref({ sel: eg.fromId })}>{byId.get(eg.fromId)?.title}</Link>
                  <span className="lk-verb">{RELATION_LABEL[eg.type].out.toLowerCase()}</span>
                  <Link href={libraryHref({ sel: eg.toId })}>{byId.get(eg.toId)?.title}</Link>
                </p>
              )}
              <p className="lk-read">{k.read}</p>
            </li>
          );
        })}
      </ul>
      <p className="lk-analogy">
        <span className="lk-dash" aria-hidden="true" />
        <span>
          On the maps, a dashed line marks two ideas that are <b>often confused</b>: check the difference before treating them as one.
        </span>
      </p>
    </section>
  );
}

// 5 ─ One home, many lenses

function DomainsAsLenses({ graph, domains }: { graph: ModelGraph; domains: Domain[] }) {
  return (
    <section className="model-section" aria-labelledby="g-domains">
      <div className="model-head">
        <h2 id="g-domains">5. One home, many lenses</h2>
        <p>
          Each entry lives in exactly one domain: the one whose question it answers, never the discipline that uses it most. Roles and lifecycle
          stages cut across every domain, so the same entry shows up wherever a role or a stage needs it.
        </p>
      </div>
      <div className="lenses">
        {domains.map((d) => {
          const home = graph.entries.filter((e) => e.domainId === d.id).length;
          return (
            <Link key={d.id} className="lens" href={`/explore?lens=${d.id}`} style={{ '--dc': domainColor(d) } as React.CSSProperties}>
              <span className="chip-dot" aria-hidden="true" />
              <span className="lens-name">{d.name}</span>
              <span className="lens-meta">
                {home} {home === 1 ? 'entry' : 'entries'}
              </span>
              <span className="lens-go">
                Explore <Icon name="chevron" />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
