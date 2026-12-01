# Open-source tools and open formats → DRM concepts (crosswalk, 2026-12-01)

Tools and formats are never entries (MODEL.md §3.1, §5). This file asks only which concepts they implement and whether the model covers each one.

**Method.** Each tool or format was split into neutral concepts and placed by the placement rule (MODEL.md §2.1). Status was matched against `tree.md` (snapshot 2026-12-01): **ENTRY** (an admitted entry), **PLANNED** (in the planned list), **GAP** (neither). A GAP that is really a sub-type, alias or section of an existing or planned entry is flagged **FOLD → x**. **VENDOR-ONLY** means only a vendor or project defines it, so it can only become an alias or a mention.

**What was checked live (2026-12-01).**
- Iceberg spec: format versions v1 to v3, plus v4 still in development. v3 adds deletion vectors, row lineage, the variant, geometry and geography types, default values and nanosecond timestamps.
- Delta PROTOCOL.md table features.
- Hudi overview.
- Lance: file format, table format and catalogue spec.
- DuckLake 1.0 (released 2026-04-13; SQL database as catalogue, deletion vectors, data inlining).
- OpenLineage object model (v1.55).
- Substrait and ADBC home pages.
- pgvector 0.8.7: HNSW and IVFFlat indexes, quantisation, iterative filtered scans, RRF hybrid search.
- Kafka share groups: preview in 4.1, production-ready in 4.2.
- Apache Polaris: top-level project since 2026-02, Iceberg REST catalogue.
- Unity Catalog OSS: LF AI & Data sandbox, Iceberg REST, ABAC beta.
- Airflow 3 assets and DAG versioning.
- dbt: MetricFlow is Apache-2.0; Fusion's licensing is reported inconsistently.
- OSI, renamed Apache Ossie (incubating) on 2026-07-10.
- MLflow 3: LoggedModel, prompt registry, tracing.
- Feast 2026 posts.
- Data observability: no peer-reviewed definition found.

Other tool facts come from memory and are labelled *(unverified)* where they matter.

**Source labels.** *opened* = I read the defining passage in this session. *unverified* = the lead is known but was not read. A project's own spec counts as practitioner work and backs at most *emerging*. Vendor work backs nothing.

---

## 1. Crosswalk: tool or format → concepts

G-numbers point to the GAP table in §2.

