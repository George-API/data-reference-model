// Search rules shared by the local server (SQLite FTS5, server/assets.ts) and the static website (in the browser).
// Tokens, inflection folding, reference lookup, and "why this matched" are one implementation. Ranking in the
// browser replicates FTS5's bm25() with the server's column weights; tests/search.test.ts checks the scores
// against SQLite's on the real catalogue, so both editions rank results the same way.
import { ENTRY_REFS, RETIRED_REFS } from './framework.ts';
import type { AssetListItem, AssetType, SearchMatch } from './vocab.ts';

/** One entry as the static search index carries it: its list row plus the text FTS indexes. */
export interface SearchDoc {
  item: Omit<AssetListItem, 'match'>;
  aliases: string[];
  body: string;
}

const fold = (w: string) => w.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase();

/** Lowercased, accent-free word tokens (FTS5 unicode61, remove_diacritics 2). */
export function tokenize(q: string, limit = 8): string[] {
  return fold(q)
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
    .split(' ')
    .filter(Boolean)
    .slice(0, limit);
}

/** Light English suffix folding: "biases" → "bias", "studies" → "study", "loops" → "loop". */
export function foldSuffix(t: string): string {
  if (t.length <= 4) return t;
  if (t.endsWith('ies')) return `${t.slice(0, -3)}y`;
  if (/(ss|x|z|ch|sh|s)es$/.test(t)) return t.slice(0, -2);
  if (t.endsWith('s') && !t.endsWith('ss')) return t.slice(0, -1);
  if (t.length > 5 && t.endsWith('ing')) return t.slice(0, -3);
  if (t.length > 5 && t.endsWith('ed')) return t.slice(0, -2);
  return t;
}

/** Each query token as its prefix phrases: the token and its folded form, or one when it covers the other. */
export function phrasesOf(tokens: string[]): string[][] {
  return tokens.map((t) => {
    const f = foldSuffix(t);
    return f === t || t.startsWith(f) ? [f] : [t, f];
  });
}

/** Loose prefix check that tolerates simple inflections (e.g. "biases" ~ "bias"). */
function fieldMatches(field: string, tokens: string[]): boolean {
  const words = tokenize(field, Infinity);
  return tokens.every((t) => {
    const f = foldSuffix(t);
    return words.some((w) => w.startsWith(t) || w.startsWith(f));
  });
}

function highlight(text: string, tokens: string[]): string {
  const stems = tokens.map(foldSuffix);
  return text.replace(/[\p{L}\p{N}]+/gu, (w) => {
    const plain = fold(w);
    return stems.some((s) => plain.startsWith(s)) ? `\u0002${w}\u0003` : w;
  });
}

/** Permanent reference (DE.RR-03) to entry id. A retired reference resolves to the entry that now carries it. */
const REF_ENTRY = new Map(Object.entries(ENTRY_REFS).map(([id, ref]) => [ref, id]));
export function entryForRef(ref: string): string | undefined {
  let r: string | null | undefined = ref;
  for (let hops = 0; r && hops < 8; hops++) {
    const id = REF_ENTRY.get(r);
    if (id) return id;
    r = RETIRED_REFS[r];
  }
  return undefined;
}

/** Which field produced a hit, for "why this matched". */
export function explainMatch(title: string, summary: string, aliases: string[], excerpt: string | null, tokens: string[]): SearchMatch {
  if (fieldMatches(title, tokens)) return { field: 'title' };
  const alias = aliases.find((a) => fieldMatches(a, tokens));
  if (alias) return { field: 'alias', excerpt: highlight(alias, tokens) };
  if (fieldMatches(summary, tokens)) return { field: 'summary' };
  return { field: 'content', excerpt: excerpt ?? undefined };
}

/**
 * A short passage of the body around the hits, marked like FTS5's snippet(…, char(2), char(3), '…', 16):
 * the 16-token window with the most distinct matching phrases, earliest first.
 */
function snippet(text: string, phrases: string[], size = 16): string | null {
  const words = [...text.matchAll(/[\p{L}\p{N}\p{Mn}]+/gu)].map((m) => ({ at: m.index, end: m.index + m[0].length, hit: phrases.filter((p) => fold(m[0]).startsWith(p)) }));
  if (!words.length) return null;
  let best = 0;
  let bestScore = -1;
  for (let i = 0; i < words.length; i++) {
    if (!words[i]!.hit.length) continue;
    const start = Math.max(0, Math.min(i, words.length - size));
    const score = new Set(words.slice(start, start + size).flatMap((w) => w.hit)).size;
    if (score > bestScore) [best, bestScore] = [start, score];
  }
  const window = words.slice(best, best + size);
  let out = '';
  let pos = window[0]!.at;
  for (const w of window) {
    out += text.slice(pos, w.at) + (w.hit.length ? `\u0002${text.slice(w.at, w.end)}\u0003` : text.slice(w.at, w.end));
    pos = w.end;
  }
  return `${best > 0 ? '…' : ''}${out}${best + size < words.length ? '…' : ''}`;
}

