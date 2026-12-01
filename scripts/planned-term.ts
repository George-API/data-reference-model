// The one rule for reading a planned-gap item (shared/framework.ts PLANNED), used by merge-batch, preflight, and quotas.
// Items read "term (note)", "term: note", or "term (qualifier) (note)". A first parenthetical directly followed by a
// second is a sense qualifier and stays part of the term: "tokenisation (text) (only one source read)" names
// "tokenisation (text)"; "AI literacy (AI Act, EU) (sourced: ...)" names "ai literacy (ai act, eu)".

/** The top-level parenthetical groups and the first top-level colon of an item. */
function scan(s: string): { groups: Array<[start: number, end: number]>; colon: number } {
  const groups: Array<[number, number]> = [];
  let depth = 0;
  let open = -1;
  let colon = -1;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '(') {
      if (depth++ === 0) open = i;
    } else if (c === ')' && depth > 0) {
      if (--depth === 0) groups.push([open, i]);
    } else if (c === ':' && depth === 0 && colon < 0) colon = i;
  }
  return { groups, colon };
}

/** The concept a planned item names, lower-cased: its text before the note. */
export function plannedTerm(item: string): string {
  const s = item.trim();
  const { groups, colon } = scan(s);
  const end = colon >= 0 ? colon : s.length;
  const first = groups.find(([a]) => a < end);
  if (!first) return s.slice(0, end).trim().toLowerCase();
  const rest = s.slice(first[1] + 1, end);
  const qualifier = /^\s*\(/.test(rest);
  return (qualifier ? s.slice(0, first[1] + 1) : s.slice(0, first[0])).trim().toLowerCase();
}

/** Whether a planned item names the concept of an entry with this title (titles keep their sense qualifier). */
export function plannedNames(item: string, title: string): boolean {
  const t = title.trim().toLowerCase();
  const s = item.trim().toLowerCase();
  return plannedTerm(item) === t || s.startsWith(`${t} (`) || s.startsWith(`${t}:`);
}