| Tool/format | Concept | Home | Status |
|---|---|---|---|
| **Apache Parquet** | columnar file format | AS.SE | PLANNED |
| Parquet | column-oriented storage | AS.SE | ENTRY |
| Parquet | nested-data shredding (repetition and definition levels, after Dremel) | AS.SE | GAP G24 (FOLD → columnar file format) |
| Parquet | encodings (dictionary, RLE, delta, bit-packing) and page compression | AS.SE | GAP G25 (FOLD → data compression) |
| Parquet | min/max statistics, page index (data skipping) | AS.SE | GAP G4 |
| Parquet | Bloom filter | AS.SE | PLANNED |
| Parquet | modular encryption | SP.CR | ENTRY (encryption) |
| Parquet | variant type and shredding | DM.SE | GAP G57 (FOLD → semi-structured data) |
| Parquet | geospatial logical types | DM.SE | GAP G56 |
| Parquet | schema (embedded in the file footer) | DM.SE | ENTRY |
| **Apache ORC** | columnar file format (stripes) | AS.SE | PLANNED |
| ORC | lightweight indexes, column statistics | AS.SE | GAP G4 |
| ORC | Bloom filter | AS.SE | PLANNED |
| ORC | data compression | AS.SE | PLANNED |
| ORC | ACID tables over files (Hive ACID: base and delta files) | AS.SE | GAP G3 (merge-on-read) |
| ORC | encryption (column-level) | SP.CR | ENTRY |
| **Apache Avro** | serialisation format (binary, row-oriented) | DM.SE | PLANNED |
| Avro | schema evolution (resolving the writer's and reader's schemas) | DM.SE | ENTRY |
| Avro | schema compatibility (backward, forward, full) | DM.SE | PLANNED |
| Avro | schema registry (deployed alongside Avro and Protobuf) | DM.SE | GAP G21 (FOLD → schema compatibility) |
| Avro | row-oriented container file | AS.SE | GAP G22 (FOLD → column-oriented storage) |
| **Apache Arrow** | in-memory columnar format | AS.SE | GAP G23 (FOLD → column-oriented storage) |
| Arrow | zero-copy data interchange | AS.SE | GAP G23 (FOLD) |
| Arrow | IPC/stream serialisation | DM.SE | PLANNED (serialisation format) |
| Arrow | compute kernels (vectorised) | AS.QP | GAP G8 |
| Arrow | Flight / Flight SQL (columnar data transport and query protocol) | AS.QP | GAP G26 |
| Arrow | dictionary encoding | AS.SE | GAP G25 (FOLD) |
| **Apache Iceberg** | table format | AS.SE | PLANNED |
| Iceberg | snapshot isolation | AS.TC | PLANNED |
| Iceberg | serializability (optional validation) | AS.TC | PLANNED |
| Iceberg | optimistic concurrency control (atomic metadata swap) | AS.TC | GAP G1 |
| Iceberg | time travel (query as of snapshot) | DM.AM / AS.TC | GAP G2 |
| Iceberg | hidden partitioning (partition transforms) | AS.SE | GAP G5 (VENDOR term, a section of horizontal partitioning) |
| Iceberg | partition evolution | AS.SE | GAP G5 (FOLD) |
| Iceberg | schema evolution by field ID | DM.SE | ENTRY |
| Iceberg | delete files and deletion vectors (v2, v3) | AS.SE | GAP G3 (FOLD → merge-on-read) |
| Iceberg | row lineage (v3) | IP.IC | GAP G63 (FOLD → change data capture) |
| Iceberg | branches and tags | IP.DO | GAP G64 (FOLD → data versioning) |
| Iceberg | write-audit-publish (on branches) | DQ.VM | PLANNED |
| Iceberg | manifests and metadata tree (metadata-based file listing) | AS.SE | GAP (FOLD → table format) |
| Iceberg | REST catalogue protocol (table catalogue) | MS.MF | GAP G41 |
| Iceberg | table maintenance (expire snapshots, rewrite data files, remove orphans) | AS.SE | GAP G7 (compaction) |
| Iceberg | column metrics in manifests (data skipping) | AS.SE | GAP G4 |
| Iceberg | sort order | AS.SE | GAP G6 |
| Iceberg | variant, geometry and geography types (v3) | DM.SE | GAP G57 / G56 |
| Iceberg | views (stored queries) | AS.QP | GAP G77 |
| Iceberg | table encryption keys (v3) | SP.CR | ENTRY (key management) |
| Iceberg | object storage as the substrate | AS.DS | PLANNED |
| **Delta Lake** | table format (transaction log over object storage) | AS.SE | PLANNED |
| Delta | write-ahead/transaction log | AS.TC | ENTRY (write-ahead logging) |
| Delta | optimistic concurrency control | AS.TC | GAP G1 |
| Delta | serializability and strict serializability | AS.TC | PLANNED (serializability); linearizability PLANNED |
| Delta | time travel (VERSION/TIMESTAMP AS OF) | DM.AM / AS.TC | GAP G2 |
| Delta | deletion vectors | AS.SE | GAP G3 (FOLD) |
| Delta | change data feed | IP.IC | GAP G62 (FOLD → change data capture; VENDOR term) |
| Delta | row tracking | IP.IC | GAP G63 (FOLD) |
| Delta | Z-order and clustered tables ("liquid clustering") | AS.SE | GAP G6 |
| Delta | data skipping (file statistics) | AS.SE | GAP G4 |
| Delta | OPTIMIZE / small-file compaction; VACUUM | AS.SE | GAP G7 |
| Delta | MERGE (upsert) | IP.TR | PLANNED (upsert) |
| Delta | column mapping | DM.SE | ENTRY (schema evolution) |
| Delta | schema enforcement | DM.SE | PLANNED (schema-on-write) |
| Delta | CHECK constraints | DM.RD | ENTRY (integrity constraint) |
| Delta | identity columns | DM.RD | GAP G36 (surrogate key) |
| Delta | generated columns | DM.CL | GAP G37 (FOLD → attribute: derived attribute) |
| Delta | table features (protocol versioning) | DM.SE | PLANNED (schema compatibility; protocol-level) |
| Delta | variant type | DM.SE | GAP G57 (FOLD) |
| Delta | catalogue-managed commits | MS.MF | GAP G41 |
| Delta | UniForm (metadata for several table formats) | AS.SE | GAP G67 (VENDOR-ONLY) |
| Delta | audit log from commit history | SP.AC | ENTRY (audit trail) |
| **Apache Hudi** | table format with a timeline | AS.SE | PLANNED |
| Hudi | copy-on-write and merge-on-read table types | AS.SE | GAP G3 |
| Hudi | upsert (record key, precombine) | IP.TR | PLANNED |
| Hudi | incremental query | IP.IC | GAP G62 (FOLD → change data capture) |
| Hudi | compaction and clustering services | AS.SE | GAP G7 / G6 |
| Hudi | record-level and multi-modal indexes | AS.SE | ENTRY (index (data structure)) |
| Hudi | (non-blocking) concurrency control | AS.TC | PLANNED (MVCC) / GAP G1 |
| Hudi | snapshot and read-optimised queries | AS.TC | PLANNED (snapshot isolation) |
| Hudi | incremental loading downstream | IP.TR | ENTRY |
| **Lance** (file + table + catalogue spec) | columnar file format optimised for random access | AS.SE | PLANNED |
| Lance | table format (ACID, versions) | AS.SE | PLANNED |
| Lance | time travel | DM.AM / AS.TC | GAP G2 |
| Lance | vector index | AS.SE | PLANNED |
| Lance | full-text (inverted) index | AS.SE | PLANNED |
| Lance | secondary index (scalar) | AS.SE | ENTRY |
| Lance | adding columns without a rewrite ("data evolution") | DM.SE | ENTRY (schema evolution) |
| Lance | blob encoding of multimodal data | DM.SE | GAP G55 (FOLD → unstructured data) |
| Lance | catalogue spec | MS.MF | GAP G41 |
| **DuckLake 1.0** | table format whose catalogue is a SQL database | AS.SE | PLANNED |
| DuckLake | snapshot isolation | AS.TC | PLANNED |
| DuckLake | time travel | DM.AM / AS.TC | GAP G2 |
| DuckLake | deletion vectors (Iceberg-compatible) | AS.SE | GAP G3 (FOLD) |
| DuckLake | partitioning (incl. bucket) and sorted tables | AS.SE | GAP G5 / G6 |
| DuckLake | data inlining of small writes in the catalogue | AS.SE | GAP G66 (VENDOR-ONLY) |
| DuckLake | encryption | SP.CR | ENTRY |
| **Apache Paimon** *(unverified)* | LSM-based table format with a changelog | AS.SE | ENTRY (log-structured merge-tree) + PLANNED (table format) |
| Paimon | changelog production | IP.IC | ENTRY (change data capture) |
| **Vortex, Nimble, F3** (newer columnar formats; *unverified*) | columnar file format, cascading lightweight compression | AS.SE | PLANNED (columnar file format, data compression) |
| **OpenLineage** | data lineage (run events) | MS.LP | ENTRY |
| OpenLineage | provenance (job, run and dataset ≈ PROV activity and entity) | MS.LP | ENTRY |
| OpenLineage | derivation (input → output) | MS.LP | ENTRY |
| OpenLineage | column-level lineage facet | MS.LP | GAP G29 (FOLD → data lineage) |
| OpenLineage | facets (extensible metadata) | MS.MF | ENTRY (metadata schema / application profile) |
| OpenLineage | operational metadata (run state, timings, errors) | MS.MF | PLANNED |
| OpenLineage | data quality assertion facets | DQ.VM | ENTRY (data validation) |
| **Substrait** | query plan (serialised, cross-engine) | AS.QP | ENTRY |
| Substrait | relational algebra | AS.QP | PLANNED |
| Substrait | plan interchange | AS.QP | GAP G27 (FOLD → query plan) |
| Substrait | composable data system | AS.AA | GAP G28 |
| **ADBC** (Arrow Database Connectivity) | call-level database interface (as ODBC and JDBC) | AS.QP | GAP G26 |
| ADBC | columnar result transfer | AS.SE | GAP G23 (FOLD) |
| **OpenTelemetry** (for data systems, pipelines, GenAI) | observability (traces, metrics, logs) | AS.OP / IP.DO | GAP G30 |
| OpenTelemetry | distributed tracing | AS.OP | GAP G30 (FOLD) |
| OpenTelemetry | database monitoring (DB semantic conventions) | AS.OP | PLANNED |
| OpenTelemetry | job monitoring | IP.DO | PLANNED |
| OpenTelemetry | model monitoring (GenAI semantic conventions, LLM tracing) | ML.OP | PLANNED |
| **ODCS / ODPS** (Bitol, LF; *unverified* version) | data contract | GV.OA | ENTRY |
| ODPS | data product | GV.OA | PLANNED |
| **Apache Ossie (OSI)** | semantic layer (portable metric, dimension and relationship model) | AB.MS | PLANNED |
| Ossie | metric definitions | AB.MS | ENTRY (metric (analytics)) |
| Ossie | ontology representation working group | MS.VO | ENTRY (ontology) |
| **Model Context Protocol** *(unverified governance)* | tool and context access for AI agents | ML.OP | GAP G46 (AI agent) |
| **Apache Spark** | batch processing | IP.PM | ENTRY |
| Spark | distributed dataflow engine (DAG of stages, lazy evaluation) | IP.PM | GAP G12 |
| Spark | MapReduce lineage, shuffle | IP.PM | GAP G11 / G73 (FOLD → MapReduce) |
| Spark | dataframe API | AS.QP | GAP G10 |
| Spark | query optimisation (Catalyst, cost-based, adaptive execution) | AS.QP | ENTRY |
| Spark | query compilation (whole-stage codegen) | AS.QP | GAP G8b |
| Spark | join strategies (broadcast, sort-merge, hash) | AS.QP | ENTRY (join) |
| Spark | predicate pushdown into sources | AS.QP | GAP G9 |
| Spark | micro-batch stream processing (Structured Streaming) | IP.PM | ENTRY (stream processing; micro-batch is a section) |
| Spark | checkpointing (streaming) | IP.PO | ENTRY |
| Spark | data skew handling | AS.DS | GAP G74 (FOLD → sharding: skew and hot spots) |
| Spark | declarative pipelines *(unverified, Spark 4.1)* | IP.PO | ENTRY (data pipeline) + ENTRY (materialised view) |
| Spark | distributed training and inference integration | ML.LP | GAP G48 |
| **Apache Flink** | stream processing (stateful) | IP.PM | ENTRY; GAP G14 (FOLD) for state |
| Flink | event time | IP.PM | ENTRY |
| Flink | watermark | IP.PM | ENTRY |
| Flink | windowing | IP.PM | ENTRY |
| Flink | exactly-once delivery guarantee | IP.PM | ENTRY (delivery guarantee) |
| Flink | checkpointing (Chandy-Lamport-style distributed snapshots), savepoints | IP.PO | ENTRY |
| Flink | backpressure | IP.IC | PLANNED |
| Flink | dynamic tables, materialised tables, streaming SQL | IP.PM | GAP G13 |
| Flink | incremental view maintenance | AS.QP | PLANNED |
| Flink | disaggregated state (2.x) | AS.AA | GAP G15 |
| Flink | unbounded data | IP.PM | ENTRY |
| Flink | batch processing (bounded streams) | IP.PM | ENTRY |
| **Apache Kafka** | event log (partitioned, replicated) | IP.IC | ENTRY |
| Kafka | publish-subscribe | IP.IC | ENTRY |
| Kafka | message broker | IP.IC | ENTRY |
| Kafka | consumer groups; share groups / queues (4.2 GA) | IP.IC | GAP G60 (FOLD → publish-subscribe / message broker) |
| Kafka | log compaction | IP.IC | GAP G59 (FOLD → event log) |
| Kafka | exactly-once semantics (idempotent producer, transactions) | IP.PM | ENTRY (delivery guarantee) |
| Kafka | idempotency | IP.PO | ENTRY |
| Kafka | replication (ISR) and KRaft consensus | AS.DS | ENTRY (replication, consensus) |
| Kafka | partitioning of topics | AS.DS | ENTRY (sharding) |
| Kafka | tiered storage | AS.SE | GAP G58 |
| Kafka | Connect: change data capture (with Debezium) | IP.IC | ENTRY |
| Kafka | Connect: dead-letter queue | IP.IC | PLANNED |
| Kafka | Streams: stream-table duality | IP.PM | GAP G13 |
| Kafka | event sourcing (as an architecture on the log) | AS.AA | PLANNED |
| Kafka | transactional outbox (producer pattern) | IP.IC | PLANNED |
| **Trino** | data federation (connectors) | AS.AA | ENTRY |
| Trino | MPP / shared-nothing query engine | AS.AA | PLANNED (shared-nothing architecture); G71 FOLD |
| Trino | query optimisation (cost-based) | AS.QP | ENTRY |
| Trino | predicate and projection pushdown | AS.QP | GAP G9 |
| Trino | separation of storage and compute | AS.AA | GAP G15 |
| Trino | approximate aggregates (approx_distinct) | AS.QP | GAP G17 |
| Trino | row filters and column masks | SP.AC / SP.DI | GAP G38 / G39 |
| Trino | analytical database (as query engine) | AS.DT | ENTRY |
| **DuckDB** | embedded (in-process) analytical database | AS.DT | GAP G16 |
| DuckDB | vectorised query execution (morsel-driven parallelism) | AS.QP | GAP G8 |
| DuckDB | column-oriented storage, zone maps | AS.SE | ENTRY + GAP G4 |
| DuckDB | MVCC | AS.TC | PLANNED |
| DuckDB | dataframe interoperability (zero-copy via Arrow) | AS.QP | GAP G10 / G23 |
| DuckDB | out-of-core (larger-than-memory) execution | AS.QP | GAP G76 (FOLD → vectorised query execution) |
| DuckDB | ad hoc query | AB.RB | PLANNED |
| **ClickHouse** | analytical database (column-oriented) | AS.DT | ENTRY |
| ClickHouse | MergeTree (LSM-style parts and merges) | AS.SE | ENTRY (log-structured merge-tree) |
| ClickHouse | sparse primary index, data-skipping indexes | AS.SE | GAP G4 |
| ClickHouse | data compression (codecs) | AS.SE | PLANNED |
| ClickHouse | vectorised execution | AS.QP | GAP G8 |
| ClickHouse | materialised views (insert-triggered) | AS.QP | ENTRY + PLANNED (incremental view maintenance) |
| ClickHouse | approximate query processing (sketches) | AS.QP | GAP G17 |
| ClickHouse | replication and sharding | AS.DS | ENTRY |
| ClickHouse | TTL moves between storage tiers | AS.SE | GAP G58 |
| ClickHouse | row policies | SP.AC | GAP G38 |
| ClickHouse | vector index (HNSW, *unverified*) | AS.SE | PLANNED |
| **PostgreSQL + extensions** | relational database, transactional database | AS.DT | PLANNED / ENTRY |
| Postgres | MVCC, snapshot isolation, serializable snapshot isolation | AS.TC | PLANNED |
| Postgres | write-ahead logging | AS.TC | ENTRY |
| Postgres | logical replication and logical decoding | IP.IC | ENTRY (change data capture) |
| Postgres | declarative table partitioning | AS.SE | GAP G5 |
| Postgres | row-level security | SP.AC | GAP G38 |
| Postgres | foreign data wrappers (SQL/MED) | AS.AA | ENTRY (data federation) |
| Postgres | B-tree, GIN (inverted), BRIN (block range) indexes | AS.SE | ENTRY / PLANNED / GAP G4 |
| Postgres | full-text search | ML.RS | ENTRY (information retrieval) |
| pgvector | vector index (HNSW, IVFFlat) | AS.SE | PLANNED |
| pgvector | nearest-neighbour search (exact and approximate) | ML.RS | PLANNED |
| pgvector | distance and similarity measures (L2, cosine, inner product, Hamming, Jaccard) | ML.RS | GAP G19 (FOLD → nearest-neighbour search) |
| pgvector | binary quantisation, half-precision | AS.SE | GAP G18 (FOLD → vector index) |
| pgvector | filtered ANN (iterative index scans) | ML.RS | GAP G20 (FOLD) |
| pgvector | hybrid search with reciprocal rank fusion | ML.RS | PLANNED; G52 FOLD |
| pgvector | re-ranking | ML.RS | PLANNED |
| PostGIS | geospatial data | DM.SE | GAP G56 |
| TimescaleDB *(unverified)* | time-series database | AS.DT | PLANNED |
| Citus | distributed database, sharding | AS.DS | ENTRY |
| Apache AGE | graph database, property graph model | AS.DT / DM.NR | PLANNED / ENTRY |
| pg_duckdb, pg_mooncake *(unverified)* | hybrid transactional/analytical processing | AS.DT | GAP G16b |
| **Polars** (and pandas) | dataframe | AS.QP | GAP G10 |
| Polars | lazy evaluation and query optimisation | AS.QP | ENTRY (query optimisation); G75 FOLD |
| Polars | vectorised execution on Arrow memory | AS.QP | GAP G8 |
| Polars | streaming (out-of-core) engine | AS.QP | GAP G76 (FOLD) |
| Polars | predicate and projection pushdown | AS.QP | GAP G9 |
| Polars | window function | AS.QP | PLANNED |
| **Open vector databases** (Milvus, Qdrant, Weaviate, Chroma, LanceDB, OpenSearch k-NN) | vector database | AS.DT | PLANNED |
| Vector DBs | vector index (HNSW, IVF, DiskANN) | AS.SE | PLANNED |
| Vector DBs | product and scalar quantisation | AS.SE | GAP G18 (FOLD → vector index) |
| Vector DBs | approximate nearest-neighbour search | ML.RS | PLANNED |
| Vector DBs | metadata-filtered search | ML.RS | GAP G20 (FOLD) |
| Vector DBs | hybrid search (dense + BM25) | ML.RS | PLANNED; BM25 ENTRY |
| Vector DBs | sparse vectors (learned sparse retrieval) | ML.RS | GAP G53b |
| Vector DBs | embedding | ML.FR | ENTRY |
| Vector DBs | replication and sharding | AS.DS | ENTRY |
| **Apache Airflow 3** | workflow orchestration | IP.PO | PLANNED |
| Airflow | task dependency graph (DAG) | IP.PO | PLANNED |
| Airflow | job scheduling (cron, timetables) | IP.PO | PLANNED |
| Airflow | asset-aware (data-aware) scheduling, sensors | IP.PO | GAP G34 (FOLD → job scheduling) |
| Airflow | retry with backoff | IP.PO | PLANNED |
| Airflow | backfill | IP.PO | PLANNED |
| Airflow | idempotency (recommended task design) | IP.PO | ENTRY |
| Airflow | DAG versioning (bundles) | IP.DO | PLANNED (version control) |
| Airflow | data pipeline | IP.PO | ENTRY |
| Airflow | lineage emission (OpenLineage provider) | MS.LP | ENTRY |
| **Dagster** | asset-oriented (declarative) orchestration ("software-defined assets") | IP.PO | GAP G33 (FOLD → workflow orchestration; term VENDOR-ONLY) |
| Dagster | asset checks | DQ.VM | PLANNED (data test) |
| Dagster | freshness policies | DQ.DM / DQ.VM | ENTRY (timeliness); alias |
| Dagster | partitions and backfills | IP.PO | PLANNED (backfill) |
| Dagster | data asset | MS.CD | PLANNED |
| Dagster | data lineage (asset graph) | MS.LP | ENTRY |
| Dagster | job scheduling, sensors | IP.PO | PLANNED; G34 |
| **dbt** (Core / Fusion) | extract, load, transform | IP.TR | ENTRY |
| dbt | version-controlled transformation definitions ("models") | IP.TR | PLANNED (data transformation); in scope |
| dbt | incremental models | IP.TR | ENTRY (incremental loading) |
| dbt | snapshots (SCD type 2) | DM.AM | ENTRY (slowly changing dimension) |
| dbt | data tests (generic, singular) | DQ.VM | PLANNED (data test) |
| dbt | unit tests for transformations | IP.DO | GAP G35 (FOLD → data test / continuous integration) |
| dbt | model contracts (enforced columns and types) | GV.OA / DM.SE | ENTRY (data contract); PLANNED (schema-on-write) |
| dbt | source freshness | DQ.DM | ENTRY (timeliness) |
| dbt | ref() dependency graph | IP.PO | PLANNED (task dependency graph) |
| dbt | lineage and exposures | MS.LP | ENTRY (data lineage, impact analysis) |
| dbt | documentation site | MS.CD | ENTRY (data catalogue) |
| dbt | surrogate-key generation | DM.RD | GAP G36 |
| dbt | semantic layer (MetricFlow, Apache-2.0) | AB.MS | PLANNED |
| dbt | metrics, derived metrics | AB.MS | ENTRY (metric, derived measure) |
| dbt | CI with deferred state ("slim CI") | IP.DO | ENTRY (continuous integration) |
| dbt | staging/intermediate/mart layering | AS.AA | PLANNED (layered data architecture) |
| dbt | seeds (static reference tables) | MS.MR | ENTRY (reference data, mention only) |
| **Great Expectations (GX Core 1.x)** | data quality rule ("Expectation") | DQ.VM | ENTRY |
| GX | data validation (Checkpoint, ValidationDefinition) | DQ.VM | ENTRY |
| GX | data profiling | DQ.PA | ENTRY |
| GX | data quality measure (result metrics, severity) | DQ.DM | ENTRY |
| GX | data test | DQ.VM | PLANNED |
| **Soda Core / SodaCL** | data quality rule ("checks") | DQ.VM | ENTRY |
| Soda | data contract (contract verification) | GV.OA | ENTRY |
| Soda | data quality monitoring, anomaly detection on metrics | DQ.VM / ML.PD | ENTRY |
| Soda | reconciliation checks | DQ.VM | PLANNED |
| Soda | schema drift checks | DQ.VM | PLANNED |
| Soda / Monte Carlo framing | data observability | DQ.VM | GAP G31 (VENDOR-ONLY) |
| **Unity Catalog OSS** | table catalogue (Iceberg REST, Hive metastore API) | MS.MF | GAP G41 |
| Unity Catalog | data catalogue (discovery of tables, models, volumes) | MS.CD | ENTRY |
| Unity Catalog | role-based access control | SP.AC | ENTRY |
| Unity Catalog | attribute-based access control (beta, via REST scan) | SP.AC | ENTRY |
| Unity Catalog | row filters and column masks | SP.AC / SP.DI | GAP G38 / G39 |
| Unity Catalog | credential vending | SP.AC | GAP G40 (VENDOR-ONLY → authorisation) |
| Unity Catalog | model registry (governed ML models) | ML.OP | PLANNED |
| Unity Catalog | audit trail | SP.AC | ENTRY |
| Unity Catalog | data lineage | MS.LP | ENTRY |
| Unity Catalog | data sharing (to Iceberg clients) | IP.SS | ENTRY |
| Unity Catalog | catalogue federation | AS.AA | ENTRY (data federation) |
| **Apache Polaris** | table catalogue (Iceberg REST) | MS.MF | GAP G41 |
| Polaris | role-based access control (principal roles, catalogue roles) | SP.AC | ENTRY |
| Polaris | credential vending | SP.AC | GAP G40 (VENDOR-ONLY) |
| Polaris | catalogue federation | AS.AA | ENTRY (data federation) |
| Polaris | policy (table maintenance and access policies) | GV.DR | ENTRY (policy (organisational), loose) |
| **DataHub** | data catalogue | MS.CD | ENTRY |
| DataHub | metadata harvesting (ingestion connectors, push events) | MS.MF | GAP G43 |
| DataHub | data lineage (incl. column-level) | MS.LP | ENTRY; G29 FOLD |
| DataHub | impact analysis | MS.LP | ENTRY |
| DataHub | business glossary | MS.VO | ENTRY |
| DataHub | data classification, tags | SP.CL | ENTRY |
| DataHub | data ownership | GV.OA | ENTRY |
| DataHub | domains, data products | GV.OA | ENTRY (data mesh); PLANNED (data product) |
| DataHub | data quality assertions, incidents | DQ.VM / DQ.PA | ENTRY (data validation, data quality issue) |
| DataHub | dataset discovery and search ranking | MS.CD / ML.RS | ENTRY |
| DataHub | "active metadata" (vendor framing) | MS.MF | GAP G42 (VENDOR-ONLY) |
| **OpenMetadata** | data catalogue; metadata schema (JSON Schema standards) | MS.CD / MS.MF | ENTRY |
| OpenMetadata | metadata harvesting | MS.MF | GAP G43 |
| OpenMetadata | business glossary, classification | MS.VO / SP.CL | ENTRY |
| OpenMetadata | data profiling, quality tests | DQ.PA / DQ.VM | ENTRY |
| OpenMetadata | data contracts *(unverified, 1.8+)* | GV.OA | ENTRY |
| OpenMetadata | sensitive-data auto-classification | SP.CL | PLANNED (sensitive data) |
| OpenMetadata | data lineage | MS.LP | ENTRY |
| **MLflow 3** | experiment tracking (runs, params, metrics, LoggedModel) | ML.OP / ML.EV | GAP G44 |
| MLflow | model registry | ML.OP | PLANNED |
| MLflow | model serving and packaging | ML.OP | PLANNED |
| MLflow | MLOps | ML.OP | ENTRY |
| MLflow | tracing of LLM and agent apps | ML.OP | PLANNED (model monitoring); G30 |
| MLflow | prompt registry and prompt optimisation | ML.LP | GAP G45 (prompt engineering) |
| MLflow | LLM evaluation (scorers, LLM-as-a-judge) | ML.EV | PLANNED |
| MLflow | hyperparameter search logging | ML.EV | GAP G47 |
| MLflow | dataset tracking (training data lineage) | MS.LP / ML.FR | ENTRY (data lineage); PLANNED (training data) |
| **Feast** | feature store (offline store, online store, registry) | ML.FR | PLANNED |
| Feast | point-in-time correctness (point-in-time joins) | ML.FR | PLANNED |
| Feast | training-serving skew (avoided by shared definitions) | ML.FR | PLANNED |
| Feast | on-demand transformations | ML.FR | PLANNED (feature engineering) |
| Feast | feature view versioning (2026, experimental) | ML.FR | PLANNED (feature store section) |
| Feast | vector retrieval from the online store | ML.RS | PLANNED (nearest-neighbour search) |
| Feast | data leakage (prevented) | ML.FR | ENTRY |
| **Ray** | actor model and task parallelism | IP.PM | GAP G49 |
| Ray | distributed training (Ray Train) | ML.LP | GAP G48 |
| Ray | hyperparameter optimisation (Ray Tune) | ML.EV | GAP G47 |
| Ray | model serving (Ray Serve) | ML.OP | PLANNED |
| Ray | batch inference (Ray Data) | ML.OP | GAP G50 (FOLD → model serving) |
| Ray | reinforcement learning (RLlib) | ML.LP | ENTRY |
| Ray | distributed dataflow (Ray Data) | IP.PM | GAP G12 |
| **LangChain-style tooling** (LangChain, LangGraph, LlamaIndex, Haystack, DSPy) | retrieval-augmented generation | ML.RS | ENTRY |
| LangChain et al. | document chunking (text splitters) | ML.RS | PLANNED |
| LangChain et al. | embedding | ML.FR | ENTRY |
| LangChain et al. | vector store | AS.DT | PLANNED (vector database) |
| LangChain et al. | dense retrieval | ML.RS | ENTRY |
| LangChain et al. | hybrid search, re-ranking | ML.RS | PLANNED |
| LangChain et al. | query expansion and rewriting (multi-query, HyDE) | ML.RS | GAP G51 |
| LangChain et al. | AI agent (tool calling, memory, graph of steps) | ML.OP | GAP G46 |
| LangChain et al. | tool calling ("function calling") | ML.OP | GAP G53 (FOLD → AI agent) |
| LangChain et al. | prompt templates and programmatic prompting | ML.LP | GAP G45 |
| LangChain et al. | in-context learning (few-shot examples) | ML.LP | PLANNED |
| LangChain et al. | structured output (constrained decoding) | ML.LP | PLANNED (decoding strategy) |
| LangChain et al. | guardrail | ML.OP | PLANNED |
| LangChain et al. | hallucination; LLM-as-a-judge evaluation | ML.EV | PLANNED |
| LangChain et al. | prompt injection (risk in agents) | ML.OP | ENTRY |
| LangChain et al. | knowledge-graph retrieval ("GraphRAG") | ML.RS / MS.VO | ENTRY (RAG) + PLANNED (knowledge graph); term VENDOR-ONLY |
| LangChain et al. | tracing (LangSmith is vendor; OTel open) | ML.OP | PLANNED (model monitoring); G30 |

