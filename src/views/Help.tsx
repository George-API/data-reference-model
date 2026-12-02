import { useQuery } from '../lib/api.ts';
import { libraryHref } from '../lib/router.ts';
import { FRAMEWORK } from '../../shared/framework.ts';
import { ErrorNotice, Link, PageHead, Skeleton } from '../components/ui.tsx';
import type { AssetDetail } from '../../shared/vocab.ts';

/**
 * Help: what readers come to do, and where to do it. Task first, then how to read an entry and what
 * to do with its links. The model's own rules (kinds, facets, relation tests) live on the About page and in
 * docs/MODEL.md; Help states only what a reader does. Spec-sheet styles shared with About.
 */
export function Help() {
  const { data: example, error, reload } = useQuery<AssetDetail>(`/assets/${FRAMEWORK.exampleEntry}`);
  return (
    <div className="page about">
      <PageHead title="Help" />
      {error && !example ? (
        <ErrorNotice error={error} onRetry={reload} />
      ) : !example ? (
        <Skeleton rows={10} />
      ) : (
        <div className="ab-main">
          <Tasks example={example} />
          <Entry example={example} />
          <Links />
        </div>
      )}
    </div>
  );
}

function Section({ n, id, title, children }: { n: number; id: string; title: string; children: React.ReactNode }) {
  return (
    <section className="ab-section" aria-labelledby={id}>
      <h2 id={id}>
        <span className="ab-n">{String(n).padStart(2, '0')}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function Tasks({ example }: { example: AssetDetail }) {
  const entry = libraryHref({ sel: example.id });
  const tasks: ReadonlyArray<[want: string, where: string, href: string, how: string]> = [
    ['Look up a term', 'Library', '/library', 'Type it in Search. Abbreviations, synonyms, and vendor names find the same entry.'],
    ['Understand it fast', 'Any entry', entry, 'Read the definition, then Watch out. That is the minute-long version.'],
    ['Know if I can rely on it', 'Beside the title', entry, 'Standard: use exactly as defined. Established: safe shared vocabulary. Emerging: agree the meaning first.'],
    ['Tell two terms apart', 'Often confused with', entry, 'Each pair states the difference, in both entries.'],
    ['Know what to learn first', 'Requires', entry, 'Prerequisites are listed on the entry. Read them first.'],
    ['Learn for my role', 'Paths', '/paths', 'One route per role, foundations first, each step saying why it comes next.'],
    ['See how ideas fit together', 'Explorer', '/explore', 'Pick an entry to see its neighbours, or a domain to light up its area.'],
    ['Browse a whole area', 'Index', '/index', 'The full tree: ten domains, their sub-domains, and every entry in place.'],
    ['Check where it comes from', 'Sources', entry, 'Each entry cites its sources by edition, year, and section. Evidence shows the whole base.'],
    ['Cite it', 'About, Citing', '/about#cite', 'Quote the reference code and the model version.'],
  ];
  return (
    <Section n={1} id="h-tasks" title="I want to">
      <table className="ab-table">
        <thead>
          <tr>
            <th scope="col">Task</th>
            <th scope="col">Where</th>
            <th scope="col">How</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map(([want, where, href, how]) => (
            <tr key={want}>
              <th scope="row">{want}</th>
              <td>
                <Link href={href}>{where}</Link>
              </td>
              <td>{how}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  );
}

/** The entry (docs/MODEL.md §4): the five fields every entry answers, in reading order. */
const FIELDS: ReadonlyArray<[key: 'definition' | 'explanation' | 'use' | 'example' | 'watchOut', label: string, answers: string]> = [
  ['definition', 'Definition', 'What it is, in one sentence.'],
  ['explanation', 'Explanation', 'How it works and why it matters.'],
  ['use', 'Use', 'When to reach for it.'],
  ['example', 'Example', 'One concrete case.'],
  ['watchOut', 'Watch out', 'Where it fails or misleads.'],
];
const firstSentence = (s: string) => (s.match(/^.*?[.?!](\s|$)/)?.[0] ?? s).trim();

function Entry({ example }: { example: AssetDetail }) {
  return (
    <Section n={2} id="h-entry" title="Read an entry">
      <p>Every entry answers the same five questions, in the same order.</p>
      <table className="ab-table">
        <thead>
          <tr>
            <th scope="col">Field</th>
            <th scope="col">Answers</th>
            <th scope="col">
              <Link href={libraryHref({ sel: example.id })}>Example: {example.title}</Link>
            </th>
          </tr>
        </thead>
        <tbody>
          {FIELDS.map(([key, label, answers]) => (
            <tr key={key}>
              <th scope="row">{label}</th>
              <td>{answers}</td>
              <td>{firstSentence(example[key])}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  );
}

/** The relation types (docs/MODEL.md §5), by what a reader does with them. */
const LINKS: ReadonlyArray<[link: string, action: string]> = [
  ['Requires', 'Read it first.'],
  ['Often confused with', 'Read the difference before using either term. Dashed on maps.'],
  ['Contrasts with', 'An alternative answer to the same question. Choose the one that fits.'],
  ['Kind of, part of', 'Go up for the family, down for the variants.'],
  ['Implements', 'A way to put the idea into practice.'],
  ['Related to', 'Context. Follow if curious.'],
];

function Links() {
  return (
    <Section n={3} id="h-links" title="Follow a link">
      <p>Every link says why it is there. Its type says what to do next.</p>
      <table className="ab-table">
        <thead>
          <tr>
            <th scope="col">Link</th>
            <th scope="col">Do</th>
          </tr>
        </thead>
        <tbody>
          {LINKS.map(([link, action]) => (
            <tr key={link}>
              <th scope="row">{link}</th>
              <td>{action}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  );
}
