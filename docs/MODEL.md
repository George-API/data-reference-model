# Information model

**How knowledge is organised:** the organising principle, tiers, facets, the entry, relations, and identifiers. Every view, path, and entry follows this doc. The hierarchy itself lives in `shared/framework.ts`; this doc gives its rules and reasons.

> **Version 1.0**, the first public release, carrying pre-release drafts 1.0 to 1.2 (§9). Every decision below compares at least two options and cites `research/FRAMEWORKS.md` (cited as **F** plus section, for example F4.2 D1) or says why it departs from it. The hierarchy passed `STANDARD.md` M2 to M7, was signed off by the maintainer on 2026-11-25, and is **frozen as v1**: its codes are permanent (C1), and any change is a model change (C3).

## 1. Principles

1. **One tree, many facets.** A single hierarchy by one principle, with every other way of cutting the field as a facet across it. Never a second tree.
2. **One concept, one entry, one home.** An entry lives where the question it answers lives. Every other link is a relation.
3. **Built on authority.** Categories and definitions trace to the field's standards and bodies of knowledge. Where we depart from them, we say why.
4. **Terminology discipline.** Concepts, terms, and definitions follow ISO 704 and ISO 1087. The concept scheme follows ISO 25964 and SKOS, so the model exports as SKOS (F8).
5. **Stable and versioned.** Identifiers never change meaning; the model has a version, and structural changes bump it.

## 2. The tree

### 2.1 Organising principle: knowledge area

**Decision.** The tree divides by **knowledge area: the aspect of data an idea is primarily about.** Every domain and sub-domain is stated as a question.

| Option | Backed by | Why not chosen |
|---|---|---|
| **Knowledge area** (chosen) | DMBOK and ACM (body of knowledge), ISO standards by subject, EDISON competence groups (F4.3); ISO 1087 3.1.4 "subject field" (F8.5) | Must manage overlap where fields meet; handled by the placement rule below |
| Lifecycle stage | FDE, NIST, CRISP-DM, ISO/IEC 8183 | Every lifecycle model itself treats governance, security, and quality as cutting across stages (FDE "undercurrents", NIST "fabrics"; F4.1). A lifecycle tree would scatter them. Kept as a facet (§3.3) |
| Capability | DCAM, CDMC | Organisation-centric; mixes what with how mature; weak on analysis and ML (F4.3) |
| Discipline or role | SFIA, ESCO, O\*NET | Roles overlap by design and occupational lists lag practice (F2.3). Encodes the role facet as a tree, and places by who uses an idea, which `VISION.md` §5 forbids |

**Placement rule.** An idea lives in the area whose question it primarily answers: never in the discipline that uses it most, never by lifecycle stage. If two homes fit equally, it lives where its **delimiting characteristic** belongs, and links to the other. The delimiting characteristic is the part of the definition that separates the idea from its closest neighbours under the same genus (ISO 1087 3.2.5). For example, a data contract's genus is "agreement" and what separates it is "between a data producer and its consumers", so it lives with ownership and accountability, not with schemas or quality checks. Examples named in a tree question are hints, not rules: the test decides.

**Naming rule.** Domains and sub-domains are named for subjects, not job titles. "Analytics engineering" is a role, not a domain: it has only a vendor-origin source and no occupation in ESCO or O\*NET (F4.2 D7). The same test keeps "big data" (ISO/IEC 20546 says its concepts are mostly not new) and "modern data stack" out of the tree (F4.4).

### 2.2 Tiers

**Decision.** Three fixed tiers. Pressure for a fourth tier means a split, never a new level.

| Tier | Answers | Size |
|---|---|---|
| **Domain** | A broad question about data | 6 to 10 domains |
| **Sub-domain** | A sharper question inside its domain | 3 to 8 per domain; 3 to 15 entries each |
| **Entry** | One concept | — |

Options weighed: four tiers (room for a large field, but harder to recall and more codes to keep stable) and two tiers plus facets (100+ entries per domain, no sharper questions). The crosswalk clusters into nine areas once lifecycle and computing foundations are set aside (F5); v1 has ten after the departures in §2.3. Both fit 6 to 10.

Each domain and sub-domain carries:
- a **question**;
- a **scope**: what it covers, in one sentence;
- a **boundary note**: what it excludes, and which node holds that instead;
- **mappings** to framework categories, each typed `exact`, `close`, `broad`, `narrow`, or `related` (SKOS mapping properties, F8.1).

