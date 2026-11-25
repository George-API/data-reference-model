import { FRAMEWORK } from '../../shared/framework.ts';

/*
 * Approach: the one idea under the design, the interface, the writing, and the standard itself,
 * compressed to a ratio and six rules. Like time complexity, it judges a choice by how the reader's
 * cost grows, not by how much is on the page.
 */

const RULES: Array<{ id: string; name: string; rule: string; product: string; writing: string }> = [
  {
    id: 'compress',
    name: 'Compress, never truncate',
    rule: 'Remove everything the reader does not need for the next decision, and nothing they do.',
    product: 'Every entry is one idea in a fixed shape: a one-sentence definition, then how it works, when to use it, an example, and what to watch.',
    writing: 'Lead with the point. One idea per sentence. Cut what the reader would skip anyway.',
  },
  {
    id: 'once',
    name: 'One of each',
    rule: 'One way to do a thing, in one place. A second way doubles what must be learned.',
    product: 'One search, one tooltip, one dropdown, one grey scale. Nothing exists twice.',
    writing: 'One name for one thing, used every time. A synonym makes the reader check whether it is new.',
  },
  {
    id: 'depth',
    name: 'Depth on demand',
    rule: 'Simple on the path, deep at the destination. Detail is one deliberate step away, never removed.',
    product: 'A row, then the card, then the full entry and its sources. Each level is complete on its own.',
    writing: 'The first line stands alone; the rest is there for whoever needs it.',
  },
  {
    id: 'constant',
    name: 'Constant cost to find',
    rule: 'Finding anything should cost the same small effort, however large the whole grows.',
    product: 'Permanent references, a fixed hierarchy, and the same order everywhere.',
    writing: 'Structure by the reader’s question, so they can go straight to their part.',
  },
  {
    id: 'still',
    name: 'Nothing moves on its own',
    rule: 'Change only what the reader changed. Motion they did not cause spends attention they did not offer.',
    product: 'Zero layout shift, measured on every page. Effects are slight and always in response to an action.',
    writing: 'No surprises in structure: say what follows, then follow it.',
  },
  {
    id: 'earn',
    name: 'Every element earns its place',
    rule: 'If removing it loses nothing the reader needs, remove it.',
    product: 'No decorative colour, borders, icons on headings, or text that restates the screen.',
    writing: 'Delete the sentence that only repeats the one before it.',
  },
];

/** The Approach tab of About: the ratio every choice is judged by, and the rules that follow from it. */
export function ApproachBody() {
  return (
    <div className="approach">

      <section className="ap-core" aria-labelledby="ap-core">
        <h2 id="ap-core" className="sr-only">
          The ratio
        </h2>
        <p className="ap-formula">
          <span>effectiveness</span>
          <span className="ap-eq">=</span>
          <span className="ap-frac">
            <span>useful understanding delivered</span>
            <span>attention + effort + time it costs the reader</span>
          </span>
        </p>
        <p className="ap-lede">
          Every choice in {FRAMEWORK.name} is judged by this ratio, in the design, the interface, the writing, and the standard itself. Like time complexity, what matters
          is how the reader’s cost grows: a good design keeps it near constant however much knowledge sits behind it.
        </p>
      </section>

      <section className="ap-why" aria-labelledby="ap-why">
        <h2 id="ap-why">Why it works</h2>
        <p>
          Working memory holds only a few chunks at once.
          Every extra element, word, or choice takes a share of it, so effort the reader spends decoding is effort they cannot spend understanding. Clear,
          concise correspondence works for the same reason: it moves the reader’s understanding the furthest for the least of their attention.
        </p>
        <p>
          Simplicity and depth are not traded against each other. Simplicity belongs to the path, depth to the destination: the surface stays small so that
          the depth underneath stays reachable.
        </p>
      </section>

      <section aria-labelledby="ap-rules">
        <h2 id="ap-rules">Six rules</h2>
        <ol className="ap-rules">
          {RULES.map((r, i) => (
            <li key={r.id} className="ap-rule">
              <span className="ap-n">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>{r.name}</h3>
                <p className="ap-rule-text">{r.rule}</p>
                <dl>
                  <div>
                    <dt>In {FRAMEWORK.name}</dt>
                    <dd>{r.product}</dd>
                  </div>
                  <div>
                    <dt>In writing</dt>
                    <dd>{r.writing}</dd>
                  </div>
                </dl>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="ap-test" aria-labelledby="ap-test">
        <h2 id="ap-test">The test</h2>
        <p>Before anything ships, two questions: can the reader reach the point in one step, and can anything be removed without losing what they need?</p>
      </section>
    </div>
  );
}
