# Landscape crosswalk

**What the modern data landscape implies for the model.** We mapped today's enterprise platforms, open-source tools, and open formats to the concepts they implement, then checked each concept against the tree. Products, projects, and formats are individuals, never entries (`MODEL.md` §3.1, §5; `STANDARD.md` E1, E11). They show up here only as evidence of which concepts practitioners meet. This file is a candidate source for the next entry wave (`APPROACH.md` §2, Phase 5); it admits nothing.

> **Snapshot 2026-12-01**, against model 1.2 and the 300-entry tree. Rerun at each release: tools churn, and the rerun is how new concepts surface.

**Method.** Two independent research agents each received the tree (questions, scopes, boundaries, entries, planned items) and `MODEL.md` §2.1, §3.1, §3.4, and §5:
- one mapped the enterprise platforms: Databricks, Azure and Fabric, AWS, Google Cloud, Snowflake, Oracle, SAP, Palantir, and the common catalogue, BI, observability, and vector vendors (154 services);
- the other mapped open formats and open-source tools: Parquet, ORC, Avro, Arrow, Iceberg, Delta, Hudi, DuckLake, Lance, OpenLineage, Substrait, ADBC, Spark, Flink, Kafka, Trino, DuckDB, ClickHouse, pgvector, Polars, Airflow, Dagster, dbt, GX, Soda, open catalogues, MLflow, Feast, and Ray (343 tool-to-concept rows).

They checked current product names and status by web search. The open-source agent says some smaller tool facts came from memory, and it labels those *(unverified)*. The lead merged their gap lists, removed duplicates, and checked the claims about scopes and planned items against `shared/hierarchy.ts` and `shared/framework.ts`. An independent reviewer then checked this file against the evidence and the code (2026-12-01), and its findings are applied.

**Evidence files** (raw, unedited agent output): `landscape/enterprise-2026-12.md` and `landscape/opensource-2026-12.md`. Each holds a full crosswalk table, a gap table with source leads, candidate aliases, and boundary problems.

**Verification status.** The agents opened the defining passage for some sources: 15 in the enterprise file and about 20 in the open-source file, each marked "opened". Every other source is a lead, marked unverified. No candidate below has the evidence for A1 yet: each goes through the normal entry pipeline (research, blind placement, authoring, independent verification).

## 1. Findings for the model now

These need no new entries, only a ruling or a fix:

| # | Finding | Evidence | Action |
|---|---|---|---|
| L1 | Six concepts are named in a sub-domain's scope but are neither entries nor planned: **data masking** and **synthetic data** (SP.DI), **AI agents** (ML.OP), **caching** (AS.QP), **metadata harvesting** (MS.MF), and **data observability** (DQ.VM) | Scopes in `shared/hierarchy.ts` | Add the first five to `PLANNED`. Data observability is vendor-coined (Monte Carlo, 2019), and vendor usage also covers pipeline health, so it may be broader than *data quality monitoring*. Make it an alias only if a source shows the two are the same; otherwise mention it in that entry's scope note |
| L2 | *Shared-nothing architecture* is planned in both AS.AA (Patterns) and AS.DS (Distribution) | `shared/framework.ts` PLANNED | Keep it in one place. Its delimiting characteristic is how nodes share resources, a distribution question, so AS.DS |
| L3 | "Catalogue" is a homonym. Vendors merge the technical table catalogue (metastore, Iceberg REST catalogue, the atomic commit point for a table format) with the discovery catalogue that the *data catalogue* entry covers | Both agents | Plan **table catalogue** with a qualified label in MS.MF, and give *data catalogue* a reciprocal scope note (E17) |
| L4 | Label traps for the alias work: Iceberg "row lineage" is change tracking, not *data lineage*; "horizontal partitioning" is already a synonym on the *sharding* entry, so a table-partitioning candidate cannot also use it (E8); dbt "model", GX "checkpoint", and ClickHouse "materialised view" are false friends | Open-source crosswalk §3 to §4; `architecture-systems.ts` (sharding aliases) | Never alias these to the look-alike entry. Tokenisation is already qualified in PLANNED ("tokenisation (data protection)" and "tokenisation (text)"); keep those labels |
| L5 | Vendor names for concepts that already exist or are planned (§4) are aliases, not entries | Both crosswalks §3 | Add them as `vendor term` aliases when each entry is written |

