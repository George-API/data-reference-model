# Standard

**The quality bar:** testable rules for the model and for every entry. Every addition, review, and change is judged against this doc, and the rules that can be tested are gates in `npm run check`. Rule IDs are permanent, so findings can cite them.

> Thresholds set in Phase 2 (model 1.0, 2026-11-25). The reason for each is in §8; change one only through a model change (C3).

## 1. Principles

Each rule below serves one of these. When rules conflict, the earlier principle wins.

1. **Accurate:** true to its sources, with uncertainty and disagreement stated.
2. **Authoritative:** grounded in standards and recognised bodies of knowledge, not opinion or marketing.
3. **Distinct:** one concept per entry; no two entries teach the same thing.
4. **Useful:** each entry changes what a practitioner understands or does.
5. **Neutral:** vendor-neutral, discipline-neutral, and placed by the question it answers.
6. **Durable:** concepts that outlast tools; modern terms are admitted only when they name a real concept.
7. **Traceable:** every claim, placement, and change can be traced to a source or a decision.

## 2. Model rules (M)

| ID | Rule | Test |
|---|---|---|
| M1 | One tree, organised by one stated principle; every other cut is a facet | Review |
| M2 | Siblings partition their parent's question, at one altitude, without overlap | Review; blind placement |
| M3 | Every domain and sub-domain has a question, scope, boundary note, and source mapping | Test |
| M4 | Domains: 6 to 10. Sub-domains per domain: 3 to 8. Entries per sub-domain: 3 to 15 | Metric |
| M5 | Blind placement: ≥90% of at least 60 fresh terms placed in the model's domain by a fresh placer, with no domain missing more than 2. Sub-domain agreement is reported (target ≥75%) | Metric (structure review) |
| M6 | Every top-level category in the frameworks crosswalk maps to the model, or is excluded with a reason | Review |
| M7 | Each role's core entries span ≥3 domains; in no domain are over 80% of entries core to one role alone (that role their only core role); each named overlap pair (`MODEL.md` §7, a closed list) shares ≥5 entries. Foundation entries are excluded | Metric |
| M8 | Each role has one path through its core entries, foundations first | Test |
| M9 | Every facet value has a definition and an assignment test (`MODEL.md` §3) | Review |
| M10 | Every framework mapping on a domain or sub-domain is typed `exact`, `close`, `broad`, `narrow`, or `related` | Test |

## 3. Entry rules (E)

**Admission gates.** An entry is admitted only if it passes all of these:

| ID | Gate |
|---|---|
| E1 | **A concept,** not a product, a person, an organisation, a dataset, or a tutorial |
| E2 | **Distinct:** no existing entry covers it; otherwise it becomes an alias or a section of that entry |
| E3 | **Durable:** likely to mean the same thing in five years, or clearly labelled emerging |
| E4 | **Sourced:** at least one authoritative source supports its definition (§4) |
| E5 | **Placed:** it has one home whose question it answers, and its facets pass their assignment tests |
| E6 | **Useful:** it changes what a practitioner in at least one role understands or does |

**Content rules.**

| ID | Rule |
|---|---|
| E7 | The definition is one sentence, ISO 704 style: the broader concept plus what sets this one apart; it does not use the term itself |
| E8 | Aliases are true synonyms, abbreviations, vendor terms, or deprecated names for the same concept, each typed. Every term and alias belongs to exactly one entry |
| E9 | Every field in `MODEL.md` §4 is present and written for a practitioner. Fact, inference, and opinion stay separate |
| E10 | "Often confused with" names each near neighbour and the difference from it |
| E11 | No vendor or product as the subject; vendor names appear only as aliases or in a neutral example |
| E12 | Plain international English, short sentences, no marketing language, no em dashes |
| E13 | Reviewed within the last 12 months; 6 months for emerging entries |
| E14 | Facets within limits: 1 kind; 1 to 4 core roles (or foundation); 1 to 2 lifecycle stages; 1 authority |
| E15 | If the definition's genus is itself an entry, a `kind of` relation to it exists |
| E16 | The genus is a concept, never the bare kind ("A technique that ...") |
| E17 | A scope note that names another entry has a reciprocal note there (`MODEL.md` §4) |

**Value.** Every scored entry gets 1 to 3 on each of: breadth (roles that use it), consequence (cost of not knowing it), frequency, authority, and distinctness. Admission needs at least 10 of 15, and a 1 on distinctness is a veto. At the size budget, a candidate must outscore the weakest entry in its sub-domain.

## 4. Sources and authority

| Level | Backed by | Example |
|---|---|---|
| **Standard** | A formal standard or a recognised body of knowledge | ISO/IEC 11179, DAMA-DMBOK |
| **Established** | Defined consistently in two or more independent published books or peer-reviewed papers (`MODEL.md` §3.4) | Codd, Kimball, Kleppmann |
| **Emerging** | Defined consistently in two or more independent non-vendor sources of other kinds, with neither of the above | Data contracts, feature stores |

A vendor's coinage is not a level: it is an alias of type `vendor term` on the neutral concept's entry.

- **S1.** Every source is read, not cited from memory. Anything unread is marked unverified and cannot alone admit an entry.
- **S2.** Where authorities disagree, the entry says so and names both.
- **S3.** Each source records its edition, year, and the section that supports the claim.
- **A1.** The authority level is backed by the citations flagged as defining the concept, of the source kinds and independence `MODEL.md` §3.4 requires. A citation is flagged `defines` only when the cited section gives an explicit definition or glossary entry for this concept; one that describes, uses, or relays it is not. A definition taken from another work is flagged `after` that work, and the two count as one.
- **A2.** The level is the highest whose test passes.
- **A4.** An entry defined by a withdrawn standard states the withdrawal in its watch out or explanation (`MODEL.md` §3.4, ruling 1.2). The registry marks a withdrawn standard in its edition.

