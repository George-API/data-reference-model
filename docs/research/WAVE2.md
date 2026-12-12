# Wave 2 plan: 300 to 500 entries

**Where the next 200 entries go, and the rulings to settle first.** This is input to `prompts/ENTITIES.md` §1 (Select), not a decision about any entry: every candidate still passes E1 to E6, A1, and blind placement. The maintainer approves the targets before research starts.

> Drafted 2026-12-01 by the verifier session, for maintainer review. Prerequisite: the 300 entries are green (`npm run preflight` and `npm run check`) and committed.

## 1. Targets per sub-domain

Run `npx tsx scripts/quotas.ts 500 6 12` to recompute after any change to the content, the planned gaps, or `LANDSCAPE.md`.

**Rule.** Lift every sub-domain to a floor of 6 where its candidate supply allows. Then hand out the rest of the 500 one entry at a time, each to the sub-domain with the highest ratio of remaining room to current target. Remaining room is supply-limited and capped. Never exceed 12: M4 allows 15, and the gap is headroom for later waves. *Exception (Release 1.0 review, 2026-12-10):* ML.LP (Learning methods) may hold up to 15, within M4, because it carries the field's anchor concepts (machine learning, deep learning, generative AI, large language model) as well as the learning paradigms; a top-500 list without them fails the curation test. *Supply* counts concepts: each distinct planned term in `shared/framework.ts` once (the term rule is `scripts/planned-term.ts`), plus each priority 1 and 2 candidate in `LANDSCAPE.md` §2 at its proposed home, unless that sub-domain already plans it.

| Sub-domain | Now | Planned | Landscape | Target | Add |
|---|---|---|---|---|---|
| GV.SM Strategy | 6 | 3 | 0 | 9 | 3 |
| GV.DR Decision rights | 3 | 2 | 0 | 5 | 2 |
| GV.OA Ownership | 5 | 1 | 0 | 6 | 1 |
| GV.ET Ethics | 5 | 3 | 0 | 8 | 3 |
| GV.RC Risk and compliance | 5 | 3 | 0 | 8 | 3 |
| GV.RR Records | 6 | 3 | 0 | 9 | 3 |
| SP.CL Security goals | 5 | 3 | 0 | 8 | 3 |
| SP.AC Access control | 7 | 4 | 1 | 11 | 4 |
| SP.CR Cryptography | 5 | 1 | 0 | 6 | 1 |
| SP.DI De-identification | 6 | 3 | 2 | 10 | 4 |
| SP.PR Privacy rights | 6 | 2 | 0 | 8 | 2 |
| MS.MF Metadata schemes | 6 | 3 | 1 | 9 | 3 |
| MS.VO Vocabularies | 9 | 1 | 0 | 9 | 0 |
| MS.CD Catalogues | 5 | 2 | 0 | 7 | 2 |
| MS.LP Lineage | 5 | 0 | 0 | 5 | 0 |
| MS.MR Master data | 5 | 3 | 0 | 8 | 3 |
| MS.CM Content | 4 | 3 | 1 | 8 | 4 |
| DQ.DM Quality dimensions | 9 | 1 | 0 | 9 | 0 |
| DQ.PA Profiling | 5 | 0 | 0 | 5 | 0 |
| DQ.VM Validation | 4 | 4 | 0 | 8 | 4 |
| DQ.CR Cleansing | 5 | 1 | 0 | 6 | 1 |
| DM.CL Conceptual models | 6 | 5 | 0 | 10 | 4 |
| DM.RD Relational design | 8 | 2 | 1 | 10 | 2 |
| DM.AM Analytical models | 6 | 2 | 1 | 9 | 3 |
| DM.NR Non-relational | 5 | 2 | 0 | 7 | 2 |
| DM.SE Schemas and formats | 6 | 4 | 1 | 10 | 4 |
| AS.AP Design trade-offs | 5 | 7 | 0 | 11 | 6 |
| AS.AA Patterns | 5 | 6 | 2 | 11 | 6 |
| AS.DT System types | 4 | 8 | 3 | 11 | 7 |
| AS.SE Storage engines | 4 | 7 | 5 | 11 | 7 |
| AS.TC Transactions | 5 | 7 | 2 | 11 | 6 |
| AS.QP Query processing | 5 | 5 | 7 | 11 | 6 |
| AS.DS Distribution | 4 | 6 | 0 | 9 | 5 |
| AS.OP Database operations | 4 | 5 | 2 | 10 | 6 |
| IP.IC Ingestion | 6 | 5 | 0 | 10 | 4 |
| IP.TR Transformation | 4 | 5 | 0 | 9 | 5 |
| IP.PM Batch and streaming | 7 | 0 | 1 | 8 | 1 |
| IP.PO Orchestration | 3 | 5 | 0 | 8 | 5 |
| IP.DO Pipeline operations | 5 | 6 | 0 | 10 | 5 |
| IP.SS Serving | 4 | 1 | 0 | 5 | 1 |
| AB.AF Problem framing | 5 | 4 | 0 | 8 | 3 |
| AB.ED Exploration | 7 | 3 | 1 | 10 | 3 |
| AB.MS Metrics | 5 | 5 | 0 | 9 | 4 |
| AB.RB Reporting | 7 | 3 | 0 | 9 | 2 |
| AB.VC Visualisation | 5 | 7 | 0 | 11 | 6 |
| ST.PD Probability | 6 | 3 | 0 | 8 | 2 |
| ST.SD Sampling | 6 | 5 | 0 | 10 | 4 |
| ST.EH Inference | 8 | 4 | 0 | 11 | 3 |
| ST.MR Statistical models | 5 | 7 | 0 | 11 | 6 |
| ST.EC Experiments | 4 | 6 | 0 | 9 | 5 |
| ML.LP Learning methods | 5 | 5 | 3 | 11 | 6 |
| ML.PD Pattern discovery | 5 | 2 | 0 | 7 | 2 |
| ML.FR Features | 3 | 9 | 0 | 11 | 8 |
| ML.EV Evaluation | 6 | 5 | 2 | 11 | 5 |
| ML.OP Model operations | 6 | 6 | 2 | 11 | 5 |
| ML.RS Retrieval | 5 | 6 | 0 | 10 | 5 |
| **Total** | **300** | **214** | **38** | **500** | **200** |