Note: a *view* (stored query) is basic to AS.QP but is neither an entry nor planned (G77).

---

## 2. GAP table

Flags: **CANDIDATE** (passes as a distinct concept; needs sources read), **FOLD → x** (a section, sub-type or alias of an existing or planned entry), **VENDOR-ONLY** (alias or mention at most). For every CANDIDATE, the sources are leads to *open* before admission. Under E4, one *opened* peer-reviewed or book source is not yet enough for *established*, which needs two independent ones.

| # | Concept (neutral term) | Home | Kind | Flag | Defining sources | Tools implementing it |
|---|---|---|---|---|---|---|
| G1 | optimistic concurrency control | AS.TC | technique | CANDIDATE | Kung & Robinson, "On optimistic methods for concurrency control", ACM TODS 6(2), 1981 (unverified); Jain et al., "Analyzing and Comparing Lakehouse Storage Systems", CIDR 2023, §3: "validate transactions before committing to check for conflicts with concurrent committed transactions" (opened); Kleppmann, DDIA, ch. 7, serializable snapshot isolation as an optimistic technique (unverified); Weikum & Vossen, *Transactional Information Systems*, 2001 (unverified) | Iceberg, Delta, Hudi, DuckLake, Lance, Postgres SSI |
| G2 | time travel / system-versioned (transaction-time) table | DM.AM (boundary AS.TC) | design | CANDIDATE (a kind of temporal table; sibling of *bitemporal table*) | ISO/IEC 9075-2:2011 SQL:2011, system-versioned tables (unverified); Kulkarni & Michels, "Temporal features in SQL:2011", SIGMOD Record 41(3), 2012, §2.3 (opened); Armbrust et al., "Delta Lake: High-Performance ACID Table Storage over Cloud Object Stores", PVLDB 13(12), 2020, §4.1 "Time Travel and Rollbacks" (opened; vendor-authored, peer-reviewed); Snodgrass, *Developing Time-Oriented Database Applications in SQL*, 1999 (unverified) | Iceberg, Delta, Hudi, DuckLake, Lance, Postgres (temporal extensions), MariaDB |
| G3 | merge-on-read vs copy-on-write (row-level update strategies; delete files and deletion vectors as sections) | AS.SE | technique | CANDIDATE (one entry with the contrast, or two entries linked by *contrasts with*) | Jain et al., CIDR 2023, §3: CoW "eagerly rewrites them to new files"; MoR "writes out information about record-level changes in additional files and defers the reconciliation until query time" (opened); Stonebraker et al., "C-Store", VLDB 2005, write store and tuple mover (unverified); Iceberg spec v2/v3 delete files and deletion vectors (practitioner, opened) | Hudi, Iceberg, Delta, DuckLake, Paimon, ORC/Hive ACID |
| G4 | data skipping (zone maps, min/max statistics, small materialised aggregates) | AS.SE (boundary AS.QP) | technique | CANDIDATE | Moerkotte, "Small Materialized Aggregates: A Light Weight Index Structure for Data Warehousing", VLDB 1998 (unverified: the PDF is a scan); Sun, Franklin, Krishnan, Xin, "Fine-grained partitioning for aggressive data skipping", SIGMOD 2014 (unverified); Armbrust et al., PVLDB 2020, §1 "data skipping checks" from min/max footers (opened) | Parquet, ORC, Iceberg, Delta, DuckDB, ClickHouse, Postgres BRIN, DuckLake |
| G5 | horizontal partitioning (table partitioning) and partition pruning; partition transforms and partition evolution as sections | AS.SE (boundary AS.DS) | technique | CANDIDATE | Özsu & Valduriez, *Principles of Distributed Database Systems*, 4th ed., 2020, horizontal fragmentation (unverified); Agrawal, Narasayya, Yang, "Integrating vertical and horizontal partitioning into automated physical database design", SIGMOD 2004 (unverified); Armbrust et al., PVLDB 2020, §1 objects "clustered into partitions by some fields" (opened, usage not a definition); Iceberg spec, partition transforms (practitioner, opened) | Iceberg ("hidden partitioning" VENDOR term), Hive-style layouts, Delta, DuckLake, Postgres, Spark, Trino |
| G6 | multidimensional clustering by space-filling curve (Z-order, Hilbert); sort order | AS.SE | technique | CANDIDATE | Armbrust et al., PVLDB 2020, §4.4: Z-order "an easy-to-compute space-filling curve that creates locality in all of the specified dimensions" (opened); Orenstein & Merrett, "A class of data structures for associative searching", PODS 1984 (unverified); Morton, IBM technical report, 1966 (unverified) | Delta (Z-order; "liquid clustering" VENDOR), Iceberg sort orders, Hudi clustering, DuckLake sorted tables |
| G7 | compaction (merging small or fragmented files and segments); snapshot expiry and vacuum as sections | AS.SE | technique | CANDIDATE (alternative: FOLD → log-structured merge-tree, but lakehouse compaction is not LSM-only) | O'Neil et al., "The log-structured merge-tree", Acta Informatica 33, 1996 (unverified); Kleppmann, DDIA, ch. 3, compaction (unverified); Jain et al., CIDR 2023, §3, log records "periodically compacted" (opened, usage) | Iceberg, Delta OPTIMIZE/VACUUM, Hudi, ClickHouse merges, Kafka (log compaction differs: G59) |
| G8 | vectorised query execution | AS.QP | technique | CANDIDATE (contrasts with *iterator model*, PLANNED) | Boncz, Zukowski, Nes, "MonetDB/X100: Hyper-Pipelining Query Execution", CIDR 2005, §4 "vectors are the unit of operation" (opened); Kersten et al., "Everything you always wanted to know about compiled and vectorized queries but were afraid to ask", PVLDB 11(13), 2018 (unverified); Abadi et al., *The Design and Implementation of Modern Column-Oriented Database Systems*, FnT DB 5(3), 2013 (unverified) | DuckDB, ClickHouse, Polars, Arrow compute, DataFusion, Velox/Gluten |
| G8b | query compilation (data-centric code generation) | AS.QP | technique | CANDIDATE (low; contrast with G8) | Neumann, "Efficiently compiling efficient query plans for modern hardware", PVLDB 4(9), 2011 (unverified); Kersten et al., 2018 (unverified) | Spark whole-stage codegen, Umbra/Hyper (research) |
| G9 | predicate pushdown (selection pushdown to storage or source) | AS.QP (boundary AS.SE) | technique | CANDIDATE (alternative: FOLD → query optimisation, as a rewrite rule) | Garcia-Molina, Ullman, Widom, *Database Systems: The Complete Book*, 2nd ed., §16.2, pushing selections (unverified); Silberschatz et al., *Database System Concepts*, 7th ed., ch. 16, equivalence rules (unverified) | Spark, Trino, Polars, DuckDB, Parquet readers, ADBC/Flight SQL, FDWs |
| G10 | dataframe | AS.QP (boundary DM) | design | CANDIDATE | Petersohn et al., "Towards Scalable Dataframe Systems", PVLDB 13(11), 2020 / arXiv 2001.00888, proposes "a simple data model and algebra for dataframes" (opened abstract only; preprint read); Wickham, "Tidy Data", J. Stat. Software 59(10), 2014 (unverified); McKinney, *Python for Data Analysis*, 3rd ed., 2022 (unverified) | Polars, pandas, Spark DataFrame, DuckDB relational API, Ray Data, R data.frame |
| G11 | MapReduce (programming model); shuffle as a section (G73) | IP.PM | design | CANDIDATE | Dean & Ghemawat, "MapReduce: Simplified Data Processing on Large Clusters", OSDI 2004: "a programming model and an associated implementation for processing and generating large data sets" (opened abstract); Kleppmann, DDIA, ch. 10 (unverified) | Hadoop, Spark (generalises it), Ray |
| G12 | distributed dataflow engine (operator DAG beyond map and reduce; lazy evaluation) | IP.PM | design | CANDIDATE (low; or FOLD → MapReduce/batch processing) | Zaharia et al., "Resilient Distributed Datasets", NSDI 2012 (unverified); Akidau et al., "The Dataflow Model", PVLDB 8(12), 2015 (unverified); DDIA, ch. 10, "dataflow engines" (unverified) | Spark, Flink, Ray Data, Beam |
| G13 | stream-table duality / continuous query (streaming SQL, dynamic tables) | IP.PM | concept | CANDIDATE | Sax et al., "Streams and Tables: Two Sides of the Same Coin", BIRTE 2018 (unverified); Begoli et al., "One SQL to Rule Them All", SIGMOD 2019 (unverified); Arasu, Babu, Widom, "The CQL continuous query language", VLDB Journal 15(2), 2006 (unverified) | Flink (dynamic and materialised tables), Kafka Streams, Spark Structured Streaming, RisingWave |
| G14 | stateful stream processing (keyed state, state backends) | IP.PM | — | FOLD → stream processing | Carbone et al., "State management in Apache Flink", PVLDB 10(12), 2017 (unverified) | Flink, Kafka Streams, Spark |
| G15 | separation of storage and compute (disaggregated architecture) | AS.AA | design | CANDIDATE | Dageville et al., "The Snowflake Elastic Data Warehouse", SIGMOD 2016 (peer-reviewed; vendor-authored; unverified); Armbrust, Ghodsi, Xin, Zaharia, "Lakehouse", CIDR 2021 (unverified); Jain et al., CIDR 2023, §7 "disaggregated architecture where data resides in a cloud object store" (opened, usage) | Trino, Spark, lakehouse formats, Flink 2 disaggregated state, Kafka tiered storage, ClickHouse |
| G16 | embedded (in-process) database | AS.DT | design | CANDIDATE | Raasveldt & Mühleisen, "DuckDB: an Embeddable Analytical Database", SIGMOD 2019 demo (unverified); Raasveldt & Mühleisen, "Data Management for Data Science: Towards Embedded Analytics", CIDR 2020 (unverified); SQLite documentation (practitioner, unverified) | DuckDB, SQLite, LanceDB, Chroma (embedded mode) |
| G16b | hybrid transactional/analytical processing (HTAP) | AS.DT (boundary AS.AA) | design | CANDIDATE (term Gartner-coined in 2014, but peer-reviewed surveys exist) | Özcan, Tian, Tözün, "Hybrid Transactional/Analytical Processing: A Survey", SIGMOD 2017 tutorial (unverified); Li & Zhang, "HTAP Databases: What is New and What is Next", SIGMOD 2022 tutorial (unverified) | Postgres + pg_duckdb / pg_mooncake, TiDB, SingleStore (vendor) |
| G17 | approximate query processing (sketches: HyperLogLog, quantile sketches) | AS.QP | technique | CANDIDATE | Chaudhuri, Ding, Kandula, "Approximate Query Processing: No Silver Bullet", SIGMOD 2017 (unverified); Flajolet et al., "HyperLogLog", AofA 2007 (unverified); Cormode et al., "Synopses for Massive Data", FnT DB 4, 2012 (unverified) | ClickHouse, Trino, Spark, DuckDB, Druid, Apache DataSketches |
| G18 | vector quantisation (product, scalar, binary) | AS.SE | — | FOLD → vector index | Jégou, Douze, Schmid, "Product quantization for nearest neighbor search", IEEE TPAMI 33(1), 2011 (unverified) | pgvector, Milvus, Qdrant, Weaviate, Lance, FAISS |
| G19 | HNSW, IVF and vector distance measures | AS.SE / ML.RS | — | FOLD → vector index (algorithms) / nearest-neighbour search (measures) | Malkov & Yashunin, "Efficient and robust approximate nearest neighbor search using HNSW graphs", arXiv 1603.09320 / IEEE TPAMI 42(4), 2020 (opened abstract, preprint) | pgvector, all open vector DBs, Lance, ClickHouse |
| G20 | filtered approximate nearest-neighbour search | ML.RS | — | FOLD → nearest-neighbour search | pgvector README, iterative index scans (practitioner, opened) | pgvector, Qdrant, Milvus, Weaviate |
| G21 | schema registry | DM.SE | design | FOLD → schema compatibility (the registry is the mechanism that enforces it) | DDIA, ch. 4, database of schema versions (unverified); Apicurio / Confluent docs (practitioner and vendor) | Kafka ecosystem, Apicurio, Karapace |
| G22 | row-oriented storage | AS.SE | — | FOLD → column-oriented storage (the contrast) | Abadi, Madden, Hachem, "Column-stores vs. row-stores", SIGMOD 2008 (unverified) | Avro container files, Postgres heap |
| G23 | in-memory columnar format; zero-copy interchange | AS.SE | — | FOLD → column-oriented storage | Arrow columnar format spec (practitioner, unverified) | Arrow, Polars, DuckDB, ADBC, Flight |
| G24 | nested-data columnar encoding (record shredding, repetition and definition levels) | AS.SE | — | FOLD → columnar file format | Melnik et al., "Dremel: Interactive Analysis of Web-Scale Datasets", PVLDB 3(1), 2010 (unverified); Zeng et al., "An Empirical Evaluation of Columnar Storage Formats", PVLDB 17(2), 2023 / arXiv 2304.05028 (opened abstract; "Columnar storage is a core component of a modern data analytics system") | Parquet, ORC, Lance |
| G25 | lightweight encodings (dictionary, RLE, delta, bit-packing, FSST) | AS.SE | — | FOLD → data compression | Abadi, Madden, Ferreira, "Integrating compression and execution in column-oriented database systems", SIGMOD 2006 (unverified) | Parquet, ORC, Arrow, Vortex, ClickHouse |
| G26 | call-level database interface (ODBC/JDBC/ADBC; Flight SQL as wire protocol) | AS.QP (boundary IP.SS / IP.IC) | design | CANDIDATE | ISO/IEC 9075-3, SQL/CLI (standard, unverified); X/Open CAE Specification C451, *Data Management: SQL Call Level Interface*, 1995 (unverified); ADBC spec (practitioner, opened: "abstract APIs … results as Arrow data streams") | ADBC, Arrow Flight SQL, JDBC/ODBC drivers for every engine above |
| G27 | query-plan interchange format | AS.QP | — | FOLD → query plan | Substrait site (practitioner, opened) | Substrait, DataFusion, DuckDB, Velox |
| G28 | composable data system (modular engines sharing standard plan, format and execution layers) | AS.AA | design | CANDIDATE (low, emerging) | Pedreira et al., "The Composable Data Management System Manifesto", PVLDB 16(10), 2023 (unverified) | Arrow, Substrait, Velox, DataFusion, Iceberg |
| G29 | column-level lineage | MS.LP | — | FOLD → data lineage | OpenLineage column-lineage facet (practitioner, unverified) | OpenLineage, DataHub, OpenMetadata, dbt |
| G30 | observability (telemetry: traces, metrics, logs; distributed tracing) | AS.OP (boundary IP.DO, ML.OP) | concept | CANDIDATE | Majors, Fong-Jones, Miranda, *Observability Engineering*, O'Reilly 2022 (book; authors vendor-affiliated; unverified); Sigelman et al., "Dapper", Google technical report, 2010 (vendor; unverified); OpenTelemetry specification (practitioner, unverified); Kalman 1960 (control-theory origin; unverified) | OpenTelemetry, MLflow tracing, Airflow/Dagster metrics, every engine's metrics |
| G31 | data observability | DQ.VM | — | VENDOR-ONLY (coined by Monte Carlo, 2019) → alias of *data quality monitoring* | Search found trade press and vendor glossaries only (opened search, 2026-12-01). Moses, Gavish, Vorwerck, *Data Quality Fundamentals*, O'Reilly 2022, is a book by vendor founders (unverified) | Soda, Elementary, OpenMetadata, GX |
| G33 | asset-oriented (declarative) orchestration | IP.PO | — | FOLD → workflow orchestration; "software-defined asset" VENDOR-ONLY | Dagster docs (vendor) | Dagster, Airflow 3 assets |
| G34 | event-driven (data-aware) scheduling, sensors | IP.PO | — | FOLD → job scheduling | Airflow docs (practitioner) | Airflow 3, Dagster |
| G35 | unit test of a transformation | IP.DO | — | FOLD → data test (PLANNED) / continuous integration | dbt docs (vendor) | dbt, SQLMesh |
| G36 | surrogate key | DM.RD (boundary DM.AM) | concept | CANDIDATE | Codd, "Extending the database relational model to capture more meaning", ACM TODS 4(4), 1979, surrogates (unverified); Kimball & Ross, *The Data Warehouse Toolkit*, 3rd ed., 2013, ch. 3 (unverified); DAMA-DMBOK2, ch. 5 (unverified) | dbt, Delta identity columns, Postgres identity, Data Vault hash keys |
| G37 | generated (computed) column | DM.CL | — | FOLD → attribute (derived attribute section) | ISO/IEC 9075-2, generated columns (unverified) | Delta, Postgres, DuckDB |
| G38 | fine-grained access control (row-level security, column-level masking policies) | SP.AC | design | CANDIDATE | Rizvi, Mendelzon, Sudarshan, Roy, "Extending query rewriting techniques for fine-grained access control", SIGMOD 2004 (unverified); PostgreSQL documentation §5.9 row security policies (practitioner, unverified) | Unity Catalog, Trino, Postgres RLS, ClickHouse row policies, Polaris (*unverified*) |
| G39 | data masking (static and dynamic) | SP.DI | technique | CANDIDATE (named in SP.DI scope but neither an entry nor planned) | ISO/IEC 20889:2018, masking techniques clause (standard, unverified); NIST SP 800-188, *De-Identifying Government Datasets*, 2023 (unverified); NIST IR 8053, 2015 (unverified) | Unity Catalog column masks, Trino, ClickHouse masking, Postgres Anonymizer |
| G40 | credential vending (short-lived delegated storage credentials) | SP.AC | — | VENDOR-ONLY → mention under *authorisation*; neutral genus is a delegated access token: RFC 8693 OAuth 2.0 Token Exchange (standard, unverified) | Iceberg REST spec (practitioner) | Unity Catalog, Polaris, Lakekeeper |
| G41 | table catalogue (system catalogue / metastore: table names → current metadata, atomic commit point) | MS.MF (boundary MS.CD, AS.SE) | design | CANDIDATE | ISO/IEC 9075-11, Information and Definition Schemas, catalogue (standard, unverified); Silberschatz et al., *Database System Concepts*, 7th ed., system catalogue (unverified); Iceberg REST catalogue spec (practitioner, unverified) | Polaris, Unity Catalog, Hive Metastore, Nessie, Lakekeeper, DuckLake, Lance catalogue |
| G42 | active metadata | MS.MF | — | VENDOR-ONLY (Gartner and vendors) | — | DataHub, OpenMetadata marketing |
| G43 | metadata harvesting | MS.MF | technique | CANDIDATE (named in MS.MF scope; neither an entry nor planned) | OAI-PMH v2.0 specification (guidance/practitioner, unverified); Riley, *Understanding Metadata*, NISO 2017 (guidance, unverified) | DataHub, OpenMetadata, OpenLineage |
| G44 | experiment tracking | ML.OP (boundary ML.EV) | technique | CANDIDATE | Vartak et al., "ModelDB: a system for ML model management", HILDA 2016 (unverified); Zaharia et al., "Accelerating the Machine Learning Lifecycle with MLflow", IEEE Data Eng. Bull. 41(4), 2018 (unverified); Kreuzberger, Kühl, Hirschl, "MLOps: Overview, Definition, and Architecture", IEEE Access 11, 2023 (abstract opened; definition not in the abstract) | MLflow, Ray Tune, DVC, Aim |
| G45 | prompt engineering (prompt templates, prompt versioning) | ML.LP | technique | CANDIDATE (related to *in-context learning*, PLANNED, which is the capability) | Liu et al., "Pre-train, Prompt, and Predict", ACM Computing Surveys 55(9), 2023 / arXiv 2107.13586 (opened abstract, preprint); NIST AI 600-1, 2024, glossary (guidance, unverified) | LangChain, DSPy, MLflow prompt registry |
| G46 | AI agent (LLM-based agent: tool calling, memory, planning) | ML.OP (scope names AI agents) | design | CANDIDATE | ISO/IEC 22989:2022, AI agent (standard, unverified); Russell & Norvig, *AIMA*, 4th ed., ch. 2 (book, unverified); Wang et al., "A survey on large language model based autonomous agents", Frontiers of Computer Science 18, 2024 (unverified); Yao et al., "ReAct", ICLR 2023 (unverified) | LangGraph, LangChain, LlamaIndex, Ray, MLflow tracing, MCP |
| G47 | hyperparameter optimisation | ML.EV (boundary ML.LP) | technique | CANDIDATE | Bergstra & Bengio, "Random search for hyper-parameter optimization", JMLR 13, 2012 (unverified); Feurer & Hutter, "Hyperparameter Optimization", in *Automated Machine Learning*, Springer 2019, ch. 1 (unverified) | Ray Tune, MLflow, Optuna, Katib |
| G48 | distributed training (data and model parallelism) | ML.LP (boundary IP.PM) | technique | CANDIDATE | Dean et al., "Large Scale Distributed Deep Networks", NeurIPS 2012 (unverified); Ben-Nun & Hoefler, "Demystifying Parallel and Distributed Deep Learning", ACM CSUR 52(4), 2019 (unverified) | Ray Train, Spark, PyTorch DDP/FSDP |
| G49 | actor model | IP.PM | concept | CANDIDATE (low; general CS, so test E6) | Hewitt, Bishop, Steiger, IJCAI 1973 (unverified); Agha, *Actors*, MIT Press 1986 (unverified) | Ray, Akka/Pekko, Flink (internal RPC) |
| G50 | batch inference (offline scoring) | ML.OP | — | FOLD → model serving | — | Ray Data, Spark, MLflow |
| G51 | query expansion and rewriting | ML.RS | technique | CANDIDATE | Manning, Raghavan, Schütze, *Introduction to Information Retrieval*, 2008, ch. 9 (unverified); Carpineto & Romano, "A survey of automatic query expansion in IR", ACM CSUR 44(1), 2012 (unverified) | LangChain MultiQueryRetriever, LlamaIndex, HyDE, OpenSearch |
| G52 | reciprocal rank fusion | ML.RS | — | FOLD → hybrid search | Cormack, Clarke, Büttcher, SIGIR 2009 (unverified) | pgvector guidance, Qdrant, Weaviate, OpenSearch |
| G53 | tool calling | ML.OP | — | FOLD → AI agent ("function calling" is a VENDOR term) | — | LangChain, MCP, all LLM SDKs |
| G53b | learned sparse retrieval (sparse vectors) | ML.RS | technique | CANDIDATE (low; or FOLD → dense retrieval as its contrast) | Formal et al., "SPLADE", SIGIR 2021 (unverified) | Qdrant, Milvus, pgvector sparsevec, OpenSearch |
| G55 | multimodal blob data | DM.SE | — | FOLD → unstructured data | — | Lance, Iceberg v4 `file` type (in development) |
| G56 | geospatial data (geometry and geography types) | DM.SE (boundary DM.NR) | concept | CANDIDATE | ISO 19125-1:2004 / OGC Simple Features (standard, unverified); ISO 19107:2019 spatial schema (unverified); GeoParquet spec (practitioner, unverified) | Parquet, Iceberg v3, PostGIS, DuckDB spatial, Lance |
| G57 | variant / binary semi-structured encoding and shredding | DM.SE | — | FOLD → semi-structured data | Iceberg v3 and Delta variant specs (practitioner, opened via spec summaries) | Parquet, Iceberg v3, Delta, Spark 4 |
| G58 | storage tiering (tiered storage, hierarchical storage management) | AS.SE (boundary AS.DS) | technique | CANDIDATE (low) | SNIA Dictionary, "tiered storage" (guidance, unverified); Kafka KIP-405 (practitioner, unverified) | Kafka, ClickHouse, Pulsar |
| G59 | log compaction (keep latest value per key) | IP.IC | — | FOLD → event log | Kafka docs (practitioner); Kreps, *I Heart Logs*, 2014 (unverified) | Kafka, Pulsar |
| G60 | competing consumers / consumer groups (queue semantics) | IP.IC | — | FOLD → message broker / publish-subscribe | Hohpe & Woolf, *Enterprise Integration Patterns*, 2003, "Competing Consumers" (unverified) | Kafka (share groups GA in 4.2), Pulsar, RabbitMQ |
| G62 | change feed / incremental query over a table | IP.IC | — | FOLD → change data capture ("change data feed" is a VENDOR term) | Delta PROTOCOL.md `cdc` action (practitioner, opened) | Delta, Hudi, Iceberg changelog views, Paimon |
| G63 | row lineage / row tracking (stable row IDs and commit versions) | IP.IC | — | FOLD → change data capture (label clash with *data lineage*; see §4) | Iceberg spec v3 (practitioner, opened); Delta PROTOCOL.md (opened) | Iceberg v3, Delta |
| G64 | table branching, tagging, zero-copy clone | IP.DO | — | FOLD → data versioning (PLANNED) | Iceberg branching docs (practitioner, unverified) | Iceberg, Nessie, lakeFS, Lance |
| G66 | data inlining (small writes kept in the catalogue) | AS.SE | — | VENDOR-ONLY (DuckLake term) | DuckLake 1.0 announcement (vendor) | DuckLake |
| G67 | table-format metadata translation (one data copy, several format metadatas) | AS.SE | — | VENDOR-ONLY (UniForm, XTable) | — | Delta UniForm, Apache XTable |
| G71 | massively parallel processing | AS.AA | — | FOLD → shared-nothing architecture (PLANNED) | DeWitt & Gray, "Parallel database systems", CACM 35(6), 1992 (unverified) | Trino, ClickHouse, Spark |
| G73 | shuffle (data exchange between stages) | IP.PM | — | FOLD → MapReduce (G11) | Dean & Ghemawat 2004 (opened abstract) | Spark, Flink, Trino, Ray |
| G74 | data skew and hot spots | AS.DS | — | FOLD → sharding | DDIA, ch. 6, "skewed workloads and relieving hot spots" (unverified) | Spark AQE, Flink, Kafka |
| G75 | lazy evaluation of queries | AS.QP | — | FOLD → dataframe (G10) / query optimisation | — | Polars, Spark |
| G76 | out-of-core (larger-than-memory) execution | AS.QP | — | FOLD → vectorised query execution (G8) / batch processing | Vitter, "External memory algorithms and data structures", ACM CSUR 33(2), 2001 (unverified) | DuckDB, Polars streaming |
| G77 | view (stored query) | AS.QP | design | CANDIDATE (sibling of *materialised view*; or FOLD into it as the contrast) | ISO/IEC 9075-2, view definition (standard, unverified); Codd 1970/1974 (unverified) | Iceberg views, every SQL engine |

