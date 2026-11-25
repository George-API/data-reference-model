# Approach

**How we build and maintain it:** the reuse decision, the build order and its gates, who decides, and how every change flows. Process lives in `prompts/`; this doc says what the process must achieve.

## 1. Engine: reuse ATLAS

We build on the ATLAS engine (`../Atlas`), copied from a snapshot. It is not a fork or a shared package.

| Option | For | Against |
|---|---|---|
| Fork with history | Fastest; git merges engine fixes | Brings 300 intelligence entries and unrelated history |
| Shared engine package | Fixes flow both ways | Guesses the common seams before this model exists; couples two products' releases |
| **Snapshot copy** (chosen) | Clean repo; proven engine; ATLAS stays a live reference | Engine fixes are ported by hand |

- `README.md` records the ATLAS snapshot commit, so later fixes can be diffed.
- How to reuse it, and the seams to replace: `../Atlas/docs/product/REUSE.md`.
- The engine docs come with the copy: `docs/ARCHITECTURE.md` and `docs/DESIGN.md`. The design stays as it is: calm, monochrome, read-only, and every visual item earns its place.

## 2. Build order

The information model drives every later decision, so it is finished and frozen before any entry is written. Each phase must pass its gate before the next begins.

| # | Phase | Output | Gate |
|---|---|---|---|
| 0 | **Set up** | Engine running on placeholder content | `npm run check` and `npm run e2e` pass |
| 1 | **Frameworks study** | `docs/research/FRAMEWORKS.md`: the field's authorities and a side-by-side map of their categories (§3) | Every framework read from its primary source, or marked unverified |
| 2 | **Information model** | `MODEL.md` decided; `STANDARD.md`'s thresholds set; gates coded | Every choice cites the study, or says why it departs from it |
| 3 | **Hierarchy** | Domains and sub-domains in `shared/framework.ts` | Blind placement ≥90% on a fresh test set; the maintainer signs off; frozen v1 |
| 4 | **Roles and paths** | The roles facet; one path per role | `STANDARD.md` M7 and M8 |
| 5 | **Entries** | Written one sub-domain at a time | Each batch passes the standard and an independent verify |
| 6 | **Interface** | Library, Reference, Explorer (role lens), Paths | Check, e2e, the shift audit, and screenshots in light and dark |

## 3. Learn from existing frameworks first

Before designing anything of our own, study what the field already agrees on. Confirm current editions.

- **Bodies of knowledge:** DAMA-DMBOK, EDM Council DCAM and CDMC, the EDISON Data Science Framework, and the ACM data science curriculum competencies.
- **Standards:** ISO/IEC 11179 (metadata registries), ISO 8000 and ISO/IEC 25012 (data quality), ISO/IEC 38505 (governance of data), ISO/IEC 20546 (big data vocabulary), and the NIST Big Data Interoperability Framework.
- **Modelling and terminology:** ISO 704 and ISO 1087 (concepts, definitions, terms), ISO 25964 and W3C SKOS (concept schemes), ANSI/NISO Z39.19 (controlled vocabularies), faceted classification, DCAT, and FAIR.
- **Roles and skills:** SFIA, ESCO, O*NET, and the role profiles in EDISON and DAMA.
- Plus whatever the study finds missing, especially for analytics engineering and the modern data stack.

## 4. Who decides, and how change flows

| Role | Does | Never |
|---|---|---|
| **Maintainer** | Accepts changes to the model, admissions, retirements, and releases | Skips the gates |
| **Author** | Makes the smallest change that clears a finding, and leaves a trace | Verifies their own work |
| **Verifier** | An independent check against `STANDARD.md`, with no access to the author's reasoning | Edits content |

Every change follows the same loop:
1. A **finding** names the rule broken and the evidence.
2. The maintainer **accepts** it; routine fixes covered by standing acceptance skip this step.
3. The author makes the **change**.
4. The verifier **checks** it.
5. The change is **recorded**.

Changes to the model (domains, facets, the entry shape) need the maintainer and a version bump. Records live in `docs/records/`: findings, and a ledger with one row per entry. Create them when Phase 5 starts.

## 5. Working rules

- **Read ATLAS before inventing.** Reuse its patterns, prompts, and gates; port engine fixes deliberately.
- **Evidence before opinion.** Every claim about the field names its source. Unverified is labelled unverified.
- **Gates are code.** Anything in `STANDARD.md` that can be tested is a test or a metric (`npm run metrics`), not a reminder.
- **Independent checks.** Fresh subagents for clean-sheet designs, blind placement, and verification.
- **No entries before the hierarchy is frozen.** Term lists before then are test data only.
- **Few docs.** These four, the engine docs, and `prompts/`. A new doc needs a job none of these can do.

## 6. Docs and prompts

| File | Answers |
|---|---|
| `VISION.md` | Why, for whom, what is in scope, what we commit to |
| `APPROACH.md` | How we build and change it |
| `MODEL.md` | How knowledge is organised: tiers, facets, entries, relations, identifiers |
| `STANDARD.md` | The testable quality bar for the model and every entry |
| `research/FRAMEWORKS.md` | The evidence the model is built on (Phase 1 output) |
| `prompts/SETUP.md` | Phase 0 |
| `prompts/STRUCTURE.md` | Phases 1 to 3, with review; rerun on any model change |
| `prompts/ENTITIES.md` | Phase 5: one sub-domain batch of entries, with independent verify; later changes to entries |

Phase 5 adds one prompt, for entries (adapt `../Atlas/docs/prompts/ENTITIES.md`, `CHANGE.md`, and `VERIFY.md` into one).