**Home is membership, not hierarchy.** Domains and sub-domains export as ISO 25964 concept groups, not as broader concepts: Z39.19 forbids hierarchy between a field and the objects in it (F8.2). Generic and partitive hierarchy between entries is a relation (§5), and may be polyhierarchical. That removes the main reason people want two homes.

### 2.3 The domains, and where they depart from the study

**The framework in one view.** Ten domains in three layers, each named for its subject in one or two words, each holding sub-domains named in one to three words (at most 20 characters, tested):

| Layer | Domains |
|---|---|
| **Govern** the data | Governance (GV), Security and privacy (SP), Metadata (MS), Data quality (DQ) |
| **Build** with it | Data modelling (DM), Architecture (AS), Integration (IP) |
| **Use** it | Analytics (AB), Statistics (ST), Machine learning (ML) |

The layers order the domains; they are not a tier and place nothing. Names are short labels for the questions in `shared/hierarchy.ts`, which are what placement follows.

The tree lives in `shared/hierarchy.ts`: 10 domains and 56 sub-domains, each with a question, scope, boundary note, and typed mappings. The study's proposal (F5) was the starting hypothesis; a clean-sheet tree derived blind from 60 terms (no crosswalk) converged on 7 of its domains. Every departure from F5, and why:

| # | F5 proposal | v1 decision | Evidence |
|---|---|---|---|
| T1 | Architecture with modelling; storage systems separate | **Data modelling (DM)** separate; architecture joins storage systems in **Data architecture and systems (AS)** | DMBOK keeps Data Architecture and Data Modeling and Design as separate knowledge areas; SFIA separates DTAN from DBDS; Kimball is a modelling authority. Architecture as system arrangement joins systems in DDIA ch. 1 and 4, NIST NBDRA, CDMC Data & Technical Architecture. The clean sheet made the same split. Data models and their design sit in DM; system categories, internals, and query languages in AS |
| T2 | Statistics inside analytics | **Statistics (ST)** a domain | O\*NET and ESCO statistician occupations, EDISON statistical methods, ISO 3534 vocabulary (F2.6). It serves analytics and ML equally, so housing it in either misplaces half its users; it gives three siblings one cut each: describe (AB), infer (ST), predict (ML). The clean sheet made the same split |
| T3 | Master and reference data under quality | **MS.MR** under metadata and semantics | Its delimiting characteristic is the shared agreed meaning and identity of core entities, which is the MS question; DMBOK gives it its own area and places it beside metadata. Matching (a quality technique) stays in DQ.CR; ISO 8000-100 is mapped as related. The clean sheet made the same choice |
| T4 | Batch and stream processing under storage systems | **IP.PM** under integration and processing | Data at rest (AS) versus data in motion (IP) is the cleaner partition; the clean sheet drew it; FDE treats processing as transformation |
| T5 | Database administration a storage sub-domain | **AS.OP Database operations** | Kept, renamed for the subject not the job (naming rule) |
| T6 | Data mining a sub-domain | **ML.PD Pattern discovery** | Kept, renamed for the subject; ACM DM areas map to it |
| T7 | Quality for analytics and ML a sub-domain | Folded into **DQ.DM** (dimensions) and **ML.FR** (training data) | ISO/IEC 5259 defines quality characteristics for ML data, which are dimensions; a separate node would cut quality by consumer, a second principle |
| T8 | Integration and interoperability a sub-domain | Split: reconciling data is **IP.TR**; encoding and exchange formats are **DM.SE** | DDIA ch. 5 treats encoding and evolution as one subject |
| T9 | Information and records management a candidate domain | **GV.RR** (records and retention) and **MS.CM** (content and unstructured data) | Only DMBOK, SFIA, and EDISON support it (F4.2 D5); records answer a governance question, content description a metadata question |
| T10 | (none) | **ML.RS Retrieval and search** | ACM DM-Information Retrieval had no home; retrieval augmentation is an entry inside it, not a category |

The review of v1 (2026-11-25) rejected a "generative systems" sub-domain as one application family cut by a second criterion, and replaced it with T6 and T10.

**Validation (M5).** Each round gave a fresh subagent only the placement rule, the questions, and the boundary notes (`scripts/blind.ts <label> hierarchy`), with a fresh set of 60 terms it had never seen and an answer key written before it ran. After each round, boundaries were fixed and the next round used new terms.

