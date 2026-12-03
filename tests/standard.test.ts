// Enforces the entry gates of docs/STANDARD.md §7 on the starter content, and proves each gate fails when its
// rule is broken, so a passing run means something. Model gates live in tests/model.test.ts.
import { describe, expect, it } from 'vitest';
import { findCycle, genusOf, measure, pathGaps, pathProblems, type Content } from '../scripts/metrics.ts';
import { starterBundle } from '../server/content/index.ts';
import { DOMAINS, PLACEMENT } from '../shared/framework.ts';

const base = (): Content & Required<Pick<Content, 'sources'>> => ({
  entries: structuredClone(starterBundle().assets) as unknown as Content['entries'],
  relations: structuredClone(starterBundle().relations) as Content['relations'],
  sources: structuredClone(starterBundle().sources),
});
const gate = (content: Content, id: string) => measure(content).metrics.find((m) => m.id === id)!;

// Fixtures: real starter entries (server/content/).
const CONCEPT = 'data-quality'; // owns the alias "DQ"
const TECHNIQUE = 'data-quality-assessment'; // its one starter link to CONCEPT: TECHNIQUE requires CONCEPT
const KIND = 'completeness'; // defined as "A data quality dimension that ...", with a kind of link to GENUS
const GENUS = 'data-quality-dimension';
const entry = (c: Content, id: string) => c.entries.find((e) => e.id === id)!;

