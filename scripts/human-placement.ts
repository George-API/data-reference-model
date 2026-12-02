// Human blind placement (MODEL.md §2, validation M5, run by practitioners instead of models).
// pack:  writes data/human-placement/<label>/ with the placer's brief (rule, questions, boundaries, 60 terms,
//        an answer sheet) and, separately, the answer key. Send placers brief.md and answers.csv only.
// score: reads one or more filled answers.csv files and prints agreement per placer and pooled, at domain
//        and sub-domain level, with the terms most placers put elsewhere (boundary findings for the maintainer).
// Usage: npx tsx scripts/human-placement.ts pack <label>
//        npx tsx scripts/human-placement.ts score <label> <answers.csv> [more.csv …]
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { DOMAINS, refOf } from '../shared/framework.ts';
import { starterBundle } from '../server/content/index.ts';
import { hierarchyText } from './blind.ts';

type Entry = { id: string; title: string; definition: string };
type Term = { x: string; title: string; definition: string; home: string };

/** Six entries per domain, each from a different sub-domain where it can, chosen by a seeded shuffle of the label. */
export function humanSample(label: string, perDomain = 6): Term[] {
  let seed = [...label].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 11);
  const rand = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32;
  const shuffle = <T>(xs: T[]) => {
    for (let i = xs.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [xs[i], xs[j]] = [xs[j]!, xs[i]!];
    }
    return xs;
  };
  const byId = new Map((starterBundle().assets as Entry[]).map((e) => [e.id, e]));
  const picked: Array<Omit<Term, 'x'>> = [];
  for (const d of DOMAINS) {
    const pools = shuffle(d.subdomains.map((s) => ({ home: refOf('sub', s.id, d.id)!, pool: shuffle(s.entries.map(([id]) => byId.get(id)).filter((e): e is Entry => !!e)) })));
    for (let k = 0; picked.filter((p) => p.home.startsWith(`${refOf('domain', d.id)}.`)).length < perDomain && k < 20; k++) {
      const p = pools[k % pools.length]!;
      const e = p.pool.shift();
      if (e) picked.push({ title: e.title, definition: e.definition, home: p.home });
    }
  }
  return shuffle(picked).map((t, i) => ({ x: `H${i + 1}`, ...t }));
}

function brief(terms: Term[]): string {
  return [
    '# Placement exercise',
    '',
    'Thank you for helping. This takes about 45 minutes. Work alone, and do not look anything up.',
    '',
    'Below is a tree of ten domains, each a question about data, divided into sub-domains with their own questions and boundaries. Then come 60 terms with short definitions. For each term, write the sub-domain code (for example `GV.SM`) where you think it belongs, using only the rule, the questions, and the boundaries. If you are unsure, give your best answer and add a note.',
    '',
    '## Rule and tree',
    '',
    '```',
    hierarchyText(),
    '```',
    '',
    '## Terms',
    '',
    ...terms.map((t) => `- **${t.x} ${t.title}**: ${t.definition}`),
    '',
    'Fill in `answers.csv` (columns: id, sub-domain code, note) and send it back with your role and years of experience.',
    '',
  ].join('\n');
}

function parseCsv(text: string): Map<string, string> {
  const out = new Map<string, string>();
  for (const line of text.split(/\r?\n/).slice(1)) {
    const [x, code] = line.split(',').map((c) => c.trim().replace(/^"|"$/g, ''));
    if (x && code) out.set(x, code.toUpperCase());
  }
  return out;
}

const pct = (n: number, d: number) => `${n}/${d} (${((100 * n) / d).toFixed(1)}%)`;

export function score(key: Array<{ x: string; title: string; home: string }>, sheets: Array<[name: string, answers: Map<string, string>]>): string {
  const lines: string[] = [];
  const misses = new Map<string, string[]>();
  let dTot = 0;
  let sTot = 0;
  for (const [name, a] of sheets) {
    let dOk = 0;
    let sOk = 0;
    for (const k of key) {
      const got = a.get(k.x) ?? '';
      if (got.split('.')[0] === k.home.split('.')[0]) dOk++;
      if (got === k.home) sOk++;
      else misses.set(k.x, [...(misses.get(k.x) ?? []), got || '(blank)']);
    }
    dTot += dOk;
    sTot += sOk;
    lines.push(`${name}: domain ${pct(dOk, key.length)}, sub-domain ${pct(sOk, key.length)}`);
  }
  const n = key.length * sheets.length;
  lines.push(`Pooled (${sheets.length} placers): domain ${pct(dTot, n)}, sub-domain ${pct(sTot, n)}`);
  const majority = key.filter((k) => (misses.get(k.x)?.length ?? 0) > sheets.length / 2);
  lines.push('', `Boundary findings (most placers elsewhere): ${majority.length}`);
  for (const k of majority) lines.push(`  ${k.x} ${k.title}: key ${k.home}; placed ${misses.get(k.x)!.join(', ')}`);
  return lines.join('\n');
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const [mode, label, ...files] = process.argv.slice(2);
  if (!label || (mode !== 'pack' && mode !== 'score') || (mode === 'score' && !files.length)) {
    console.error('Usage: npx tsx scripts/human-placement.ts pack <label> | score <label> <answers.csv> [more.csv …]');
    process.exit(1);
  }
  const dir = `data/human-placement/${label.replace(/[^a-z0-9-]+/gi, '-')}`;
  if (mode === 'pack') {
    const terms = humanSample(label);
    mkdirSync(`${dir}/send`, { recursive: true });
    writeFileSync(`${dir}/send/brief.md`, brief(terms));
    writeFileSync(`${dir}/send/answers.csv`, ['id,sub-domain,note', ...terms.map((t) => `${t.x},,`)].join('\n') + '\n');
    writeFileSync(`${dir}/key.json`, JSON.stringify(terms.map(({ x, title, home }) => ({ x, title, home })), null, 2));
    console.log(`${dir}/send/ (brief.md, answers.csv): send these. Keep ${dir}/key.json private.`);
  } else {
    const key = JSON.parse(readFileSync(`${dir}/key.json`, 'utf8'));
    console.log(score(key, files.map((f) => [f, parseCsv(readFileSync(f, 'utf8'))])));
  }
}
