# Frameworks study

**The evidence base for the domain and sub-domain hierarchy** (Phase 1, `prompts/STRUCTURE.md` §1). It records what the field's authorities say, side by side, and what that implies for our tree. Sources are cited as `[S#]` (list in §6). All sources accessed 2026-11-25.

> **Scope of this file.** The "category" frameworks: bodies of knowledge, data standards, role and skill frameworks, and the modern-practice sources the brief missed. The modelling and terminology standards (ISO 704, ISO 1087, ISO 25964, W3C SKOS, ANSI/NISO Z39.19, faceted classification, DCAT, FAIR) are studied by a sibling substream and only pointed to here (§2.5).

**Conventions.** Quoted category names are verbatim from the source. **Unverified** means not read from a primary or near-primary source; it is never filled from memory. In tables, `-` means the framework has no category for that area (a gap). "(partial)" means the category covers only part of the row.

## 1. Bodies of knowledge

### 1.1 DAMA-DMBOK

| Field | Finding |
|---|---|
| **Edition** | *DAMA-DMBOK 2nd Edition*, revised 2024 ("2.0 Revision"). The revision made "No material changes ... to the overarching data management framework, knowledge areas, or their definitions" [S2]. It is the CDMP reference from October 2024 [S2]. **DMBOK 3.0**: project kicked off 25 June 2025, "a major community-driven update, designed to modernize the framework", adding "emerging topics such as AI, cloud, and modern data platforms" [S3]. No 3.0 structure is published. A 2027 release date appears only in secondary sources [S4] (**unverified**). |
| **Purpose, audience** | "serves as a universal reference for data professionals"; for "professionals and organizations"; explicitly not a prescriptive standard, legal mandate, technology manual, or certification [S1]. |
| **Top-level categories** | Context-diagram titles on dama.org [S5]: "Data Handling Ethics", "Data Governance and Stewardship", "Data Architecture", "Data Modeling and Design", "Data Storage and Operations", "Data Security", "Data Integration and Interoperability", "Document and Content Management", "Reference and Master Data", "Data Warehousing and Business Intelligence", "Metadata Management", "Data Quality Management", "Big Data and Data Science", "Data Management Maturity Assessment". The 11 wheel knowledge areas are the middle 11 (governance to quality) [S5][S4]. The wheel itself is an image; governance-at-centre is **unverified** from primary text. |
| **2024 revision deltas** | AI governance and ethics added to governance; "data governance program" renamed "function"; data scientists added as data consumers; "Data Integration Developer" replaces "Interface Developer"; "Currency" added as a quality dimension; ISO content moved to an appendix [S2]. |
| **Organising principle** | Body of knowledge by **management function** (knowledge area), each with the same context diagram (goals, inputs, activities, deliverables, roles, techniques, tools, metrics). Governance is the hub. |
| **Unique coverage** | Reference and master data; document and content; ethics; maturity assessment; a role per activity. |
| **Fit** | The strongest single authority for the management side; every other management framework maps to it (EDISON imports all 11 KAs wholesale [S12]). Weak on engineering mechanics (pipelines, distributed processing, orchestration), analytics method, and ML, which it compresses into one chapter ("Big Data and Data Science"). |

### 1.2 EDM Council (EDM Association) DCAM and CDMC

| Field | DCAM | CDMC |
|---|---|---|
| **Edition** | **DCAM v3**, announced 30 June 2025 [S7]; v3.1 in the member portal [S6b]. 8 components, 34 capabilities, 101 sub-capabilities [S6]. | **CDMC v1.1**, September 2021, free licence for internal use [S8]. |
| **Purpose, audience** | "Achieve data management and analytics best practices"; assessment model "available exclusively to our member firms" and authorised partners [S6]. | "Manage data effectively in the cloud"; controls for protecting sensitive data in cloud [S8]. |
| **Top-level categories** | From the v3 course outline [S9]: "1.0 Data Strategy, DM Strategy & Business Case"; "2.0 Data Management Program & Funding"; "Component 3: Business Data Technology" (EDM Council's course page names it "Architecture – Business, Data & Technology"; architecture capabilities were consolidated here in v3 [S7]); "4.0 Business Data Knowledge" (new in v3: education, business terms and glossary, metadata [S7][S9]); "5.0 Data Quality Management"; "Component 6: Govern Data & Data Management Program"; "7.0 Data Management Operations, Risks & Control"; "8.0 Analytics Management". | Six components, verbatim only from secondary (vendor) sources [S10]: "Governance & Accountability", "Cataloging & Classification", "Accessibility & Usage", "Protection & Privacy", "Data Lifecycle", "Data & Technical Architecture"; 14 key controls [S8]. Primary list **unverified**. |
| **Organising principle** | **Capability** maturity: what an organisation must be able to do, scored. | **Control** set for cloud, grouped by capability. |
| **Unique coverage** | Funding and business case; analytics management as a governed capability; "Data Management 3.0" themes: data product, marketplace, sharing, mesh/fabric, knowledge graph [S6b]. | Cloud-specific controls: sovereignty, entitlements, cost, retention automation [S8][S10]. |
| **Fit** | Confirms DMBOK's management areas and groups them by capability; useful for the governance and quality domains and for the "data products" signal. Capability lists are paywalled (**unverified**). | Narrow (cloud controls) but a clean signal that catalogue/classification, protection/privacy and lifecycle are distinct control areas. |

### 1.3 EDISON Data Science Framework (EDSF)

| Field | Finding |
|---|---|
| **Edition** | Release 4, 31 Dec 2022 (CF-DS [S11], DSPP [S13]). Release 4 DS-BoK record not found; DS-BoK read at Release 1 (Oct 2016) [S12] and Release 2 abstract (July 2017) [S12b]. |
| **Purpose, audience** | Define the data science profession for education, HR and certification; aligned with e-CF 3.0 and ESCO [S12][S14]. |
| **Top-level categories** | CF-DS R4 competence groups [S11]: "Data Analytics"; "Data Science Engineering"; "Domain Knowledge"; "Data Management and Governance"; "Research Methods and Project Management for research related occupations, or Business Process Management for business related occupations". DS-BoK R1 knowledge area groups [S12]: "KAG1-DSA: Data Analytics group including Machine Learning, statistical methods, and Business Analytics"; "KAG2-DSE: Data Science Engineering group including Software and infrastructure engineering"; "KAG3-DSDM: Data Management group including data curation, preservation and data infrastructure"; "KAG4-DSRM: Scientific or Research Methods group"; "KAG5-DSBP: Business process management group"; "KAG6-DSDK: Data Science Domain Knowledge group". |
| **Organising principle** | **Competence** groups, each mirrored by a knowledge area group, built by importing existing BoKs: DMBOK (all 11 KAs) into KAG3, ACM CS-BoK and SWEBOK into KAG2, BABOK and PMBOK into KAG5 [S12]. |
| **Unique coverage** | Research methods and experiment planning; data curation, preservation, PIDs and data type registries; research data infrastructure [S12]. |
| **Fit** | Strong evidence that analytics, engineering and management are three distinct top-level areas. Research/business method and domain knowledge are context, not data concepts (out of scope for domains). R4 KAG names **unverified**. |

### 1.4 ACM Computing Competencies for Undergraduate Data Science Curricula

| Field | Finding |
|---|---|
| **Edition** | Final report, January 2021, ACM Data Science Task Force [S15]. |
| **Purpose, audience** | Computing competencies for undergraduate data science programmes; assumes statistics and mathematics come from partner disciplines [S15]. |
| **Top-level categories** | Appendix A knowledge areas [S15]: "Analysis and Presentation (AP)"; "Artificial Intelligence (AI)"; "Big Data Systems (BDS)"; "Computing and Computer Fundamentals (CCF)"; "Data Acquisition, Management, and Governance (DG)"; "Data Mining (DM)"; "Data Privacy, Security, Integrity, and Analysis for Security (DPSIA)"; "Machine Learning (ML)"; "Professionalism (PR)"; "Programming, Data Structures, and Algorithms (PDA)"; "Software Development and Maintenance (SDM)". |
| **Notable sub-domains** | DG: "Data Acquisition", "Data Cleaning", "Data Integration", "Data Privacy and Security", "Data Reduction and Compression", "Data Transformation", "Information Extraction", "Working with Various Types of Data". DM: "Data Preparation", "Classification and Regression", "Cluster Analysis", "Outlier Detection", "Pattern Mining", "Time Series Data", "Information Retrieval", "Mining Web Data". BDS: "Problems of Scale", "Parallel Computing Frameworks", "Distributed Data Storage", "Cloud Computing". AP: "Visualization", "User-centred design" [S15]. |
| **Organising principle** | Body of knowledge by **academic discipline area**, defined by competencies (Bloom-based learning outcomes). |
| **Unique coverage** | Computing foundations; data mining as separate from ML; integrity as part of security; professionalism (ethics, law, IP, automation). |
| **Fit** | Good evidence for analysis/presentation, ML, big data systems, and security as separate areas. Treats governance thinly (one KA bundled with acquisition). Computing foundations are prerequisites, not data concepts. |

## 2. Standards

### 2.1 Data standards (ISO/IEC)

All read from the public iso.org abstract only; body text is paywalled and **unverified** unless noted.

| Standard | Edition | Scope (from abstract) | Categories it gives us | Fit |
|---|---|---|---|---|
| **ISO/IEC 11179-1** Metadata registries: Framework | Ed. 4, 2023-01 [S16] | "foundation for a conceptual understanding of metadata and metadata registries"; "metadata refers to descriptions of data" | Data element, value domain, registration (parts list **unverified**) | Defines the metadata sub-domain's core concepts; also a model for our own entry fields. |
| **ISO 8000-1** Data quality: Overview | Ed. 1, 2022-04, confirmed 2024 [S17] | Principles of information and data quality; "the path to data quality"; structure of the series | Public TOC (via search) shows data quality management, assessment, "Quality of master data" (ISO 8000-100 series), industrial data [S17b] (**unverified** beyond headings) | Ties master data to quality, not to architecture. |
| **ISO/IEC 25012** SQuaRE data quality model | 2008-12 [S18] | "general data quality model for data retained in a structured format"; "fifteen characteristics considered by two points of view: inherent and system dependent" | Named on a near-primary page: Accuracy, Completeness, Consistency, Credibility, Currentness, Accessibility [S19]; full list of fifteen in §2.6 | The canonical source for quality dimensions. |
| **ISO/IEC 38505-1** Governance of data | 2017-04 [S20] | Applies ISO/IEC 38500 to data for "members of governing bodies"; "defines the governance of data as a subset or domain of the governance of IT" | Governing-body principles (body **unverified**) | Separates *governance* (board level, direct/evaluate/monitor) from *management*; supports a governance domain. |
| **ISO/IEC 20546** Big data: Overview and vocabulary | 2019-02 [S21] | Terminological foundation for big data standards; "concepts ascribed to big data that are not new to big data" | Vocabulary only | Source for definitions; its own note that most "big data" concepts are not new argues against a "big data" domain. |
| **ISO/IEC 5259-1/-2** Data quality for analytics and ML | 5259-1 2024-07; 5259-2 2024-11; parts 3 to 5 exist [S22][S23] | Overview, terminology, measures (abstracts not shown) | All five parts read to contents level in §2.6 | Bridges the quality and ML domains. |
| **ISO/IEC 22989** AI concepts and terminology | 2022-07, free to download [S24] | "establishes terminology for AI and describes concepts in the field of AI" | Contents read in §2.6; body **unverified** | Definition source for the ML domain. |
| **ISO/IEC 8183** AI data life cycle framework | 2023-07 [S25] | "stages ... for data processing throughout the AI system life cycle, including acquisition, creation, development, deployment, maintenance and decommissioning" | Lifecycle stages | Evidence for a lifecycle facet. |
| **ISO/IEC 5338** AI system life cycle processes | 2023-12 [S26] | Processes based on ISO/IEC/IEEE 15288 and 12207 plus AI-specific processes | Process set (**unverified**) | Source for MLOps and model lifecycle. |

### 2.2 NIST Big Data Interoperability Framework (NBDIF, SP 1500 series)

| Field | Finding |
|---|---|
| **Edition** | Version 3, 2019 (Volume 6 = SP 1500-6r2, October 2019) [S27][S28]. Nine volumes: 1 Definitions, 2 Taxonomies, 3 Use Cases and General Requirements, 4 Security and Privacy, 5 Architectures White Paper Survey, 6 Reference Architecture, 7 Standards Roadmap, 8 Reference Architecture Interfaces, 9 Adoption and Modernization [S28] (titles of 8 and 9 partly **unverified**). |
| **Purpose, audience** | A "vendor- and technology-agnostic Big Data conceptual model" for architects and standards bodies [S28]. |
| **Top-level categories** | NBDRA roles: "System Orchestrator", "Data Provider", "Big Data Application Provider", "Big Data Framework Provider", "Data Consumer"; two fabrics: "Management Fabric", "Security and Privacy Fabric" [S28]. Application Provider activities: "Collection", "Preparation", "Analytics", "Visualization", "Access" [S28]. |
| **Organising principle** | **Functional reference architecture** (roles and activities on a value chain), with cross-cutting fabrics. |
| **Fit** | Confirms the activity chain (collect, prepare, analyse, visualise, access) and that security/privacy and management cut across it. Good for a lifecycle facet; too coarse for a tree. |

### 2.3 Roles and skills (feed the role facet)

| Framework | Edition | Data-related categories (verbatim) | Note |
|---|---|---|---|
| **SFIA** | **SFIA 9**, "Current standard", published October 2024 [S29] | Categories: "Strategy and architecture", "Change and transformation", "Development and implementation", "Delivery and operation", "People and skills", "Relationships and engagement". Subcategory "Data and analytics": "Data management" (DATM), "Data modelling and design" (DTAN), "Database design" (DBDS), "Data analytics" (DAAN), "Data science" (DATS), "Machine learning" (MLNG), "Business intelligence" (BINT), "Data engineering" (DENG), "Data visualisation" (VISL). Elsewhere: "Information management" (IRMG), "Formal research" (RSCH), "Artificial intelligence (AI) and data ethics" (AIDE), "Information security" (SCTY), "Information assurance" (INAS), "Information and data compliance" (PEDP), "Database administration" (DBAD), "Records management" (RMGT), "Analytical classification and coding" (ANCC). Subcategories also include "Content management", "Data and records operations" [S30]. | Skills, not jobs. The cleanest neutral list of data skills; nine data skills in one subcategory is itself a domain signal. |
| **ESCO** | v1.2.1, last update 10/12/2025 [S31] | Occupations: "data scientist" (alt labels include "data engineer"), "data analyst" (alt: "data warehouse analyst"), "data quality specialist", "chief data officer" (alt: "chief analytics officer"), "data warehouse designer" (alt: "data warehouse architect"), "database designer", "database developer", "database integrator", "database administrator", "big data archive librarian", "statistician", "knowledge engineer" [S32]. | ESCO has no separate data engineer, analytics engineer, ML engineer, or data steward occupation (search for "data steward" returns none) [S32]. Full list **unverified**. |
| **O\*NET** | O\*NET-SOC 2019 taxonomy [S33] | "15-2051.00 Data Scientists", "15-2051.01 Business Intelligence Analysts", "15-2051.02 Clinical Data Managers", "15-1243.00 Database Architects", "15-1243.01 Data Warehousing Specialists", "15-1242.00 Database Administrators", "15-2041.00 Statisticians" [S33]. | No analytics or ML engineer title in the visible results; full list **unverified**. |
| **EDISON DSP** | Release 1 (2016) read [S14]; Release 4 (2022) list **unverified** [S13] | DSP01 "Data Science Manager" to DSP22, including "Data Scientist", "Data Science Researcher", "Data Science Architect", "Data Science (Application) Programmer/Engineer", "(Big) Data Analyst", "Business Analyst", "Data Steward", "Digital Data Curator", "Digital Librarian", "Data Archivist", "Large scale (cloud) database designer", "Large scale (cloud) database administrator" [S14]. | Proposed as an extension of ESCO. |
| **DAMA roles** | DMBOK2 revised [S2] | Only deltas read: "Data Integration Developer", data scientists as consumers, revised data owner definition [S2]. Full role list **unverified**. | |

**Role lesson.** The occupational taxonomies lag practice: data engineer, analytics engineer, and ML engineer are not distinct occupations in ESCO or O\*NET, while SFIA 9 does have "Data engineering" and "Machine learning" skills. Use SFIA skills as the authority for the role facet's vocabulary and treat role titles (analytics engineer) as practice labels backed by SFIA skill combinations.

### 2.4 What the list missed

| Source | Edition | Categories (verbatim) | Decision |
|---|---|---|---|
| **Fundamentals of Data Engineering** (Reis, Housley) | O'Reilly, June 2022 [S34] | Lifecycle: generation (ch. 5 "Data Generation in Source Systems"), storage (ch. 6), ingestion (ch. 7 "Ingestion"), transformation, serving. Undercurrents: security, data management, DataOps, data architecture, orchestration, software engineering [S34]. Part III "Security, Privacy, and the Future of Data Engineering". Titles of ch. 8 and 9 **unverified** (O'Reilly blocks fetch). | **Added.** The main lifecycle authority for engineering; shows management, security and architecture as cross-cutting. |
| **Designing Data-Intensive Applications** (Kleppmann, Riccomini) | **2nd edition**, O'Reilly, March 2026 [S35] | Seen: ch. 1 "Trade-Offs in Data Systems Architecture", ch. 3 "Data Models and Query Languages", ch. 4 "Storage and Retrieval", ch. 5 "Encoding and Evolution", ch. 6 "Replication", ch. 7 "Sharding", ch. 10 "Consistency and Consensus", ch. 13 "A Philosophy of Streaming Systems", ch. 14 "Doing the Right Thing" [S35]. Full TOC **unverified**. | **Added.** The systems authority: storage, distribution, consistency, batch and stream. |
| **Kimball dimensional modelling** | *The Data Warehouse Toolkit*, 3rd ed. [S36] | "Fundamental Concepts", "Basic Fact Table Techniques", "Basic Dimension Table Techniques", "Integration via Conformed Dimensions", "Slowly Changing Dimension Techniques", "Dimension Hierarchy Techniques", "Advanced Fact Table Techniques", "Advanced Dimension Table Techniques", "Special Purpose Schemas" [S36]. | **Added** as a sub-domain source (dimensional modelling), not a domain. |
| **dbt Labs, "What is analytics engineering?"** | Blog, 26 March 2019 [S37] | Analytics engineers "provide clean data sets to end users"; "transform, test, deploy, and document data", applying software engineering practice to analytics code [S37]. The multi-chapter "Analytics Engineering Guide" was not found (**unverified**). | **Added, vendor-origin.** Evidence that analytics engineering is a role and a practice (transformation plus testing, documentation, version control), not a separate body of knowledge. |
| **Data Mesh** (Dehghani) | martinfowler.com, 3 Dec 2020 [S38] | "domain-oriented decentralized data ownership and architecture"; "data as a product"; "self-serve data infrastructure as a platform"; "federated computational governance" [S38]. | **Added** as an architecture and operating-model pattern (sub-domain level). |
| **CRISP-DM** | 1.0, CRISP-DM consortium, August 2000 [S39] | "Business understanding", "Data understanding", "Data preparation", "Modeling", "Evaluation", "Deployment" [S39]. | **Added.** Process model for analytics and ML; supports a lifecycle facet and analysis sub-domains. |
| **MLOps** (Kreuzberger, Kühl, Hirschl) | arXiv 2205.02302 v3, May 2022 (later IEEE Access, **unverified**) [S40] | Aggregates "principles, components, roles, architecture, and workflows"; notes "MLOps is still a vague term" [S40]. Principles list **unverified**. | **Added** as the neutral academic MLOps source; with ISO/IEC 5338 and 8183. |
| **NASEM, *Data Science for Undergraduates*** | 2018 consensus report [S41] | "data acumen" concept areas **unverified** (not on the summary page). | Noted; read in Phase 2 if the analytics boundary needs it. |
| **Gartner, TDWI, Forrester** | n/a | Not read. | **Excluded:** analyst-firm and vendor-market framing, mostly paywalled, coins terms (data fabric) rather than defining concepts. Usable later only as alias evidence. |
| **ISO/IEC 20547-3** (big data reference architecture), **DataOps Manifesto**, **BABOK**, **SWEBOK** | n/a | Not read. | Not studied: 20547-3 overlaps NIST NBDRA; BABOK and SWEBOK enter via EDISON; DataOps Manifesto is low authority. **Unverified.** |