| Round | Tree | Domain agreement | Sub-domain agreement | Most misses in one domain |
|---|---|---|---|---|
| 1 | 9 + 1 domains, 52 sub-domains | 59/60 (98.3%) | 57/60 (95.0%) | 1 |
| 2 | boundaries tightened | 58/60 (96.7%) | 55/60 (91.7%) | 1 |
| 3 | gaps from round 2 closed | 57/60 (95.0%) | 54/60 (90.0%) | 2 |
| 4 | after the independent review; 10 domains, 56 sub-domains; set seeded with the reviewer's 15 hardest straddlers | 55/60 (91.7%) | 50/60 (83.3%) | 1 |
| 5 | boundary notes from round 4 (current) | 58/60 (96.7%) | 51/60 (85.0%) | 1 |

Placers and authors are the same model family, so agreement may run higher than it would with human placers; the maintainer's sign-off should include a human spot check. Term sets, keys, and placements are kept in `data/pipeline/structure-2026-11-25/` (not committed, so they never reach a future placer).

**Open boundary findings** from round 5, for Phase 5 to settle as entries arrive: decoding controls for generative models (temperature) have no named home beyond `ML.LP`; fault tolerance of running computations (checkpointing, circuit breakers) splits across `IP.PM`, `IP.PO`, and `AS.OP`; attacks on models (poisoning, membership inference) split across `ML.OP`, `ML.FR`, and `SP.DI`; threat categories (insider threat) have no `SP` home; one-way hashing for privacy sits between `SP.CR` and `SP.DI`; generic methods (root cause analysis) are placed where data work uses them.

**Order inside a domain.** A domain's sub-domains may follow the process order its authority uses (FDE for IP, CRISP-DM for AB). That orders siblings; it does not place ideas. Placement is always by question.

## 3. Facets

Each facet divides by **one characteristic** and has an **ordered test** that makes its values mutually exclusive (faceted classification, F8.6).

### 3.1 Kind

**Decision.** `concept`, `technique`, `design`, `practice`. Ask what the idea primarily *is*, and assign the first that fits:

1. **Practice:** an organisational arrangement whose substance is who does what: roles, responsibilities, decision processes, agreements between parties, or a recurring way of working (data stewardship, data contract, DataOps). Not a mechanism that a system enforces.
2. **Technique:** a procedure performed on data or models, named for the operation (change data capture, normalisation, cross-validation, pseudonymisation).
3. **Design:** something built or adopted: a named structure, a system category, an architecture, or an access-control model (star schema, slowly changing dimension, data catalogue, feature store, lakehouse, role-based access control).
4. **Concept:** otherwise: a kind of data, property, measure, principle, or formal guarantee (master data, lineage, ACID, least privilege, differential privacy, k-anonymity).

**Roles held by people are not entries.** Each is explained inside its practice entry and carried there as an alias of type `role`: data owner in *data ownership*; data steward and data custodian in *data stewardship*. The role facet's values are never entries.

Tie-break between design and technique: an idea named for a structure is a design; one named for an operation is a technique. A generic system category (data catalogue, vector database) is a design; a product is never an entry.

The draft's `pattern` and `architecture` overlapped (is a lakehouse a pattern or an architecture?), so they merge into `design`. `Standard` is dropped: a standard is a document, so it is a source and an authority level, not a kind of idea (ISO 1087 3.2.8, F8.5). Revisit if a blind facet test finds `design` above 35% of entries with low agreement; then split it.

### 3.2 Role

**Decision.** Twelve roles. The vocabulary of each is anchored in SFIA 9 skills, which name data skills more cleanly and currently than occupational lists (F2.3). The last two were admitted by the maintainer (2026-11-25) on practice evidence, since no occupational framework names them yet.