Count: 72 GAP rows (G-numbers are not contiguous, and some IDs carry a letter suffix): 37 CANDIDATE, 30 FOLD and 5 VENDOR-ONLY (G31, G40, G42, G66, G67; G33 is FOLD with a vendor-only term). Crosswalk table: 343 tool–concept rows.

---

## 3. Project terms that equal an existing or planned concept: candidate aliases

Per MODEL.md §4: an alias must have the same meaning. A vendor or project label for a *narrower implementation* is a mention in the example or scope note, not an alias.

| Project term | Project | Concept (status) | Alias type / treatment |
|---|---|---|---|
| expectation | Great Expectations | data quality rule (ENTRY) | vendor term |
| check (SodaCL) / asset check | Soda / Dagster | data quality rule (ENTRY) / data test (PLANNED) | vendor term |
| freshness / source freshness / freshness policy | dbt, Dagster, Soda | timeliness (ENTRY); currentness (PLANNED) | synonym ("data freshness"); check against ISO 25012 currentness |
| data observability | Monte Carlo, Soda et al. | data quality monitoring (ENTRY) | vendor term |
| medallion architecture (bronze/silver/gold) | Databricks; adopted widely | layered data architecture (PLANNED) | vendor term |
| open table format / lakehouse table format | Iceberg, Delta, Hudi communities | table format (PLANNED) | synonym |
| vector store | LangChain, LlamaIndex | vector database (PLANNED) | synonym (project usage); check E2 |
| point-in-time join | Feast, Tecton | point-in-time correctness (PLANNED) | mention: a technique realising it, not equal |
| text splitter | LangChain | document chunking (PLANNED) | vendor term |
| ANN search | vector DBs, pgvector | nearest-neighbour search (PLANNED) | abbreviation for the approximate sub-type: section |
| DAG | Airflow, Dagster, Spark | task dependency graph (PLANNED) | abbreviation (directed acyclic graph), with qualifier "DAG (orchestration)" |
| schema enforcement | Delta | schema-on-write (PLANNED) | vendor term |
| change data feed / change feed | Delta / Cosmos-style | change data capture (ENTRY) | vendor term |
| incremental model | dbt | incremental loading (ENTRY) | vendor term |
| model (dbt) | dbt | data transformation (PLANNED) | not an alias: collides with *data model*; mention only |
| snapshot (dbt) | dbt | slowly changing dimension, type 2 (ENTRY) | narrower implementation: mention in example, not an alias |
| MERGE / MERGE INTO | SQL, Delta, Iceberg | upsert (PLANNED) | synonym (SQL:2003 MERGE is standard) |
| foreign data wrapper / SQL/MED | Postgres; ISO 9075-9 | data federation (ENTRY) | mention: narrower implementation; SQL/MED is a source |
| semantic model / Ossie spec | Apache Ossie, dbt MetricFlow | semantic layer (PLANNED) | mention; Ossie spec is a practitioner source |
| exactly-once semantics | Kafka, Flink | delivery guarantee (ENTRY) | section value, not an alias |
| topic (Kafka) | Kafka | event log (ENTRY) | narrower: mention |
| savepoint | Flink | checkpointing (processing) (ENTRY) | narrower: mention |
| hidden partitioning | Iceberg | horizontal partitioning (G5) | vendor term, if G5 is admitted |
| liquid clustering | Delta | multidimensional clustering (G6) | narrower: mention |
| zone map / min-max index / small materialised aggregate | DuckDB, Oracle; Moerkotte | data skipping (G4) | synonyms, if G4 is admitted |
| deletion vector / delete file / positional delete | Iceberg, Delta, DuckLake | merge-on-read (G3) | sections |
| time travel / AS OF query | Delta, Iceberg, SQL:2011 | system-versioned table (G2) | synonym ("time travel" is now cross-format) |
| glossary term | DataHub, OpenMetadata | business glossary (ENTRY) | vendor term for an item: mention |
| tag / classification | DataHub, OpenMetadata, Unity | security label (ENTRY) / data classification (ENTRY) | mention |
| incident | OpenMetadata, DataHub | data quality issue (ENTRY) | vendor term |
| domain / data product | DataHub, ODPS | data mesh (ENTRY) / data product (PLANNED) | mention / source |
| ODCS (Open Data Contract Standard) | Bitol, LF | data contract (ENTRY) | source (practitioner spec), not an alias |
| registered model / model version | MLflow | model registry (PLANNED) | mention |
| feature view, online store, offline store | Feast | feature store (PLANNED) | sections |
| retriever | LangChain | information retrieval (ENTRY) | mention |
| GraphRAG | Microsoft Research, LangChain | retrieval-augmented generation (ENTRY), knowledge-graph variant | vendor term: mention or section |
| function calling | OpenAI and others | tool calling → AI agent (G46) | vendor term |
| MergeTree | ClickHouse | log-structured merge-tree (ENTRY) | narrower: mention |
| materialised view (ClickHouse) | ClickHouse | incremental view maintenance (PLANNED) | false friend: it is an insert trigger feeding a table; note under *often confused with* |
| checkpoint (GX) | Great Expectations | data validation (ENTRY) | false friend with *checkpointing (processing)*: never an alias |
| dead letter queue | Kafka Connect | dead-letter queue (PLANNED) | variant spelling |
| backfill | Airflow, Dagster | backfill (PLANNED) | same term |
| lineage (OpenLineage run event) | OpenLineage | data lineage (ENTRY) | OpenLineage is a source (practitioner spec) |