### 2.5 Modelling and terminology standards

See §8: ISO 704, ISO 1087, ISO 25964, SKOS, Z39.19, faceted classification, DCAT, and FAIR. ISO/IEC 11179 (§2.1) overlaps them for data element and metadata concepts.

### 2.6 Added after review (2026-11-25)

Authorities an independent review found missing. **How read.** iso.org refuses automated fetches (403), so edition, date and status come from the committee.iso.org mirror of the same catalogue record. Clause titles come from the official preview PDFs (title page, foreword, contents, sometimes the introduction) published by VDE Verlag for ISO/IEC joint standards, from DIN's contents extract, or from the free CCSDS texts that ISO 14721 and ISO 16363 adopt. Body text of paywalled standards is **unverified**. NIST and W3C texts were read in full. "Row" is the §3 crosswalk row the standard anchors.

**Security and privacy**

| Standard | Edition | Purpose | Top-level categories (verbatim) | Fit | Row |
|---|---|---|---|---|---|
| **ISO/IEC 27001** Information security management systems: Requirements | Ed. 3, 2022-10; Amd 1:2024 "Climate action changes" [S42] | "defines requirements an ISMS must meet" [S42] | Clauses: 4 "Context of the organization", 5 "Leadership", 6 "Planning", 7 "Support", 8 "Operation", 9 "Performance evaluation", 10 "Improvement"; Annex A "Information security controls reference" [S43] | A management system: its clauses are governance machinery; its controls are 27002's. | 4 (2) |
| **ISO/IEC 27002** Information security controls | Ed. 3, 2022-02, corrected 2022-03 [S44] | Guidance on controls for an ISMS [S44] | Four themes: 5 "Organizational controls" (37), 6 "People controls" (8), 7 "Physical controls" (14), 8 "Technological controls" (34); 4.2 "Themes and attributes" [S45]. Data-relevant controls: 5.12 "Classification of information", 5.13 "Labelling of information", 5.14 "Information transfer", 5.15 "Access control", 5.16 "Identity management", 5.18 "Access rights", 5.33 "Protection of records", 5.34 "Privacy and protection of PII", 8.3 "Information access restriction", 8.10 "Information deletion", 8.11 "Data masking", 8.12 "Data leakage prevention", 8.13 "Information backup", 8.24 "Use of cryptography", 8.33 "Test information" [S45] | The control catalogue for the security domain. Confirms classification, access control, cryptography and masking as one family. | 4 |
| **ISO/IEC 29100** Privacy framework | Ed. 2, 2024-02 [S46] | "specifies a common privacy terminology"; "defines the actors and their roles in processing personally identifiable information (PII)"; "describes privacy safeguarding considerations"; "provides references to known privacy principles for information technology" [S46] | Actors (5.2): "PII principals", "PII controllers", "PII processors", "Third parties". 5.4 "Recognizing PII" incl. "Pseudonymous data", "Sensitive PII". Privacy principles (6.2 to 6.12): "Consent and choice"; "Purpose legitimacy and specification"; "Collection limitation"; "Data minimization"; "Use, retention and disclosure limitation"; "Accuracy and quality"; "Openness, transparency and notice"; "Individual participation and access"; "Accountability"; "Information security"; "Privacy compliance" [S47] | Vocabulary and principles for privacy. Its principles span three of our domains: rights and minimisation (security and privacy), accuracy (quality), accountability and compliance (governance). | 4 (2, 16) |
| **ISO/IEC 27701** Privacy information management systems: Requirements and guidance | Ed. 2, 2025-10 [S48] | Requirements for "establishing, implementing, maintaining, and continually improving a Privacy Information Management System"; for PII controllers and processors [S48]. Standalone in 2025, no longer an extension of 27001 (search snippets only, **unverified**) | Clauses 4 to 10 as 27001, with "Privacy risk assessment", "Privacy risk treatment"; Annex A "PIMS reference control objectives and controls for PII controllers and PII processors"; Annex B "Implementation guidance for PII controllers and PII processors"; Annexes C to E map to ISO/IEC 29100, GDPR, ISO/IEC 27018 and 29151 [S49] | Privacy management system; controls body **unverified**. | 4 (2) |
| **NIST Privacy Framework** | Version 1.0, January 16, 2020 [S50]. Version 1.1 is an initial public draft only [S50b] | "a voluntary tool ... intended to help organizations identify and manage privacy risk" [S50b] | Functions: "Identify-P", "Govern-P", "Control-P", "Communicate-P", "Protect-P". Categories: ID.IM-P "Inventory and Mapping", ID.BE-P "Business Environment", ID.RA-P "Risk Assessment", ID.DE-P "Data Processing Ecosystem Risk Management"; GV.PO-P "Governance Policies, Processes, and Procedures", GV.RM-P "Risk Management Strategy", GV.AT-P "Awareness and Training", GV.MT-P "Monitoring and Review"; CT.PO-P "Data Processing Policies, Processes, and Procedures", CT.DM-P "Data Processing Management", CT.DP-P "Disassociated Processing"; CM.PO-P "Communication Policies, Processes, and Procedures", CM.AW-P "Data Processing Awareness"; PR.PO-P "Data Protection Policies, Processes, and Procedures", PR.AC-P "Identity Management, Authentication, and Access Control", PR.DS-P "Data Security", PR.MA-P "Maintenance", PR.PT-P "Protective Technology" [S50] | Splits privacy into governance (Govern-P), data handling (Control-P, incl. disassociated processing), transparency (Communicate-P) and protection (Protect-P). | 4 (2) |

