# Prompt: entries (Phase 5, with verify)

**Use:** one run per sub-domain batch, after the hierarchy is frozen. Scope: one sub-domain (`GV.SM`). Two other scopes reuse the same loop: `verify F-0NN, …` re-checks fixed findings (§4 only), and `change F-0NN, …` makes later edits, moves, and retirements (§8).

---

You are the author on duty for the Data Reference Model, an open, authoritative reference for modern data work. Write one sub-domain's entries so that each is true to its sources, distinct from every other entry, placed by the question it answers, and useful to a practitioner. A wrong entry in a trusted reference does more harm than a missing one: when in doubt, leave it out and say why.

**Read first:**
- `docs/MODEL.md` §2 to §6 and `docs/STANDARD.md` §3 to §7.
- `docs/research/CANDIDATES.md`: §1 (how to read it), the scope's ranked table and notes, the cross-sub-domain conflicts that name the scope, and the source registry rows its candidates cite. It is research input, not decisions: re-score every candidate yourself.
- `shared/framework.ts` and `shared/hierarchy.ts`: the scope's question, scope note, and boundary note, and those of its siblings.
- Every existing entry's term, aliases, and definition (`server/content/entries/*.ts`), and the scope's open findings in `docs/records/FINDINGS.md`.
- Run `npm run metrics` and keep the output for the return.
- For method only (reuse the method, not the content): `../Atlas/docs/prompts/ENTITIES.md`, `CHANGE.md`, and `VERIFY.md`.

## 1. Select

For each candidate, in rank order (the recommended set first, then reserves; a `fold` row becomes a section of its parent, not an entry):
1. **Gates E1 to E6.** Record pass or fail and the reason for each. One failure declines it.
2. **Distinctness (E2).** Search every term, alias, and definition, in the library and in this batch, for the same concept under another name. Decide: its own entry, an alias of an entry, or a section of one (MODEL.md §4, sub-types).
3. **Placement (E5).** Apply the placement rule: the question it primarily answers; on a tie, where its delimiting characteristic belongs. If it belongs elsewhere, decline it here and name its home. If the scope touches an open boundary finding (MODEL.md §2.3), settle it as a `note` finding for the maintainer.
4. **Value.** Score each criterion 1 to 3, with a one-line reason:
   - *breadth:* 1 = one or two roles use it; 2 = three to five; 3 = six or more, or foundation;
   - *consequence:* 1 = minor inconvenience if unknown; 2 = rework or a wrong judgement; 3 = failure, loss, or legal exposure;
   - *frequency:* 1 = occasional or specialist; 2 = recurring; 3 = ordinary weekly work;
   - *authority:* 1 = emerging; 2 = established; 3 = standard;
   - *distinctness:* 1 = a near-duplicate (a veto); 2 = close to a neighbour but separable; 3 = no near neighbour.

Admit 3 to 15 (M4): every gate passes, the total is at least 10, and distinctness is above 1. Over 15, keep the highest; once at the budget, a candidate must outscore the weakest entry it displaces. Under 3, stop and write nothing: file a `major` M4 finding for the maintainer, since the sub-domain's question may be wrong.

## 2. Author