| Role | Anchors (F2.3) |
|---|---|
| Data engineer | SFIA DENG |
| Analytics engineer | SFIA DENG + DTAN; dbt practice source (F2.4) |
| Data analyst (includes BI developer) | SFIA DAAN, BINT, VISL; ESCO data analyst; O\*NET BI analysts |
| Data scientist | SFIA DATS; ESCO; O\*NET; EDISON DSP |
| ML engineer | SFIA MLNG; Kreuzberger MLOps roles |
| Data architect | SFIA DTAN, DBDS; O\*NET database architects; ESCO data warehouse designer |
| Database administrator | SFIA DBAD; ESCO; O\*NET |
| Data steward (includes data quality specialist) | EDISON DSP; ESCO data quality specialist; DMBOK |
| Data governance lead (includes CDO) | ESCO chief data officer; SFIA IRMG |
| Information and records manager | SFIA IRMG, RMGT, content management; EDISON curator, librarian, archivist |
| Data product manager | Data mesh "data as a product" (F2.4); DCAM v3 data product themes (F1.2). Practice-backed, maintainer decision |
| Information analyst | EDISON DSP Business Analyst (F2.3); analyses information needs, content, and the meaning of information for the business, where the data analyst analyses data to answer a question. Practice-backed, maintainer decision |

**Test.**
- **Core:** a competent practitioner in the role uses it in ordinary work and would be judged deficient without it. Evidence: the idea falls within the role's anchor skill descriptions above, or the role's profile in DMBOK or EDISON. Without such evidence, the author judges and the verifier checks.
- **Adjacent:** the role meets it regularly and must understand it to work with whoever owns it, but does not own it.

**Limits.** Each entry has 1 to 4 core roles and at most 4 adjacent roles. An idea core to five or more roles takes the single value **foundation** instead of a list: it counts as core for every role, and every role's path may use it. Role is never used for placement.

*Data product manager* and *information analyst* have no occupation in ESCO or O\*NET (F2.3); they were admitted by the maintainer. Revisit them if the M7 overlap checks show either has no distinct lens.

### 3.3 Lifecycle

**Decision.** One characteristic, *the stage of a data asset's life the idea primarily acts on*, with six stages and no catch-all value:

| Stage | Covers | FDE | CDMC / ISO/IEC 8183 | Example |
|---|---|---|---|---|
| **Plan** | Deciding what data is needed, how it is governed, and how it will be structured | (architecture undercurrent) | plan, design | conceptual data model, data governance |
| **Acquire** | Data coming into existence or into the organisation | generation, ingestion | collect, acquire | change data capture |
| **Store** | Data at rest, and how it is kept and protected | storage | store | columnar storage, encryption |
| **Prepare** | Data being cleaned, checked, reshaped, and combined | transformation | prepare, process | ELT, data quality assessment |
| **Use** | Data being analysed, served, shared, or learned from | serving | use, share | dashboard |
| **Retire** | Data being kept for a period, archived, or destroyed | (none) | archive, destroy | legal hold |

Stages are listed in life order; the FDE and CDMC columns are alignments, not equivalences. *Retire* stays as a stage although `GV.RR` is a sub-domain: it is a stage data passes through (CDMC, ISO/IEC 8183), whereas *govern* and *secure* are concerns, not stages.

**Test:** at which stage does the idea primarily operate on data? Assign the one or two stages where it acts, not the moment it is decided: a slowly changing dimension acts when data is prepared and stored, not when the model is drawn. Ideas that exist only as design work (normalisation, conceptual models) take *Plan*. Practices, principles, and guarantees that do not act on data themselves take the stage of the data they chiefly govern or constrain: decision rights and policies take *Plan*, protection of data at rest takes *Store*, quality checks take *Prepare*. There is no "cross-cutting" value: an idea that seems to act everywhere has a primary stage, and finding it is part of placing the idea. Stage names follow FDE's lifecycle (generation, storage, ingestion, transformation, serving) widened with planning and disposal from CDMC's data lifecycle and ISO/IEC 8183 (F3 row 17).

### 3.4 Authority

**Decision.** What backs the entry's adopted definition. The source must *define* the concept, not merely use the term, and the adopted definition must agree with it (it may be reworded to ISO 704 form).
- **standard:** defined in a formal standard (ISO, IEC, national standards bodies, W3C Recommendations, NIST publications, IETF standards-track RFCs, OASIS Standards, OMG specifications, CCSDS Recommended Standards), in binding legislation for the terms it defines (the entry names the jurisdiction, as in "personal data (GDPR, EU)"), or in a recognised body of knowledge (the closed list in F1: DMBOK, DCAM and CDMC, EDISON, ACM), read at a cited edition and section. A third-party page quoting a standard is a secondary source and never carries this level. Government guidance supports a definition but is not itself a standard. Adding a body to the list is a model change;
- **established:** defined consistently in two or more independent published books or peer-reviewed papers (Kimball, Kleppmann, Reis and Housley);
- **emerging:** defined consistently in two or more independent non-vendor sources of any other kind (practitioner articles, talks, standards drafts), with neither of the above (data contract, feature store).