**De-identification**

| Standard | Edition | Purpose | Top-level categories (verbatim) | Fit | Row |
|---|---|---|---|---|---|
| **ISO/IEC 20889** Privacy enhancing data de-identification terminology and classification of techniques | Ed. 1, 2018-11 [S51] | Terminology and a classification of techniques (from title and contents; abstract not read) | 7 "Re-identification"; 8 "Usefulness of de-identified data"; 9 "De-identification techniques": 9.1 "Statistical tools" (sampling, aggregation), 9.2 "Cryptographic tools", 9.3 "Suppression techniques" (incl. masking), 9.4 "Pseudonymization techniques", 9.5 "Anatomization", 9.6 "Generalization techniques", 9.7 "Randomization techniques" (noise addition, permutation, microaggregation), 9.8 "Synthetic data"; 10 "Formal privacy measurement models": 10.2 "K-anonymity model" (L-diversity, T-closeness), 10.3 "Differential privacy model", 10.4 "Linear sensitivity model"; 11 "General principles for application of de-identification techniques"; 12 "Additional technical or organizational measures" [S51] | The technique taxonomy for a de-identification sub-domain. Its statistical tools and models overlap statistical disclosure control. | 4 (19) |
| **ISO/IEC 27559** Privacy enhancing data de-identification framework | Ed. 1, 2022-11 [S52] | A framework for de-identification (from title and contents) | 6 "Context assessment" (threat modelling, transparency and impact assessment); 7 "Data assessment" (data features, attack modelling, data privacy models); 8 "Identifiability assessment and mitigation"; 9 "De-identification governance" (before and after data are made available; mitigation in case of incident) [S52] | Process: context, data, identifiability, governance. Its governance clause is de-identification-specific. | 4 |
| **NIST SP 800-188** De-Identifying Government Datasets: Techniques and Governance | Final, September 2023 (drafts 2016, 2016, 2022) [S53] | De-identification "with the goal of preventing or limiting disclosure risks" while allowing statistical analysis [S53] | Sections: 2 "Introducing De-Identification"; 3 "Governance and Management of Data De-Identification"; 4 "Technical Steps for Data De-Identification"; 5 "Software Requirements, Evaluation, and Validation" [S53] | Same split as 27559: techniques plus governance. Agency (statistical) origin. | 4 (19) |
| **NIST SP 800-226** Guidelines for Evaluating Differential Privacy Guarantees | Final, March 2025 (draft December 2023) [S54] | Describes differential privacy, "a mathematical framework that quantifies privacy loss"; names a "differential privacy pyramid" and "privacy hazards" [S54] | Sections: 2 "The Differential Privacy Guarantee"; 3 "Differentially Private Algorithms"; 4 "Deploying Differential Privacy" [S54] | Authority for differential privacy as an entry under de-identification. | 4 |

**AI governance and machine learning**

| Standard | Edition | Purpose | Top-level categories (verbatim) | Fit | Row |
|---|---|---|---|---|---|
| **ISO/IEC 42001** AI management system | Ed. 1, 2023-12 [S55] | Management system for AI (title; abstract not read) | Clauses 4 to 10 as 27001, plus 6.1.4 and 8.4 "AI system impact assessment", 5.2 "AI policy"; Annex A "Reference control objectives and controls"; Annex B "Implementation guidance for AI controls"; Annex C "Potential AI-related organizational objectives and risk sources" [S55]. Annex A control list **unverified** | AI governance as a management system. | 3 (2) |
| **ISO/IEC 23894** AI: Guidance on risk management | Ed. 1, 2023-02 [S56] | AI risk management guidance (title) | 4 "Principles of AI risk management"; 5 "Framework"; 6 "Risk management process" (risk assessment, treatment, monitoring and review, recording and reporting); Annex A "Objectives", Annex B "Risk sources", Annex C "Risk management and AI system life cycle" [S56] | AI risk management; pairs with 42001. | 3 |
| **NIST AI RMF 1.0** (NIST AI 100-1) | January 2023 [S57] | Voluntary framework for managing AI risks [S57] | Core functions: 5.1 "Govern", 5.2 "Map", 5.3 "Measure", 5.4 "Manage". Trustworthy AI characteristics (3.1 to 3.7): "Valid and Reliable", "Safe", "Secure and Resilient", "Accountable and Transparent", "Explainable and Interpretable", "Privacy-Enhanced", "Fair – with Harmful Bias Managed" [S57] | Govern is governance; Map, Measure, Manage are risk work across the AI lifecycle; Measure overlaps ML evaluation. | 3 (21, 22) |
| **NIST AI 600-1** AI RMF: Generative Artificial Intelligence Profile | July 2024 [S58] | Cross-sectoral profile of AI RMF 1.0 for generative AI [S58] | Twelve risks: "CBRN Information or Capabilities", "Confabulation", "Dangerous, Violent, or Hateful Content", "Data Privacy", "Environmental Impacts", "Harmful Bias or Homogenization", "Human-AI Configuration", "Information Integrity", "Information Security", "Intellectual Property", "Obscene, Degrading, and/or Abusive Content", "Value Chain and Component Integration" [S58] | Risk vocabulary for generative AI entries. | 3 (21) |
| **ISO/IEC 23053** Framework for AI systems using machine learning | Ed. 1, 2022-06 [S59] | "a framework for the description of AI systems that use ML" [S59 Introduction] | 6.2 tasks: "Regression", "Classification", "Clustering", "Anomaly detection", "Dimensionality reduction"; 7 approaches: "Supervised", "Unsupervised", "Semi-supervised", "Self-supervised", "Reinforcement machine learning", "Transfer learning"; 8 "Machine learning pipeline": "Data acquisition", "Data preparation", "Modelling", "Verification and validation", "Model deployment", "Operation" [S59] | Neutral structure for ML sub-domains and the ML pipeline. | 21, 22 |
| **ISO/IEC 22989** AI concepts and terminology | Ed. 1, 2022-07 [S60] | Terminology and concepts (see §2.1) | 5 "AI concepts" (incl. 5.11 "Machine learning concepts", 5.15 "Trustworthiness", 5.18 "Societal impact", 5.19 "AI stakeholder roles"); 6 "AI system life cycle" (stages: "Inception", "Design and development", "Verification and Validation", "Deployment", "Operation and monitoring", "Continuous validation", "Re-evaluation", "Retirement"); 7 "AI system functional overview"; 8 "AI ecosystem"; 9 "Fields of AI"; 10 "Applications of AI systems" [S60]. Contents read; the free full text was not fetched | Definitions for ML; lifecycle stages for the ML ops sub-domain; trustworthiness terms for ethics. | 21, 22, 3 |

**Statistics**

| Standard | Edition | Purpose | Top-level categories | Fit | Row |
|---|---|---|---|---|---|
| **ISO 3534-1** Statistics: Vocabulary and symbols: Part 1: General statistical terms and terms used in probability | Ed. 2, 2006-10 (corrected 2007-09), confirmed 2021; "to be revised", replaced by ISO/AWI 3534-1 (stage 20.00) [S61] | "defines general statistical terms and terms used in probability" [S61] | Contents **unverified** | Vocabulary authority for the statistics domain. | 19 |
| **ISO 3534-2** Part 2: Applied statistics | Ed. 2, 2006-09; "this version remains current" [S62] | "defines applied statistics terms, and expresses them in a conceptual framework"; "Term entries are arranged thematically" [S62] | Contents **unverified** | As above. | 19 (16) |
| **ISO 3534-3** Part 3: Design of experiments | Ed. 3, 2013-04, confirmed 2024 [S63] | Design of experiments vocabulary (title) | Contents **unverified** (search snippet: general terms, arrangements of experiments, methods of analysis) | Anchors experimentation. | 19 |
| **ISO 3534-4** Part 4: Survey sampling | Ed. 1, 2014-04, under systematic review [S64] | Survey sampling vocabulary (title) | Contents **unverified** | Anchors sampling. | 19 |
| **OECD Glossary of Statistical Terms** | 2008 (OECD Publishing, ISBN 9789264055087) per search listing [S65] | Glossary of official-statistics terms | **Unverified** (oecd.org refused fetch) | Alias and definition source for official statistics. | 19 |

**Records and preservation**

| Standard | Edition | Purpose | Top-level categories (verbatim) | Fit | Row |
|---|---|---|---|---|---|
| **ISO 15489-1** Records management: Part 1: Concepts and principles | Ed. 2, 2016-04, confirmed 2021; "to be revised" (ISO/AWI 15489-1) [S66] | Concepts and principles for creating, capturing and managing records [S66] | 4 "Principles for managing records"; 5 "Records and records systems"; 6 "Policies and responsibilities"; 7 "Appraisal"; 8 "Records controls" ("Metadata schemas for records", "Business classification schemes", "Access and permissions rules", "Disposition authorities"); 9 "Processes for creating, capturing and managing records" (creating, capturing, "Records classification and indexing", "Access control", storing, "Use and reuse", "Migrating and converting records", "Disposition") [S66b] | The records authority. Note its own "classification" (business classification scheme) and "access control". | 14, 17 |
| **ISO 23081** Metadata for records | 23081-1:2017 Ed. 2 "Principles", confirmed 2023 [S67]; 23081-2:2021 "Conceptual and implementation issues"; ISO/TR 23081-3:2011 "Self-assessment method"; ISO/TR 23081-4 in progress [S67b] | "principles that underpin and govern records management metadata" [S67] | Body **unverified** | Records metadata; links records to the metadata domain. | 14, 15 |
| **ISO 14721** OAIS reference model | Ed. 3, 2025-03 [S68]; text identical to CCSDS 650.0-M-3, December 2024 [S68b] | "An OAIS is an Archive system consisting of hardware, software, information, and policy-based processes and procedures" [S68] | 2 "OAIS Concepts"; 3 "OAIS Responsibilities"; 4 "Detailed Models" (functional, information, package transformations); 5 "Preservation Perspectives"; 6 "Archive Interoperability". Functional entities: "Common Services", "Ingest", "Archival Storage", "Data Management", "Administration", "Preservation Planning", "Access" [S68b] | The preservation authority; a system model, not a governance one. | 17 (14) |
| **ISO 16363** Audit and certification of trustworthy digital repositories | Ed. 2, 2025-03 [S69]; CCSDS 652.0-M-2, December 2024 [S69b] | Basis for auditing and certifying digital repositories [S69] | 3 "Organizational Infrastructure"; 4 "Digital Object Management"; 5 "Infrastructure and Security Risk Management" [S69b] | Repository trust criteria. | 17 |

**Data quality and provenance**

| Standard | Edition | Purpose | Top-level categories (verbatim) | Fit | Row |
|---|---|---|---|---|---|
| **ISO/IEC 25012** (completed) | Ed. 1, 2008-12, confirmed 2025 [S70] | See §2.1 | Fifteen characteristics, read from the QM clauses of ISO/IEC 25024 (8.2 to 8.16) [S71] and the grouping in ISO/IEC 5259-2 clause 6 [S74]. Inherent: "Accuracy", "Completeness", "Consistency", "Credibility", "Currentness". Inherent and system-dependent: "Accessibility", "Compliance", "Efficiency", "Precision", "Traceability", "Understandability". System-dependent: "Availability", "Portability", "Recoverability". Fifteenth: "Confidentiality" (25024 8.9; absent from 5259-2, so its group is **unverified**). iso25000.com shows the list only as an image [S19] | Confidentiality and availability are quality characteristics here but security properties elsewhere; traceability touches provenance. | 16 |
| **ISO/IEC 25024** Measurement of data quality | Ed. 1, 2015-10-15 [S71] | Quality measures (QMs) for the 25012 characteristics | 6 "Use of data QMs"; 8 "Data QMs" (one clause per characteristic, as above) [S71] | Measurement sub-domain. | 16 |
| **ISO 8000-61** Data quality management: Process reference model | Ed. 1, 2016-11, confirmed 2022 [S72] | "specifies the processes required for data quality management"; a reference "to enhance data quality and assess process capability or organizational maturity" [S72] | Process list **unverified** | Quality management processes. | 16 |
| **ISO/IEC 5259** Data quality for analytics and ML | -1 Ed. 1, 2024-07 "Overview, terminology, and examples" [S73]; -2 Ed. 1, 2024-11 "Data quality measures" [S74]; -3 Ed. 1, 2024-07 "Data quality management requirements and guidelines" [S75]; -4 Ed. 1, 2024-07-15 "Data quality process framework" [S76]; -5 Ed. 1, 2025-02 "Data quality governance framework" [S77]. All published | Quality of data used for analytics and ML | -1: 5.2 "Data quality concept framework" ("Data quality management", "Data quality governance", "Data provenance"), 5.3 "Data life cycle for analytics and ML". -2: the 25012 characteristics plus 6.5 "Additional data quality characteristics": "Auditability", "Balance", "Diversity", "Effectiveness", "Identifiability", "Relevance", "Representativeness", "Similarity", "Timeliness"; Annex E compares with 25012. -3: data quality management life cycle stages "Data motivation and conceptualization", "Data specification", "Data planning", "Data acquisition", "Data preprocessing", "Data augmentation", "Data provisioning", "Data decommissioning". -5: 6 "Data quality governance framework", 7 "Responsibilities of governing body", 8 "Responsibilities of management" [S73 to S77]. -4 contents **unverified** | Bridges quality and ML. Part 5 applies the governing-body vs management split of ISO/IEC 38505 to quality. | 16, 21 (2) |
| **W3C PROV** (2013 family) | PROV-DM, PROV-O, PROV-N, PROV-CONSTRAINTS: Recommendations, 30 April 2013; PROV-Overview and eight others: Working Group Notes [S78] | Provenance is "information about entities, activities, and people involved in producing a piece of data or thing" [S78] | Core types: "Entity", "Activity", "Agent". Core relations: "Generation", "Usage", "Communication", "Derivation", "Attribution", "Association", "Delegation". PROV-DM components: "Entities and Activities", "Derivations", "Agents, Responsibility, and Influence", "Bundles", "Alternate Entities", "Collections" [S78b] | The lineage and provenance authority. | 15 |