describe('the standard', () => {
  const { metrics } = measure();

  it('measures every gate STANDARD.md §7 names for entries', () => {
    expect(metrics.filter((m) => m.gate).map((m) => m.id)).toEqual(['E4', 'E8', 'E14', 'R2', 'R3', 'R4', 'R5', 'R6', 'R7', 'E15', 'S3', 'A1', 'A4', 'E16', 'R8', 'M4c', 'C1c', 'C2', 'M8']);
  });

  it.each(metrics.filter((m) => m.gate).map((m) => m.id))('passes gate %s', (id) => {
    const m = metrics.find((x) => x.id === id)!;
    expect(m.pass, `${m.id} ${m.name}: ${m.value} (needs ${m.threshold}) ${m.detail ?? ''}`).toBe(true);
  });

  it('fails E4 on an unsourced entry, and E8 on an alias owned twice', () => {
    const c = base();
    entry(c, CONCEPT).sources = [];
    expect(gate(c, 'E4').pass).toBe(false);
    const d = base();
    const owned = entry(d, CONCEPT).aliases[0]!.term;
    entry(d, TECHNIQUE).aliases = [{ term: owned.toLowerCase(), type: 'abbreviation' }];
    expect(gate(d, 'E8').pass).toBe(false);
  });

  it('fails E14 outside the facet limits', () => {
    const c = base();
    entry(c, CONCEPT).lifecycle = ['plan', 'store', 'use'];
    expect(gate(c, 'E14').pass).toBe(false);
  });

  it('fails R3 on a cycle, R4 on an isolated entry, and R5 and R6 on mixed pairs', () => {
    const [a, b] = [CONCEPT, TECHNIQUE];
    const cyc = base();
    cyc.relations.push({ fromId: a, toId: b, type: 'requires' }); // the starter link already runs b → a
    expect(gate(cyc, 'R3').pass).toBe(false);
    const iso = base();
    iso.relations = [];
    expect(gate(iso, 'R4').pass).toBe(false);
    const r5 = base();
    r5.relations.push({ fromId: a, toId: b, type: 'kind_of' });
    expect(gate(r5, 'R5').pass).toBe(false);
    const r6 = base();
    r6.relations = [{ fromId: a, toId: b, type: 'contrasts_with' }, { fromId: b, toId: a, type: 'confused_with' }];
    expect(gate(r6, 'R6').pass).toBe(false);
    const r2 = base();
    r2.relations = [{ fromId: a, toId: b, type: 'related_to' }, { fromId: b, toId: a, type: 'related_to' }];
    expect(gate(r2, 'R2').pass).toBe(false);
  });

  it('fails R7 when an often-confused link states no difference', () => {
    const [a, b] = [CONCEPT, TECHNIQUE];
    const c = base();
    c.relations = [{ fromId: a, toId: b, type: 'confused_with', note: 'Similar.' }];
    expect(gate(c, 'R7').pass).toBe(false);
    c.relations[0]!.note = 'One is a concept, the other a procedure applied to it.';
    expect(gate(c, 'R7').pass).toBe(true);
  });

  it('fails E15 when a definition names an entry as its genus without a kind of link, and passes with one', () => {
    const c = base();
    const isLink = (r: Content['relations'][number]) => r.fromId === KIND && r.toId === GENUS && r.type === 'kind_of';
    expect(c.relations.filter(isLink)).toHaveLength(1);
    c.relations = c.relations.filter((r) => !isLink(r));
    expect(gate(c, 'E15').pass).toBe(false);
    c.relations.push({ fromId: KIND, toId: GENUS, type: 'kind_of' });
    expect(gate(c, 'E15').pass).toBe(true);
  });

  it('reads the genus as the leading noun phrase, ending where the delimiting characteristic starts', () => {
    const labels = new Map([
      ['metadata', 'metadata'],
      ['metadata repository', 'metadata-repository'],
      ['dimension table', 'dimension-table'],
      ['agreement', 'agreement'],
    ]);
    expect(genusOf('A metadata repository that holds descriptions of data assets.', 'x', labels)).toBe('metadata-repository');
    expect(genusOf('An agreement between a data producer and its consumers.', 'x', labels)).toBe('agreement');
    expect(genusOf('A kind of dimension table, kept small.', 'x', labels)).toBe('dimension-table');
    // "metadata" is followed by "standard", so the noun phrase is not that entry.
    expect(genusOf('A metadata standard for describing datasets.', 'x', labels)).toBeUndefined();
    expect(genusOf('A metadata repository that holds descriptions.', 'metadata-repository', labels)).toBeUndefined();
  });

  it('fails S3 on a citation without a section, or a source without an edition', () => {
    const c = base();
    entry(c, CONCEPT).sources = [{ sourceId: entry(c, CONCEPT).sources[0]!.sourceId }];
    expect(gate(c, 'S3').pass).toBe(false);
    const d = base();
    d.sources[0]!.edition = '';
    expect(gate(d, 'S3').pass).toBe(false);
    const e = base();
    entry(e, CONCEPT).sources = [{ sourceId: 'unknown-source', section: 'ch. 1' }];
    expect(gate(e, 'S3').pass).toBe(false);
    // A verdict in the section slot is not a section; a heading that names a definition is.
    const f = base();
    const cited = entry(f, CONCEPT).sources[0]!.sourceId;
    entry(f, CONCEPT).sources = [{ sourceId: cited, section: '§1.4 defines only first normal form; does not define it in general' }];
    const alone = () => ({ ...f, entries: [entry(f, CONCEPT)], relations: [] });
    expect(gate(alone(), 'S3').pass).toBe(false);
    entry(f, CONCEPT).sources = [{ sourceId: cited, section: '§2, Definition 2.1' }];
    expect(gate(alone(), 'S3').pass).toBe(true);
  });

  it('fails A1 unless defining sources of the right kind, and independent, back the authority level', () => {
    const only = (c: Content) => ({ ...c, entries: [entry(c, CONCEPT)], relations: [] });
    const c = base();
    c.sources.push(
      { id: 'std-1', year: 2020, edition: '1st', kind: 'standard', authors: 'ISO/IEC JTC 1' },
      { id: 'book-1', year: 2020, edition: '1st', kind: 'book', authors: 'A. Smith, B. Jones' },
      { id: 'paper-1', year: 2021, edition: '1st', kind: 'paper', authors: 'C. Brown; B. Jones' },
      { id: 'paper-2', year: 2022, edition: '1st', kind: 'paper', authors: 'D. Green' },
      { id: 'blog-1', year: 2023, edition: '1st', kind: 'practitioner', authors: 'E. White' },
      { id: 'vendor-1', year: 2023, edition: '1st', kind: 'vendor', authors: 'F. Black' },
    );
    const e = entry(c, CONCEPT);
    const cite = (sourceId: string, defines = true, after?: string) => ({ sourceId, section: '§1', defines, ...(after && { after }) });
    const a1 = (authority: typeof e.authority, sources: typeof e.sources) => ((e.authority = authority), (e.sources = sources), gate(only(c), 'A1').pass);
    // standard: one defining standard; a standard that only uses the term does not count.
    expect(a1('standard', [cite('std-1')])).toBe(true);
    expect(a1('standard', [cite('std-1', false), cite('book-1')])).toBe(false);
    // A borrowed definition backs a level only if both works' kinds do: a standard relaying a paper does not carry
    // standard, and a practitioner page quoting a standard carries neither standard nor established.
    expect(a1('standard', [cite('std-1', true, 'paper-2')])).toBe(false);
    expect(a1('standard', [cite('blog-1', true, 'std-1')])).toBe(false);
    expect(a1('emerging', [cite('blog-1', true, 'std-1'), cite('paper-2')])).toBe(true);
    // established: two independent defining books or papers; a shared author or a borrowed definition is not independent.
    expect(a1('established', [cite('book-1'), cite('paper-2')])).toBe(true);
    expect(a1('established', [cite('book-1'), cite('paper-1')])).toBe(false);
    expect(a1('established', [cite('book-1'), cite('paper-2', true, 'book-1')])).toBe(false);
    expect(a1('established', [cite('book-1'), cite('blog-1')])).toBe(false);
    // emerging: two independent non-vendor definers of any kind.
    expect(a1('emerging', [cite('blog-1'), cite('paper-2')])).toBe(true);
    expect(a1('emerging', [cite('blog-1'), cite('vendor-1')])).toBe(false);
    // A1 is a minting gate: a draft held from release cannot fail it, and A3 reports it with its reason.
    const held = (status: typeof e.status) => {
      e.status = status;
      e.history = 'held: source unread: book-9';
      return measure(only(c)).metrics;
    };
    expect(a1('standard', [cite('book-1')])).toBe(false);
    expect(held('draft').find((m) => m.id === 'A1')!.pass).toBe(true);
    expect(held('draft').find((m) => m.id === 'A3')!.items).toEqual([`${e.id} (held: source unread: book-9)`]);
    expect(held('published').find((m) => m.id === 'A1')!.pass).toBe(false);
    expect(held('published').find((m) => m.id === 'A3')!.pass).toBe(true);
    // A4: an entry a withdrawn standard defines states the withdrawal.
    c.sources.push({ id: 'std-old', year: 1993, edition: 'FIPS PUB 999 (withdrawn 2008)', kind: 'standard', authors: 'NIST' });
    e.status = 'published';
    e.sources = [cite('std-old')];
    e.watchOut = 'Fact: it is cited for its definitions.';
    expect(gate(only(c), 'A4').pass).toBe(false);
    e.watchOut = 'Fact: the standard was withdrawn in 2008 and is cited for its definitions.';
    expect(gate(only(c), 'A4').pass).toBe(true);
    // A2 reports an entry that carries a lower level than its sources back.
    e.authority = 'emerging';
    e.sources = [cite('std-1')];
    expect(measure(only(c)).metrics.find((m) => m.id === 'A2')!.pass).toBe(false);
  });

  it('fails E16 when the genus is only the kind, and R8 when a pair carries two links', () => {
    const c = base();
    entry(c, CONCEPT).definition = 'A concept that describes how fit data is for its use.';
    expect(gate(c, 'E16').pass).toBe(false);
    const d = base();
    d.relations = [
      { fromId: CONCEPT, toId: TECHNIQUE, type: 'related_to', note: 'x' },
      { fromId: TECHNIQUE, toId: CONCEPT, type: 'requires', note: 'y' },
    ];
    expect(gate(d, 'R8').pass).toBe(false);
    d.relations.pop();
    expect(gate(d, 'R8').pass).toBe(true);
  });

  it('fails M4c when a written sub-domain holds fewer than 3 real entries, and ignores empty ones', () => {
    const c = base();
    expect(gate(c, 'M4c').pass).toBe(true);
    // Empty one sub-domain (the library may have written them all), then put a single real entry in it.
    const empty = { domainId: DOMAINS[0]!.id, subdomainId: DOMAINS[0]!.subdomains[0]!.id };
    const kept = [...PLACEMENT].filter(([, p]) => p.subdomainId !== empty.subdomainId);
    c.entries = c.entries.filter((e) => kept.some(([id]) => id === e.id) || e.id === CONCEPT);
    c.relations = c.relations.filter((r) => c.entries.some((e) => e.id === r.fromId) && c.entries.some((e) => e.id === r.toId));
    c.placement = new Map(kept);
    expect(gate(c, 'M4c').pass).toBe(true);
    c.entries.push({ ...entry(c, CONCEPT), id: 'real-entry', title: 'Real entry', aliases: [] });
    c.placement = new Map([...kept, ['real-entry', empty]]);
    expect(gate(c, 'M4c').pass).toBe(false);
  });

  it('fails M8 on a missing path, a step not core to the role, a late foundation, a repeat, or a prerequisite after its user', () => {
    // A small world: one role path over four entries, where c requires b and b requires the foundation f.
    const e = (id: string, foundation: boolean, core = true) =>
      ({ ...entry(base(), CONCEPT), id, foundation, roles: foundation ? [] : [{ role: 'data-steward', level: core ? 'core' : 'adjacent' }] }) as Content['entries'][number];
    const world = [e('f', true), e('b', false), e('c', false), e('x', false, false)];
    const links: Content['relations'] = [{ fromId: 'c', toId: 'b', type: 'requires' }, { fromId: 'b', toId: 'f', type: 'requires' }];
    const steward = (...ids: string[]) => [{ id: 'data-steward', steps: ids.map((assetId) => ({ assetId })) }];
    const own = (ids: string[]) => pathProblems(steward(...ids), world, links).filter((p) => p.startsWith('data-steward'));
    expect(own(['f', 'b', 'c'])).toEqual([]);
    expect(pathProblems([], world, links)).toContain('data-steward: 0 paths');
    expect(own(['f', 'b', 'x'])).toEqual(['data-steward step 3: x is not core to the role']);
    expect(own(['b', 'f'])).toContain('data-steward step 2: foundation f after a non-foundation step');
    expect(own(['f', 'b', 'b'])).toContain('data-steward: an entry appears twice');
    // Transitive: c needs f through b, which is off the path.
    expect(own(['c', 'f'])).toContain('data-steward step 1: c comes before its prerequisite f');
    const c = base();
    c.paths = [];
    expect(gate(c, 'M8').pass).toBe(false);
  });

  it('reports M8b when a path step’s direct prerequisite is not on the path, with its standing for the role', () => {
    const e = (id: string, foundation: boolean, level?: 'core' | 'adjacent') =>
      ({ ...entry(base(), CONCEPT), id, foundation, roles: level ? [{ role: 'data-steward', level }] : [] }) as Content['entries'][number];
    const world = [e('f', true), e('b', false, 'core'), e('c', false, 'core'), e('a', false, 'adjacent')];
    const links: Content['relations'] = [
      { fromId: 'c', toId: 'b', type: 'requires' },
      { fromId: 'c', toId: 'a', type: 'requires' },
      { fromId: 'b', toId: 'f', type: 'requires' },
    ];
    const steward = (...ids: string[]) => [{ id: 'data-steward', steps: ids.map((assetId) => ({ assetId })) }];
    expect(pathGaps(steward('f', 'b', 'c'), world, links)).toEqual(['data-steward: c needs a (adjacent)']);
    expect(pathGaps(steward('c'), world, links)).toEqual(['data-steward: c needs b (core)', 'data-steward: c needs a (adjacent)']);
    expect(pathGaps(steward('b'), world, links)).toEqual(['data-steward: b needs f (foundation)']);
  });

  it('finds cycles of any length, and none in a chain', () => {
    expect(findCycle([['a', 'b'], ['b', 'c'], ['c', 'a']])).toEqual(['a', 'b', 'c', 'a']);
    expect(findCycle([['a', 'b'], ['b', 'c']])).toBeNull();
  });
});