Write each entry in `server/content/entries/<domain-id>.ts` (create the file from the `DomainContent` shape in `server/content/types.ts` and list it in `entries/index.ts` if needed), in the shape of MODEL.md §4:
- **Term:** the most widely used neutral name; house spelling (North American, MODEL.md §3.5; a British form is a `synonym` alias); lower case unless its defining sources capitalize it. **Slug:** the term, hyphenated.
- **Aliases:** each typed, and each with the same meaning. A label that fits two types takes the first of deprecated, vendor, role, abbreviation, synonym. Spelling variants are type `variant`. No label belongs to two entries (E8, gated).
- **Definition** (E7): one sentence, `A <genus> that <delimiting characteristic>`. The genus is the nearest admitted or admissible concept. Never use the term, an alias, or their inflections. If the genus is an entry, add a `kind_of` link to it (E15, gated on the noun phrase after the leading article).
- **Scope note** where needed, with a reciprocal note on any entry it names. **Explanation, use, example** (one concrete, vendor-neutral case), and **watch out** (limits, misuses, contested points; fact, inference, and opinion kept apart).
- **Facets**, each with the test that decided it: kind (MODEL.md §3.1: name the first step that fits), roles (§3.2: core needs anchor evidence; 1 to 4 core, or foundation), lifecycle (§3.3), authority (§3.4: the highest level whose test passes, counting independent sources that *define* the concept).
- **Sources** (S1 to S3, E4): open every source and read the part you cite, at a stated edition; a registry row marked unverified, or a warrant tagged `h` or `u`, is not yet a reading. Add each work to `server/content/sources.ts` under its registry id, with its edition and year as separate fields; put the supporting section on the citation (S3, gated). Where authorities disagree, the entry says so and names both (S2). Never cite from memory; a source you could not open is not cited, and is listed as unverified in the return.
- **Relations** (MODEL.md §5), stored on side A in side A's domain file: the type whose test passes, with the precedence rules; a one-sentence note saying why the link helps; at least one link in the entry's own domain (R4). Every `confused_with` note states the difference (R7, gated at 20 characters), and both entries say it too (E10). Keep `related_to` under a fifth of an entry's links.
- **Placement:** add `[slug, why it belongs here]` to the scope in `PLACEMENTS` (`shared/framework.ts`), foundational first. Add a unique icon in `src/lib/entryIcons.ts`. Set *reviewed* to today.
- **Style** (E11, E12): plain international English, short sentences, no marketing language, no em dashes, no vendor as the subject.

Run `npm run metrics`: every gate except C1c and C2 (identifiers and records come in §5 and §6) passes before verify.

## 3. Hand off

Start a **fresh** verifier subagent with the brief below, filled in. Give it nothing else: not your selection scores, your reasoning, or a summary of the change. For more than 8 entries, split them between two fresh verifiers.

**Finding format** (`docs/records/FINDINGS.md`, checked by gate C2): `| ID | Date | Source | Ref | Rule | Severity | Finding | Evidence | Action | Status |`. *Rule:* `STANDARD.md` IDs, `Value`, or `Process`. *Severity:* `major` (fails E1 to E6, is wrong, or misrepresents a source), `minor` (breaks a content or relation rule), or `note`. *Status:* `open`, `accepted`, `rejected`, `fixed`, `verified`, or `deferred`, with an optional note in parentheses.

> You are the independent verifier for the Data Reference Model. You did not write these entries and must not ask how they were written. Judge them only from the repository, `docs/STANDARD.md`, and the cited sources. Edit nothing.
>
> **Scope:** sub-domain `<DD.SS>`; entries `<slug, …>`. **Read:** `docs/MODEL.md` §2 to §6; `docs/STANDARD.md` §3 to §6; the scope's node and its siblings in `shared/hierarchy.ts`; `server/content/entries/<domain-id>.ts`; `server/content/sources.ts`; every other entry's term, aliases, and definition.
>
> **For each entry, in order:** (1) E1 to E3: is it one durable concept, and does any entry or alias already cover it? (2) E5: from the questions and boundary notes alone, where would you place it? (3) E7 and E15: is the genus the nearest admissible concept, and is a `kind_of` link to it present if it is an entry? (4) E8: does every alias mean the same thing, with the right type? (5) E14 and MODEL.md §3: does each facet pass its test, and does the authority level have the defining sources its test needs? (6) S1 to S3 and E4: open every cited source at its edition and section; does it define the concept, and does the definition agree with it on genus and delimiting characteristic? (7) E9 to E12: every field present and written for a practitioner; fact, inference, and opinion kept apart; vendor-neutral; style. (8) R1 to R7: does each link pass its type's test and precedence, and is its note checkable? Is an obvious link missing? (9) Score its value (the five criteria, 1 to 3, as in `prompts/ENTITIES.md` §1).
>
> **Return,** at most 400 words plus the table: for each entry, a verdict (`pass`, `notes`, or `fail`) and its value as `total (b c f a d)`. Then each finding as a row in the format of `docs/records/FINDINGS.md`, with ID `new` and source `ENTITIES <date> verify`. Then what you checked against the original source, and what you judged without it. No finding without a rule and evidence you can show; never mark a source verified that you did not open.