**What these change.**
- **Classification is a homonym.** ISO/IEC 27002 5.12 "Classification of information" is sensitivity classification (security). ISO 15489-1 "Business classification schemes" and "Records classification and indexing" classify records by business activity (records), and CDMC "Cataloging & Classification" is closer to the catalogue. Name the security sub-domain "sensitivity classification" or similar and record the others as distinct concepts.
- **Privacy splits three ways.** ISO/IEC 29100 principles and the NIST Privacy Framework functions mix governance ("Accountability", "Privacy compliance", Govern-P), data handling and rights ("Individual participation and access", "Data minimization", Control-P) and protection ("Information security", Protect-P). Privacy rights and de-identification belong in security and privacy. Privacy law and accountability belong in governance compliance. "Accuracy and quality" belongs in quality.
- **De-identification belongs in security and privacy, next to statistics.** ISO/IEC 20889 lists "Statistical tools" and formal models (k-anonymity, differential privacy). SP 800-188 is written for statistical agencies. Keep the techniques in security and privacy, with typed relations to sampling, aggregation and noise in statistics. The governance clauses in ISO/IEC 27559 and SP 800-188 are de-identification process steps, not governance-domain entries.
- **Management systems are governance; their controls are not.** ISO/IEC 27001, 27701 and 42001 share clauses 4 to 10 (context, leadership, planning, support, operation, performance evaluation, improvement). Put the management-system concept in governance. Put the controls (ISO/IEC 27002 themes) in security, and the AI controls under AI governance.
- **AI governance is confirmed under governance, and AI risk measurement is split off.** ISO/IEC 42001, ISO/IEC 23894 and the AI RMF "Govern" function support it. AI RMF "Measure" and the trustworthiness characteristics (valid and reliable, fair, explainable) are evaluation work and belong in machine learning, linked to AI governance.
- **Preservation is a system model, not a policy one.** OAIS has functional entities (Ingest, Archival Storage, Data Management, Access), and ISO 16363 audits infrastructure and security. Retention and disposition (ISO 15489-1) sit in governance records. Archival storage and preservation planning may fit better as a records sub-domain with links to storage systems. Test this in blind placement.
- **Quality characteristics overlap security and provenance.** ISO/IEC 25012 counts confidentiality, availability, recoverability and traceability as data quality, and ISO/IEC 5259-2 adds identifiability. Place each by question. Quality entries ask whether the data is fit for use. Security entries ask how it is protected. Each gets a "see also" link.
- **Statistics is its own domain.** ISO 3534's four parts (probability, applied statistics, design of experiments, survey sampling) support it. Those parts are candidate sub-domains, but their contents are unverified.

## 3. Crosswalk

Rows are areas of data work derived from the categories above. Each cell is that framework's category; `-` is a gap. Abbreviations: DMBOK = DMBOK2 revised; DCAM C# = component number; EDSF = EDISON CF-DS/DS-BoK; ACM = ACM CCDSC 2021 KA; SFIA = SFIA 9 skill code; FDE = Fundamentals of Data Engineering; NIST = NBDRA.

| # | Area | DMBOK | DCAM v3 / CDMC | EDSF | ACM | SFIA 9 | FDE | NIST | ISO and others | Src |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Data strategy, programme, maturity | Data Management Maturity Assessment; governance (partial) | C1 Data Strategy, DM Strategy & Business Case; C2 DM Program & Funding | - | PR-Economic Considerations (partial) | IRMG | - | - | ISO/IEC 38505-1 (partial) | S5 S9 S15 S30 S20 |
| 2 | Governance, stewardship, policy | Data Governance and Stewardship | C6 Govern Data & DM Program; CDMC Governance & Accountability | Data Management and Governance | DG (partial) | Governance, risk and compliance; IRMG | Undercurrent: data management | Management Fabric | ISO/IEC 38505-1; ISO/IEC 27001, 27701, 42001 cl. 4 to 10 (management systems); NIST PF Govern-P; ISO/IEC 5259-5 | S5 S9 S10 S11 S15 S30 S34 S28 S20 S42 S48 S55 S50 S77 |
| 3 | Ethics, responsible data and AI | Data Handling Ethics; AI governance (2024) | - | - | PR-Ethical Considerations; PR-Legal considerations | AIDE | Part III (partial) | - | ISO/IEC 22989 5.15 Trustworthiness, 5.18 Societal impact; ISO/IEC 42001; ISO/IEC 23894; NIST AI RMF Govern; NIST AI 600-1 | S5 S2 S15 S30 S34 S60 S55 S56 S57 S58 |
| 4 | Security, privacy, compliance | Data Security | C7 DM Operations, Risks & Control (partial); CDMC Protection & Privacy | KAG3 SEC (applications and data security) | DPSIA | SCTY; INAS; PEDP | Undercurrent: security; Part III | Security and Privacy Fabric; Vol. 4 | ISO/IEC 27001; ISO/IEC 27002 (5.12, 5.15, 8.11, 8.24); ISO/IEC 29100 principles; ISO/IEC 27701; NIST PF Control-P, Protect-P; de-identification: ISO/IEC 20889, ISO/IEC 27559, NIST SP 800-188, NIST SP 800-226 | S5 S9 S10 S12 S15 S30 S34 S28 S42 S45 S47 S48 S50 S51 S52 S53 S54 |
| 5 | Data architecture | Data Architecture | C3 Business Data Technology (architecture consolidated); CDMC Data & Technical Architecture | Data Science Engineering (infrastructure) | BDS-Big Data Computing Architectures | - | Undercurrent: data architecture; "Designing Good Data Architecture" | Whole NBDRA; Vol. 6 | DDIA ch. 1; Data Mesh | S5 S7 S10 S12 S15 S34 S28 S35 S38 |
| 6 | Data modelling and design | Data Modeling and Design | C3 (partial, unverified) | via DMBOK | - | DTAN; DBDS | Transformation stage (partial; ch. 8 title unverified) | - | DDIA ch. 3; Kimball | S5 S9 S12 S30 S34 S35 S36 |
| 7 | Storage and database systems | Data Storage and Operations | - | BDI (storage infrastructure) | BDS-Distributed Data Storage; CCF-Storage System Fundamentals | DBDS; DBAD | Storage stage | Big Data Framework Provider | DDIA ch. 4, 6, 7, 10 | S5 S12 S15 S30 S34 S28 S35 |
| 8 | Distributed, batch and stream processing | Big Data and Data Science (partial) | - | BDA (Big Data Analytics platforms) | BDS-Parallel Computing Frameworks; BDS-Cloud Computing | DENG (partial) | Transformation stage (partial) | Big Data Framework Provider | DDIA ch. 13 | S5 S12 S15 S30 S34 S28 S35 |
| 9 | Source systems, ingestion, integration | Data Integration and Interoperability | - | via DMBOK | DG-Data Acquisition; DG-Data Integration | DENG | Generation; Ingestion stages | Data Provider; Collection | DDIA ch. 5 | S5 S12 S15 S30 S34 S28 S35 |
| 10 | Transformation and analytics engineering | Data Warehousing and Business Intelligence (partial) | - | - | DG-Data Transformation; DG-Data Cleaning | DENG; DTAN (partial) | Transformation stage | Preparation | CRISP-DM Data preparation; dbt AE | S5 S15 S30 S34 S28 S39 S37 |
| 11 | Operations, orchestration, DataOps | Data Storage and Operations (partial) | C7 DM Operations, Risks & Control | KAG3 DevOps and continuous deployment | SDM (partial) | DBAD (partial) | Undercurrents: DataOps, orchestration | System Orchestrator | - | S5 S9 S12 S15 S30 S34 S28 |
| 12 | Warehousing, BI, serving | Data Warehousing and Business Intelligence | C8 Analytics Management (partial) | KAG1 Business intelligence | - | BINT | Serving stage | Access; Data Consumer | Kimball | S5 S9 S12 S30 S34 S28 S36 |
| 13 | Reference and master data | Reference and Master Data | - (unverified) | via DMBOK | - | DATM (partial) | - | - | ISO 8000-100 series | S5 S12 S30 S17b |
| 14 | Documents, content, records | Document and Content Management | - | Digital Librarian; Data Archivist (DSP) | DG-Working with Various Types of Data (partial) | Content management; RMGT | - | - | ISO 15489-1; ISO 23081 | S5 S14 S15 S30 S66 S67 |
| 15 | Metadata, catalogue, glossary, lineage | Metadata Management | C4 Business Data Knowledge; CDMC Cataloging & Classification | KAG3 data type registries, PIDs | - | DATM (partial); ANCC | Undercurrent: data management (partial) | Management Fabric (partial) | ISO/IEC 11179; W3C PROV (lineage, provenance); ISO 23081 (records metadata) | S5 S9 S10 S12 S30 S34 S28 S16 S78 S67 |
| 16 | Data quality | Data Quality Management | C5 Data Quality Management; CDMC Data Lifecycle (quality measurement) | KAG4 data selection and quality evaluation | DG-Data Cleaning; DPSIA/DI | - (ESCO: data quality specialist) | Undercurrent: data management (partial) | - | ISO 8000; ISO/IEC 25012; ISO/IEC 5259; ISO/IEC 25024; ISO 8000-61; ISO/IEC 5259-2 to -5 | S5 S9 S10 S12 S15 S32 S34 S17 S18 S22 S71 S72 S74 S75 S76 S77 |
| 17 | Lifecycle, retention, preservation | Governance; Document and Content (partial) | CDMC Data Lifecycle | KAG3 Data Lifecycle Management; preservation | - | RMGT | The lifecycle itself | Activities chain | ISO/IEC 8183; ISO 15489-1 (appraisal, disposition); ISO 14721 OAIS; ISO 16363; ISO/IEC 5259-3 life cycle stages | S5 S10 S12 S30 S34 S28 S25 S66 S68 S69 S75 |
| 18 | Problem framing and analytical method | - | C1 Business Case (partial) | Research Methods / Business Process Management | - | RSCH | - | - | CRISP-DM Business understanding | S9 S11 S30 S39 |
| 19 | Exploratory analysis and statistics | - | C8 Analytics Management | KAG1 statistical methods, EDA, CDA | - (assumed from statistics) | DAAN | - | Analytics | CRISP-DM Data understanding; O\*NET Statisticians; ISO 3534-1 to -4; OECD Glossary (unverified) | S9 S12 S15 S30 S28 S39 S33 S61 S62 S63 S64 S65 |
| 20 | Visualisation and communication | Data Warehousing and Business Intelligence (partial) | - | ACM GV (via KAG2) | AP-Visualization; PR-Communication | VISL | Serving (partial) | Visualization | - | S5 S12 S15 S30 S34 S28 |
| 21 | Machine learning and data mining | Big Data and Data Science | C8 Analytics Management | KAG1 Data Analytics (machine learning, data mining) | ML; DM; AI | MLNG; DATS | Serving for ML (partial) | Analytics | ISO/IEC 22989; CRISP-DM Modeling, Evaluation; ISO/IEC 23053 tasks and approaches; NIST AI RMF Measure (trustworthiness) | S5 S9 S12 S15 S30 S34 S28 S24 S39 S59 S57 |
| 22 | ML operations and model lifecycle | - | C8 (unverified) | - | - | MLNG (partial, unverified) | - | - | ISO/IEC 5338; ISO/IEC 8183; Kreuzberger MLOps; CRISP-DM Deployment; ISO/IEC 23053 ML pipeline; ISO/IEC 22989 cl. 6 life cycle | S9 S30 S26 S25 S40 S39 S59 S60 |
| 23 | Data sharing, products, decentralised ownership | - | DM 3.0 themes (data product, marketplace, sharing); CDMC Accessibility & Usage | KAG3 Open Access, Open Data | - | - | Serving stage (partial) | Data Consumer; Access | Data Mesh | S6b S10 S12 S34 S28 S38 |
| 24 | Computing foundations | - | - | KAG2 (ACM CS-BoK, SWEBOK) | CCF; PDA; SDM | Systems development | Undercurrent: software engineering | - | - | S12 S15 S30 S34 |

