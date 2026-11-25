import { useQuery } from '../lib/api.ts';
import { libraryHref } from '../lib/router.ts';
import { FRAMEWORK } from '../../shared/framework.ts';
import { Icon } from '../components/Icon.tsx';
import { ErrorNotice, Link, PageHead, Skeleton, domainColor, useMeta } from '../components/ui.tsx';
import {
  ASSET_TYPE_LABEL,
  EVIDENCE_LABEL,
  RELATION_LABEL,
  type AssetDetail,
  type AssetType,
  type Domain,
  type Evidence,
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

const KINDS: Array<{ type: AssetType; question: string; meaning: string }> = [
  { type: 'concept', question: 'Why does this happen?', meaning: 'Explains a mechanism, so you can predict and reason about it.' },
  { type: 'pattern', question: 'Have I seen this shape before?', meaning: 'A structure that recurs across situations. Learn to spot it early.' },
  { type: 'framework', question: 'How should I think this through?', meaning: 'A way to organize thinking about a whole problem.' },
  { type: 'technique', question: 'What can I do right now?', meaning: 'A concrete, repeatable step you can take.' },
];

function KindsOfIdea({ graph }: { graph: ModelGraph }) {
  const degree = degreeOf(graph);
  return (
    <section className="model-section" aria-labelledby="g-kinds">
      <div className="model-head">
        <h2 id="g-kinds">1. What kind of idea is it?</h2>
        <p>Every entry is one of four kinds. Together they move from understanding a situation to acting on it.</p>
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

const SECTIONS: Array<{ key: 'what' | 'spot' | 'use' | 'transfer' | 'watchOut'; label: string; question: string; doThis: string }> = [
  { key: 'what', label: 'What', question: 'What is it, and why does it work?', doThis: 'Grasp the mechanism, not just the name.' },
  { key: 'spot', label: 'When', question: 'When does it matter?', doThis: 'Check whether these signals match your situation.' },
  { key: 'use', label: 'How', question: 'What do I do?', doThis: 'Follow or adapt the steps.' },
  { key: 'transfer', label: 'Where', question: 'Where else does it apply?', doThis: 'Look for the same mechanism in your own field.' },
  { key: 'watchOut', label: 'Watch out', question: 'When does it fail or mislead?', doThis: 'Know the limits before relying on it.' },
];
const firstSentence = (s: string) => (s.match(/^.*?[.?!](\s|$)/)?.[0] ?? s).trim();

function AnatomyOfAnEntry() {
  const { data } = useQuery<AssetDetail>(`/assets/${FRAMEWORK.exampleEntry}`);
  return (
    <section className="model-section" aria-labelledby="g-anatomy">
      <div className="model-head">
        <h2 id="g-anatomy">2. How every entry is organised</h2>
        <p>Each entry answers the same five questions in the same order, so you can read any of them in under a minute.</p>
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

const TRUST: Array<{ level: Evidence; bars: number; howToUse: string }> = [
  { level: 'formal', bars: 3, howToUse: 'True by logic or mathematics. Check that its assumptions hold in your case.' },
  { level: 'established', bars: 3, howToUse: 'Replicated or long agreed. A safe default; still check the context.' },
  { level: 'mixed', bars: 2, howToUse: 'A real effect whose size or reach is debated. Use it as a lens, not a guarantee.' },
  { level: 'practice', bars: 1, howToUse: 'A tool that works in practice. Judge it by results, not proof.' },
];

function TrustScale({ graph }: { graph: ModelGraph }) {
  const total = graph.entries.length || 1;
  return (
    <section className="model-section" aria-labelledby="g-trust">
      <div className="model-head">
        <h2 id="g-trust">3. How much to trust it</h2>
        <p>Every entry shows its evidence level beside the title. It tells you how to use the idea, not just whether it is “true”.</p>
      </div>
      <ul className="trust">
        {TRUST.map((t) => {
          const n = graph.entries.filter((e) => e.evidence === t.level).length;
          return (
            <li key={t.level}>
              <span className="trust-name">
                <span className="evidence-bars" aria-hidden="true">
                  {[1, 2, 3].map((b) => (
                    <i key={b} className={b <= t.bars ? 'on' : ''} />
                  ))}
                </span>
                {EVIDENCE_LABEL[t.level]}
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

const LINK_KINDS: Array<{ title: string; types: RelationType[]; meaning: string; read: string }> = [
  { title: 'Learning paths', types: ['builds_on', 'prerequisite_for'], meaning: 'One idea rests on another.', read: 'Read the foundation first; it makes the next idea easier.' },
  { title: 'Problem and remedy', types: ['applies_to'], meaning: 'A technique or framework addresses a problem or pattern.', read: 'When you spot the problem, reach for the remedy.' },
  { title: 'Same engine', types: ['similar_mechanism'], meaning: 'Two ideas share an underlying mechanism.', read: 'Use the one you know to understand the other.' },
  { title: 'Trade-offs', types: ['contrasts_with'], meaning: 'Two ideas pull in different directions.', read: 'Ask which one fits the situation in front of you.' },
];

function HowIdeasConnect({ graph }: { graph: ModelGraph }) {
  const byId = new Map(graph.entries.map((e) => [e.id, e]));
  const analogies = graph.relations.filter((r) => r.basis === 'analogy').length;
  return (
    <section className="model-section" aria-labelledby="g-links">
      <div className="model-head">
        <h2 id="g-links">4. How ideas connect</h2>
        <p>Every connection has a type and a one-line reason. The type tells you what to do with the link.</p>
      </div>
      <ul className="linkkinds">
        {LINK_KINDS.map((k) => {
          const of = graph.relations.filter((r) => k.types.includes(r.type));
          // Show a direct, cross-domain example: the kind of link that teaches the most.
          const eg =
            of.find((r) => r.basis === 'direct' && byId.get(r.fromId)?.domainId !== byId.get(r.toId)?.domainId) ?? of[0];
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
          <b>{analogies} connections are analogies</b>: helpful parallels across domains, not the same mechanism. Use them to build intuition, but do not
          carry conclusions across them without checking.
        </span>
      </p>
    </section>
  );
}

// 5 ─ Domains are lenses, not boxes

function DomainsAsLenses({ graph, domains }: { graph: ModelGraph; domains: Domain[] }) {
  const multi = graph.entries.filter((e) => e.alsoIn > 0).length;
  return (
    <section className="model-section" aria-labelledby="g-domains">
      <div className="model-head">
        <h2 id="g-domains">5. Domains are lenses, not boxes</h2>
        <p>
          Each entry has one home domain, which is where it lives in the catalog, and can also be relevant to others.{' '}
          <b>
            {multi} of {graph.entries.length}
          </b>{' '}
          entries are useful in more than one domain. That overlap is where transfer happens.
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
                {home} home · {d.assetCount - home} related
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