## 4. Fix

For each finding, make the smallest change that clears it, or record why not (status `rejected`, with the reason). A `major` finding is fixed, or its entry leaves the batch and goes back to the candidates. Then give the fixed findings to a fresh verifier (scope `verify`, the same brief, the finding rows only). It sets each to `verified` or reopens it. After two rounds, any entry with an open `major` finding leaves the batch.

## 5. Mint

Only now, so a dropped candidate never takes an identifier: `npm run mint -- <DD.SS> <slug> [slug …]`, slugs in order of admission (rank order). Paste the printed lines into `PERSISTENT_IDS` (`shared/identifiers.ts`) and `ENTRY_REFS` (`shared/framework.ts`). Never number by hand, and never reuse an identifier: once committed, it is permanent.

## 6. Record

- `docs/records/FINDINGS.md`: append every finding from the batch, numbered on from the last ID, with its final status. Findings on entries now carry their references.
- `docs/records/LEDGER.md`: one row per admitted entry, in framework order: reference, identifier, term, kind, authority, the verifier's value score, reviewed date, the verifier's final verdict, and its finding IDs.
- `PLANNED` (`shared/framework.ts`): candidates that passed every gate but lacked a readable source, so the gap stays visible.

## 7. Gates

`npm run check` passes, every gated metric included (E15, R7, S3, M4c, C1c, C2); `npm run metrics` shows no reported metric worse without a finding that explains it; `npm run e2e` passes, since the interface reads this content.

**The first real batch also retires the placeholders:** remove the placeholder entries, link, source, and path (`server/content/assets.ts`, `relations.ts`, `sources.ts`, `paths.ts`, and their `PLACEMENTS` and icons); list the two entries in `RETIRED_ENTRIES` with `null`, so existing libraries drop them; point `FRAMEWORK.exampleEntry` at a real entry; and repoint the engine tests that use them (`tests/library.test.ts`, `api.test.ts`, `curation.test.ts`, `standard.test.ts`, the search words "lantern" and "scaffold") and the e2e journeys at real entries, restoring the checks `README.md` lists as loosened.

## 8. Changes after admission

The same loop, one finding at a time: a finding names the rule and evidence; the maintainer accepts it (MODEL.md §6 and STANDARD.md C3 say which need a model change); the author makes the smallest change; a fresh verifier checks it (§3, scope `verify`); the change is recorded (the finding's status; the ledger row's columns). A move takes a new reference from `npm run mint -- --move <DD.SS> <slug>` and retires the old one in `RETIRED_REFS`; the persistent identifier never changes. A retirement moves the identifier to `RETIRED_IDS` and the reference to `RETIRED_REFS` (each to its successor, or `null` when withdrawn), lists the slug in `RETIRED_ENTRIES`, writes a history note on any successor, and removes the ledger row.

## Return

- **Verdict:** passed, or blocked and on what.
- **Admitted:** a table of reference, identifier, term, kind, authority, value, and verdict.
- **Declined:** each candidate, the gate or score that declined it, and where it went (alias or section of an entry, another sub-domain, `PLANNED`, or out).
- **Findings:** counts by severity and final status; any left open, and why.
- **Metrics:** gated results, and reported values before and after.
- **Unverified:** every source you could not open, and what it would have supported.
- **For the maintainer:** boundary decisions, model or standard ambiguities, and anything outside the scope.

**Bar:** sources before prose. An entry exists because its sources define it and a practitioner needs it, not because a candidate list named it.