## 4. Lessons

### 4.1 Where the frameworks agree (domain signals)

| Signal | Evidence (rows) | Strength |
|---|---|---|
| **Governance is its own area** | DMBOK, DCAM C6, CDMC, EDSF, SFIA GRC, ISO/IEC 38505, NIST Management Fabric (row 2) | 7 of 8 columns |
| **Quality is its own area, with its own standards** | DMBOK, DCAM C5, CDMC, three ISO series, ESCO occupation (row 16) | Strong; standards-backed |
| **Security and privacy is its own area** | DMBOK, CDMC, ACM DPSIA, SFIA (3 skills), FDE, NIST fabric (row 4) | 7 of 8 |
| **Metadata and business knowledge is its own area** | DMBOK, DCAM C4 (new in v3), CDMC, ISO/IEC 11179 (row 15) | Strong, and rising (DCAM promoted it in 2025) |
| **Architecture and modelling belong together, or adjacent** | DMBOK (two KAs), DCAM v3 (merged into C3), SFIA (DTAN beside DBDS), DDIA (rows 5, 6) | Strong |
| **Analytics and ML are distinct from management** | EDSF (KAG1 vs KAG3), ACM (AP, DM, ML vs DG), SFIA, DCAM C8 (rows 19 to 21) | Strong |
| **Engineering (move, transform, operate) is a distinct area** | EDSF KAG2, SFIA DENG, FDE, NIST Application Provider, DDIA (rows 7 to 11) | Strong outside DMBOK |
| **Lifecycle cuts across everything** | FDE lifecycle plus undercurrents, NIST activities plus fabrics, ISO/IEC 8183, CDMC Data Lifecycle, CRISP-DM (row 17) | Strong: a facet, not a branch |

### 4.2 Where they disagree (decisions for us)

| # | Disagreement | Options | Lean |
|---|---|---|---|
| D1 | **Organising principle.** DMBOK and ACM: body of knowledge; DCAM and CDMC: capability; FDE, NIST, CRISP-DM, ISO 8183: lifecycle; SFIA: skill. | (a) body of knowledge (field); (b) lifecycle stage; (c) capability | (a) for the tree, matching `MODEL.md`'s hypothesis: every lifecycle model puts governance, security and quality *across* stages, so a lifecycle tree would scatter them. Lifecycle becomes a facet (FDE, NIST, ISO 8183 give its values). |
| D2 | **Governance vs management.** ISO/IEC 38505 separates board-level governance from management; DMBOK puts governance at the hub of management; FDE calls it an undercurrent. | (a) one governance domain covering strategy, governance, ethics; (b) governance only, strategy elsewhere | (a): no framework gives strategy its own home except DCAM, and it is small. |
| D3 | **Storage vs engineering.** DMBOK splits Storage and Operations from Integration; FDE treats storage as a lifecycle stage; DDIA treats storage and distribution as systems design. | (a) one engineering domain; (b) "data systems" (storage, processing, distribution) separate from "data engineering" (pipelines) | (b): SFIA (DBDS/DBAD vs DENG), O\*NET (DBA, database architect), ACM (BDS vs DG), DDIA all keep systems distinct; one merged domain would exceed sub-domain limits. |
| D4 | **Where master and reference data live.** DMBOK: own KA; ISO 8000: under quality; others: gap. | (a) own domain; (b) under quality; (c) under architecture and modelling | (b), as a sub-domain; it fails the "several frameworks" test for a domain. Test in blind placement. |
| D5 | **Document, content and records.** DMBOK KA; SFIA has a subcategory and RMGT; EDISON has librarian and archivist profiles; engineering and analytics sources ignore it. | (a) own domain "information and records management"; (b) sub-domains under governance (records, retention) and metadata (content) | Open. `VISION.md` names information management as a discipline and information analyst as a role, which favours (a). Weakest domain candidate. |
| D6 | **Analytics vs data science and ML.** EDSF puts ML inside "Data Analytics"; ACM and SFIA separate analysis, data science and ML; DCAM merges all in C8. | (a) one analytics domain; (b) analytics and BI, separate from data science and ML | (b): SFIA separates DAAN/BINT/VISL from DATS/MLNG; ACM separates AP from ML/DM; the roles differ (analyst vs scientist and ML engineer). |
| D7 | **Analytics engineering.** Only vendor-origin sources (dbt) name it; SFIA covers it as DENG plus DTAN; ESCO and O\*NET have no occupation. | (a) own domain; (b) a role, whose entries sit in engineering (transformation) and analytics (metrics, semantic layer) | (b). It is the role facet's main test case (`MODEL.md` §3). |
| D8 | **ML operations.** Neutral sources are new (ISO/IEC 5338 2023, ISO/IEC 8183 2023, Kreuzberger 2022). DMBOK, EDSF, ACM have nothing. | (a) sub-domain of data science and ML; (b) sub-domain of engineering operations | (a): ISO/IEC 5338 frames it as the AI system life cycle. |
| D9 | **Data products and sharing.** DCAM v3 themes, CDMC Accessibility & Usage, Data Mesh, FDE serving; no BoK has a category. | (a) own domain; (b) sub-domains (architecture patterns; serving and sharing) | (b): too young and too contested for a domain. |

### 4.3 Organising principles each framework implies

| Principle | Frameworks | Tree it would produce | Problem |
|---|---|---|---|
| **Body of knowledge** (field, function) | DMBOK, ACM, EDSF, ISO standards by subject | Governance, quality, metadata, architecture, engineering, analytics, ML | Must manage overlap where fields meet (analytics engineering) |
| **Lifecycle** | FDE, NIST, CRISP-DM, ISO/IEC 8183 | Generate, ingest, store, transform, serve, analyse, retire | Governance, security, quality, metadata have no single stage; frameworks themselves treat them as undercurrents or fabrics |
| **Capability** | DCAM, CDMC | Strategy, programme, technology, knowledge, quality, govern, operations, analytics | Organisation-centric; mixes "what" with "how mature"; capability lists paywalled |
| **Skill / role** | SFIA, ESCO, O\*NET, EDISON DSP | One branch per job family | Roles overlap by design; `MODEL.md` already makes roles a facet |

### 4.4 Vendor-fashion terms vs durable concepts

| Term | Origin | Verdict for placement |
|---|---|---|
| Analytics engineering | dbt Labs, 2019 [S37] | Role label. Underlying concepts (version-controlled, tested transformation; documentation) are durable. |
| Modern data stack | Vendor marketing | Not a category. Alias at most. |
| Lakehouse | Vendor-origin (**unverified** first use) | Durable enough as an architecture pattern entry; not a sub-domain. |
| Data fabric | Analyst firm (Gartner; **unverified**), echoed in DCAM DM 3.0 [S6b] | Contested; entry with "Watch out", not a category. |
| Data mesh | Dehghani [S38] | Pattern and operating model; its four principles are durable concepts (domain ownership, data as a product). |
| Data observability | Vendor-origin (**unverified**) | Alias of data quality monitoring plus pipeline monitoring. |
| Reverse ETL | Vendor-origin; FDE chapter title (**unverified**) | Alias under serving. |
| Semantic layer | BI practice long before the modern data stack | Durable concept (shared metric and entity definitions); entry, not domain. |
| DataOps, MLOps | Manifesto; academic and ISO now [S40][S26] | Durable as practices; MLOps now has ISO backing. |
| "Big data" | NIST, ISO/IEC 20546 | ISO itself says its concepts are mostly "not new to big data" [S21]: no "big data" domain; its concepts go to systems and processing. |
| "Data Management 3.0" | EDM Council branding [S6b] | Not a category. |

## 5. Implications for domains and sub-domains

**Proposal: nine domains**, organised by body of knowledge (D1), with lifecycle, role, kind and authority as facets. Every domain has support from at least four frameworks in the crosswalk. Sub-domain names are working labels for Phase 3 to test; questions follow the "one question per node" rule in `MODEL.md` §2.

| Domain | Question it answers | Sub-domains (question) | Framework categories mapped | Rows |
|---|---|---|---|---|
| **1. Data governance and strategy** | Who decides about data, by what rules, and to what end? | Strategy and operating model (how is data work funded, organised, and measured for maturity?); Governance and stewardship (who holds decision rights and accountability?); Policy, law and compliance (which obligations apply and how are they met?); Ethics and responsible use (is this use of data or AI right?) | DMBOK Governance and Stewardship, Ethics, Maturity Assessment; DCAM C1, C2, C6; CDMC Governance & Accountability; ISO/IEC 38505; SFIA GRC, IRMG, AIDE; ACM PR | 1, 2, 3 |
| **2. Data security and privacy** | How is data protected, and how is personal data handled lawfully? | Access control and entitlements (who may do what with which data?); Data protection techniques (how is data kept confidential and intact: encryption, masking, tokenisation?); Privacy engineering (how is personal data minimised and de-identified?); Classification and sensitivity (how sensitive is this data?) | DMBOK Data Security; CDMC Protection & Privacy; ACM DPSIA; SFIA SCTY, INAS, PEDP; FDE security undercurrent; NIST Security and Privacy Fabric | 4 |
| **3. Metadata and data knowledge** | What data exists, what does it mean, and where did it come from? | Metadata and registries (how is data described?); Business glossary and semantics (what does a term mean: glossary, taxonomy, ontology?); Catalogue and discovery (how is data found?); Lineage and provenance (where did it come from and what touched it?) | DMBOK Metadata Management; DCAM C4; CDMC Cataloging & Classification; ISO/IEC 11179; EDSF PIDs, registries; SFIA ANCC | 15 |
| **4. Data quality** | Is the data fit for its purpose, and how do we know? | Quality dimensions and models (what does "good" mean?); Measurement, profiling and monitoring (how good is it now?); Validation and testing (how are defects stopped at the source?); Cleansing and remediation (how are defects fixed?); Master and reference data (how is one trusted version of core entities kept?); Quality for analytics and ML (what do models need of data?) | DMBOK Data Quality Management, Reference and Master Data; DCAM C5; CDMC Data Lifecycle (part); ISO 8000 (incl. 8000-100), ISO/IEC 25012, ISO/IEC 5259; ACM DG-Data Cleaning, DPSIA/DI | 13, 16 |
| **5. Data architecture and modelling** | How is data structured, and how are data systems arranged to serve it? | Architecture principles and trade-offs (which qualities matter and what do they cost?); Architecture patterns (warehouse, lake, lakehouse, mesh: which arrangement fits?); Conceptual and logical modelling (what are the entities and relationships?); Physical and dimensional modelling (how is the model realised for its workload?); Data models and query languages (relational, document, graph: which shape fits?) | DMBOK Data Architecture, Data Modeling and Design; DCAM C3; CDMC Data & Technical Architecture; SFIA DTAN; FDE architecture undercurrent; DDIA ch. 1, 3; Kimball; Data Mesh; NIST NBDRA | 5, 6 |
| **6. Data storage and processing systems** | How is data stored, kept consistent, and computed on at scale? | Storage engines and indexing (how is data laid out and retrieved?); Transactions and consistency (what guarantees hold under concurrency and failure?); Replication and partitioning (how is data spread across machines?); Batch and stream processing (how is computation run over data at rest and in motion?); Database administration (how is a data system kept available and performant?) | DMBOK Data Storage and Operations; ACM BDS, CCF-Storage; SFIA DBDS, DBAD; FDE storage stage; NIST Framework Provider; DDIA ch. 4 to 7, 10, 13; O\*NET Database Administrators, Architects | 7, 8 |
| **7. Data engineering and integration** | How does data move from its sources into usable, trustworthy form? | Source systems and ingestion (how is data captured: batch, CDC, events, APIs?); Integration and interoperability (how are formats, schemas and systems reconciled?); Transformation (how is raw data shaped into modelled datasets, with tests and version control?); Orchestration and DataOps (how are pipelines scheduled, deployed, and observed?); Serving and sharing (how is data delivered to its consumers: data products, contracts, APIs?) | DMBOK Data Integration and Interoperability; SFIA DENG; ACM DG-Acquisition, Integration, Transformation; FDE generation, ingestion, transformation, serving, DataOps, orchestration; NIST Collection, Preparation, Orchestrator; DCAM C7; dbt AE | 9, 10, 11, 23 |
| **8. Analytics and business intelligence** | How are questions answered and decisions informed from data? | Analytical problem framing (what is the question, and what would answer it?); Exploratory and descriptive analysis (what does the data show?); Statistical inference and experimentation (is the effect real?); Metrics, reporting and BI (how are measures defined once and shared: semantic layer, dashboards?); Visualisation and communication (how is a finding shown and told?) | DMBOK Data Warehousing and Business Intelligence; DCAM C8; EDSF KAG1 (statistics, BI), Research Methods; ACM AP; SFIA DAAN, BINT, VISL, RSCH; NIST Analytics, Visualization, Access; CRISP-DM Business and Data understanding; O\*NET BI Analysts, Statisticians | 12, 18, 19, 20 |
| **9. Data science and machine learning** | How are models learned from data, judged, and run in production? | Learning methods (supervised, unsupervised, deep: which method fits?); Data mining and pattern discovery (what structure is in the data?); Features and training data (how is data prepared for learning?); Evaluation and validation (how good is the model, and for whom?); ML operations and model lifecycle (how is a model deployed, monitored, and retired?) | DMBOK Big Data and Data Science; DCAM C8; EDSF KAG1; ACM ML, DM, AI; SFIA DATS, MLNG; ISO/IEC 22989, 5338, 8183, 5259; CRISP-DM Modeling, Evaluation, Deployment; Kreuzberger MLOps | 21, 22 |
| *Candidate 10.* **Information and records management** | How are documents, content and records kept, found, and retired? | Document and content management; Records and retention; Archiving and preservation; Unstructured data and retrieval | DMBOK Document and Content Management; SFIA Content management, RMGT; EDISON Librarian, Archivist, Curator; ACM DM-Information Retrieval; CDMC Data Lifecycle | 14, 17 |