A source *defines* a concept when it gives an explicit definition or glossary entry for it. Sources are *independent* when they share no author and neither takes its definition from the other. Sources define it *consistently* when they agree on its genus and delimiting characteristic, whatever the wording.

**Source kinds.** Every source in the registry records its kind, which decides the levels its definition can back: *standard*, *legislation*, and *body of knowledge* back **standard**; *peer-reviewed paper* and *book* (including scholarly reference works) back **established**; those and *guidance* (public bodies and standards organisations, other than their standards), *preprint*, and *practitioner work* back **emerging**; *vendor work* backs none. A source's kind follows the edition read: an arXiv copy is a preprint even when a refereed version exists, until that version is read. Each citation records whether its section defines the concept (`defines`) and, when the definition is taken from another work, which one (`after`). Gate A1 (`STANDARD.md`) tests the result; the verifier tests the flags.

**Rulings on withdrawn and co-published standards** (1.2, under the maintainer's delegation, for the maintainer to confirm): a *withdrawn* standard that was not superseded, such as FIPS 184 (IDEF1X), still defines its terms and backs **standard**; the entry's watch out states the withdrawal, and a second defining source is added where one exists. A standard published identically by two bodies, such as CCSDS 650.0 and ISO 14721 (OAIS), is read as the formal standard's text and cited as that standard.

Assign the highest level whose test passes. An idea that passes none is not admitted (`STANDARD.md` E4). Age is not a test: a concept earns *established* by its sources, not its years. **Vendor term** is no longer an entry level: `VISION.md` §4 already admits vendor terms only as aliases, so it becomes an alias type (§4).

## 4. The entry

**Decision.** A terminological core in the ISO 10241 layout (F8.5), then a practice block. Each field maps to SKOS for export.

| Field | Rule | Export |
|---|---|---|
| **Preferred term** | The most widely used neutral name, in house spelling (North American: catalog, modeling, authorization; the British form is a `synonym` alias) and lower case unless its defining sources consistently capitalise it (Data Vault); a noun or noun phrase; unique across all labels | `skos:prefLabel` |
| **Aliases** | Each typed `synonym` (including short forms: "lineage"), `abbreviation`, `vendor term`, `role` (§3.1), or `deprecated` (needs a source or a history note), and each with the same meaning as the entry. A label that fits two types takes the first of: deprecated, vendor term, role, abbreviation, synonym. Version names ("Data Vault 2.0") are history or explanation, not aliases. A label shared by two concepts carries a qualifier: "DP (privacy)". A vendor label for a narrower implementation is not an alias; mention it in the example or scope note. No label belongs to two entries | `skos:altLabel` |
| **Variants** | Spelling and hyphenation variants (catalog, modeling, change-data capture): searchable, not shown. Stored as aliases of type `variant` | `skos:hiddenLabel` |
| **Definition** | One sentence: the broader concept (genus) plus what sets this one apart. The genus is the nearest admitted or admissible concept ("metadata repository", not "system"). Never uses the whole term, its aliases, or their inflections (single component words such as "data" are allowed) | `skos:definition` |
| **Scope note** | What the term excludes, where needed. A scope note naming another entry needs a reciprocal note there (Z39.19, F8.2) | `skos:scopeNote` |
| **Explanation** | How it works and why it matters, in a short paragraph | `skos:note` |
| **Use** | When a practitioner reaches for it, and how | local |
| **Example** | One concrete, vendor-neutral case | `skos:example` |
| **Often confused with** | Each near neighbour and the difference; equals the entry's `often confused with` relations | relation |
| **Watch out** | Limits, misuses, contested points; fact, inference, and opinion kept apart | `skos:note` |
| **Facets** | Kind (1), roles (1 to 4 core, or foundation; 0 to 4 adjacent), lifecycle (1 to 2 stages), authority (1) | local |
| **Sources** | At least one at the entry's authority level, each with edition, year, and section | `dcterms:source` |
| **Reviewed** | The date it was last checked against its sources | `dcterms:modified` |
| **History** | Renames, splits, merges, and successor | `skos:historyNote` |

**Consistency rule.** If a definition's genus is itself an entry, a `kind of` relation to it must exist; when the genus entry is admitted later, the link is added then. This keeps definitions and the concept system aligned (ISO 704 concept systems, F8.4).

**Admission, in brief** (`STANDARD.md` §3): an entry is a concept, not a product, person, organisation, dataset, or tutorial (E1); distinct from every other entry (E2); durable or labelled emerging (E3); sourced (E4); placed with facets that pass their tests (E5); and useful to at least one role (E6). A genus is *admissible* when it would pass these gates.

**Sub-types** (SCD type 2, variants of k-anonymity) are sections of their parent's explanation unless they pass every admission gate on their own (`STANDARD.md` E1 to E6, and the value score); then they are entries linked by `kind of`.

The engine's ATLAS body (spot, transfer, card lines) is replaced: those fields serve the transfer of reasoning ideas between fields, not data terminology.

## 5. Relations

**Decision.** Seven types, each with a test and a reciprocal, stored once on side A (the narrower, part, requiring, or implementing entry; either side for symmetric types), aligned to Z39.19 and ISO 25964. Options weighed: SKOS core only (loses generic versus partitive, which Z39.19 calls mutually exclusive) and the engine's ATLAS set (no hierarchy at all; analogy relations suit idea transfer, not terminology).

| Type (reciprocal) | Test | Z39.19 | Export |
|---|---|---|---|
| **kind of** / has kind | Every A is by definition a B; some B are A. A's definition uses B as genus | BTG | `iso-thes:broaderGeneric` |
| **part of** / has part | A is inherently part of B in any context. If A belongs to several wholes that share a genus, link it to that genus (a fact table is part of a dimensional model); if they share none, use `related to` | BTP | `iso-thes:broaderPartitive` |
| **requires** / prerequisite for | A cannot be understood or applied without B. Orders paths | RT subtype | `skos:related` + local |
| **implements** / implemented by | A (a technique, design, or practice) is a way of realising B (a concept, including a principle, or a design) | RT subtype | `skos:related` + local |
| **contrasts with** (symmetric) | Alternative answers to the same question; a practitioner chooses between them | RT subtype | `skos:related` + local |
| **often confused with** (symmetric) | Distinct, but commonly conflated; shown on the card, with the difference in both entries | RT subtype | `skos:related` + local |
| **related to** (symmetric) | Last resort: no type above fits, but one is needed to explain the other. A high share is a finding | RT | `skos:related` |

**Precedence.** Hierarchy (`kind of`, `part of`) excludes any associative type on the same pair. Between the symmetric types, `often confused with` beats `contrasts with`, which beats `related to`. When `part of` fails because the part belongs to several wholes, use `related to`, or omit the link if it explains nothing; `related to` above a fifth of an entry's links is a finding.

Instance relations are not used: individuals (products, vendors, named datasets, named standards) are not entries; a standard appears only as a source. A relation exists only when it helps someone understand or use the entry. Link counts are not a goal.

## 6. Identifiers and versions

**Decision.** Two identifiers. Options weighed: the tree code alone (readable, but every move retires it and churns citations) and an opaque identifier alone (stable, but says nothing about where an idea lives).

- **Persistent identifier:** `DRM-` plus four digits, minted in sequence, never reused, never changed by a rename or a move. Machines cite it (FAIR F1, DCAT persistent IRIs; F8.7, F8.8).
- **Reference code:** derived from the tree, `DD.SS-NN` (domain, sub-domain, two-digit number in order of admission, never reused), exported as `skos:notation`. Permanent and never reused: when an entry moves it gets a new code and the old one redirects. People cite "DRM 1.0, DD.SS-NN".
- **Slugs** are display keys; a rename keeps a redirect.
- **Retirement:** status `withdrawn` or `superseded`, with a successor where one exists; the old identifier stays resolvable.
- **Model version** `major.minor`. Major: a domain or facet added, removed, or redefined, or the entry shape changed. Minor: sub-domains or entries added, moved, or retired, or facet values changed. Content edits do not bump it; the entry's reviewed date tracks them.
- Each release exports as one SKOS concept scheme and DCAT dataset, versioned from this changelog.

## 7. Roles and paths

**Roles do not map 1:1 to domains.** That is the point of the role facet, and it is what the Explorer shows. Entries stay clustered by domain, and a role lens lights up that role's entries across every domain, core strong and adjacent faint. Comparing two roles shows where they creep into each other.

**Named overlaps** (the closed set `STANDARD.md` M7 tests): data engineer and analytics engineer; analytics engineer and data analyst; data analyst and data scientist; data scientist and ML engineer; data engineer and data architect; data engineer and database administrator; data steward and data governance lead; data steward and information and records manager; data analyst and information analyst; data product manager and data governance lead. Foundation entries do not count towards M7, since they count for every role.

**Paths** are ordered routes, one per role, through its core entries, foundations first, ordered by `requires`.

## 8. Decisions for the maintainer

Decided by the maintainer on 2026-11-25:
1. The hierarchy is signed off and frozen as v1.
2. Roles: *data product manager* and *information analyst* are admitted (twelve roles, §3.2).
3. Records and content stay inside governance (`GV.RR`) and metadata (`MS.CM`); there is no information-management domain (§2.3 T9).
4. The switch-over at the freeze, done 2026-11-25:
   - `shared/framework.ts` derives `DOMAINS` and the domain and sub-domain references from `HIERARCHY` (framework version 2); existing libraries re-adopt the tree on their next boot;
   - the entry shape of §4 runs end to end: `shared/vocab.ts` and `shared/schema.ts` (kinds, authority, typed aliases, roles, lifecycle, reviewed, source sections, the seven relation types), and migration 11 in `server/db.ts`, which rebuilds entries and links and maps old values forward;
   - lifecycle replaces the purpose facet in the Library, Explorer (stage lens), Reference (columns), and Knowledge map;
   - the Explorer palette has 10 validated slots (light and dark), and every view, the Help page, and the journeys speak the model's vocabulary.

   One path per role is in (2026-12-01): twelve paths of 12 steps, the engine's limit, in `server/content/paths.ts`, each with its role's id, gated by M8. The Explorer's Path menu lists the roles and draws a route over all of that role's core entries, which stay lit.
   Still to come, by phase: entry references (`GV.SM-01`) as Phase 5 admits entries; the full role lens in the Explorer, with adjacent entries faint and two roles compared (Phase 6).
5. Re-review triggers: DMBOK 3.0 (expected 2027), and the facet-value shares after each wave (if one stage exceeds 40% of lifecycle values, the facet is not differentiating).

## 9. Changelog

The first public release is numbered **1.0** and carries the three pre-release drafts below, numbered 1.0 to 1.2 while the model was drafted. Public versions count up from 1.0 under the rules in §6.

- *1.3 (2026-12-08):* house spelling and language change from British to North American, by maintainer decision. Preferred terms, definitions, and names take North American spelling; each British form stays as a `synonym` alias so search finds both. Identifiers and codes do not change (C1). Existing content is converted in a separate scripted change.
- *1.2 (2026-11-26):* maintainer review and the Wave 1 verification. Authority now rests on recorded evidence: every source records its kind and every citation whether it defines the concept, gated by A1, with rulings on withdrawn and co-published standards (§3.4). The machine-learning domain answers *act* too: AI agents sit in `ML.OP`. Names shortened to one or two words for domains and one to three words (at most 20 characters) for sub-domains, parallel within each domain, with codes, ids, questions, and boundaries unchanged; the domains read as three layers (§2.3). The lifecycle facet loses its catch-all *cross-cutting* value and takes one-word stage labels; the 39 entries that used it now carry their primary stage (§3.3).
- *1.1 (2026-11-25):* the *standard* authority level (§3.4) adds IETF standards-track RFCs, OASIS, OMG, and CCSDS, and binding legislation for the terms it defines, with the jurisdiction named; a third-party quotation of a standard never carries the level. Decided under the maintainer's delegation, prompted by the Phase 5 pilot review and the candidate inventory. Named languages and standards (SQL, GQL, SPARQL) stay individuals, not entries (§5): they appear as examples and aliases of the concept entries.
- *1.0 (2026-11-25):* hypotheses replaced by decisions. Hierarchy proposed in `shared/hierarchy.ts` (10 domains, 56 sub-domains), with ten departures from the study recorded (§2.3), an independent review applied, and five blind-placement rounds passed (§2.3). Signed off and frozen as v1 the same day; twelve roles. Tree by knowledge area; three tiers with a sub-domain limit of 3 to 8; facets kind (concept, technique, design, practice), role (twelve), lifecycle (six stages plus cross-cutting), authority (standard, established, emerging); typed aliases; seven relation types; persistent `DRM-` identifiers alongside tree codes.
- *Draft (Phase 0):* hypotheses only.