---

## 4. Boundary problems (homes that are genuinely ambiguous)

1. **Time travel / system-versioned table (G2): DM.AM vs AS.TC.** As a modelling choice it is temporal modelling (DM.AM already holds *bitemporal table*). In table formats it is a by-product of immutable snapshots and MVCC (AS.TC). Proposal: home DM.AM, decided by its delimiting characteristic ("history kept by the system on transaction time"), with *bitemporal table* as a sibling under a *temporal table* genus, and linked to *MVCC* and *snapshot isolation*. The genus *temporal table* is itself neither an entry nor planned.
2. **Horizontal partitioning (G5): AS.SE vs AS.DS.** DDIA (1st ed.) uses "partitioning" for what the tree calls *sharding* (AS.DS). Table partitioning inside one store, such as Hive directories, Iceberg partition specs or Postgres declarative partitions, is a layout and pruning device, not distribution. Proposal: AS.SE, with a scope note on *sharding* and reciprocal *often confused with*. Without that, the AS.DS boundary note "partitioning and sharding" will draw it there.
3. **Dataframe (G10): AS.QP vs DM (no fitting DM sub-domain).** Petersohn et al. define it as a data model *and* an algebra. DM.NR covers document, graph, key-value and wide-column models, not array-and-table hybrids. Proposal: AS.QP (how queries are expressed), with a scope note. A blind placer could pick DM.NR or DM.SE.
4. **Table catalogue (G41): MS.MF vs MS.CD vs AS.SE.** It shares a name with *data catalogue* (MS.CD) but answers a different question: which metadata file is current, and how a commit is made atomic. Its genus is technical metadata store (MS.MF, *technical metadata* PLANNED). The table format (AS.SE) depends on it for atomic commits. This is a high-risk label clash, so the term needs a qualifier ("catalogue (table)").
5. **Observability (G30): AS.OP vs IP.DO vs ML.OP vs DQ.VM.** Each of these holds one "monitoring" slice: *database monitoring*, *job monitoring*, *model monitoring* and *data quality monitoring*. The general concept has no single home. Proposal: AS.OP, with the four monitoring entries linked by `related to`. Alternatively, treat it as a generic method placed where data work uses it (precedent: root cause analysis).
6. **Experiment tracking (G44): ML.OP vs ML.EV.** It records runs for comparison and reproducibility. That is neither deployment nor evaluation proper. ML.OP's scope (MLOps, registries) fits better, but the tree question "released, served, monitored…" does not name it.
7. **Hyperparameter optimisation (G47): ML.EV vs ML.LP.** It is model selection on validation data (ML.EV: "validation schemes") but also an optimisation procedure (ML.LP: "regularisation and optimisation"). Its delimiting characteristic, choosing settings by held-out performance, points to ML.EV.
8. **Distributed training (G48): ML.LP vs IP.PM.** The AS.DS boundary sends distributed computation models to IP.PM, but this is about learning. Proposal: ML.LP.
9. **Call-level interface (G26): AS.QP vs IP.SS vs IP.IC.** ODBC/JDBC/ADBC is how clients submit queries and receive results (AS.QP). It is also a common way to serve data out (IP.SS) and to extract it (IP.IC). Proposal: AS.QP.
10. **Surrogate key (G36): DM.RD vs DM.AM.** It is a key, so DM.RD by genus. Kimball makes it central to dimensional modelling. Proposal: DM.RD, linked from *dimension table*.
11. **Geospatial data (G56): no clean home.** DM.SE covers structure and encoding; DM.NR covers data models. The OGC geometry model is a data model, but not one of the families DM.NR names. Proposal: DM.SE (a data type and encoding), or widen the DM.NR scope. Either is a model change to record.
12. **Data skipping and predicate pushdown (G4, G9): AS.SE vs AS.QP.** The statistics are stored layout (AS.SE), while their use is planning (AS.QP). Proposal: data skipping in AS.SE and pushdown in AS.QP, linked by `requires`.
13. **Row lineage vs data lineage (G63; label clash).** Iceberg v3 "row lineage" means stable row IDs for change tracking (IP.IC), not provenance (MS.LP). Any alias import must not attach "row lineage" to *data lineage*.
14. **HTAP (G16b): AS.DT vs AS.AA.** It is a system category (AS.DT) when one engine does both workloads, and an arrangement (AS.AA) when it is built from a row store plus a columnar replica. Proposal: AS.DT.