## 2. New candidates

Merged and de-duplicated: **49 candidates**. **Both** means both agents found it independently, which is the strongest coverage signal. Homes are the agents' proposals under the placement rule. Homes marked \* are contested (§3) and are settled by blind placement, never by the author. **In NEXT** means it is already on the modern-additions list in `data/pipeline/NEXT.md`.

### 2.1 Priority 1: found by both agents, or in wide enterprise use (19)

| Concept | Home | Kind | Signal | Best source lead (opened, if any) |
|---|---|---|---|---|
| fine-grained access control (row- and column-level security) | SP.AC | design | Both | Rizvi et al., SIGMOD 2004 |
| data masking (static, dynamic) | SP.DI | technique | Both; L1; In NEXT | NIST SP 800-188 §5.2.3 (opened: describes the tools but does not define the term); ISO/IEC 20889 |
| AI agent | ML.OP | design | Both; L1; In NEXT | ISO/IEC 22989 (unverified; clause number from a secondary source); Russell and Norvig ch. 2 |
| prompt engineering | ML.LP | technique | Both | Liu et al., ACM CSUR 2023 (abstract opened, preprint) |
| experiment tracking (ML metadata store) | ML.OP\* | technique | Both | Kreuzberger et al. §C7 (opened, preprint); Vartak et al. 2016 |
| hyperparameter optimisation (AutoML as a section or sibling) | ML.EV\* | technique | Both | Bergstra and Bengio 2012; He et al. 2021 (abstract opened) |
| data skipping (zone maps, min/max statistics) | AS.SE\* | technique | Both | Armbrust et al., PVLDB 2020 (opened, usage); Moerkotte 1998 |
| separation of storage and compute | AS.AA\* | design | Both | Jain et al., CIDR 2023 §7 (opened, usage); Vuppalapati et al., NSDI 2020 |
| MapReduce / distributed processing model (shuffle as a section) | IP.PM | design | Both | Dean and Ghemawat, OSDI 2004 (opened) |
| vectorised query execution | AS.QP | technique | Both | Boncz et al., CIDR 2005 (opened) |
| optimistic concurrency control | AS.TC | technique | Both | Jain et al., CIDR 2023 §3 (opened); Kung and Robinson 1981 |
| hybrid transactional/analytical processing (HTAP) | AS.DT\* | design | Both | Özcan et al. 2017; Zhang et al. TKDE 2024 |
| approximate query processing (sketches) | AS.QP | technique | Both | Cormode et al. 2012; Chaudhuri et al. 2017 |
| storage tiering (hierarchical storage management) | AS.OP\* | technique | Both | SNIA Dictionary (opened) |
| time travel / system-versioned table | DM.AM\* | design | Both, but split: entry or fold into *bitemporal table* | Kulkarni and Michels 2012 (opened); Armbrust et al. 2020 §4.1 (opened) |
| table catalogue | MS.MF\* | design | Both, but split: entry or fold into *technical metadata*; L3 | ISO/IEC 9075-11; Silberschatz et al. |
| table partitioning (within one store) and partition pruning | AS.SE\* | technique | Open source; very wide use. Not "horizontal partitioning", which is a synonym on *sharding* (L4); E2 against sharding decides first | Özsu and Valduriez 4th ed.; Iceberg spec (opened) |
| dataframe | AS.QP\* | design | Open source; very wide use | Petersohn et al., PVLDB 2020 (abstract opened) |
| geospatial data and spatial index | DM.SE\* | concept | Both | ISO 19125-1 / OGC Simple Features; Guttman, SIGMOD 1984 |

### 2.2 Priority 2 (19)