**Read the targets as ceilings, not quotas to fill.** Most planned gaps were set aside for want of a second readable defining source, so expect perhaps half to pass A1. Researchers should therefore bring about 1.5 candidates per target slot. A sub-domain that falls short stays short: a weak entry is worse than a gap (`ENTITIES.md`).

**Short on supply.** GV.DR, MS.LP, DQ.PA, and IP.SS cannot reach the floor of 6 with today's candidates. Their researchers start from `CANDIDATES.md` and the frameworks crosswalk, not from the planned list.

**Supply is approximate.** A planned item that names several concepts (for example "instrumental variable, propensity score, difference-in-differences") counts once.

**Not in the targets yet.** These `NEXT.md` modern additions are neither planned nor in LANDSCAPE §2.1 or §2.2: *foundation model*, *high-risk AI system (AI Act, EU)*, *privacy by design*, and *data space*. The others on that list are already planned, or are LANDSCAPE candidates (AI agent, explainability, data masking, synthetic data). Add these four to `PLANNED` at their homes, then rerun the script. Once a LANDSCAPE candidate is added to `PLANNED` (for example under the first finding in §2), the script counts it once, not twice.

## 2. Rulings to settle before research

Proposed as finding rows, in the `docs/records/FINDINGS.md` format, for the lead author to number and append (that file has one writer per run). Source: `ENTITIES 2026-12-01 verify`.

| ID | Date | Source | Ref | Rule | Severity | Finding | Evidence | Action | Status |
|---|---|---|---|---|---|---|---|---|---|
| F-? | 2026-12-01 | ENTITIES 2026-12-01 verify | SP.DI, ML.OP, AS.QP, MS.MF, DQ.VM | Process | note | The scopes of five sub-domains name a concept that is neither an entry nor planned: masking and synthetic data (SP.DI), AI agents (ML.OP), caching (AS.QP), harvesting (MS.MF), data observability (DQ.VM) | `shared/hierarchy.ts` scopes; LANDSCAPE.md L1 | Add data masking, synthetic data, AI agent, cache, and metadata harvesting to `PLANNED`. Treat data observability as an alias of data quality monitoring only if a source shows the same meaning; otherwise mention it in that entry's scope note | open |
| F-? | 2026-12-01 | ENTITIES 2026-12-01 verify | AS.AA, AS.DS | Process | note | Shared-nothing architecture is planned in two sub-domains, AS.AA (Patterns) and AS.DS (Distribution) | `shared/framework.ts` PLANNED; LANDSCAPE.md L2 | Keep it in AS.DS only: its delimiting characteristic is how nodes share resources | open |
| F-? | 2026-12-01 | ENTITIES 2026-12-01 verify | data-catalogue; MS.MF | E8 | note | "Catalogue" names two concepts: the discovery catalogue (the entry) and the technical table catalogue (metastore) that table formats commit through | LANDSCAPE.md L3; both crosswalks | Plan "table catalogue" in MS.MF with a qualified label, and add a reciprocal scope note to data catalogue (E17) | open |
| F-? | 2026-12-01 | ENTITIES 2026-12-01 verify | data-lineage; sharding; AS.SE | E8 | note | Alias traps: Iceberg "row lineage" is change tracking, not data lineage; "horizontal partitioning" is already a sharding synonym, so the table-partitioning candidate cannot take it | LANDSCAPE.md L4; `architecture-systems.ts` sharding aliases | Never alias row lineage to data lineage. Name the candidate "table partitioning", and settle E2 against sharding before admitting it | open |
| F-? | 2026-12-01 | ENTITIES 2026-12-01 verify | data-governance, access-control | M8 | minor | Two foundation entries require a non-foundation entry, so "foundations first" cannot hold on a path: data governance requires policy (organisational), and access control requires authentication | Phase 4 path build (session data-reference-model-81) | Decide per pair: make the prerequisite a foundation too, or change the link to `related to` if understanding does not truly require it | open |

## 3. Run order

1. **Prerequisites:** the 300 are green and committed; the §2 rows are numbered and settled; the maintainer approves §1.
2. **Research.** One agent per domain (10). Input: the targets, the sub-domain's planned gaps, the LANDSCAPE candidates at its homes, the `NEXT.md` additions, and every existing term and alias for E2. Output: a ranked table, not entries, with each defining source opened and its kind, `defines` flag, and section recorded.
3. **Selection.** Run the E2 duplicate check across domains. A fresh blind placer then places every shortlisted term, including the LANDSCAPE §3 contested set. The maintainer approves the shortlist.
4. **Authoring.** Waves of about 50 entries. One author per domain file, writing the file plus a sidecar. After each wave: merge, `npm run preflight`, `npm run check`, `npm run metrics` (M4, M7, and the lifecycle and kind shares), then mint identifiers and the ledger.
5. **Verification.** An independent session runs the gates, one blind placement, a sample of 2 to 3 entries per sub-domain, and every `standard` entry, with each cited section opened.
