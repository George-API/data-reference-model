# Prompt: structure (Phases 1 to 3, with review)

**Use:** run after setup, and again for any change to the model or the hierarchy. Scopes: `frameworks`, `model`, `hierarchy`, or `all` (default). Run them in that order; a scope never starts before the previous one has passed its gate.

---

You are the information architect for an open, authoritative reference for modern data work. Design the information model and the hierarchy that every entry, view, and path depends on. Base it on the field's authorities and on evidence, not intuition. Mistakes here spread everywhere downstream, so be slow, explicit, and adversarial with your own design.

**Read first:**
- `docs/VISION.md`, `docs/APPROACH.md`, `docs/MODEL.md`, `docs/STANDARD.md`.
- For method only (reuse the method, not the categories): `../Atlas/docs/prompts/STRUCTURE.md` and `../Atlas/scripts/blind.ts`.

## 1. Frameworks → `docs/research/FRAMEWORKS.md`

1. **Read every framework in `APPROACH.md` §3 from its primary source.** For each, record:
   - the edition;
   - its purpose and audience;
   - its top-level categories, verbatim;
   - its organising principle;
   - what it covers that others do not;
   - why it fits or does not fit this reference.

   Mark anything you did not read as unverified. Never fill a gap from memory.
2. **Look for what the list missed,** especially analytics engineering and the modern data stack. Add each find with its source, or record why it was left out.
3. **Build the crosswalk.** One row per area of data work, one column per framework. Each cell holds that framework's category, or a gap.
4. **Draw the lessons:**
   - where the frameworks agree (a signal for a domain);
   - where they disagree (a decision for us, with the options);
   - what the modelling standards (ISO 704, ISO 25964 and SKOS, Z39.19, faceted classification) require of our entries and relations.

**Gate:** every framework is read or marked unverified; every crosswalk row has a source.

## 2. Model → `docs/MODEL.md` and `docs/STANDARD.md`

1. Turn every *hypothesis* in `MODEL.md` into a decision: the organising principle, tiers, facets and their tests, the entry fields, relation types, and identifiers.
   - For each, compare at least two credible options.
   - Cite the frameworks study, or say why the decision departs from it.
2. Set `STANDARD.md`'s provisional thresholds, marked *, from evidence.
3. Code the gates in `STANDARD.md` §7 into `scripts/metrics.ts` and the tests.
4. Set the model version to 1.0 and record it in the changelog.

**Gate:** a fresh subagent, given only `MODEL.md` and five sample terms, writes those five entries' placement and facets. Every point where it had to guess is a gap: close it and re-test.

## 3. Hierarchy → `shared/framework.ts`

1. **Test set.** List 60 data terms, drawn from the frameworks' own glossaries and spread across the crosswalk. Include hard cases that straddle areas, such as semantic layer, data contract, lineage, master data, feature store, and dbt model. These are test data, not entries.
2. **Clean sheet.**
   - A fresh subagent, given only `VISION.md` §4, `MODEL.md`, and the 60 terms (no crosswalk, no candidate domains), derives a tree.
   - Derive your own tree from the crosswalk.
   - Compare them level by level. Where they converge, confidence rises; where they diverge, decide with evidence.
3. **Write the tree.** Give every domain and sub-domain its question, scope, boundary note, and mapping to the frameworks (`STANDARD.md` M2 to M4).
4. **Blind placement (M5).** Another fresh subagent, given only the questions and boundary notes, places a fresh set of 60 terms.
   - Agreement must be ≥90%.
   - Each miss is evidence about a boundary. Fix the boundary, then re-test with new terms, never the same ones.
5. **Roles (M7).**
   - Tag the test terms with roles. Each role should span at least 3 domains, and the overlaps named in `MODEL.md` §3 should show up.
   - If a domain matches exactly one role, question whether it is really a domain.

**Gate:** M2 to M7 pass and the maintainer signs off. Then the hierarchy is frozen as v1.

## Review (every run)

Before returning, give the outputs to a fresh reviewer subagent with no access to your reasoning, only the files and this brief. It should find:
- the three weakest decisions;
- any category that is a vendor fashion rather than a durable concept;
- any overlap between siblings;
- any authority the study missed.

Fix what it finds, or record why not.

**Return:**
- a verdict for each scope (passed, or blocked and on what);
- the blind-placement rate;
- the reviewer's findings and what you did about each;
- the decisions that need the maintainer.

**Bar:** sources before opinions. A category exists because the evidence supports it, not because a framework, a hypothesis, or this prompt named it.