| Concept | Home | Kind | Signal | Best source lead |
|---|---|---|---|---|
| merge-on-read versus copy-on-write | AS.SE | technique | Open source | Jain et al., CIDR 2023 §3 (opened) |
| compaction | AS.SE | technique | Open source (enterprise: fold into *table format*) | O'Neil et al. 1996; DDIA ch. 3 |
| multidimensional clustering (Z-order, space-filling curves) | AS.SE | technique | Open source | Armbrust et al. 2020 §4.4 (opened) |
| predicate pushdown | AS.QP\* | technique | Open source (or fold into *query optimisation*) | Garcia-Molina et al. §16.2 |
| cache (query result, data) | AS.QP | design | Enterprise; L1 | Dar et al., VLDB 1996 |
| view (stored query) | AS.QP | design | Open source (sibling of *materialised view*) | ISO/IEC 9075-2 |
| consistency model | AS.TC | concept | Enterprise | Viotti and Vukolić 2016 (opened, preprint) |
| surrogate key | DM.RD\* | concept | Open source | Codd 1979; Kimball and Ross ch. 3; DMBOK2 ch. 5 |
| explainability (AI) | ML.EV | concept | Enterprise; In NEXT. The *transparency (AI)* scope note already places it in ML.EV | NIST IR 8312 (opened); ISO/IEC 22989 |
| general-purpose AI model (AI Act, EU) | ML.LP | concept | Enterprise. Not the same concept as *foundation model* (In NEXT, a separate candidate): the legal and the research senses differ | Regulation (EU) 2024/1689 Art. 3(63) (opened) |
| synthetic data | SP.DI\* | concept | Enterprise; In NEXT | NIST SP 800-188 §4.4 (opened) |
| computational notebook | AB.ED\* | design | Enterprise | Rule et al., CHI 2018; Kluyver et al. 2016 |
| natural-language interface to databases (text-to-SQL) | AS.QP\* | technique | Enterprise | Androutsopoulos et al. 1995 (abstract opened) |
| observability (traces, metrics, logs) | AS.OP\* | concept | Open source | Majors et al. 2022 (vendor-affiliated authors) |
| event-driven architecture | AS.AA\* | design | Enterprise | Hohpe and Woolf 2003 |
| information extraction (from documents) | MS.CM\* | technique | Enterprise | Sarawagi 2008; Jurafsky and Martin ch. 21 |
| distributed training | ML.LP\* | technique | Open source | Ben-Nun and Hoefler, CSUR 2019 |
| embedded (in-process) database | AS.DT | design | Open source | Raasveldt and Mühleisen, SIGMOD 2019, CIDR 2020 |
| in-memory database | AS.DT | design | Enterprise | Garcia-Molina and Salem 1992; Faerber et al. 2017 |

### 2.3 Priority 3: niche, weakly sourced, or possibly out of scope (11)

| Concept | Home | Note |
|---|---|---|
| stream-table duality / continuous query | IP.PM | Sax et al. 2018; Arasu et al. 2006 |
| complex event processing | IP.PM | Luckham 2002; Cugola and Margara 2012 |
| call-level database interface (ODBC, JDBC, ADBC) | AS.QP\* | ISO/IEC 9075-3 SQL/CLI |
| format-preserving encryption | SP.CR | NIST SP 800-38G (landing page opened). Possibly a section of *encryption* |
| WORM (immutable) storage | GV.RR\* | SEC 17a-4(f); SNIA |
| electronic discovery | GV.RR\* | Sedona Conference glossary |
| metadata harvesting | MS.MF | OAI-PMH. Named in the MS.MF scope (L1), so plan it even if it stays low priority |
| query expansion and rewriting | ML.RS | Manning et al. ch. 9 |
| FinOps | AS.OP\* | Only one independent non-vendor source so far; may fail E4 |
| reverse ETL | IP.SS | Close to vendor-only (Census, Hightouch); likely an alias at most |
| serverless computing | AS.AP\* | E6 and scope risk; may fold into *elasticity* |

Low-value leads, recorded in the evidence files and not carried forward unless a domain researcher makes the case: query compilation, distributed dataflow engine, composable data system, actor model, learned sparse retrieval, knowledge distillation, API gateway, digital twin.

## 3. Contested homes, for blind placement

Each of these goes into the blind-placement set (`scripts/blind.ts`) with its definition. The author does not settle them.