## 5. Relation rules (R)

| ID | Rule |
|---|---|
| R1 | Every relation has a type from `MODEL.md` §5 and a one-sentence reason |
| R2 | No self-links, duplicates, or reversed duplicates of symmetric types |
| R3 | `kind of`, `part of`, and `requires` links form no cycles |
| R4 | No isolated entries: every entry has at least one relation in its own domain |
| R5 | No associative relation between two entries on the same `kind of` or `part of` chain (SKOS S27) |
| R6 | A pair has at most one of `contrasts with` and `often confused with`; `often confused with` wins |
| R7 | Every `often confused with` relation is matched by a difference in both entries' confused-with field |
| R8 | A pair of entries carries one link, of one type (the precedence of `MODEL.md` §5 picks it) |
| R9 | `related to` is at most a fifth of an entry's links |

## 6. Integrity and change (C)

| ID | Rule |
|---|---|
| C1 | Codes are permanent. Never reuse a code; retirements redirect to a successor or are marked withdrawn |
| C2 | Every change cites the finding and rule that justify it, and is verified by someone other than its author |
| C3 | Model changes (domains, facets, the entry shape) need the maintainer and a version bump (`MODEL.md` §6) |
| C4 | The release passes every gate; a gate that fails blocks the release, it is never waived |

## 7. Gates

`npm run metrics` measures every gate below; `npm run check` fails when a gated one fails, and each gate has a test that proves it fails when its rule is broken.

| Where | Gated now | Reported until the content exists |
|---|---|---|
| Model (`tests/model.test.ts`) | M3, M4 (domains; sub-domains per domain), M10, C1 (unique codes and ids; boundary notes name real nodes) | |
| Entries (`tests/standard.test.ts`) | E4, E8, E14, E15, E16, R2, R3, R4, R5, R6, R7, R8, S3, A1, A4, M4 (entries per written sub-domain) | E13, E17, R9, A2, A3 (drafts held from release); M4 (sub-domains not yet written); M7 and M8 (gated from Phase 4); M8b (path steps whose direct prerequisite is off the path) |
| Records and identifiers (`tests/records.test.ts`) | C1 (persistent identifiers and entry references: format, sequence, never reused, retirements resolve, every real entry has both, each reference matches its placement); C2 (the ledger has one row per live real entry in framework order, agreeing with the content, and cites only findings in a well-formed register) | |
| Seedability (`tests/preflight.test.ts`; `npm run preflight` after a merge) | Every entry is placed, every cited source has a record with a valid kind, no planned item is already an entry, and a fresh library seeds | |
| Input (`shared/schema.ts`) | E7 (the definition never uses the term or an alias), E8 (aliases distinct from the term), E14 (facet limits), the seven relation types | |
| Library integrity (`server/library.ts`) | R5, R6 on every import and sync | |

The minting gates (A1, C1c, C2) cover published entries. An entry held from release is status draft, with the reason opening its history note ("held: source unread: <source id>"). It is never minted, and A3 (reported) lists every draft on each run (F-191). The closed list `A1_RULING` (F-516) holds entries published on the maintainer's ruling short of A1: A1 skips only those, A3 reports each until a second defining source is read, and no entry is added to it.

M5 is measured by the structure review from `scripts/blind.ts <label> hierarchy`. E15 is gated on the definition's leading noun phrase (the words after its article, up to the first relative pronoun, preposition, or comma): when that phrase is another entry's term or alias, a `kind of` link to it must exist; a genus phrased otherwise is checked by the verifier. R7 is gated on the link's note stating the difference (at least 20 characters); that both entries state it is checked by the verifier. A1 is gated on the flags and the registry's source kinds and authors; whether each `defines` flag is true is checked by the verifier, who opens the cited section. The value score's anchors (`prompts/ENTITIES.md` §1) are checked by the verifier.

## 8. Why these thresholds

| Rule | Threshold | Reason |
|---|---|---|
| M4 | 6 to 10 domains; 3 to 8 sub-domains | The crosswalk clusters into nine areas (`research/FRAMEWORKS.md` §5); v1 has ten (`MODEL.md` §2.3). Below 6 forces distinct, standards-backed areas (quality, metadata, security) together; above 10 the top two tiers stop fitting on one screen. 3 to 8 sub-domains keeps each domain's questions scannable |
| M5 | ≥90% on ≥60 terms; ≤2 misses per domain | With 60 terms the 95% interval around 90% is about 80% to 95%, so 60 is the smallest useful sample. The per-domain cap catches a bad boundary hidden in a good average. Never re-test on the same terms |
| M7 | ≥3 domains; ≤80% sole-core to one role; ≥5 shared per overlap pair | ≥3 is the `VISION.md` §6 commitment. The 80% cap makes "a domain that matches one role" testable. It counts entries whose *only* core role is that role: a 60-term trial (2026-11-25) showed the lead role is naturally core on nearly every entry of its own domain (100% in AB, IP, ST), while sole-core shares stayed at 0% to 67%; the overlap check proves the role lens shows what `MODEL.md` §7 promises |
| Value | ≥10 of 15; distinctness 1 vetoes | 10 is a mean of 2 ("material") across the five criteria. A near-duplicate is E2's job, so it is never traded off |
| E13 | 12 months; 6 for emerging | Standards and textbooks change on multi-year cycles; emerging terms shift meaning quickly |