const K1 = 1.2;
const B = 0.75;
/** bm25(assets_fts, 0, 10.0, 8.0, 3.0, 1.0): title, aliases, summary (the definition), body. */
const WEIGHTS = [10, 8, 3, 1] as const;

interface Indexed {
  doc: SearchDoc;
  columns: string[][];
  length: number;
  titleLower: string;
}

export interface SearchQuery {
  q?: string;
  type?: AssetType;
  domain?: string;
}

/** Builds a search over the static index, tokenizing every document once. `score` is FTS5's bm25() value. */
export function createSearch(docs: SearchDoc[]) {
  const rows: Indexed[] = docs.map((doc) => {
    const columns = [doc.item.title, doc.aliases.join(' · '), doc.item.definition, doc.body].map((t) => tokenize(t, Infinity));
    return { doc, columns, length: columns.reduce((n, c) => n + c.length, 0), titleLower: doc.item.title.toLowerCase() };
  });
  const avgdl = rows.reduce((n, r) => n + r.length, 0) / Math.max(rows.length, 1);
  const hits = (r: Indexed, p: string) => r.columns.some((c) => c.some((w) => w.startsWith(p)));
  const byTitle = (a: Indexed, b: Indexed) => (a.titleLower < b.titleLower ? -1 : a.titleLower > b.titleLower ? 1 : 0);

  function run(query: SearchQuery): Array<{ item: AssetListItem; score: number }> {
    const q = query.q?.trim() ?? '';
    const code = /^ent-?\s*(\d{1,4})$/i.exec(q);
    const ref = /^([A-Z]{2})\.([A-Z]{2})-(\d{1,3})$/i.exec(q);
    let pool = rows.filter((r) => (!query.type || r.doc.item.type === query.type) && (!query.domain || r.doc.item.domainId === query.domain));
    if (code) pool = pool.filter((r) => r.doc.item.code === `ENT-${code[1]!.padStart(3, '0')}`);
    if (ref) {
      // An unknown reference finds nothing rather than falling back to a word search on its letters.
      const id = entryForRef(`${ref[1]}.${ref[2]}-${ref[3]!.padStart(2, '0')}`.toUpperCase());
      pool = pool.filter((r) => r.doc.item.id === id);
    }
    const tokens = q && !code && !ref ? tokenize(q) : [];
    if (!tokens.length) return pool.sort(byTitle).map((r) => ({ item: { ...r.doc.item }, score: 0 }));

    const groups = phrasesOf(tokens);
    const phrases = groups.flat();
    // IDF over the whole index, as FTS5 computes it, floored at 1e-6.
    const idf = phrases.map((p) => {
      const n = rows.filter((r) => hits(r, p)).length;
      const v = Math.log((rows.length - n + 0.5) / (n + 0.5));
      return v <= 0 ? 1e-6 : v;
    });
    const exact = tokens.join(' ');
    return pool
      .filter((r) => groups.every((g) => g.some((p) => hits(r, p))))
      .map((r) => {
        let score = 0;
        phrases.forEach((p, i) => {
          let freq = 0;
          r.columns.forEach((c, ci) => {
            for (const w of c) if (w.startsWith(p)) freq += WEIGHTS[ci]!;
          });
          score += idf[i]! * ((freq * (K1 + 1)) / (freq + K1 * (1 - B + (B * r.length) / avgdl)));
        });
        return { r, score: -score, exact: r.titleLower === exact, prefix: r.titleLower.startsWith(exact) };
      })
      .sort((a, b) => Number(b.exact) - Number(a.exact) || Number(b.prefix) - Number(a.prefix) || a.score - b.score || byTitle(a.r, b.r))
      .map(({ r, score }) => {
        const d = r.doc;
        // The body passage is shown only for content matches, so it is cut only for them.
        const match = explainMatch(d.item.title, d.item.definition, d.aliases, null, tokens);
        if (match.field === 'content') match.excerpt = snippet(d.body, phrases) ?? undefined;
        return { item: { ...d.item, match }, score };
      });
  }

  return { search: (query: SearchQuery) => run(query).map((x) => x.item), scored: run };
}