| Concept | Homes in contention | Why it is hard |
|---|---|---|
| time travel / system-versioned table | DM.AM, AS.TC | Temporal modelling versus snapshot reads; needs the genus "temporal table" |
| table partitioning | AS.SE, AS.DS | DDIA uses "partitioning" for sharding, and "horizontal partitioning" is already a *sharding* synonym (L4); it needs a scope note either way |
| data skipping, predicate pushdown | AS.SE, AS.QP | One mechanism split between storage layout and the optimiser |
| dataframe | AS.QP, DM | It is a data model and an algebra; no DM sub-domain fits cleanly |
| table catalogue | MS.MF, MS.CD, AS.SE | L3 |
| observability | AS.OP, IP.DO, ML.OP, DQ.VM | Each sub-domain holds one slice of monitoring |
| experiment tracking; hyperparameter optimisation; distributed training | ML.OP, ML.EV, ML.LP, IP.PM | The lifecycle stage pulls these towards placing by stage, which `MODEL.md` §2.1 forbids |
| separation of storage and compute; event-driven architecture; HTAP | AS.AA, AS.DS, AS.DT, IP.IC | Architecture style versus system category |
| text-to-SQL | AS.QP, AB.RB, ML | Interface, analytics use, or ML technique |
| synthetic data | SP.DI or ML.FR | Privacy versus training data (the SP.DI scope names it) |
| storage tiering, WORM, eDiscovery, FinOps | AS.OP, GV.RR, GV.RC, SP.CL, GV.SM | Operations versus retention versus cost |
| surrogate key; geospatial data and spatial index | DM.RD or DM.AM; DM.SE, DM.NR, or AS.SE | Modelling sub-domain boundaries; the spatial index is a storage structure, the data type a modelling one, so they may split |

## 4. Folds and aliases

**Folds.** About 50 gap rows are sections, sub-types, or aliases of existing or planned entries. They go to that entry's author as content, not as new entries. The main ones:
- **into *table format* (planned):** compaction (enterprise view), table clone;
- **into *data versioning*:** table branching and tagging;
- **into *change data capture*:** change feed, row tracking;
- **into *column-oriented storage*:** row-oriented storage, Arrow's in-memory format;
- **into *columnar file format* (planned):** nested encoding (Dremel shredding);
- **into *data compression*:** lightweight encodings;
- **into *vector index* and *nearest-neighbour search*:** HNSW, IVF, and quantisation;
- **into *shared-nothing architecture*:** massively parallel processing (MPP);
- **into *AI agent*:** tool use and MCP;
- **into *retrieval-augmented generation*:** GraphRAG;
- **into *model serving*:** in-database ML, AI functions in SQL, batch inference;
- **into *data mesh*:** data domain;
- **into *data classification (security)*:** sensitive data discovery;
- **into *key management*:** customer-managed keys;
- **into *online analytical processing*:** OLAP storage modes;
- **into *data lineage*:** column-level lineage.

Full list: §2b of the enterprise file; FOLD rows of the open-source file.

**Vendor-term aliases.** Only exact equivalents qualify (`MODEL.md` §4: same meaning, one label per entry; a vendor label for a narrower implementation is not an alias):

| Vendor or project term | Neutral concept | Status |
|---|---|---|
| medallion architecture | layered data architecture (planned) | Alias; the planned note already calls it a vendor alias |
| data observability | data quality monitoring | Alias only if a source shows the same meaning (L1); otherwise a scope-note mention |

**Mention in an example or scope note, never an alias** (narrower implementations, capabilities, or labels with no single target):
- hidden partitioning (table partitioning);
- liquid clustering (multidimensional clustering);
- change data feed (change data capture);
- function calling (a capability inside *AI agent*, not the concept);
- software-defined asset (a unit in one orchestrator, not *workflow orchestration*);
- zero-ETL (maps to different concepts by vendor).

**Vendor-only, no neutral target yet** (mention at most): data fabric, data security posture management, active metadata, customer data platform, credential vending, data inlining, table-format metadata translation.

## 5. How this feeds the next wave

1. **L1 to L4** are small rulings and fixes. They can go through the change loop (`APPROACH.md` §4) now.
2. **The 49 candidates** join the domain researchers' pools beside the 216 planned items and the `NEXT.md` modern list (Phase B of the 500-entry plan), with priority 1 first. Each candidate still needs its defining sources opened and A1 met before it reaches an author.
3. **§3** becomes part of the blind-placement set.
4. **Fit check:** placing every priority 1 and 2 candidate adds 38 entries. AS.QP takes the most (7, rising from 5 to 12) and AS.SE the next most (5, rising from 4 to 9). Both stay under the M4 cap of 15, so no change to the model is needed.