**Not domains, and why.**
- **Lifecycle** (row 17): every lifecycle framework treats governance, security and quality as cross-cutting (FDE undercurrents, NIST fabrics). Make it a facet; FDE, NIST and ISO/IEC 8183 supply its values.
- **Computing foundations** (row 24) and **domain knowledge** (EDSF): prerequisites or context, outside `VISION.md` §4's "durable, transferable ideas" about data.
- **Big data**: ISO/IEC 20546 says its concepts are mostly not new; they belong to domains 5, 6 and 9.
- **Analytics engineering, data products, data mesh**: practices and patterns that span domains 5, 7 and 8; carried by the role facet and by entries.

**Boundary risks for Phase 3 blind placement.** Architecture (5) vs storage systems (6): place by question (*how arranged* vs *how it works inside*). Transformation (7) vs dimensional modelling (5) vs metrics (8): the hard case for analytics engineering terms. Master data (4) vs modelling (5). Classification (2) vs catalogue (3). Lineage (3) vs orchestration (7). Data contracts: validation (4) vs serving (7).

## 6. Sources

All accessed 2026-11-25.

| ID | Source | URL |
|---|---|---|
| S1 | DAMA International, DAMA-DMBOK page | https://dama.org/learning-resources/dama-data-management-body-of-knowledge-dmbok/ |
| S2 | DAMA, DMBOK revision | https://dama.org/dama-dmbok-revision/ |
| S3 | DAMA, DMBOK 3.0 project | https://dama.org/dama-dmbok-3-0-project/ |
| S4 | Dataversity, What is the DMBOK (secondary) | https://www.dataversity.net/what-is-the-data-management-body-of-knowledge-dmbok/ |
| S5 | DAMA, DMBOK context diagrams | https://dama.org/dmbok |
| S6 | EDM Council, DCAM | https://edmcouncil.org/frameworks/dcam/ |
| S6b | EDM Association, DCAM v3 webinar slides, 30 Sep 2025 | https://edmcouncil.org/wp-content/uploads/2025/10/EDMWebinar_DCAM_09-30-Presentation.pdf |
| S7 | EDM Council, Announcing DCAM v3 | https://edmcouncil.org/announcement/announcing-dcam-v3-meet-the-new-standard-for-your-data/ |
| S8 | EDM Council, CDMC | https://edmcouncil.org/frameworks/cdmc/ |
| S9 | eLearningCurve, DCAM v3 course outline (Bottega, Washington, Wentz) | https://ecm.elearningcurve.com/v/vspfiles/files/Description_PDFs/DCAMOutline.pdf |
| S10 | Snowflake, CDMC framework guide (vendor, secondary) | https://www.snowflake.com/en/fundamentals/data-governance/framework/cdmc/ |
| S11 | EDISON, CF-DS Release 4 (Zenodo) | https://zenodo.org/records/7506445 |
| S12 | EDISON, DS-BoK Release 1 (Zenodo) | https://zenodo.org/records/167591/files/EDISON_DS-BoK-release1-v0.3.pdf |
| S12b | EDISON, DS-BoK Release 2 (Zenodo) | https://zenodo.org/records/1044350 |
| S13 | EDISON, Professional Profiles Release 4 (Zenodo) | https://zenodo.org/records/7506661 |
| S14 | EDISON, DSP profiles Release 1 (Zenodo) | https://zenodo.org/records/167597/files/EDISON_DSP-profiles-release1-v02.pdf |
| S15 | ACM Data Science Task Force, CCDSC 2021 | https://www.acm.org/binaries/content/assets/education/curricula-recommendations/dstf_ccdsc2021.pdf |
| S16 | ISO/IEC 11179-1:2023 | https://www.iso.org/standard/78914.html |
| S17 | ISO 8000-1:2022 | https://www.iso.org/standard/81745.html |
| S17b | ANSI webstore preview, ISO 8000-1:2022 (TOC via search; fetch refused) | https://webstore.ansi.org/preview-pages/ISO/preview_ISO+8000-1-2022.pdf |
| S18 | ISO/IEC 25012:2008 | https://www.iso.org/standard/35736.html |
| S19 | iso25000.com, ISO/IEC 25012 | https://iso25000.com/index.php/en/iso-25000-standards/iso-25012 |
| S20 | ISO/IEC 38505-1:2017 | https://www.iso.org/standard/56639.html |
| S21 | ISO/IEC 20546:2019 | https://www.iso.org/standard/68305.html |
| S22 | ISO/IEC 5259-1:2024 | https://www.iso.org/standard/81088.html |
| S23 | ISO/IEC 5259-2:2024 | https://www.iso.org/standard/81860.html |
| S24 | ISO/IEC 22989:2022 | https://www.iso.org/standard/74296.html |
| S25 | ISO/IEC 8183:2023 | https://www.iso.org/standard/83002.html |
| S26 | ISO/IEC 5338:2023 | https://www.iso.org/standard/81118.html |
| S27 | NIST, Big Data documents | https://www.nist.gov/itl/big-data-nist/big-data-nist-documents |
| S28 | NIST SP 1500-6r2, NBDIF Vol. 6 Reference Architecture v3 | https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1500-6r2.pdf |
| S29 | SFIA Foundation, SFIA 9 | https://sfia-online.org/en/sfia-9 |
| S30 | SFIA 9 full framework view | https://sfia-online.org/en/sfia-9/sfia-views/full-framework-view?path=/glance |
| S31 | ESCO occupations (version note) | https://esco.ec.europa.eu/en/classification/occupation_main |
| S32 | ESCO API, occupation search and resources (v1.2.1) | https://ec.europa.eu/esco/api/search?text=data&type=occupation&language=en |
| S33 | O\*NET OnLine, search "data" | https://www.onetonline.org/find/quick?s=data |
| S34 | Reis, Housley, *Fundamentals of Data Engineering*, O'Reilly 2022 (TOC via publisher chapter pages in search results; direct fetch refused) | https://www.oreilly.com/library/view/fundamentals-of-data/9781098108298/ch02.html |
| S35 | Kleppmann, Riccomini, *DDIA* 2nd ed. (author post; chapter pages via search) | https://martin.kleppmann.com/2026/03/24/designing-data-intensive-applications-2e.html |
| S36 | Kimball Group, Dimensional Modeling Techniques | https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/ |
| S37 | dbt Labs, What is analytics engineering? | https://www.getdbt.com/analytics-engineering |
| S38 | Dehghani, Data Mesh Principles and Logical Architecture | https://martinfowler.com/articles/data-mesh-principles.html |
| S39 | CRISP-DM 1.0 step-by-step guide, August 2000 | https://www.kde.cs.uni-kassel.de/wp-content/uploads/lehre/ws2012-13/kdd/files/CRISPWP-0800.pdf |
| S40 | Kreuzberger, Kühl, Hirschl, MLOps: Overview, Definition, and Architecture | https://arxiv.org/abs/2205.02302 |
| S41 | NASEM, *Data Science for Undergraduates* (2018) | https://www.nationalacademies.org/publications/25104 |
| S42 | ISO/IEC 27001:2022 (committee.iso.org record) | https://committee.iso.org/standard/27001 |
| S43 | VDE Verlag preview, ISO/IEC 27001:2022 (title page, contents) | https://assets.vde-verlag.de/iec-normen/preview-pdf/info_isoiec27001%7Bed3.0%7Den.pdf |
| S44 | ISO/IEC 27002:2022 | https://committee.iso.org/standard/75652.html |
| S45 | VDE Verlag preview, ISO/IEC 27002:2022 | https://assets.vde-verlag.de/iec-normen/preview-pdf/info_isoiec27002%7Bed3.0%7Den.pdf |
| S46 | ISO/IEC 29100:2024 | https://committee.iso.org/standard/85938.html |
| S47 | VDE Verlag preview, ISO/IEC 29100:2024 | https://assets.vde-verlag.de/iec-normen/preview-pdf/info_isoiec29100%7Bed2.0%7Den.pdf |
| S48 | ISO/IEC 27701:2025 | https://committee.iso.org/standard/85819.html |
| S49 | VDE Verlag preview, ISO/IEC 27701:2025 | https://assets.vde-verlag.de/iec-normen/preview-pdf/info_isoiec27701%7Bed2.0%7Den.pdf |
| S50 | NIST Privacy Framework Version 1.0 (CSWP 01162020) | https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.01162020.pdf |
| S50b | NIST Privacy Framework page (version status) | https://www.nist.gov/privacy-framework |
| S51 | VDE Verlag preview, ISO/IEC 20889:2018 | https://assets.vde-verlag.de/iec-normen/preview-pdf/info_isoiec20889%7Bed1.0%7Den.pdf |
| S52 | VDE Verlag preview, ISO/IEC 27559:2022 | https://assets.vde-verlag.de/iec-normen/preview-pdf/info_isoiec27559%7Bed1.0%7Den.pdf |
| S53 | NIST SP 800-188 (CSRC record and PDF) | https://csrc.nist.gov/pubs/sp/800/188/final ; https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-188.pdf |
| S54 | NIST SP 800-226 (CSRC record and PDF) | https://csrc.nist.gov/pubs/sp/800/226/final ; https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-226.pdf |
| S55 | VDE Verlag preview, ISO/IEC 42001:2023 | https://assets.vde-verlag.de/iec-normen/preview-pdf/info_isoiec42001%7Bed1.0%7Den.pdf |
| S56 | VDE Verlag preview, ISO/IEC 23894:2023 | https://assets.vde-verlag.de/iec-normen/preview-pdf/info_isoiec23894%7Bed1.0%7Den.pdf |
| S57 | NIST AI 100-1, AI RMF 1.0 | https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf |
| S58 | NIST AI 600-1, Generative AI Profile | https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf |
| S59 | VDE Verlag preview, ISO/IEC 23053:2022 | https://assets.vde-verlag.de/iec-normen/preview-pdf/info_isoiec23053%7Bed1.0%7Den.pdf |
| S60 | VDE Verlag preview, ISO/IEC 22989:2022 | https://assets.vde-verlag.de/iec-normen/preview-pdf/info_isoiec22989%7Bed1.0%7Den.pdf |
| S61 | ISO 3534-1:2006; ISO/AWI 3534-1 | https://committee.iso.org/standard/40145.html ; https://committee.iso.org/standard/94814.html |
| S62 | ISO 3534-2:2006 | https://committee.iso.org/standard/40147.html |
| S63 | ISO 3534-3:2013 | https://committee.iso.org/standard/44245.html |
| S64 | ISO 3534-4:2014 | https://committee.iso.org/standard/56154.html |
| S65 | OECD Glossary of Statistical Terms (search listing only; fetch refused) | https://oecd-ilibrary.org/content/publication/9789264055087-en |
| S66 | ISO 15489-1:2016 | https://committee.iso.org/standard/62542.html |
| S66b | DIN contents extract, ISO 15489-1:2016 | https://www.din.de/de/mitwirken/normenausschuesse/nid/veroeffentlichungen/wdc-beuth:din21:253770461/toc-2504122/download |
| S67 | ISO 23081-1:2017 | https://committee.iso.org/standard/73172.html |
| S67b | ISO/TC 46/SC 11, ISO 23081 project page | https://committee.iso.org/sites/tc46sc11/home/projects/published/iso-23081-metadata-for-records.html |
| S68 | ISO 14721:2025 | https://committee.iso.org/standard/87471.html |
| S68b | CCSDS 650.0-M-3, OAIS Magenta Book, December 2024 | https://ccsds.org/Pubs/650x0m3.pdf |
| S69 | ISO 16363:2025 | https://committee.iso.org/standard/87472.html |
| S69b | CCSDS 652.0-M-2, Audit and Certification of TDRs, December 2024 | https://ccsds.org/Pubs/652x0m2.pdf |
| S70 | ISO/IEC 25012:2008 (status) | https://committee.iso.org/standard/35736.html |
| S71 | VDE Verlag preview, ISO/IEC 25024:2015 | https://assets.vde-verlag.de/iec-normen/preview-pdf/info_isoiec25024%7Bed1.0%7Den.pdf |
| S72 | ISO 8000-61:2016 | https://committee.iso.org/standard/63086.html |
| S73 | VDE Verlag preview, ISO/IEC 5259-1:2024 | https://assets.vde-verlag.de/iec-normen/preview-pdf/info_isoiec5259-1%7Bed1.0%7Den.pdf |
| S74 | VDE Verlag preview, ISO/IEC 5259-2:2024 | https://assets.vde-verlag.de/iec-normen/preview-pdf/info_isoiec5259-2%7Bed1.0%7Den.pdf |
| S75 | VDE Verlag preview, ISO/IEC 5259-3:2024 | https://assets.vde-verlag.de/iec-normen/preview-pdf/info_isoiec5259-3%7Bed1.0%7Den.pdf |
| S76 | ISO/IEC 5259-4:2024 | https://committee.iso.org/standard/81093.html |
| S77 | VDE Verlag preview, ISO/IEC 5259-5:2025 | https://assets.vde-verlag.de/iec-normen/preview-pdf/info_isoiec5259-5%7Bed1.0%7Den.pdf |
| S78 | W3C PROV-Overview (Note, 30 April 2013) | https://www.w3.org/TR/prov-overview/ |
| S78b | W3C PROV-DM (Recommendation, 30 April 2013) | https://www.w3.org/TR/prov-dm/ |

