# Enterprise data platforms → Data Reference Model: coverage crosswalk (snapshot 2026-12-01)

Products are never entries (MODEL §5). Each service is broken into the vendor-neutral concepts it implements. Every concept is placed with MODEL §2.1: the question it primarily answers, with ties settled by its delimiting characteristic. Its status is matched against `tree.md` (snapshot 2026-12-01).

**Status:** ENTRY = an exact or near-exact entry exists; PLANNED = listed under Planned; GAP Gnn = missing from both lists (see table 2).
**Reading table 1:** the Concepts, Home and Status cells are parallel lists separated by ` · `, so the n-th item in each cell belongs together.

**How names were checked (web, 2026-12-01).** Each of these was confirmed by a web search:
- **Google (Next '26, April 2026 renames):**
  - Dataplex Universal Catalog → Knowledge Catalog
  - BigLake → Google Cloud Lakehouse
  - Dataproc → Managed Service for Apache Spark
  - Cloud Composer → Managed Service for Apache Airflow
  - Looker Studio → Data Studio
  - Vertex AI → Gemini Enterprise Agent Platform, which renamed its parts:
    - Vertex AI Search → Agent Search
    - Vertex AI Vector Search → Vector Search
    - Agent Engine → Agent Runtime
    - Vertex AI Pipelines → Agent Platform Pipelines
  - Analytics Hub → BigQuery sharing
  - Source: G-gen monthly roundup (April 2026), plus Google Cloud blog and docs.
- **Microsoft:**
  - Azure AI Foundry → Microsoft Foundry
  - Azure AI Services → Foundry Tools
  - Azure AI Search → Foundry IQ (Azure AI Search). The date of this rebrand was not confirmed.
  - Fabric IQ, OneLake security, Fabric data agents, and Purview Unified Catalog data quality are all current.
- **AWS:**
  - QuickSight → Quick Suite → Amazon Quick → **AWS Quick / AWS Quick Sight** (reported for about 9 Nov 2026 by a third party; not confirmed by AWS).
  - SageMaker Unified Studio and SageMaker Catalog (built on DataZone) are current.
  - S3 Tables and S3 Vectors are GA.
  - re:Invent 2026 had not yet reported at the time of writing.
- **Databricks:**
  - DLT → Lakeflow Spark Declarative Pipelines
  - Lakebase is GA.
  - Data Quality Monitoring is in public preview (Feb 2026) and appears to succeed Lakehouse Monitoring. That succession is inferred, not confirmed.
  - Unity Catalog now has metric views, ABAC, domains and lineage.
  - Agent Bricks, Databricks One and Genie are current.
- **Snowflake:**
  - Horizon Catalog, with the Polaris/Iceberg REST catalog, is current.
  - Openflow, Cortex AISQL, Cortex Agents and Snowflake Intelligence are GA.
  - Snowflake Postgres comes from the Crunchy Data acquisition.
  - Semantic views, Business Ontology (preview) and the Open Semantic Interchange are current.
- **Ownership changes:**
  - Fivetran and dbt Labs completed their merger on 2026-06-01.
  - IBM completed its Confluent acquisition on 2026-03-17.
  - Salesforce completed its Informatica acquisition on 2025-11-18; Informatica feeds Data 360.
- **Oracle:** Oracle AI Database 26ai and Autonomous AI Lakehouse, announced October 2025.

Anything not listed above uses its long-standing product name.

---

## 1. Service → concept crosswalk

| Platform | Service (current name) | Concepts | Home | Status |
|---|---|---|---|---|
| Databricks | Delta Lake (open table format) | table format · columnar file format · ACID · optimistic concurrency control · time travel / table versions · deletion vectors, compaction, file layout · change data feed | AS.SE · AS.SE · AS.TC · AS.TC · DM.AM · AS.SE · IP.IC | PLANNED · PLANNED · ENTRY · GAP G21 · GAP G44 · GAP G60 · GAP G58 |
| Databricks | Liquid clustering, predictive optimization, data skipping | data skipping / clustering · statistics for pruning · performance tuning | AS.SE · AS.QP · AS.OP | GAP G09 · PLANNED (cardinality estimation) · PLANNED |
| Databricks | Unity Catalog (catalog, metastore) | data catalogue · system catalogue / metastore · data asset · dataset discovery · business glossary (Glossary) · data domain (Domains) | MS.CD · MS.MF · MS.CD · MS.CD · MS.VO · GV.OA | ENTRY · GAP G38 · PLANNED · ENTRY · ENTRY · GAP G39 |
| Databricks | Unity Catalog access control (privileges, ABAC, governed tags, row filters, column masks) | authorisation · role-based access control · attribute-based access control · security label · fine-grained access control · data masking · least privilege | SP.AC · SP.AC · SP.AC · SP.CL · SP.AC · SP.DI · SP.AC | ENTRY · ENTRY · ENTRY · ENTRY · GAP G01 · GAP G02 · ENTRY |
| Databricks | Unity Catalog lineage, audit and system tables | data lineage · impact analysis · audit trail · job monitoring · FinOps (billing tables) | MS.LP · MS.LP · SP.AC · IP.DO · AS.OP | ENTRY · ENTRY · ENTRY · PLANNED · GAP G07 |
| Databricks | Unity Catalog data classification | sensitive data discovery · data classification (security) · sensitive data | SP.CL · SP.CL · SP.CL | GAP G40 · ENTRY · PLANNED |
| Databricks | Unity Catalog metric views | semantic layer · metric · derived measure · measure additivity | AB.MS · AB.MS · AB.MS · AB.MS | PLANNED · ENTRY · ENTRY · ENTRY |
| Databricks | Data Quality Monitoring (public preview; formerly Lakehouse Monitoring) | data quality monitoring · data observability · data drift · anomaly detection · model monitoring | DQ.VM · DQ.VM · DQ.VM · ML.PD · ML.OP | ENTRY · GAP G36 · ENTRY · ENTRY · PLANNED |
| Databricks | Lakeflow Connect | data ingestion · change data capture · source system · incremental loading | IP.IC · IP.IC · IP.IC · IP.TR | ENTRY · ENTRY · PLANNED · ENTRY |
| Databricks | Lakeflow Spark Declarative Pipelines (formerly DLT), expectations | declarative transformation pipeline · data quality rule · data validation · materialised view / incremental view maintenance · stream processing · layered data architecture (medallion) | IP.TR · DQ.VM · DQ.VM · AS.QP · IP.PM · AS.AA | GAP G43 · ENTRY · ENTRY · ENTRY / PLANNED · ENTRY · PLANNED |
| Databricks | Lakeflow Jobs | workflow orchestration · task dependency graph · job scheduling · retry with backoff · backfill · idempotency | IP.PO · IP.PO · IP.PO · IP.PO · IP.PO · IP.PO | PLANNED · PLANNED · PLANNED · PLANNED · PLANNED · ENTRY |
| Databricks | Lakeflow Designer | data transformation (visual ETL) · extract, transform, load | IP.TR · IP.TR | PLANNED · ENTRY |
| Databricks | Apache Spark runtime and Structured Streaming | distributed data processing model · batch processing · stream processing · micro-batch · checkpointing · delivery guarantee (exactly-once) | IP.PM · IP.PM · IP.PM · IP.PM · IP.PO · IP.PM | GAP G03 · ENTRY · ENTRY · ENTRY (scope of stream processing) · ENTRY · ENTRY |
| Databricks | Databricks SQL (serverless, Photon) | analytical database · data warehouse · lakehouse · vectorised query execution · query result cache · disaggregated storage and compute · serverless computing · elasticity | AS.DT · AS.AA · AS.AA · AS.QP · AS.QP · AS.AA · AS.AP · AS.AP | ENTRY · ENTRY · ENTRY · GAP G23 · GAP G22 · GAP G08 · GAP G30 · PLANNED |
| Databricks | Lakebase (managed Postgres, Neon-based) | transactional database · relational database · HTAP (synced tables to lakehouse) · disaggregated storage and compute | AS.DT · AS.DT · AS.DT · AS.AA | ENTRY · PLANNED · GAP G16 · GAP G08 |
| Databricks | Lakehouse Federation | data federation · data virtualisation | AS.AA · AS.AA | ENTRY · ENTRY (alias of data federation) |
| Databricks | Delta Sharing, Marketplace | data sharing · data marketplace · data sharing agreement | IP.SS · IP.SS · GV.OA | ENTRY · ENTRY · ENTRY |
| Databricks | Clean Rooms | data clean room · privacy-enhancing technology | SP.DI · SP.DI | PLANNED · PLANNED |
| Databricks | AI/BI Dashboards, Genie, Databricks One | dashboard · natural-language interface to databases · self-service analytics · AI agent | AB.RB · AS.QP · AB.RB · ML.OP | ENTRY · GAP G05 · PLANNED · GAP G04 |
| Databricks | Agent Bricks (Mosaic AI) | AI agent · retrieval-augmented generation · LLM-as-a-judge · synthetic data (evaluation sets) · fine-tuning · information extraction | ML.OP · ML.RS · ML.EV · SP.DI · ML.LP · MS.CM | GAP G04 · ENTRY · PLANNED · GAP G17 · ENTRY · GAP G13 |
| Databricks | Mosaic AI Model Serving, Foundation Model APIs, AI Functions (ai_query) | model serving · general-purpose AI model · AI functions in SQL · large language model | ML.OP · ML.LP · ML.OP · ML.LP | PLANNED · GAP G26 · GAP G52 · PLANNED |
| Databricks | Mosaic AI Vector Search | vector index · nearest-neighbour search · hybrid search · vector database | AS.SE · ML.RS · ML.RS · AS.DT | PLANNED · PLANNED · PLANNED · PLANNED |
| Databricks | AI Gateway (Unity AI Gateway) | API gateway · guardrail · usage tracking | IP.SS · ML.OP · ML.OP | GAP G34 · PLANNED · PLANNED (model monitoring) |
| Databricks | Managed MLflow 3 (tracking, registry, tracing, evaluation) | ML metadata store / experiment tracking · model registry · LLM tracing · MLOps · LLM-as-a-judge | ML.OP · ML.OP · ML.OP · ML.OP · ML.EV | GAP G11 · PLANNED · GAP G51 · ENTRY · PLANNED |
| Databricks | Feature engineering in Unity Catalog, online feature store | feature store · point-in-time correctness · training-serving skew · feature engineering | ML.FR · ML.FR · ML.FR · ML.FR | PLANNED · PLANNED · PLANNED · PLANNED |
| Databricks | Notebooks, Databricks Apps | computational notebook · data serving (data apps) | AB.ED · IP.SS | GAP G06 · ENTRY |
| Databricks | Asset Bundles, Git folders | continuous integration · continuous delivery · infrastructure as code · version control | IP.DO · IP.DO · IP.DO · IP.DO | ENTRY · ENTRY · ENTRY · PLANNED |
| Microsoft | OneLake (shortcuts, mirroring, OneLake security) | data lake · object storage · data federation (shortcuts) · change data capture / replication (mirroring) · fine-grained access control · table format (Delta, Iceberg) | AS.AA · AS.DS · AS.AA · IP.IC / AS.DS · SP.AC · AS.SE | ENTRY · PLANNED · ENTRY · ENTRY / ENTRY · GAP G01 · PLANNED |
| Microsoft | Fabric Lakehouse, Fabric Data Warehouse | lakehouse · data warehouse · analytical database · disaggregated storage and compute · column-oriented storage · materialised view (materialized lake views) | AS.AA · AS.AA · AS.DT · AS.AA · AS.SE · AS.QP | ENTRY · ENTRY · ENTRY · GAP G08 · ENTRY · ENTRY |
| Microsoft | SQL database in Fabric, Azure SQL, Azure Database for PostgreSQL | transactional database · relational database · HTAP (auto-mirroring) · system-versioned temporal tables · row-level security · dynamic data masking | AS.DT · AS.DT · AS.DT · DM.AM · SP.AC · SP.DI | ENTRY · PLANNED · GAP G16 · GAP G44 · GAP G01 · GAP G02 |
| Microsoft | Azure Cosmos DB | document database · key-value store · consistency model (five levels) · eventual consistency · replication · sharding · change feed · vector index | AS.DT · AS.DT · AS.TC · AS.TC · AS.DS · AS.DS · IP.IC · AS.SE | PLANNED · ENTRY · GAP G18 · ENTRY · ENTRY · ENTRY · GAP G58 · PLANNED |
| Microsoft | Data Factory in Fabric (pipelines, Dataflow Gen2, copy job), Azure Data Factory | data integration · ETL · ELT · data ingestion · workflow orchestration · schema mapping · incremental loading | IP.TR · IP.TR · IP.TR · IP.IC · IP.PO · IP.TR · IP.TR | ENTRY · ENTRY · ENTRY · ENTRY · PLANNED · ENTRY · ENTRY |
| Microsoft | Apache Airflow job (Fabric) | workflow orchestration · task dependency graph | IP.PO · IP.PO | PLANNED · PLANNED |
| Microsoft | Fabric Data Engineering (Spark, notebooks) | distributed data processing model · computational notebook | IP.PM · AB.ED | GAP G03 · GAP G06 |
| Microsoft | Real-Time Intelligence: Eventstream, Real-Time hub | stream processing · event · publish-subscribe · event-driven architecture | IP.PM · IP.IC · IP.IC · AS.AA | ENTRY · PLANNED · ENTRY · GAP G14 |
| Microsoft | Real-Time Intelligence: Eventhouse (KQL), Azure Data Explorer | time-series database · analytical database · log analytics (search) | AS.DT · AS.DT · AS.DT | PLANNED · ENTRY · PLANNED (search engine) |
| Microsoft | Real-Time Intelligence: Activator, anomaly detector | complex event processing · anomaly detection | IP.PM · ML.PD | GAP G27 · ENTRY |
| Microsoft | Azure Event Hubs, Azure Stream Analytics, Event Grid | message broker · event log · windowing · watermark · schema registry · event-driven architecture | IP.IC · IP.IC · IP.PM · IP.PM · MS.MF · AS.AA | ENTRY · ENTRY · ENTRY · ENTRY · GAP G37 · GAP G14 |
| Microsoft | Power BI (semantic models, Direct Lake, DirectQuery, reports, RLS) | semantic layer · OLAP storage modes · dashboard · report · self-service analytics · row-level security · in-memory columnar engine | AB.MS · AB.RB · AB.RB · AB.RB · AB.RB · SP.AC · AS.DT | PLANNED · GAP G57 · ENTRY · PLANNED · PLANNED · GAP G01 · GAP G25 |
| Microsoft | Copilot in Power BI, Fabric data agents | natural-language interface to databases · AI agent | AS.QP · ML.OP | GAP G05 · GAP G04 |
| Microsoft | Fabric IQ (ontology, digital twin builder) | ontology · knowledge graph · semantic layer · digital twin | MS.VO · MS.VO · AB.MS · DM.CL | ENTRY · PLANNED · PLANNED · GAP G35 |
| Microsoft | Fabric capacities, capacity metrics | FinOps · workload management · elasticity | AS.OP · AS.OP · AS.AP | GAP G07 · GAP G56 · PLANNED |
| Microsoft | Fabric Git integration, deployment pipelines | version control · continuous delivery · deployment environment | IP.DO · IP.DO · IP.DO | PLANNED · ENTRY · ENTRY (section of continuous delivery) |
| Microsoft | Purview Unified Catalog (data products, governance domains, glossary, data quality, Data Map) | data catalogue · data product · data domain · business glossary · data quality rule · data quality measure · data profiling · metadata harvesting (scans) · data stewardship | MS.CD · GV.OA · GV.OA · MS.VO · DQ.VM · DQ.DM · DQ.PA · MS.MF · GV.OA | ENTRY · PLANNED · GAP G39 · ENTRY · ENTRY · ENTRY · ENTRY · ENTRY (scope of metadata registry; no entry) · ENTRY |
| Microsoft | Purview lineage, access policies, workflows | data lineage · access request workflow · authorisation | MS.LP · SP.AC · SP.AC | ENTRY · GAP G42 · ENTRY |
| Microsoft | Purview Information Protection (sensitivity labels, auto-labelling) | security label · data classification (security) · sensitive data discovery · encryption · handling rule | SP.CL · SP.CL · SP.CL · SP.CR · SP.CL | ENTRY · ENTRY · GAP G40 · ENTRY · PLANNED |
| Microsoft | Purview Data Loss Prevention, DSPM / DSPM for AI | data loss prevention · data security posture management | SP.CL · SP.CL | PLANNED · GAP G64 |
| Microsoft | Purview Data Lifecycle Mgmt, Records Mgmt, eDiscovery, Compliance Manager | retention schedule · record · disposition · legal hold · electronic discovery · compliance obligation · control (risk) | GV.RR · GV.RR · GV.RR · GV.RR · GV.RR · GV.RC · GV.RC | ENTRY · ENTRY · ENTRY · PLANNED · GAP G29 · ENTRY · ENTRY |
| Microsoft | Microsoft Priva | data subject rights · privacy risk · consent | SP.PR · SP.PR · SP.PR | PLANNED · PLANNED · ENTRY |
| Microsoft | Microsoft Entra ID | identity and access management · authentication · identity federation / SSO · privileged access management | SP.AC · SP.AC · SP.AC · SP.AC | PLANNED · ENTRY · GAP G55 · PLANNED |
| Microsoft | Azure Key Vault, Managed HSM | key management · cryptographic key · hardware security module · customer-managed keys | SP.CR · SP.CR · SP.CR · SP.CR | ENTRY · ENTRY · PLANNED · GAP G41 |
| Microsoft | Azure confidential computing, Private Link | trusted execution environment · confidential computing · network data perimeter | SP.DI · SP.DI · SP.CL | PLANNED · GAP G53 · GAP G54 |
| Microsoft | Azure Storage (ADLS Gen2, Blob access tiers, immutable storage) | object storage · distributed file system (hierarchical namespace) · storage tiering · WORM storage | AS.DS · AS.DS · AS.OP · GV.RR | PLANNED · PLANNED · GAP G10 · GAP G28 |
| Microsoft | Azure Backup, geo-replication, Azure Databricks | backup · disaster recovery · failover · RPO / RTO | AS.OP · AS.OP · AS.OP · AS.OP | ENTRY · PLANNED · ENTRY · ENTRY |
| Microsoft | Azure Machine Learning | MLOps · model registry · ML metadata store · automated machine learning · explainability · fairness (AI) · model monitoring · data labelling | ML.OP · ML.OP · ML.OP · ML.LP · ML.EV · GV.ET · ML.OP · ML.FR | ENTRY · PLANNED · GAP G11 · GAP G19 · GAP G15 · ENTRY · PLANNED · PLANNED |
| Microsoft | Microsoft Foundry (Foundry Models, Agent Service, evaluations, prompt flow, distillation) | general-purpose AI model · AI agent · tool use · LLM-as-a-judge · hallucination (groundedness) · prompt engineering · knowledge distillation · fine-tuning | ML.LP · ML.OP · ML.OP · ML.EV · ML.EV · ML.LP · ML.LP · ML.LP | GAP G26 · GAP G04 · GAP G50 · PLANNED · PLANNED · GAP G12 · GAP G33 · ENTRY |
| Microsoft | Foundry IQ (Azure AI Search) | search engine · inverted index · BM25 · hybrid search · re-ranking (semantic ranker) · vector index · RAG · document chunking | AS.DT · AS.SE · ML.RS · ML.RS · ML.RS · AS.SE · ML.RS · ML.RS | PLANNED · PLANNED · ENTRY · PLANNED · PLANNED · PLANNED · ENTRY · PLANNED |
| Microsoft | Foundry Tools (Document Intelligence, Content Safety, Language PII) | information extraction · guardrail · sensitive data discovery | MS.CM · ML.OP · SP.CL | GAP G13 · PLANNED · GAP G40 |
| Microsoft | Azure API Management (AI gateway) | API gateway | IP.SS | GAP G34 |
| Microsoft | Azure Synapse Analytics (dedicated SQL pools, legacy) | MPP database · data warehouse | AS.DS · AS.AA | GAP G46 · ENTRY |
| AWS | Amazon S3 (storage classes, Intelligent-Tiering, Glacier, Object Lock, Replication) | object storage · storage tiering · archiving · WORM storage · replication · consistency model (strong read-after-write) | AS.DS · AS.OP · GV.RR · GV.RR · AS.DS · AS.TC | PLANNED · GAP G10 · PLANNED · GAP G28 · ENTRY · GAP G18 |
| AWS | Amazon S3 Tables | table format · compaction · system catalogue | AS.SE · AS.SE · MS.MF | PLANNED · GAP G60 · GAP G38 |
| AWS | Amazon S3 Vectors | vector database · vector index · nearest-neighbour search | AS.DT · AS.SE · ML.RS | PLANNED · PLANNED · PLANNED |
| AWS | SageMaker lakehouse architecture (Glue Data Catalog + Lake Formation) | lakehouse · system catalogue / metastore · fine-grained access control (data cell filters) · attribute-based access control (LF-Tags) | AS.AA · MS.MF · SP.AC · SP.AC | ENTRY · GAP G38 · GAP G01 · ENTRY |
| AWS | SageMaker Catalog (built on DataZone) | data catalogue · data product · business glossary · data domain · access request workflow · data lineage (OpenLineage) · data quality measure · automated classification | MS.CD · GV.OA · MS.VO · GV.OA · SP.AC · MS.LP · DQ.DM · SP.CL | ENTRY · PLANNED · ENTRY · GAP G39 · GAP G42 · ENTRY · ENTRY · GAP G40 |
| AWS | SageMaker Unified Studio | computational notebook · data catalogue · ML/analytics workspace | AB.ED · MS.CD · n/a (product) | GAP G06 · ENTRY · n/a |
| AWS | AWS Glue (ETL, crawlers, Data Quality, Schema Registry) | extract, transform, load · schema inference · data quality rule · schema registry · distributed data processing model | IP.TR · DM.SE · DQ.VM · MS.MF · IP.PM | ENTRY · PLANNED · ENTRY · GAP G37 · GAP G03 |
| AWS | Amazon Athena | data federation (federated query) · schema-on-read · serverless computing · declarative query language | AS.AA · DM.SE · AS.AP · AS.QP | ENTRY · ENTRY · GAP G30 · ENTRY |
| AWS | Amazon Redshift (Serverless, RA3, zero-ETL, data sharing, ML) | data warehouse · MPP database · disaggregated storage and compute · zone maps · materialised view · row-level security · dynamic data masking · data sharing · in-database ML · workload management | AS.AA · AS.DS · AS.AA · AS.SE · AS.QP · SP.AC · SP.DI · IP.SS · ML.OP · AS.OP | ENTRY · GAP G46 · GAP G08 · GAP G09 · ENTRY · GAP G01 · GAP G02 · ENTRY · GAP G59 · GAP G56 |
| AWS | Amazon EMR | distributed data processing model · distributed file system | IP.PM · AS.DS | GAP G03 · PLANNED |
| AWS | Zero-ETL integrations, AWS DMS, AppFlow | change data capture · replication · data ingestion · zero-ETL | IP.IC · AS.DS · IP.IC · IP.IC | ENTRY · ENTRY · ENTRY · GAP G67 |
| AWS | Amazon Kinesis Data Streams, Amazon Data Firehose, Amazon MSK | event log · message broker · publish-subscribe · data ingestion · tiered storage (MSK) | IP.IC · IP.IC · IP.IC · IP.IC · AS.OP | ENTRY · ENTRY · ENTRY · ENTRY · GAP G10 |
| AWS | Amazon Managed Service for Apache Flink | stream processing · event time · watermark · windowing · checkpointing · complex event processing | IP.PM · IP.PM · IP.PM · IP.PM · IP.PO · IP.PM | ENTRY · ENTRY · ENTRY · ENTRY · ENTRY · GAP G27 |
| AWS | Amazon EventBridge, SNS, SQS | event-driven architecture · publish-subscribe · message broker · dead-letter queue | AS.AA · IP.IC · IP.IC · IP.IC | GAP G14 · ENTRY · ENTRY · PLANNED |
| AWS | Amazon MWAA, AWS Step Functions | workflow orchestration · retry with backoff · task dependency graph | IP.PO · IP.PO · IP.PO | PLANNED · PLANNED · PLANNED |
| AWS | Amazon Aurora, RDS, Aurora DSQL | relational database · transactional database · disaggregated storage and compute · distributed database · replication | AS.DT · AS.DT · AS.AA · AS.DS · AS.DS | PLANNED · ENTRY · GAP G08 · ENTRY · ENTRY |
| AWS | Amazon DynamoDB | key-value store · document database · sharding · consistency model · optimistic concurrency (conditional writes) · change data capture (Streams) | AS.DT · AS.DT · AS.DS · AS.TC · AS.TC · IP.IC | ENTRY · PLANNED · ENTRY · GAP G18 · GAP G21 · ENTRY |
| AWS | Amazon Neptune, ElastiCache / MemoryDB, Timestream, DocumentDB | graph database · in-memory database / cache · time-series database · document database | AS.DT · AS.DT · AS.DT · AS.DT | PLANNED · GAP G25 / G22 · PLANNED · PLANNED |
| AWS | Amazon OpenSearch Service | search engine · inverted index · vector index · hybrid search · BM25 | AS.DT · AS.SE · AS.SE · ML.RS · ML.RS | PLANNED · PLANNED · PLANNED · PLANNED · ENTRY |
| AWS | AWS Quick / Quick Sight (formerly QuickSight; rename reported Nov 2026) | dashboard · report · natural-language interface to databases · AI agent · embedded analytics · in-memory engine (SPICE) | AB.RB · AB.RB · AS.QP · ML.OP · IP.SS · AS.DT | ENTRY · PLANNED · GAP G05 · GAP G04 · GAP G62 · GAP G25 |
| AWS | Amazon SageMaker AI (training, Autopilot/Canvas, Clarify, Model Monitor, Ground Truth, Feature Store, Model Registry, MLflow) | MLOps · automated machine learning · explainability · algorithmic bias · model monitoring · data drift · data labelling · feature store · model registry · ML metadata store · model card | ML.OP · ML.LP · ML.EV · GV.ET · ML.OP · DQ.VM · ML.FR · ML.FR · ML.OP · ML.OP · ML.EV | ENTRY · GAP G19 · GAP G15 · ENTRY · PLANNED · ENTRY · PLANNED · PLANNED · PLANNED · GAP G11 · PLANNED |
| AWS | Amazon Bedrock (models, Knowledge Bases, Guardrails, Model Distillation, Prompt Management, Data Automation, Evaluations) | general-purpose AI model · RAG · guardrail · knowledge distillation · prompt engineering · information extraction · LLM-as-a-judge · fine-tuning | ML.LP · ML.RS · ML.OP · ML.LP · ML.LP · MS.CM · ML.EV · ML.LP | GAP G26 · ENTRY · PLANNED · GAP G33 · GAP G12 · GAP G13 · PLANNED · ENTRY |
| AWS | Amazon Bedrock AgentCore (Runtime, Gateway, Memory, Identity, Observability) | AI agent · tool use · API gateway · LLM tracing · authentication (agent identity) | ML.OP · ML.OP · IP.SS · ML.OP · SP.AC | GAP G04 · GAP G50 · GAP G34 · GAP G51 · ENTRY |
| AWS | Amazon Textract, Comprehend (PII detection) | information extraction · sensitive data discovery | MS.CM · SP.CL | GAP G13 · GAP G40 |
| AWS | AWS Clean Rooms (incl. differential privacy, ML) | data clean room · differential privacy · aggregation threshold | SP.DI · SP.DI · SP.DI | PLANNED · ENTRY · GAP G49 |
| AWS | AWS Entity Resolution | entity resolution · probabilistic record linkage · data standardisation | DQ.CR · DQ.CR · DQ.CR | ENTRY · ENTRY · ENTRY |
| AWS | AWS Data Exchange | data marketplace · data sharing | IP.SS · IP.SS | ENTRY · ENTRY |
| AWS | Amazon Macie | sensitive data discovery · data classification (security) | SP.CL · SP.CL | GAP G40 · ENTRY |
| AWS | AWS IAM, IAM Identity Center | identity and access management · least privilege · ABAC · identity federation | SP.AC · SP.AC · SP.AC · SP.AC | PLANNED · ENTRY · ENTRY · GAP G55 |
| AWS | AWS KMS, CloudHSM, Nitro Enclaves | key management · customer-managed keys · hardware security module · trusted execution environment | SP.CR · SP.CR · SP.CR · SP.DI | ENTRY · GAP G41 · PLANNED · PLANNED |
| AWS | AWS CloudTrail, AWS Backup | audit trail · backup · WORM (vault lock) | SP.AC · AS.OP · GV.RR | ENTRY · ENTRY · GAP G28 |
| AWS | AWS Cost Explorer, Cost and Usage Report | FinOps | AS.OP | GAP G07 |
| AWS | AWS European Sovereign Cloud | data sovereignty · data residency | GV.RC · GV.RC | PLANNED · PLANNED |
| Google Cloud | BigQuery (storage, Dremel engine, editions, BI Engine) | analytical database · data warehouse · disaggregated storage and compute · serverless computing · column-oriented storage · partitioning and clustering · query result cache · approximate aggregation · time travel · table clone/snapshot | AS.DT · AS.AA · AS.AA · AS.AP · AS.SE · AS.SE · AS.QP · AS.QP · DM.AM · AS.SE | ENTRY · ENTRY · GAP G08 · GAP G30 · ENTRY · GAP G09 · GAP G22 · GAP G24 · GAP G44 · GAP G45 |
| Google Cloud | BigQuery security (row-level security, column-level security via policy tags, dynamic data masking, authorized views) | fine-grained access control · data masking · security label · ABAC | SP.AC · SP.DI · SP.CL · SP.AC | GAP G01 · GAP G02 · ENTRY · ENTRY |
| Google Cloud | BigQuery continuous queries, materialized views, change history | stream processing · materialised view · incremental view maintenance · change data capture | IP.PM · AS.QP · AS.QP · IP.IC | ENTRY · ENTRY · PLANNED · ENTRY |
| Google Cloud | BigQuery ML, AI functions (AI.GENERATE etc.), vector search | in-database ML · AI functions in SQL · forecasting (ARIMA_PLUS) · anomaly detection · vector index · nearest-neighbour search · embedding | ML.OP · ML.OP · ST.MR · ML.PD · AS.SE · ML.RS · ML.FR | GAP G59 · GAP G52 · PLANNED · ENTRY · PLANNED · PLANNED · ENTRY |
| Google Cloud | BigQuery Graph, Spanner Graph | property graph model · graph database · graph query language (GQL) | DM.NR · AS.DT · AS.QP | ENTRY · PLANNED · GAP G61 |
| Google Cloud | BigQuery sharing (formerly Analytics Hub), data clean rooms, aggregation threshold, differential privacy | data sharing · data marketplace · data clean room · aggregation threshold · differential privacy | IP.SS · IP.SS · SP.DI · SP.DI · SP.DI | ENTRY · ENTRY · PLANNED · GAP G49 · ENTRY |
| Google Cloud | BigQuery Omni, cross-cloud lakehouse | data federation · disaggregated storage and compute | AS.AA · AS.AA | ENTRY · GAP G08 |
| Google Cloud | Google Cloud Lakehouse (formerly BigLake; managed Iceberg tables, Iceberg REST catalog) | lakehouse · table format · system catalogue / metastore · multi-table transactions · fine-grained access control | AS.AA · AS.SE · MS.MF · AS.TC · SP.AC | ENTRY · PLANNED · GAP G38 · ENTRY (transaction) · GAP G01 |
| Google Cloud | Knowledge Catalog (formerly Dataplex Universal Catalog) | data catalogue · dataset discovery · business glossary · data profiling · data quality rule · data lineage · metadata harvesting · knowledge graph ("context graph") · semantic layer (aggregates BigQuery measures, LookML) | MS.CD · MS.CD · MS.VO · DQ.PA · DQ.VM · MS.LP · MS.MF · MS.VO · AB.MS | ENTRY · ENTRY · ENTRY · ENTRY · ENTRY · ENTRY · ENTRY (scope of metadata registry; no entry) · PLANNED · PLANNED |
| Google Cloud | Managed Service for Apache Spark (formerly Dataproc) | distributed data processing model | IP.PM | GAP G03 |
| Google Cloud | Dataflow (Apache Beam) | stream processing · batch processing · event time · watermark · windowing · delivery guarantee | IP.PM ×6 | ENTRY · ENTRY · ENTRY · ENTRY · ENTRY · ENTRY |
| Google Cloud | Pub/Sub, Datastream, Eventarc | publish-subscribe · message broker · change data capture · schema registry (Pub/Sub schemas) · event-driven architecture | IP.IC · IP.IC · IP.IC · MS.MF · AS.AA | ENTRY · ENTRY · ENTRY · GAP G37 · GAP G14 |
| Google Cloud | Managed Service for Apache Airflow (formerly Cloud Composer) | workflow orchestration · task dependency graph · backfill | IP.PO · IP.PO · IP.PO | PLANNED · PLANNED · PLANNED |
| Google Cloud | Dataform, Cloud Data Fusion | declarative transformation pipeline · ELT · ETL · data quality rule (assertions) | IP.TR · IP.TR · IP.TR · DQ.VM | GAP G43 · ENTRY · ENTRY · ENTRY |
| Google Cloud | Spanner, AlloyDB (columnar engine), Cloud SQL, Bigtable, Firestore, Memorystore | distributed database · consistency model (external consistency) · linearizability · HTAP · wide-column store · document database · in-memory database / cache | AS.DS · AS.TC · AS.TC · AS.DT · AS.DT · AS.DT · AS.DT | ENTRY · GAP G18 · PLANNED · GAP G16 · PLANNED · PLANNED · GAP G25 / G22 |
| Google Cloud | Cloud Storage (Autoclass, Bucket Lock) | object storage · storage tiering · WORM storage | AS.DS · AS.OP · GV.RR | PLANNED · GAP G10 · GAP G28 |
| Google Cloud | Looker (LookML, Conversational Analytics, BI agents, MCP server) | semantic layer · metric · natural-language interface to databases · AI agent · embedded analytics | AB.MS · AB.MS · AS.QP · ML.OP · IP.SS | PLANNED · ENTRY · GAP G05 · GAP G04 · GAP G62 |
| Google Cloud | Data Studio (formerly Looker Studio) | dashboard · report · self-service analytics | AB.RB · AB.RB · AB.RB | ENTRY · PLANNED · PLANNED |
| Google Cloud | Gemini Enterprise Agent Platform (formerly Vertex AI): Model Garden, Agent Studio, Agent Runtime, Managed Training, Pipelines, Model Registry, Feature Store, Model Monitoring, Experiments, AutoML, Explainable AI | general-purpose AI model · AI agent · prompt engineering · MLOps · model registry · feature store · model monitoring · ML metadata store · automated machine learning · explainability · fine-tuning | ML.LP · ML.OP · ML.LP · ML.OP · ML.OP · ML.FR · ML.OP · ML.OP · ML.LP · ML.EV · ML.LP | GAP G26 · GAP G04 · GAP G12 · ENTRY · PLANNED · PLANNED · PLANNED · GAP G11 · GAP G19 · GAP G15 · ENTRY |
| Google Cloud | Agent Search (formerly Vertex AI Search), Vector Search | search engine · hybrid search · dense retrieval · RAG · nearest-neighbour search · vector index · recommender system (commerce) | AS.DT · ML.RS · ML.RS · ML.RS · ML.RS · AS.SE · ML.RS | PLANNED · PLANNED · ENTRY · ENTRY · PLANNED · PLANNED · PLANNED |
| Google Cloud | Document AI | information extraction | MS.CM | GAP G13 |
| Google Cloud | Model Armor | guardrail · prompt injection | ML.OP · ML.OP | PLANNED · ENTRY |
| Google Cloud | Sensitive Data Protection (formerly Cloud DLP) | sensitive data discovery · data loss prevention · data masking · tokenisation · format-preserving encryption · pseudonymisation | SP.CL · SP.CL · SP.DI · SP.DI · SP.CR · SP.DI | GAP G40 · PLANNED · GAP G02 · PLANNED · GAP G31 · ENTRY |
| Google Cloud | Cloud KMS, Cloud HSM, Cloud EKM, Confidential Computing | key management · customer-managed keys · hardware security module · trusted execution environment | SP.CR · SP.CR · SP.CR · SP.DI | ENTRY · GAP G41 · PLANNED · PLANNED |
| Google Cloud | IAM, VPC Service Controls, Cloud Audit Logs, Assured Workloads | identity and access management · network data perimeter · audit trail · data residency | SP.AC · SP.CL · SP.AC · GV.RC | PLANNED · GAP G54 · ENTRY · PLANNED |
| Snowflake | Storage and compute (micro-partitions, virtual warehouses, Gen2, serverless features) | disaggregated storage and compute · data skipping · column-oriented storage · elasticity · horizontal scaling · vectorised execution · query result cache · serverless computing | AS.AA · AS.SE · AS.SE · AS.AP · AS.AP · AS.QP · AS.QP · AS.AP | GAP G08 · GAP G09 · ENTRY · PLANNED · ENTRY · GAP G23 · GAP G22 · GAP G30 |
| Snowflake | Time Travel, Fail-safe, zero-copy cloning, replication and failover groups | time travel · backup · disaster recovery · table clone/snapshot · replication · failover | DM.AM · AS.OP · AS.OP · AS.SE · AS.DS · AS.OP | GAP G44 · ENTRY · PLANNED · GAP G45 · ENTRY · ENTRY |
| Snowflake | Apache Iceberg tables, Horizon Catalog (Polaris / Iceberg REST) | table format · system catalogue / metastore · data catalogue | AS.SE · MS.MF · MS.CD | PLANNED · GAP G38 · ENTRY |
| Snowflake | Horizon governance (masking policies, row access policies, tag-based masking, aggregation and projection policies, classification, differential privacy, access history, Trust Center) | data masking · fine-grained access control · ABAC · aggregation threshold · sensitive data discovery · differential privacy · audit trail · data lineage · data security posture management | SP.DI · SP.AC · SP.AC · SP.DI · SP.CL · SP.DI · SP.AC · MS.LP · SP.CL | GAP G02 · GAP G01 · ENTRY · GAP G49 · GAP G40 · ENTRY · ENTRY · ENTRY · GAP G64 |
| Snowflake | Data metric functions, data quality monitoring | data quality measure · data quality monitoring · data quality rule | DQ.DM · DQ.VM · DQ.VM | ENTRY · ENTRY · ENTRY |
| Snowflake | Secure Data Sharing, Marketplace, Internal Marketplace, Data Clean Rooms | data sharing · data marketplace · data product · data clean room | IP.SS · IP.SS · GV.OA · SP.DI | ENTRY · ENTRY · PLANNED · PLANNED |
| Snowflake | Openflow (Apache NiFi-based), Snowpipe, Snowpipe Streaming, connectors | data ingestion · change data capture · stream processing · unstructured data ingestion | IP.IC · IP.IC · IP.PM · DM.SE | ENTRY · ENTRY · ENTRY · ENTRY |
| Snowflake | Dynamic Tables, Streams and Tasks, dbt Projects on Snowflake | incremental view maintenance · change feed · job scheduling · task dependency graph · declarative transformation pipeline | AS.QP · IP.IC · IP.PO · IP.PO · IP.TR | PLANNED · GAP G58 · PLANNED · PLANNED · GAP G43 |
| Snowflake | Hybrid Tables (Unistore), Snowflake Postgres (pg_lake) | HTAP · transactional database · relational database · table format | AS.DT · AS.DT · AS.DT · AS.SE | GAP G16 · ENTRY · PLANNED · PLANNED |
| Snowflake | Semantic views, Business Ontology (preview), Open Semantic Interchange | semantic layer · metric · ontology · business glossary | AB.MS · AB.MS · MS.VO · MS.VO | PLANNED · ENTRY · ENTRY · ENTRY |
| Snowflake | Cortex AISQL (AI_COMPLETE, AI_EXTRACT, AI_PARSE_DOCUMENT…), LLM functions | AI functions in SQL · information extraction · general-purpose AI model · embedding | ML.OP · MS.CM · ML.LP · ML.FR | GAP G52 · GAP G13 · GAP G26 · ENTRY |
| Snowflake | Cortex Search, Cortex Analyst, Cortex Agents, Snowflake Intelligence | hybrid search · RAG · natural-language interface to databases · AI agent · tool use | ML.RS · ML.RS · AS.QP · ML.OP · ML.OP | PLANNED · ENTRY · GAP G05 · GAP G04 · GAP G50 |
| Snowflake | Snowflake ML (Feature Store, Model Registry, experiment tracking, ML Observability), ML functions (FORECAST, ANOMALY_DETECTION) | feature store · model registry · ML metadata store · model monitoring · forecasting · anomaly detection · in-database ML | ML.FR · ML.OP · ML.OP · ML.OP · ST.MR · ML.PD · ML.OP | PLANNED · PLANNED · GAP G11 · PLANNED · PLANNED · ENTRY · GAP G59 |
| Snowflake | Snowpark, Notebooks, Streamlit in Snowflake | distributed data processing model · computational notebook · data serving | IP.PM · AB.ED · IP.SS | GAP G03 · GAP G06 · ENTRY |
| Snowflake | Budgets, resource monitors | FinOps · workload management | AS.OP · AS.OP | GAP G07 · GAP G56 |
| Snowflake | Tri-Secret Secure, Snowflake external tokenization | customer-managed keys · tokenisation | SP.CR · SP.DI | GAP G41 · PLANNED |
| Oracle | Oracle AI Database 26ai (converged: relational, JSON, graph, AI Vector Search, Database In-Memory, SQL Firewall, Select AI) | relational database · document model · property graph model · vector index · hybrid search · HTAP (in-memory column store) · natural-language interface to databases · access control (SQL firewall) | AS.DT · DM.NR · DM.NR · AS.SE · ML.RS · AS.DT · AS.QP · SP.AC | PLANNED · ENTRY · ENTRY · PLANNED · PLANNED · GAP G16 · GAP G05 · ENTRY |
| Oracle | Autonomous AI Lakehouse (Iceberg), Select AI Agent, GoldenGate | lakehouse · table format · AI agent · change data capture · replication | AS.AA · AS.SE · ML.OP · IP.IC · AS.DS | ENTRY · PLANNED · GAP G04 · ENTRY · ENTRY |
| SAP | SAP Business Data Cloud (Datasphere, data products, knowledge graph, BDC Connect, SAP HANA Cloud) | data product · semantic layer · knowledge graph · ontology (RDF/OWL/SHACL) · data sharing ("zero-copy") · in-memory database · data federation · data marketplace | GV.OA · AB.MS · MS.VO · MS.VO · IP.SS · AS.DT · AS.AA · IP.SS | PLANNED · PLANNED · PLANNED · ENTRY · ENTRY · GAP G25 · ENTRY · ENTRY |
| SAP | SAP Master Data Governance | master data management · golden record · data quality rule | MS.MR · MS.MR · DQ.VM | ENTRY · ENTRY · ENTRY |
| Palantir | Foundry and AIP (Ontology, Pipeline Builder, HyperAuto) | ontology (operational object model) · digital twin · data integration · data lineage · AI agent | MS.VO · DM.CL · IP.TR · MS.LP · ML.OP | ENTRY · GAP G35 · ENTRY · ENTRY · GAP G04 |
| IBM | watsonx.data, watsonx.governance | lakehouse · data federation · AI governance · model risk management · model card | AS.AA · AS.AA · GV.DR · GV.RC · ML.EV | ENTRY · ENTRY · ENTRY · PLANNED · PLANNED |
| IBM (Confluent) | Confluent Cloud / Platform (Kafka, Flink, Schema Registry, Tableflow, Stream Governance, tiered storage) | event log · message broker · publish-subscribe · stream processing · schema registry · schema compatibility · data contract · storage tiering · change data capture | IP.IC · IP.IC · IP.IC · IP.PM · MS.MF · DM.SE · GV.OA · AS.OP · IP.IC | ENTRY · ENTRY · ENTRY · ENTRY · GAP G37 · PLANNED · ENTRY · GAP G10 · ENTRY |
| Salesforce | Informatica IDMC (CDGC, CDI, Data Quality, MDM), Data 360 | data catalogue · data integration · data quality rule · data cleansing · master data management · survivorship · entity resolution · customer data platform · reverse ETL / activation | MS.CD · IP.TR · DQ.VM · DQ.CR · MS.MR · MS.MR · DQ.CR · MS.MR · IP.SS | ENTRY · ENTRY · ENTRY · ENTRY · ENTRY · PLANNED · ENTRY · GAP G66 · GAP G20 |
| Salesforce | Tableau (Tableau Cloud, Tableau Agent, Pulse) | dashboard · data visualisation · natural-language interface to databases · metric | AB.RB · AB.VC · AS.QP · AB.MS | ENTRY · ENTRY · GAP G05 · ENTRY |
| Fivetran + dbt Labs | Fivetran connectors, dbt (models, tests, Semantic Layer/MetricFlow), Census | data ingestion · ELT · change data capture · declarative transformation pipeline · data test · semantic layer · reverse ETL | IP.IC · IP.TR · IP.IC · IP.TR · DQ.VM · AB.MS · IP.SS | ENTRY · ENTRY · ENTRY · GAP G43 · PLANNED · PLANNED · GAP G20 |
| Apache / Astronomer | Apache Airflow (Astro) | workflow orchestration · task dependency graph · backfill · retry with backoff | IP.PO ×4 | PLANNED · PLANNED · PLANNED · PLANNED |
| Collibra, Alation, Atlan | Enterprise data catalogues | data catalogue · business glossary · data stewardship · data lineage · data product · active metadata · policy | MS.CD · MS.VO · GV.OA · MS.LP · GV.OA · MS.MF · GV.DR | ENTRY · ENTRY · ENTRY · ENTRY · PLANNED · GAP G65 · ENTRY |
| Monte Carlo, Bigeye, Great Expectations | Data observability and testing | data observability · data quality monitoring · data test · schema drift | DQ.VM · DQ.VM · DQ.VM · DQ.VM | GAP G36 · ENTRY · PLANNED · PLANNED |
| Immuta, Privacera | Policy-based data access | ABAC · fine-grained access control · data masking | SP.AC · SP.AC · SP.DI | ENTRY · GAP G01 · GAP G02 |
| Qlik (incl. Talend), ThoughtSpot | BI and integration | dashboard · natural-language interface to databases · in-memory engine · ETL | AB.RB · AS.QP · AS.DT · IP.TR | ENTRY · GAP G05 · GAP G25 · ENTRY |
| MongoDB, Elastic, Pinecone, Neo4j, Redis | Operational, search and vector stores | document database · search engine · vector database · graph database · in-memory database · GraphRAG | AS.DT · AS.DT · AS.DT · AS.DT · AS.DT · ML.RS | PLANNED · PLANNED · PLANNED · PLANNED · GAP G25 · GAP G47 |
| Teradata, Cloudera, Starburst (Trino) | Warehouse, Hadoop-lineage, federated SQL | MPP database · data lake · distributed file system · data federation | AS.DS · AS.AA · AS.DS · AS.AA | GAP G46 · ENTRY · PLANNED · ENTRY |
| Cross-platform | Geospatial (BigQuery GIS, Fabric Maps, Snowflake/Databricks spatial types) | spatial data and spatial index | AS.SE | GAP G32 |
| Cross-platform | Kappa-style streaming lakehouses (Confluent Tableflow, Fabric RTI) | kappa architecture · lambda architecture | AS.AA · AS.AA | GAP G48 · PLANNED |
| Cross-platform | DSPM, "data fabric", "active metadata", "zero-ETL" marketing categories | see VENDOR-ONLY rows G63–G67 | n/a | GAP (vendor-only) |

**Rows in table 1: 154 service rows.**

---

## 2. GAP table

The Defining sources column gives each source's kind, then "opened" (the defining passage or abstract was read this session) or "unverified". **Flag key:**
- **CANDIDATE:** could become an entry.
- **FOLD → X:** a sub-type, alias or section of X.
- **VENDOR-ONLY:** only vendor or analyst definitions were found, so it can only become an alias.

A home marked \* is listed in §4 as a boundary problem.

### 2a. CANDIDATE (35)

| ID | Concept | Home | Kind | Flag | Defining sources | Services implementing it |
|---|---|---|---|---|---|---|
| G01 | Fine-grained access control (row- and column-level security) | SP.AC | design | CANDIDATE | Rizvi, Mendelzon, Sudarshan, Roy, "Extending query rewriting techniques for fine-grained access control", SIGMOD 2004 (peer-reviewed; unverified). Griffiths & Wade, "An authorization mechanism for a relational database system", ACM TODS 1976 (view-based access; peer-reviewed; unverified) | Snowflake row access policies; Unity Catalog row filters/column masks; Lake Formation data cell filters; BigQuery RLS/CLS/authorized views; OneLake security; Power BI RLS; Redshift RLS; Azure SQL RLS; Google Cloud Lakehouse; Immuta |
| G02 | Data masking (static and dynamic) | SP.DI | technique | CANDIDATE (FOLD → de-identification is possible if kept as a section) | NIST SP 800-188 (Sept 2023) §5.2.3 "Data masking tools": programs that "remove or replace designated fields in a dataset while maintaining relationships between tables", with a warning that they are not sufficient for de-identification (guidance; **opened**; describes the tools, gives no glossary definition). ISO/IEC 20889:2018 (standard; unverified). NIST SP 800-122 §4.2 (guidance; unverified) | Snowflake masking policies; Unity Catalog column masks; BigQuery dynamic data masking; Redshift DDM; Azure SQL / Fabric DDM; Sensitive Data Protection; Immuta; Informatica |
| G03 | Distributed data processing model (MapReduce, distributed dataflow) | IP.PM | design | CANDIDATE | Dean & Ghemawat, "MapReduce: Simplified Data Processing on Large Clusters", OSDI 2004: "a programming model and an associated implementation for processing and generating large data sets" (peer-reviewed; **opened**). Zaharia et al., RDDs, NSDI 2012 (peer-reviewed; unverified). Akidau et al., "The Dataflow Model", PVLDB 2015 (peer-reviewed; unverified) | Databricks/Spark; EMR; Managed Service for Apache Spark; Fabric Spark; Glue; Dataflow (Beam); Snowpark |
| G04 | AI agent | ML.OP | design | CANDIDATE | ISO/IEC 22989:2022 3.1.1 "AI agent" (standard; unverified: the clause number is cited from Australian Government AI guidance, a secondary source). Russell & Norvig, *AIMA* 4th ed., ch. 2 (book; unverified). Wooldridge & Jennings, "Intelligent agents: theory and practice", KER 1995 (peer-reviewed; unverified) | Agent Bricks; Genie; Fabric data agents; Copilot Studio; Foundry Agent Service; Cortex Agents; Snowflake Intelligence; Bedrock AgentCore; Agent Platform Agent Runtime; Looker BI agents; Oracle Select AI Agent; Palantir AIP; AWS Quick |
| G05 | Natural-language interface to databases (text-to-SQL) | AS.QP\* | technique | CANDIDATE | Androutsopoulos, Ritchie, Thanisch, "Natural Language Interfaces to Databases – An Introduction", *Natural Language Engineering* 1(1) 1995 (peer-reviewed; **opened**, abstract and metadata only; it introduces "NLIDBs" without a one-line definition, so the body still needs reading). Katsogiannis-Meimarakis & Koutrika, "A survey on deep learning approaches for text-to-SQL", VLDB J 2023 (peer-reviewed; unverified) | Genie; Cortex Analyst; Copilot in Power BI; Fabric data agents; Looker Conversational Analytics; AWS Quick; Tableau Agent; Oracle Select AI; ThoughtSpot; Qlik |
| G06 | Computational notebook | AB.ED\* | design | CANDIDATE | Rule, Tabard, Hollan, "Exploration and Explanation in Computational Notebooks", CHI 2018 (peer-reviewed; unverified: only the abstract, via search, which frames notebooks as combining code, visualisations and text in one document). Kluyver et al., "Jupyter Notebooks", ELPUB 2016 (peer-reviewed; unverified) | Databricks, Fabric, Snowflake, BigQuery Studio / Colab Enterprise, SageMaker Unified Studio notebooks; Hex; Jupyter |
| G07 | FinOps (cloud cost management for data platforms) | AS.OP\* | practice | CANDIDATE | FinOps Foundation (Linux Foundation), "What is FinOps" (updated Nov 2026): "an operational framework and cultural practice which maximizes the business value of technology…" (practitioner work; **opened**). Storment & Fuller, *Cloud FinOps* 2nd ed., O'Reilly 2023 (book; unverified; not independent of the Foundation). A second independent source is still needed for *emerging* | Snowflake budgets/resource monitors; Databricks billing system tables/budgets; Fabric capacity metrics; AWS Cost Explorer/CUR; Azure Cost Management; Google Cloud Billing; FOCUS spec |
| G08 | Disaggregated storage and compute (separation of storage and compute) | AS.AA\* | design | CANDIDATE | Dageville et al., "The Snowflake Elastic Data Warehouse", SIGMOD 2016 (peer-reviewed but vendor-authored; unverified). Vuppalapati et al., "Building an elastic query engine on disaggregated storage", NSDI 2020 (peer-reviewed; unverified). Melnik et al., "Dremel: a decade of interactive SQL analysis at web scale", PVLDB 2020 (peer-reviewed; unverified) | Snowflake; BigQuery; Databricks SQL serverless; Fabric; Redshift RA3/Serverless; Aurora; Lakebase |
| G09 | Data skipping (zone maps / small materialised aggregates; partition pruning; clustering incl. Z-order) | AS.SE | technique | CANDIDATE | Moerkotte, "Small Materialized Aggregates: A Light Weight Index Structure for Data Warehousing", VLDB 1998 (peer-reviewed; unverified: the PDF is a scan with no text layer). Abadi, Boncz, Harizopoulos et al., "The Design and Implementation of Modern Column-Oriented Database Systems", FnT Databases 2013 (peer-reviewed; unverified) | Snowflake micro-partitions; Delta data skipping / liquid clustering; Iceberg manifest stats; BigQuery partitioning & clustering; Redshift zone maps; Oracle storage indexes |
| G10 | Storage tiering (hierarchical storage management) | AS.OP\* | technique | CANDIDATE | SNIA Dictionary, "hierarchical storage management": "The automated migration of data objects among storage devices, usually based on inactivity", based on a cost-performance hierarchy (standards-org guidance; **opened**). ISO/IEC 27040:2024 (standard; unverified) | S3 storage classes / Intelligent-Tiering / Glacier; Azure Blob access tiers; GCS Autoclass; Kafka/MSK/Confluent tiered storage |
| G11 | ML metadata store / experiment tracking | ML.OP | design | CANDIDATE | Kreuzberger, Kühl, Hirschl, "Machine Learning Operations (MLOps): Overview, Definition, and Architecture", arXiv 2205.02302 v3, §C7 "ML Metadata Stores", which "allow for the tracking of various kinds of metadata" for pipeline tasks and training jobs (preprint as read; refereed in IEEE Access 2023, not read; **opened**). Zaharia et al., "Accelerating the ML lifecycle with MLflow", IEEE Data Eng. Bull. 2018 (vendor-authored; unverified) | Managed MLflow; SageMaker Experiments/MLflow; Azure ML; Agent Platform Experiments; Snowflake experiment tracking |
| G12 | Prompt engineering | ML.LP | technique | CANDIDATE (alternatively FOLD → in-context learning) | Liu et al., "Pre-train, Prompt, and Predict: A Systematic Survey of Prompting Methods in NLP", arXiv 2107.13586 (preprint as read; refereed in ACM CSUR 2023, not read; **opened**, abstract). White et al., "A Prompt Pattern Catalog…", arXiv 2023 (preprint; unverified) | Foundry prompt flow; Bedrock Prompt Management; Agent Studio; MLflow Prompt Registry |
| G13 | Information extraction (from documents) | MS.CM\* | technique | CANDIDATE | Jurafsky & Martin, *Speech and Language Processing* 3rd ed. draft, ch. 21 "Information Extraction: Relations, Events, and Time" (book; chapter located, not read; unverified). Sarawagi, "Information Extraction", FnT Databases 2008 (peer-reviewed; unverified). "Intelligent document processing" is the analyst/vendor alias | Textract; Bedrock Data Automation; Azure Document Intelligence; Document AI; Databricks ai_parse_document; Snowflake AI_EXTRACT / AI_PARSE_DOCUMENT; Agent Bricks |
| G14 | Event-driven architecture | AS.AA\* | design | CANDIDATE | Hohpe & Woolf, *Enterprise Integration Patterns*, 2003 (book; unverified). Etzion & Niblett, *Event Processing in Action*, 2010 (book; unverified). Richards & Ford, *Fundamentals of Software Architecture*, 2020 (book; unverified) | EventBridge; Event Grid; Eventarc; Fabric Real-Time hub / Activator; Confluent |
| G15 | Explainability (AI) | ML.EV\* | concept | CANDIDATE | ISO/IEC 22989:2022 3.5.7 "explainability" (standard; unverified, numbering via secondary source). NIST IR 8312, *Four Principles of Explainable AI* (2021): Explanation, Meaningful, Explanation Accuracy, Knowledge Limits (guidance; **opened**). Lundberg & Lee, SHAP, NeurIPS 2017 (peer-reviewed; unverified). Molnar, *Interpretable Machine Learning* (book; unverified) | SageMaker Clarify; Azure ML Responsible AI dashboard; Agent Platform Explainable AI; BigQuery ML explain |
| G16 | Hybrid transactional/analytical processing (HTAP) | AS.DT | design | CANDIDATE | Zhang, Li et al., "HTAP Databases: A Survey", IEEE TKDE 2024 (arXiv 2404.15670; peer-reviewed; unverified: only a search snippet, which says the term originates with Gartner). Song et al., "A survey on hybrid transactional and analytical processing", VLDB J 2024 (peer-reviewed; unverified). Özcan, Tian, Tözün, SIGMOD 2017 tutorial (unverified) | Snowflake Hybrid Tables; Lakebase synced tables; SQL database in Fabric; AlloyDB columnar engine; Spanner Data Boost; SAP HANA; Oracle Database In-Memory |
| G17 | Synthetic data | SP.DI\* | concept | CANDIDATE | NIST SP 800-188 (2023) §4.4 "Synthetic Data": an alternative to de-identification that uses the original dataset to create a synthetic one, with partially and fully synthetic data defined in its table (guidance; **opened**). ISO/IEC 20889:2018 (standard; unverified). Jordon et al., *Synthetic Data – what, why and how?*, Royal Society 2022 (guidance; unverified) | Agent Bricks evaluation sets; Snowflake GENERATE_SYNTHETIC_DATA; NVIDIA (Gretel); SageMaker / Foundry synthetic-data features |
| G18 | Consistency model | AS.TC | concept | CANDIDATE | Viotti & Vukolić, "Consistency in Non-Transactional Distributed Storage Systems", ACM CSUR 2016 (arXiv 1512.00168 read: preprint copy; **opened**, abstract surveys more than 50 notions from linearizability to eventual). Terry et al., "Session guarantees for weakly consistent replicated data", PDIS 1994 (peer-reviewed; unverified). Kleppmann, *DDIA* ch. 9 (book; unverified) | Cosmos DB five levels; Spanner external consistency; DynamoDB read consistency; S3 strong read-after-write |
| G19 | Automated machine learning (incl. hyperparameter optimisation) | ML.LP | technique | CANDIDATE | He, Zhao, Chu, "AutoML: A Survey of the State-of-the-Art", *Knowledge-Based Systems* 212, 2021 (peer-reviewed; **opened**, abstract). Hutter, Kotthoff, Vanschoren (eds.), *Automated Machine Learning*, Springer 2019 (book; unverified). Bergstra & Bengio, JMLR 2012 (peer-reviewed; unverified) | SageMaker Autopilot/Canvas & AMT; Azure AutoML; Agent Platform AutoML / Vizier; BigQuery ML hyperparameter tuning |
| G20 | Reverse ETL (activation of warehouse data into operational tools) | IP.SS | technique | CANDIDATE (weak; near VENDOR-ONLY, coined by Census/Hightouch) | Reis & Housley, *Fundamentals of Data Engineering*, O'Reilly 2022, ch. 9 (book; unverified). No peer-reviewed definition found | Census (Fivetran+dbt); Hightouch; Salesforce Data 360 activation |
| G21 | Optimistic concurrency control | AS.TC | technique | CANDIDATE | Kung & Robinson, "On optimistic methods for concurrency control", ACM TODS 1981 (peer-reviewed; unverified). Weikum & Vossen, *Transactional Information Systems*, 2002 (book; unverified) | Delta Lake / Iceberg / Hudi commits; DynamoDB conditional writes; Cosmos DB ETags |
| G22 | Cache (query result and data caching) | AS.QP\* | design | CANDIDATE (named in AS.QP scope, not planned) | Dar, Franklin, Jónsson, Srivastava, Tan, "Semantic data caching and replacement", VLDB 1996 (peer-reviewed; unverified). Hennessy & Patterson (book; general sense; unverified) | Snowflake result cache; BigQuery cached results / BI Engine; Databricks disk cache; ElastiCache; Memorystore; Azure Managed Redis |
| G23 | Vectorised query execution | AS.QP | technique | CANDIDATE | Boncz, Zukowski, Nes, "MonetDB/X100: Hyper-Pipelining Query Execution", CIDR 2005, which bases "all execution on the concept of vector processing" and contrasts it with tuple-at-a-time Volcano iteration (peer-reviewed; **opened**). Kersten et al., PVLDB 2018 (peer-reviewed; unverified) | Databricks Photon; Snowflake; BigQuery; Fabric Warehouse; DuckDB |
| G24 | Approximate query processing (data sketches, e.g. HyperLogLog) | AS.QP | technique | CANDIDATE | Cormode, Garofalakis, Haas, Jermaine, "Synopses for Massive Data", FnT Databases 2012 (peer-reviewed; unverified). Flajolet et al., "HyperLogLog", AofA 2007 (peer-reviewed; unverified) | APPROX_COUNT_DISTINCT / HLL functions in BigQuery, Snowflake, Databricks, Redshift |
| G25 | In-memory database | AS.DT | design | CANDIDATE | Garcia-Molina & Salem, "Main memory database systems: an overview", IEEE TKDE 1992 (peer-reviewed; unverified). Faerber et al., "Main Memory Database Systems", FnT Databases 2017 (peer-reviewed; unverified) | SAP HANA; ElastiCache/MemoryDB; Memorystore; Power BI VertiPaq; Quick Sight SPICE; Qlik; Redis |
| G26 | General-purpose AI model (AI Act, EU); alias "foundation model" | ML.LP | concept | CANDIDATE (or FOLD → large language model, but GPAI also covers multimodal models) | Regulation (EU) 2024/1689, Art. 3(63): "an AI model, including where such an AI model is trained with a large amount of data using self-supervision at scale, that displays significant generality…" (legislation; **opened**). Bommasani et al., "On the Opportunities and Risks of Foundation Models", arXiv 2021 (preprint; unverified) | Bedrock; Foundry Models; Model Garden; Databricks Foundation Model APIs; Cortex; OCI Generative AI |
| G27 | Complex event processing | IP.PM | technique | CANDIDATE | Luckham, *The Power of Events*, 2002 (book; unverified). Cugola & Margara, "Processing flows of information: from data stream to complex event processing", ACM CSUR 2012 (peer-reviewed; unverified) | Fabric Activator; Flink CEP (Managed Flink, Confluent); Azure Stream Analytics |
| G28 | WORM (write once, read many) / immutable storage | GV.RR\* | design | CANDIDATE | US SEC Rule 17a-4(f) (regulation; "non-rewriteable, non-erasable"; unverified). SNIA Dictionary "WORM" (guidance; unverified) | S3 Object Lock; Azure immutable blob storage; GCS Bucket Lock; AWS Backup Vault Lock |
| G29 | Electronic discovery (eDiscovery) | GV.RR\* | practice | CANDIDATE | The Sedona Conference Glossary: eDiscovery & Digital Information Management (guidance; unverified). US Federal Rules of Civil Procedure 26/34 (legislation; unverified; uses the concept, may not define it) | Purview eDiscovery; Google Vault |
| G30 | Serverless computing | AS.AP\* | design | CANDIDATE (weak: may be out of the model's data scope; FOLD → elasticity is an alternative) | Jonas et al., "Cloud Programming Simplified: A Berkeley View on Serverless Computing", arXiv 1902.03383, 2019 (technical report / preprint; **opened**, abstract). Schleier-Smith et al., "What serverless computing is and should become", CACM 2021 (peer-reviewed; unverified) | BigQuery; Athena; Redshift Serverless; Databricks serverless; Snowflake serverless features |
| G31 | Format-preserving encryption | SP.CR | technique | CANDIDATE (or FOLD → encryption) | NIST SP 800-38G (2016) and Rev. 1 2nd public draft (Feb 2025), which specifies FF1 "for format-preserving encryption" (standard; **opened**, landing page and abstract; the defining clause was not read). Bellare, Ristenpart, Rogaway, Stegers, "Format-Preserving Encryption", SAC 2009 (peer-reviewed; unverified) | Google Sensitive Data Protection; Voltage; Protegrity; Snowflake external tokenization partners |
| G32 | Spatial data and spatial index (R-tree) | AS.SE | design | CANDIDATE | ISO 19125-1 / OGC Simple Features (standard; unverified). Guttman, "R-trees", SIGMOD 1984 (peer-reviewed; unverified) | BigQuery GIS; Snowflake/Databricks spatial types; Fabric Maps; PostGIS (Lakebase, Snowflake Postgres) |
| G33 | Knowledge distillation | ML.LP | technique | CANDIDATE (low priority) | Gou et al., "Knowledge Distillation: A Survey", IJCV 2021 (peer-reviewed; unverified). Hinton, Vinyals, Dean, arXiv 2015 (preprint; unverified) | Bedrock Model Distillation; Foundry distillation; Agent Platform |
| G34 | API gateway (incl. "AI gateway") | IP.SS\* | design | CANDIDATE (low priority) | Richardson, *Microservices Patterns*, 2018 (book; unverified). Newman, *Building Microservices* 2nd ed., 2021 (book; unverified) | Unity AI Gateway; Azure API Management AI gateway; Apigee; Amazon API Gateway; AgentCore Gateway |
| G35 | Digital twin | DM.CL\* | design | CANDIDATE (low priority; peripheral to data scope) | ISO/IEC 30173:2023 Digital twin – Concepts and terminology (standard; unverified). Grieves & Vickers 2017 (book chapter; unverified) | Fabric IQ digital twin builder; Azure Digital Twins; AWS IoT TwinMaker; Palantir Ontology |

### 2b. FOLD (27)

| ID | Concept | Home | Kind | Flag | Defining sources | Services implementing it |
|---|---|---|---|---|---|---|
| G36 | Data observability | DQ.VM | practice | FOLD → data quality monitoring (vendor-coined by Monte Carlo, 2019; the DQ.VM scope names it) | Petrella, *Fundamentals of Data Observability*, O'Reilly 2023 (book by a vendor founder; unverified). Moses, Gavish, Vorwerck, *Data Quality Fundamentals*, O'Reilly 2022 (Monte Carlo authors; unverified) | Databricks Data Quality Monitoring; Snowflake DMFs; Monte Carlo; Bigeye; Purview / Knowledge Catalog DQ |
| G37 | Schema registry | MS.MF\* | design | FOLD → metadata registry (and schema compatibility, PLANNED) | Kleppmann, *DDIA* ch. 4 (book; unverified). Otherwise only vendor docs | Confluent Schema Registry; Glue Schema Registry; Event Hubs schema registry; Pub/Sub schemas |
| G38 | System catalogue / metastore (technical table catalogue, e.g. Iceberg REST catalog) | MS.MF\* | design | FOLD → technical metadata (PLANNED) | ISO/IEC 9075-11 Information and Definition Schemas (standard; unverified). Silberschatz, Korth, Sudarshan, *Database System Concepts* (book, "system catalog / data dictionary"; unverified) | Unity Catalog metastore; Glue Data Catalog; Horizon / Polaris; Google Cloud Lakehouse REST catalog; S3 Tables |
| G39 | Data domain (governance domain) | GV.OA | practice | FOLD → data mesh | Dehghani, *Data Mesh*, O'Reilly 2022 (book; unverified) | Unity Catalog domains; Purview governance domains; SageMaker Catalog / DataZone domains; Atlan |
| G40 | Sensitive data discovery (automated classification) | SP.CL | technique | FOLD → data classification (security) | NIST SP 800-188 §5 (guidance; unverified for this sense) | Macie; Purview auto-labelling; Sensitive Data Protection; Snowflake classification; Unity Catalog data classification; Comprehend PII |
| G41 | Customer-managed keys (BYOK / HYOK) | SP.CR | practice | FOLD → key management | NIST SP 800-57 Pt 1 Rev 5 (standard; unverified) | AWS KMS; Key Vault; Cloud KMS / EKM; Snowflake Tri-Secret Secure; Databricks CMK |
| G42 | Data access request (entitlement provisioning) workflow | SP.AC | practice | FOLD → identity and access management (PLANNED) | NIST SP 800-53 AC-2 (standard; unverified) | SageMaker Catalog subscriptions; Purview access workflows; Unity Catalog request access |
| G43 | Declarative transformation pipeline (version-controlled SQL models) | IP.TR | technique | FOLD → data transformation (PLANNED) + version control (PLANNED) | Reis & Housley, *Fundamentals of Data Engineering*, 2022 (book; unverified) | dbt; Dataform; Lakeflow Spark Declarative Pipelines; Snowflake Dynamic Tables / dbt Projects; Fabric materialized lake views |
| G44 | Time travel / system-versioned (transaction-time) table | DM.AM | design | FOLD → bitemporal table (and data versioning, PLANNED) | ISO/IEC 9075-2:2011 system-versioned tables (standard; unverified). Kulkarni & Michels, "Temporal features in SQL:2011", SIGMOD Record 2012 (peer-reviewed; unverified) | Snowflake Time Travel; Delta / Iceberg snapshots; BigQuery time travel; Azure SQL temporal tables |
| G45 | Table clone / snapshot (copy-on-write) | AS.SE | technique | FOLD → table format (PLANNED) | none non-vendor found (unverified) | Snowflake zero-copy clone; Delta shallow clone; BigQuery table clones/snapshots; Iceberg branches |
| G46 | Massively parallel processing database | AS.DS | design | FOLD → shared-nothing architecture (PLANNED) | DeWitt & Gray, "Parallel database systems", CACM 1992 (peer-reviewed; unverified) | Redshift; Synapse dedicated pools; Teradata; BigQuery |
| G47 | GraphRAG | ML.RS | technique | FOLD → retrieval-augmented generation | Peng et al., "Graph Retrieval-Augmented Generation: A Survey", arXiv 2024 (preprint; unverified). Edge et al., arXiv 2024 (Microsoft; vendor-authored preprint) | Neo4j; Neptune Analytics; Spanner Graph; Foundry |
| G48 | Kappa architecture | AS.AA | design | FOLD → lambda architecture (as its log-only variant; only practitioner sources) | Kreps, "Questioning the Lambda Architecture", O'Reilly Radar 2014 (practitioner; unverified) | Confluent Tableflow; Fabric RTI |
| G49 | Aggregation threshold / statistical disclosure control | SP.DI | technique | FOLD → de-identification | Hundepool et al., *Statistical Disclosure Control*, Wiley 2012 (book; unverified) | BigQuery aggregation threshold; Snowflake aggregation/projection policies; AWS Clean Rooms |
| G50 | Tool use (function calling, MCP) | ML.OP | technique | FOLD → AI agent (G04) | Schick et al., "Toolformer", NeurIPS 2023 (peer-reviewed; unverified). MCP is a named specification, so it can only be a source | All agent platforms; managed MCP servers (Looker, BigQuery, Databricks) |
| G51 | LLM / agent tracing | ML.OP | technique | FOLD → model monitoring (PLANNED) | none non-vendor found | MLflow Tracing; AgentCore Observability; Foundry observability; Snowflake AI Observability |
| G52 | AI functions in SQL (semantic operators) | ML.OP\* | technique | FOLD → model serving (PLANNED) | Patel et al., "Semantic Operators" (LOTUS), arXiv 2024 (preprint; unverified) | Cortex AISQL; Databricks AI Functions; BigQuery AI.GENERATE |
| G53 | Confidential computing | SP.DI | design | FOLD → trusted execution environment (PLANNED) | Confidential Computing Consortium definition (practitioner, LF; unverified) | Azure confidential computing; GCP Confidential VMs; Nitro Enclaves |
| G54 | Network data perimeter (private endpoints, service perimeters) | SP.CL | design | FOLD → data loss prevention (PLANNED) / zero trust (PLANNED) | NIST SP 800-207 (standard; unverified) | VPC Service Controls; Private Link; Databricks / Snowflake private connectivity |
| G55 | Identity federation / single sign-on | SP.AC | technique | FOLD → authentication | NIST SP 800-63C (standard; unverified) | Entra ID; IAM Identity Center; Cloud Identity |
| G56 | Workload management (query queues, resource isolation) | AS.OP | technique | FOLD → performance tuning (PLANNED) | none checked | Redshift WLM; Snowflake warehouses / resource monitors; Fabric capacity |
| G57 | OLAP storage modes (MOLAP/ROLAP/HOLAP; Import/DirectQuery/Direct Lake) | AB.RB | design | FOLD → online analytical processing | Kimball & Ross / Thomsen (books; unverified) | Power BI; Analysis Services |
| G58 | Change feed (table-level change stream) | IP.IC | technique | FOLD → change data capture | none needed beyond CDC entry | Delta Change Data Feed; Snowflake Streams; Cosmos DB change feed; BigQuery change history |
| G59 | In-database machine learning | ML.OP\* | technique | FOLD → model serving (PLANNED) | Hellerstein et al., "The MADlib Analytics Library", PVLDB 2012 (peer-reviewed; unverified) | BigQuery ML; Redshift ML; Snowflake ML functions; Oracle Machine Learning |
| G60 | Compaction / file layout optimisation (lake tables) | AS.SE | technique | FOLD → table format (PLANNED) | none non-vendor checked | Delta OPTIMIZE / predictive optimization; S3 Tables; Iceberg rewrite |
| G61 | Graph query language (GQL, Cypher) | AS.QP | design | FOLD → declarative query language | ISO/IEC 39075:2024 GQL (standard; unverified; named standard, a source only) | BigQuery Graph; Spanner Graph; Neo4j; Neptune |
| G62 | Embedded analytics | IP.SS | design | FOLD → data serving / dashboard (vendor category) | none non-vendor found | Quick Sight; Looker; Power BI Embedded |

### 2c. VENDOR-ONLY (5). These can only become aliases.

| ID | Concept | Home | Kind | Flag | Defining sources | Services implementing it |
|---|---|---|---|---|---|---|
| G63 | Data fabric | AS.AA | design | VENDOR-ONLY (Gartner / vendor). Nearest neutral targets: data federation + data catalogue + data integration | none non-vendor found (unverified) | Microsoft Fabric (name only); IBM; Informatica; Talend |
| G64 | Data security posture management (DSPM) | SP.CL | practice | VENDOR-ONLY (analyst-coined). Nearest: data classification (security), data loss prevention | none non-vendor found | Purview DSPM / DSPM for AI; Snowflake Trust Center (adjacent) |
| G65 | Active metadata | MS.MF | concept | VENDOR-ONLY (Gartner). Nearest: operational metadata (PLANNED) | none non-vendor found | Atlan; Knowledge Catalog ("active context graph") |
| G66 | Customer data platform | MS.MR | design | VENDOR-ONLY (CDP Institute, an industry body). Nearest: master data management + golden record + entity resolution | CDP Institute definition (industry; unverified) | Salesforce Data 360; AWS Customer Profiles; Segment |
| G67 | Zero-ETL | IP.IC | technique | VENDOR-ONLY (AWS). Alias → change data capture / replication or data federation | none | AWS zero-ETL integrations; Fabric mirroring (similar) |

**GAP count: 67 = 35 CANDIDATE, 27 FOLD, 5 VENDOR-ONLY.** Every gap has a home, a flag and at least one source lead or an explicit "none found". 15 source passages were opened (marked **opened**); the rest are leads to verify.

---

## 3. Vendor terms equal to an existing or planned concept (candidate vendor-term aliases)

| Vendor term (platform) | Neutral concept | Status |
|---|---|---|
| Medallion architecture; bronze/silver/gold (Databricks, Fabric) | layered data architecture | PLANNED |
| Shortcuts (OneLake); Lakehouse Federation; BigQuery Omni; external tables | data federation (data virtualisation) | ENTRY |
| Mirroring (Fabric); Datastream; GoldenGate | change data capture / replication | ENTRY |
| Delta Sharing; Secure Data Sharing; BigQuery sharing (Analytics Hub); BDC Connect "zero-copy share" | data sharing | ENTRY |
| Snowflake Marketplace / Internal Marketplace; Databricks Marketplace; AWS Data Exchange | data marketplace | ENTRY |
| Expectations (Lakeflow); DQDL rules (Glue); data metric functions (Snowflake); assertions (Dataform); dbt tests | data quality rule / data test | ENTRY / PLANNED |
| Lakehouse Monitoring / Data Quality Monitoring | data quality monitoring | ENTRY |
| Dynamic Tables; materialized lake views; streaming tables; continuous queries | incremental view maintenance / materialised view | PLANNED / ENTRY |
| Snowpipe; Auto Loader | data ingestion (micro-batch) | ENTRY |
| Streams (Snowflake); Change Data Feed (Delta); change feed (Cosmos DB) | change data capture | ENTRY |
| Tasks; Lakeflow Jobs; Data Factory pipelines; Step Functions; Airflow DAGs | workflow orchestration / task dependency graph | PLANNED |
| Semantic model (Power BI); LookML; metric views; semantic views; MetricFlow; "metrics store"; "headless BI" | semantic layer | PLANNED |
| Bedrock Knowledge Bases; Foundry IQ knowledge bases; "agentic retrieval"; Cortex Search | retrieval-augmented generation / hybrid search | ENTRY / PLANNED |
| Semantic ranker (Azure) | re-ranking | PLANNED |
| Guardrails (Bedrock); Content Safety (Foundry); Model Armor | guardrail | PLANNED |
| Model Registry (all) | model registry | PLANNED |
| Model Serving; endpoints; Agent Runtime | model serving | PLANNED |
| Feature Store (all) | feature store | PLANNED |
| Model Cards (SageMaker) | model card | PLANNED |
| Ground Truth; data labeling | data labelling | PLANNED |
| Horizon Catalog; Unity Catalog; Purview Unified Catalog; Knowledge Catalog; SageMaker Catalog | data catalogue | ENTRY |
| Governed tags; sensitivity labels; policy tags | security label | ENTRY |
| Tag-based masking / tag-based policies; LF-Tags | attribute-based access control | ENTRY |
| Data Clean Rooms (Snowflake, Databricks, AWS, BigQuery) | data clean room | PLANNED |
| Customer 360; unified profile | golden record | ENTRY |
| Identity resolution | entity resolution | ENTRY |
| Fabric IQ ontology; Business Ontology (Snowflake); Palantir Ontology (broader: adds actions) | ontology | ENTRY |
| "Context graph" (Knowledge Catalog) | knowledge graph | PLANNED |
| Eventhouse; Timestream | time-series database | PLANNED |
| Lakebase; Snowflake Postgres; SQL database in Fabric | transactional database / relational database | ENTRY / PLANNED |
| Fail-safe (Snowflake) | backup / disaster recovery | ENTRY / PLANNED |
| Failover groups; geo-replication | failover / replication | ENTRY |
| Retention labels (Purview) | retention schedule / record | ENTRY |
| Purview DLP; Macie findings | data loss prevention | PLANNED |
| Glue crawlers; Data Map scans | schema inference / metadata harvesting | PLANNED / (MS.MF scope) |
| Data products (Purview, SageMaker Catalog, SAP BDC, Snowflake listings) | data product | PLANNED |
| Asset Bundles; Fabric deployment pipelines | continuous delivery / infrastructure as code | ENTRY |
| Sovereign cloud (AWS ESC, Microsoft Sovereign Cloud, Assured Workloads) | data sovereignty / data residency | PLANNED |
| Virtual warehouse; Fabric capacity; compute pool | elasticity (and G08) | PLANNED |
| Unistore / Hybrid Tables | HTAP (G16) | GAP |
| Micro-partitions; liquid clustering; Z-ordering | data skipping (G09) | GAP |
| Photon | vectorised query execution (G23) | GAP |
| Time Travel | G44 → bitemporal table / data versioning | GAP (FOLD) |
| Zero-copy clone | G45 → table format | GAP (FOLD) |
| Genie; Cortex Analyst; Copilot; Conversational Analytics; Q | natural-language interface to databases (G05) | GAP |
| Data agents; Cortex Agents; Agent Bricks; AgentCore | AI agent (G04) | GAP |
| Activator | complex event processing (G27) | GAP |
| Direct Lake / DirectQuery / Import | OLAP storage modes (G57) → OLAP | GAP (FOLD) |
| AI Gateway | API gateway (G34) | GAP |
| Intelligent document processing | information extraction (G13) | GAP |
| Data activation | reverse ETL (G20) | GAP |

---

## 4. Boundary problems (home genuinely ambiguous)

1. **"Catalog" homonym: MS.CD vs MS.MF vs AS.SE (G38).** Vendor "catalogs" now fuse two ideas:
   - the technical metastore that maps table names to table-format metadata and enforces access (Iceberg REST, Glue Data Catalog, Unity Catalog metastore, Polaris);
   - the discovery catalogue (MS.CD).

   The metastore's delimiting characteristic is *serving table metadata to query engines*. That fits MS.MF (technical metadata), but it is coupled to AS.SE table formats. The tree needs an explicit ruling, or users will look in MS.CD.
2. **Natural-language query (G05): AS.QP vs AB.RB vs ML.** Three homes are plausible:
   - **AS.QP:** how a query is expressed.
   - **AB.RB:** ad hoc and self-service delivery.
   - **ML:** LLM application, and ML.RS (grounding).

   The genus "interface for expressing queries" points to AS.QP, but most 2026 usage is BI.
3. **Disaggregated storage and compute (G08): AS.AA vs AS.DS vs AS.AP.** It is a named arrangement (AS.AA), a distribution mechanism (AS.DS) and an elasticity/cost trade-off (AS.AP). Related: *shared-nothing architecture* is already PLANNED in **both AS.AA and AS.DS** in tree.md, a duplicate the model should resolve. MPP (G46) folds into it.
4. **Explainability (G15): ML.EV vs GV.ET.** Transparency (AI) is already an entry in GV.ET. Explainability as a measurable model property (SHAP) belongs in ML.EV, while as an obligation it belongs in GV.ET. Its delimiting characteristic (a property of the system's output) favours ML.EV.
5. **Synthetic data (G17): SP.DI vs ML.FR.** NIST SP 800-188 frames it as a de-identification alternative (SP.DI). Platforms mostly use it for training and evaluation data (ML.FR, next to *data augmentation*, PLANNED).
6. **FinOps (G07): AS.OP vs GV.SM vs AS.AP.** Cost is an AS.AP quality, funding is GV.SM, and running cost controls in service is AS.OP.
7. **Storage tiering (G10) and WORM (G28): AS.OP vs AS.SE vs GV.RR vs SP.CL.**
   - Storage tiering is a cost/performance placement mechanism (AS.OP), but archive tiers serve *archiving* (GV.RR, PLANNED).
   - WORM serves retention (GV.RR), integrity (SP.CL), and ransomware-proof backup (AS.OP).
8. **Schema registry (G37): MS.MF vs DM.SE.** It is a registry (MS.MF *metadata registry*), but its job is schema compatibility (DM.SE, PLANNED).
9. **Information extraction (G13): MS.CM vs ML.** It matches *content capture* (MS.CM, PLANNED) by purpose, but it is an NLP/ML technique. No ML sub-domain question ("what signal does a model learn from", and so on) fits it cleanly.
10. **Event-driven architecture (G14): AS.AA vs IP.IC.** It is a named arrangement, but its parts (event, publish-subscribe, broker) all sit in IP.IC.
11. **Computational notebook (G06): AB.ED vs IP.DO vs ML.** Its primary use is exploration (AB.ED), but notebooks are also scheduled as production jobs and sit at the centre of reproducibility debates (IP.DO).
12. **Semantic layer and ontology products: AB.MS vs MS.VO.** Fabric IQ, Snowflake Business Ontology and Knowledge Catalog bind glossary terms, ontologies and metric definitions in one artefact. The tree's AB.MS / MS.VO boundary holds for the concepts, but expect placement disputes for "business ontology" or "semantic model".
13. **AI functions in SQL / in-database ML (G52, G59): ML.OP vs AS.QP.** Inference runs inside the query engine.
14. **Data clean room (PLANNED SP.DI) vs IP.SS (data sharing).** Clean rooms are now built on sharing platforms (BigQuery sharing, Snowflake sharing). Their delimiting characteristic (computation without exposing the underlying rows) keeps them in SP.DI.
15. **eDiscovery (G29): GV.RR vs GV.RC.** It answers a legal obligation (GV.RC), but its mechanics are preservation and retrieval of records (GV.RR).
16. **Unified monitoring products: DQ.VM vs ML.OP.** Databricks Data Quality Monitoring and SageMaker Model Monitor cover data drift and model drift in one service. The concepts split cleanly (data drift in DQ.VM; concept drift in ML.OP), but the product does not.
17. **Tokenisation homonym.** It is PLANNED in both SP.DI (surrogate values) and ML.FR (text tokens). It needs disambiguated headwords.