## 7. Unverified items (to close before or during Phase 2)

1. DMBOK2: wheel layout (governance at centre) and chapter numbering; full DAMA role list; "12 context diagrams" [S2] vs 14 titles [S5].
2. DMBOK 3.0 structure (none published) and 2027 date.
3. DCAM v3 capability and sub-capability lists (members only); component 3's exact name.
4. CDMC component names and 14 key controls from the EDM Council's own text.
5. EDISON DS-BoK Release 4 knowledge area groups; DSP Release 4 profile list.
6. ISO body text: ISO/IEC 11179 parts list; ISO 8000 parts; ISO/IEC 5338 content; ISO/IEC 38505-2. Closed by §2.6: the fifteen ISO/IEC 25012 characteristics (except the group of "Confidentiality") and ISO/IEC 5259-1, -2, -3, -5 and 22989 contents.
7. NIST NBDIF Volume 8 and 9 full titles.
8. FDE chapters 8 and 9 titles; DDIA 2nd edition full TOC.
9. dbt Labs multi-chapter "Analytics Engineering Guide".
10. Kreuzberger MLOps principles and roles; IEEE Access publication.
11. ESCO and O\*NET full data occupation lists.
12. NASEM data acumen concept areas.
13. Gartner, TDWI, ISO/IEC 20547-3, DataOps Manifesto, BABOK, SWEBOK: not read.
14. Origin claims for lakehouse, data fabric, data observability, reverse ETL.
15. §2.6, contents not read: ISO 3534-1 to -4 (clause structure; whether ISO/AWI 3534-1 changes Part 1); ISO 8000-61 process list; ISO/IEC 5259-4 contents; ISO 23081-1 and -2 body.
16. §2.6, body not read (contents only): ISO/IEC 27001 and 27002 control text; ISO/IEC 27701 Annex A controls and whether the 2025 edition is fully standalone; ISO/IEC 42001 Annex A control list; ISO/IEC 20889, 27559 and 23894 abstracts (iso.org refused fetch); the free full text of ISO/IEC 22989.
17. OECD Glossary of Statistical Terms: edition and content (oecd.org refused fetch; 2008 edition seen only in a search listing).

## 8. Modelling and terminology standards

What the modelling standards require of our entries, relations, facets, and identifiers. Read by the model-design substream on 2026-11-25; its decisions are in `MODEL.md`.

### 8.1 W3C SKOS Reference (and SKOS-XL)

- **Edition:** W3C Recommendation, 18 August 2009 (Miles, Bechhofer). SKOS-XL is Appendix B of the same Recommendation.
- **Status:** **Read**, via WebFetch of w3.org/TR/skos-reference, up to §10. §§1–10 were covered; the last third of the page, the appendices other than the SKOS-XL namespace document, was not read.

| Topic | What SKOS says | § |
|---|---|---|
| Labels | `prefLabel`, `altLabel`, `hiddenLabel` are sub-properties of `rdfs:label`. They are **pairwise disjoint** (S13). **At most one prefLabel per language tag** (S14) | §5, S11–S14 |
| Documentation | `note` and its six sub-properties: `definition`, `scopeNote`, `example`, `historyNote`, `editorialNote`, `changeNote`. No domain or range constraints | §7, S17 |
| Hierarchy | `broader` and `narrower` are direct links and **not transitive**. `broaderTransitive` and `narrowerTransitive` are transitive and used for inference | §8.1, 8.6.6 |
| Association | `related` is **symmetric** (S23) and not transitive | §8.6.3–8.6.4 |
| Integrity | **S27: `related` is disjoint with `broaderTransitive`**. A concept may not be both associatively and hierarchically linked to the same concept | §8.6.10 |
| Cycles, polyhierarchy | **Cycles are allowed** by the model, though applications may treat them as problems. Alternative hierarchical paths (polyhierarchy) are allowed | §8.6.8–8.6.9 |
| Generic and partitive | **Not distinguished.** SKOS has one `broader`; it neither makes `broader` reflexive nor irreflexive | §8.6.7 |
| Schemes | `ConceptScheme`, `inScheme`, `hasTopConcept`/`topConceptOf`. A concept may belong to 0 or more schemes; scheme boundaries are open | §4.6 |
| Collections | `Collection` and `OrderedCollection` (`member`, `memberList`). **Collections cannot be endpoints of semantic relations** | §9, 9.6.4 |
| Mapping | `exactMatch` (symmetric, transitive), `closeMatch` (symmetric, not transitive), `broadMatch`/`narrowMatch`/`relatedMatch` (sub-properties of `broader`/`narrower`/`related`). `exactMatch` is disjoint with `broadMatch` and `relatedMatch` (S46). By convention, mappings link concepts in different schemes | §10, S41–S46 |
| Notation | `skos:notation` takes a typed literal. **By convention it is unique within a scheme**; no cardinality constraint | §6.5.1–6.5.3 |
| Conformance | No formal conformance notion | §1.8 |
| SKOS-XL | `skosxl:Label` has **exactly one** `literalForm`. `xl:prefLabel`/`altLabel`/`hiddenLabel` point to Label resources. `labelRelation` is symmetric. This makes a label a resource that can carry its own metadata (for example "vendor term", "deprecated", source) | App. B.2–B.4 |

**Implications for us.**
- SKOS is the export target: it is permissive, so our rules must be stricter than SKOS.
- Each entry has one prefLabel (en).
- An alias must never equal another entry's prefLabel or alias (disjointness, S13, applied across the scheme).
- SKOS-XL is how alias *types* (synonym, abbreviation, vendor term, deprecated) can be exported.
- SKOS cannot hold BTG/BTP. That needs ISO-THES (§3).

### 8.2 ANSI/NISO Z39.19-2005 (R2010)

- **Edition:** *Guidelines for the Construction, Format, and Management of Monolingual Controlled Vocabularies*, 2005, reaffirmed 2010 (published 2010-05-13).
- **Status:** **Read.** Full text, free NISO PDF; sections cited below were read in full.

| Topic | Requirement | § |
|---|---|---|
| Vocabulary types | List, synonym ring, taxonomy, thesaurus. Complexity increases in that order; a thesaurus adds associative relations | §5.4, Fig. 5 |
| Warrant | Terms are selected by **literary warrant** (prevailing usage in the domain's literature, reference works, existing vocabularies), **organisational warrant**, and **user warrant** (search behaviour) | §5.3.5.1–3 |
| Scope note | Used "to restrict or expand the application of a term" and "to distinguish between terms that have overlapping meanings in natural language". It "should state the chosen meaning of a term" and may name excluded meanings. A scope note is not part of the term | §6.2.2 |
| Reciprocal scope notes | When a scope note mentions another term, a reciprocal scope note should be provided for that term, so a change to one is considered for the other | §6.2.2.1 |
| History note | Tracks a term's development: date discontinued, successor, predecessor | §6.2.3 |
| Homographs | Prefer a natural compound term over a parenthetical qualifier | §6.2.1 a |
| Concept types | Things, materials, activities or processes, events, properties, disciplines, and more (not exhaustive). The type determines singular/plural and **the hierarchy validity test** | §6.3.2 |
| Reciprocity | Every relationship A→B must have its reciprocal B→A. RT is symmetric; BT/NT are asymmetric pairs | §8.1.1 |
| Equivalence | USE/UF for synonyms, lexical variants, abbreviations. **Near-synonyms** may be treated as equivalents only "in subject areas that are peripheral to the domain"; where concepts can be distinguished precisely, "they should be individually defined and retained" | §8.2, 8.2.3 |
| Hierarchy kinds | Hierarchy covers "three logically different and **mutually exclusive** situations": generic, instance, whole-part | §8.3 |
| Same-kind rule | "Every subordinate term should refer to the same basic kind of concept as its superordinate term" (thing, action, property…). A discipline and an object of its study **cannot be related hierarchically** | §8.3 |
| Generic (BTG/NTG) | "[narrower term] is a [broader term]", checked by the **all-and-some test**: all of the narrower are, by definition and regardless of context, the broader; some of the broader are the narrower. If it fails, the terms go in different hierarchies | §8.3.1, Figs. 6–7 |
| Instance (BTI/NTI) | Links a general category to an individual instance, often a proper name | §8.3.2 |
| Whole-part (BTP/NTP) | For a concept "inherently included in another, regardless of context". **If a part can belong to multiple wholes, link it with RT, not BTP** | §8.3.3, 8.3.3.2 |
| Polyhierarchy | Allowed when a concept belongs "on logical grounds" to more than one category, generic or partitive, and may mix BTG and BTP (skull BTG bones, BTP head) | §8.3.4 |
| Node labels | Show "the principles of division among a set of sibling terms" (for example "by motive power"). "Node labels are **not terms**, and must not be used as indexing terms" | §8.3.5 |
| Associative (RT) | For terms "neither equivalent nor hierarchical" but associated strongly enough that the link should be explicit. Guideline: one term "is often a necessary component in any explanation or definition of the other". Avoid subjective judgements, or RTs become inconsistent | §8.4 |
| Overlapping siblings | **RT is required between siblings with overlapping meanings** that are precisely definable but used loosely (ships/boats) | §8.4.1.1 |
| RT kinds | Table 1 lists the associative kinds: cause/effect, process/agent, process/counter-agent, action/product, action/property, action/target, concept/property, concept/origins, concept/measurement unit or mechanism, raw material/product, discipline or field/object or practitioner, and antonyms | §8.1 Table 1, 8.4.2 |
| Typed RTs | Local codes for refined RT types are allowed, if they are "clearly explained and illustrated" in the vocabulary's documentation | §8.4.4 |
| Facet analysis | A bottom-up alternative to discipline-directed hierarchies. Useful for interdisciplinary areas "where there is more than one perspective" and where multiple hierarchies have unclear boundaries. **Z39.19 does not give rules for choosing facets of content objects** | §5.3.4 |
| Evaluation | Soergel's criteria include: synonyms without indicated relationships, consistency of term form, history notes where needed, "are all needed facets included?", timeliness, high-quality definitions and scope notes, and "check sources used" | §11.2.2 |

### 8.3 ISO 25964-1:2011 and ISO 25964-2:2013 (thesauri and interoperability)

- **Editions:**
  - Part 1, *Thesauri for information retrieval*, 2011. It replaces ISO 2788 and ISO 5964.
  - Part 2, *Interoperability with other vocabularies*, 2013. NISO's page was written before publication and says "to be published in 2013".
  - Current confirmation status on iso.org could not be checked (HTTP 403).
- **Status:**
  - The normative text of both parts is **Unverified**.
  - The **scope pages were read** (niso.org/schemas/iso25964): the Part 1 TOC covers concepts and terms, equivalence, relationships, facet analysis, data model (Clause 15), and XML schema (Annex B). The Part 2 TOC covers mapping types (equivalence, hierarchical, associative), exact and inexact equivalence, and mapping to classification schemes, taxonomies, ontologies, and terminologies.
  - The **ISO-THES RDF extension of SKOS** (purl.org/iso25964/skos-thes, dated 2015-03-17; contributors include S. Dextre Clarke) was **Read**:

| ISO-THES element | Defined as | SKOS super-property or class |
|---|---|---|
| `broaderGeneric` (BTG) | "immediate … class – generalized class relationship" | `skos:broader` |
| `broaderPartitive` (BTP) | ISO 25964 BTP; "should qualify for a transitive closure". Example: "bicycle wheel" belongs uniquely to bicycle; "wheel" does not | `skos:broader` |
| `broaderInstantial` (BTI) | "instance – class relationship" | `skos:broader` |
| `ThesaurusArray` | "a group of sibling concepts", optionally with a node label; maps to `OrderedCollection` if ordered | `skos:Collection` |
| `ConceptGroup` | "a subset of the thesaurus. Member concepts may be drawn from many different facets or hierarchies" (EUROVOC and UNESCO domains and micro-thesauri); `superGroup`/`subGroup` are transitive | `skos:Collection` (disjoint with ThesaurusArray) |
| `PreferredTerm`, `SimpleNonPreferredTerm`, `SplitNonPreferredTerm` | term classes | `skosxl:Label` |
| `status` | status on a concept or a term | n/a |

**Implications for us.**
- Our **domains and sub-domains are best exported as `ConceptGroup`s** (with `superGroup`), not as `skos:broader` parents. Placement is membership in a subject group, not a generic or partitive claim.
- Entry-to-entry hierarchy uses `broaderGeneric` or `broaderPartitive`.

### 8.4 ISO 704:2022 (terminology work: principles and methods)

- **Edition:** 4th edition, 2022-07. The abstract was read from committee.iso.org. It "establishes the basic principles and methods for preparing and compiling terminologies", including "the writing of definitions". Presentation of entries is left to ISO 10241-1/-2.
- **Status:** **Partly read.**
  - The full 2022 table of contents was read (DIN TOC PDF), so these clauses are known to exist:
    - 5.4.5 Shared and delimiting characteristics;
    - 5.5.4 Hierarchical relations and 5.5.5 Associative relations;
    - 5.6 Concept systems;
    - 6.2 Intensional definitions, 6.3 Extensional definitions;
    - 6.4.3 Writing intensional definitions;
    - 6.4.4 **Applying the substitution principle**;
    - 6.4.6 Indicating a domain or subject;
    - 6.5 Deficient definitions: 6.5.2 **circular**, 6.5.3 **inaccurate**, 6.5.4 **negative**;
    - 6.6 Information supplementing definitions: contexts, encyclopaedic descriptions, explanations, notes, examples;
    - 6.7 **Indicating sources**;
    - 7.7 Synonymy, antonymy, polysemy and homonymy, harmonisation;
    - 7.7.7 **Acceptability rating**.
  - **The normative text of these clauses is Unverified.**
  - Secondary evidence: Roche (TKE 2012, arXiv 1609.05170) was **read**. It describes ISO 704:2009's intensional definition as comprising "the superordinate concept immediately above followed by one or several delimiting characteristics". It also says the Principles "require specification of the characteristics distinguishing a concept from its coordinate concepts". This is the 2009 edition, reported secondhand.
- **What we may rely on:**
  - Our E7 definition form (genus plus delimiting characteristics, not using the term) agrees with ISO 1087:2019's definitions of generic relation and delimiting characteristic (read, §5).
  - The ban on circular and negative definitions and the substitution test are clause *titles* in ISO 704:2022. Their wording must be confirmed by someone holding the standard before STANDARD.md quotes them.

### 8.5 ISO 1087:2019 (terminology work and terminology science: vocabulary)

- **Edition:** 2nd edition, 2019-09. It cancels and replaces ISO 1087-1:2000 and incorporates parts of ISO 1087-2:2000.
- **Status:** **Partly read**: the public sample, §§1–3.3.1, was read. Later entries (intensional definition 3.3.2 onwards, designations, acceptability) are **Unverified**.

| Entry | Definition (verbatim, short) | § |
|---|---|---|
| domain / subject field | "field of special knowledge". Note 1: "The borderlines and the granularity of a domain are determined from a **purpose-related point of view**. If a domain is subdivided, the result is again a domain." | 3.1.4 |
| characteristic | "abstraction of a property" | 3.2.1 |
| type of characteristic | category of characteristics grouped for terminological analysis | 3.2.2 |
| essential characteristic | "indispensable to understand that concept" | 3.2.3 |
| delimiting characteristic | "essential characteristic used for distinguishing a concept from related concepts" | 3.2.5 |
| concept | "unit of knowledge created by a unique combination of characteristics" | 3.2.7 |
| individual and general concept | an individual concept corresponds to a unique object, represented by a proper name | 3.2.8–3.2.9 |
| hierarchical relation | "generic relation or partitive relation". **Instance is not listed** | 3.2.12 |
| generic relation | the intension of the specific concept "includes the intension of the generic concept plus at least one additional delimiting characteristic" | 3.2.13 |
| partitive relation | between a comprehensive concept and a partitive concept | 3.2.14 |
| criterion of subdivision | "type of characteristic according to which a superordinate concept is divided into subordinate concepts" | 3.2.17 |
| coordinate concept | subordinate concept "resulting from the **same criterion of subdivision**" as another | 3.2.18 |
| associative relation | "non-hierarchical concept relation". Sub-types: sequential (spatial, temporal, causal) | 3.2.23–3.2.27 |
| concept system | concepts structured according to their concept relations | 3.2.28 |
| definition | "representation of a concept by an expression that describes it and differentiates it from related concepts" | 3.3.1 |

**Implications for us.**
- ISO 1087 makes our "domain" a purpose-relative field of knowledge: a legitimate tier, but not a generic concept.
- Siblings must come from **one criterion of subdivision** (3.2.17–3.2.18). That is our M2 and the facet single-characteristic rule.
- Individual concepts (proper names, so products) are not general concepts. That supports E1, and means BTI is not needed.

### 8.6 Faceted classification (Ranganathan, CRG; ISKO Encyclopedia)

- **Sources read:**
  - Hjørland, "Facet analysis", *ISKO Encyclopedia of Knowledge Organization*, v1.0 2018-10-25, updated 2020-12-15. This is the HTML version of his 2013 *Information Processing & Management* 49(2) paper.
  - Hudon, "Facet", *ISKO Encyclopedia*, v1.0 2019-09-26.
- **Status:** **Read** (both articles). Ranganathan's *Prolegomena* (1937; 3rd ed. 1967) is **Unverified** (not read). Canon names below are taken only as reported in Hudon.

| Requirement | Evidence |
|---|---|
| Facets are "homogeneous, mutually exclusive" groups, each "derived from the parent universe by a **single characteristic of division**" | Vickery, quoted in Hjørland §2–3 and Hudon §4.1 |
| "Divided by one and only one characteristic" | Foskett, in Hudon §3.2 |
| Facets are "mutually exclusive and collectively exhaustive" (Taylor); orthogonal and independent: a focus chosen in one facet does not constrain another (Frické) | Hudon §3.1, §4.2 |
| Principles of logical division: one characteristic at a time, avoid leaps, be exhaustive | Hjørland §4 |
| Canon of **differentiation** (a facet must separate entities clearly) and **relevance** (facets must fit the system's purpose and scope); **helpful sequence** (order within an array) | Spiteri, in Hudon §4.1. The other canons (ascertainability, permanence, exhaustiveness, exclusiveness, consistent sequence) are **Unverified** |
| PMEST (Personality, Matter, Energy, Space, Time), decreasing concreteness. "Only a few believed the doctrine of five fundamental categories" | Hjørland §3; ISKO *Colon classification* (search excerpt only) |
| Faceted navigation partitions a space by "orthogonal conceptual dimensions" and is "rarely associated to a faceted classification" | La Barre, in Hudon §3.2, §4.4 |
| No rule for the number of facets: AAT has 7, Nuovo Soggettario 4 categories and 13 facets, Hudon proposes 5. Truly fundamental, mutually exclusive facets are rare | Hudon §3.2, §4.2, §4.3, §5 |
| **Critique:** facet analysis is rationalist and a priori; categories are constructed, not discovered; division (a priori) differs from classification (inductive) | Hjørland §5–7 |

**Implications for us.**
- Each facet must be one characteristic with a mutually exclusive value test. "Govern" and "secure" are not lifecycle *stages*: mixing them breaks homogeneity (see DECISIONS §3).
- Hjørland's critique is the reason the tree must be tested inductively (clean-sheet derivation and blind placement), not only argued.

### 8.7 W3C DCAT, Version 3

- **Edition:** W3C Recommendation, 22 August 2024. It supersedes DCAT 2 without making it obsolete.
- **Status:** **Read**, §§1–8 and §6.4. §11 (versioning guidance) was not reached and is **Unverified**.

| Topic | Content | § |
|---|---|---|
| Classes | Catalog, Resource (superclass of Dataset, DataService, Catalog), Dataset, Distribution, DataService, DatasetSeries, CatalogRecord | §5.1 |
| Themes | `dcat:theme` (sub-property of `dcterms:subject`), with themes organised in a SKOS concept scheme. `dcat:themeTaxonomy` names the catalogue's KOS | §5.4, 6.3.2, 6.4.12 |
| Identifiers | Main-class instances SHOULD have global identifiers, not blank nodes. DCAT "primarily relies on persistent HTTP IRIs". `dcterms:identifier`; `adms:identifier` for minted or external IDs that are "globally unique and stable" | §5.2, 6.4.11, §8 |
| Versioning | `dcat:version` (a free literal; no format mandated), `adms:versionNotes` (SHOULD describe backward-compatibility issues), `dcat:hasVersion`/`isVersionOf`, `dcat:previousVersion`/`nextVersion`, `dcat:hasCurrentVersion`, `dcterms:replaces`, `adms:status` (a skos:Concept; no fixed set) | §6.4.24–6.4.30, §7 |
| Dates | `dcterms:issued` (first issue), `dcterms:modified` (change to the resource itself) | §6.4.7–6.4.8 |

**Implications for us:**
- the model is publishable as a versioned `dcat:Dataset` with `version` and `versionNotes` (our changelog);
- entries use persistent HTTP IRIs;
- "deprecated/retired" maps to `adms:status` plus `dcterms:replaces` (our redirect).

DCAT is also a *subject* of the reference: its concepts (catalogue, dataset, distribution) are candidate entries in metadata.

### 8.8 FAIR Guiding Principles

- **Edition:** Wilkinson et al., "The FAIR Guiding Principles for scientific data management and stewardship", *Scientific Data* 3, 160018 (2016), doi:10.1038/sdata.2016.18.
- **Status:** **Read**: the principle text from GO FAIR (gofair.foundation/fair-principles). The paper itself is **Unverified**.

Principles that bind our model:
- **F1** "(meta)data are assigned a globally unique and persistent identifier";
- **F3** the metadata include the identifier of what they describe;
- **A2** "metadata are accessible, even when the data are no longer available", so retired entries keep a tombstone;
- **I1** a "formal, accessible, shared, and broadly applicable language for knowledge representation" (SKOS/RDF);
- **I2** "use vocabularies that follow FAIR principles";
- **I3** "qualified references to other (meta)data", which means typed relations and mappings;
- **R1.1** a clear licence;
- **R1.2** "detailed provenance", meaning sources with edition and section (S3);
- **R1.3** "meet domain-relevant community standards".

### 8.9 Not studied, or blocked

| Item | Why | Effect |
|---|---|---|
| ISO 25964-1/-2 normative clauses (BTG/BTP/BTI rules, facet and node-label rules, the Clause 15 data model) | Paywalled; iso.org returned 403 | Relied on Z39.19 (read) and the ISO-THES schema (read) instead |
| ISO 704:2022 normative wording | Paywalled; the ANSI preview returned HTML, not PDF | Clause titles only. Wording needs a holder of the standard |
| ISO 1087:2019 §3.3.2 onwards | Beyond the public sample | Intensional and extensional definition entries are not quoted |
| Ranganathan, *Prolegomena* | Not read | Canon list is incomplete |
| ISO 10241-1 (entry presentation) | Not read; cited by ISO 1087 as the layout source (term, admitted terms, abbreviation, definition, examples, notes: read in ISO 1087's Introduction) | Field order follows the ISO 1087 introduction |
| ISO/IEC 11179-3 (concept systems and designations in MDRs) | Out of this brief; sibling substream | Possible further source for designation and definition rules |
