/*
 * The framework: the single, central definition of how knowledge is organised.
 * The server seeds domains, sub-domains, and every entry's placement from it; the client reads
 * its questions, scopes, boundaries, and facets to draw and explain the system. Change the structure
 * here and every view follows.
 *
 * Three tiers: Domain (DOM) > Sub-domain (SUB) > Entry (ENT), taken from the frozen hierarchy
 * (hierarchy.ts, docs/MODEL.md §2). Kind, role, lifecycle, and authority are facets across the tree
 * (vocab.ts, docs/MODEL.md §3), never a second tree.
 */
import { HIERARCHY, type HierarchyNode } from './hierarchy.ts';
import { LIFECYCLE_HINT, LIFECYCLE_LABEL, LIFECYCLE_STAGES, type LifecycleStage, type Role } from './vocab.ts';

export * from './hierarchy.ts';

/**
 * Bumped whenever the tree changes, so existing libraries re-adopt it once (server/library.ts).
 * 1: the Phase 0 placeholder tree. 2: the frozen v1 hierarchy (docs/MODEL.md 1.0). 3: the first real entries placed,
 * and the Phase 0 fixtures retired (RETIRED_ENTRIES).
 */
export const FRAMEWORK_VERSION = 3;

/**
 * The model's public version, major.minor (docs/MODEL.md §6): shown in the header and cited with every reference code.
 * 1.0 is the first public release; it carries pre-release drafts 1.0 to 1.2 (MODEL.md §9). tests/version.test.ts keeps it equal to MODEL.md.
 */
export const MODEL_VERSION = '1.0';

export const FRAMEWORK = {
  name: 'Data Reference Model',
  /** The answer, in one sentence. */
  thesis: 'Every idea in data work answers one question about data; each lives where its question lives, and role, kind, lifecycle, and authority cut across the tree.',
  /** The entry Help uses to show how every entry is organised. */
  exampleEntry: 'data-quality',
} as const;

export interface FrameworkSubdomain extends HierarchyNode {
  /** Entries, foundational first, each with why it belongs here. */
  entries: Array<[id: string, why: string]>;
  /** Well-known ideas this sub-domain should cover but does not yet: the visible gaps. */
  planned: string[];
}

export interface FrameworkDomain extends HierarchyNode {
  subdomains: FrameworkSubdomain[];
}

/**
 * Where each starter entry lives, by sub-domain id, foundational first, each with why it belongs here. This order is
 * framework order, which the ledger follows (docs/records/LEDGER.md). Content: server/content/entries/<domain-id>.ts.
 */
const PLACEMENTS: Record<string, Array<[id: string, why: string]>> = {
  'quality-dimensions': [
    ['data-quality', 'Says what “good” means for data: conformance to the requirements of a use.'],
    ['data-quality-dimension', 'The aspects along which “good” is judged; the frame for every other entry here.'],
    ['accuracy-data-quality', 'A core dimension: whether values match the reality they describe.'],
    ['completeness', 'A core dimension: whether the data a use expects are present.'],
    ['consistency-data-quality', 'A core dimension: whether data contradict other data about the same things.'],
    ['timeliness', 'A core dimension: whether data are recent enough for the task.'],
    ['null', 'How a missing or unknown value is represented, which this sub-domain’s question names.'],
    ['data-quality-measure', 'How a dimension is measured, so that “good” can be checked.'],
    ['disguised-missing-value', 'Missing values that look valid, so they evade what counts as missing.'],
  ],
  'decision-rights-policy': [
    ['data-governance', 'Its subject is the governing body\'s authority over data: evaluating, directing, and monitoring its use (ISO/IEC 38505-1)'],
    ['policy-organisational', 'Internal policies are how a governing body binds the use of data, the sub-domain\'s third question'],
    ['ai-governance', 'Applies the governing-body model of ISO/IEC 38500 to AI, a question of who holds authority (C-GV5)'],
  ],
  'ownership-accountability': [
    ['data-ownership', 'Names who answers for particular data: the official with authority over it and responsibility for its controls'],
    ['data-stewardship', 'Shares responsibility for particular data: day-to-day care of definitions and quality on the owner\'s behalf'],
    ['data-sharing-agreement', 'An agreement between parties that sets who may use data and on what terms'],
    ['data-contract', 'An agreement between a data producer and its consumers; MODEL.md section 2.1\'s placement example'],
    ['data-mesh', 'Decentralises ownership of analytical data to business domains; AS.AA\'s boundary sends it here (C-GV4)'],
  ],
  'ethics': [
    ['trustworthy-ai', 'The set of characteristics against which a use of AI is judged right and fair to the people it affects'],
    ['fairness-ai', 'Asks directly whether an AI system is fair to the people it affects; its metrics are ML.EV'],
    ['algorithmic-bias', 'Systematic distortion that makes AI unfair to people; measuring it is ML.EV (C-GV17)'],
    ['transparency-ai', 'Whether people affected by an AI system can know about it and its outputs, a condition for accountability'],
    ['ai-system-impact-assessment', 'Examines the effects of an AI system on individuals and societies (C-GV6)'],
  ],
  'regulation-compliance': [
    ['compliance-obligation', 'The requirements, from law, regulation, contract, or choice, that bind data and AI'],
    ['management-system', 'The structure through which compliance is managed and shown; management systems are governance, their controls are not (C-GV23)'],
    ['control-risk', 'The generic measure that modifies risk; security and privacy controls in SP are its kinds (C-GV22)'],
    ['ai-risk-management', 'Managing AI risk is named in the scope, and its genus is risk management (C-GV5)'],
    ['conformity-assessment-ai-act', 'How compliance with the EU AI Act\'s requirements for high-risk systems is shown'],
  ],
  'records-retention': [
    ['record-records-management', 'The thing records management keeps, classifies, retains, and disposes of'],
    ['records-management', 'The field that controls records from creation to disposition'],
    ['retention-schedule', 'Answers how long data is kept, record series by record series'],
    ['disposition', 'Answers how records are disposed of: retained, destroyed, or transferred (C-GV11)'],
    ['business-classification-scheme', 'Records classification is in the scope; it is the records sense, not sensitivity labels (C-GV12)'],
    ['digital-preservation', 'Answers how data is preserved over the long term (C-GV25)'],
  ],
  'classification-handling': [
    ['information-security', 'The properties (confidentiality, integrity, availability) that classification rates and handling protects; no SP sub-domain asks what protection preserves, so it sits where impact is rated (C-SP6)'],
    ['confidentiality', 'One of the three properties a classification rates; placed with its whole, information security (C-SP6)'],
    ['integrity-security', 'One of the three properties a classification rates; placed with its whole, information security (C-SP6, C-SP7)'],
    ['data-classification-security', 'Answers how sensitive data are by assigning them to levels of a scheme'],
    ['security-label', 'Records the classification on the data so that handling rules can be enforced'],
  ],
  'access-control': [
    ['access-control', 'The function this sub-domain\'s question asks about: who or what may read or change data'],
    ['authentication', 'Establishes who or what is asking, the first step of every access decision'],
    ['authorisation', 'The privileges that decide what a requester may do with data'],
    ['least-privilege', 'The principle that sizes every authorisation'],
    ['role-based-access-control', 'An authorisation model: privileges through roles'],
    ['attribute-based-access-control', 'An authorisation model: privileges through policies over attributes'],
    ['audit-trail', 'Answers how access is recorded; records of derivation are MS.LP (C-SP9)'],
  ],
  'cryptographic-protection': [
    ['encryption', 'The operation that makes data unreadable to anyone without the key'],
    ['cryptographic-key', 'The parameter whose possession separates who can read encrypted data from who cannot'],
    ['key-management', 'Handling keys through their lifecycle, on which all cryptographic protection depends'],
    ['cryptographic-hash-function', 'Its delimiting characteristic is a cryptographic one-way property; hashing identifiers for privacy is a use described under pseudonymisation (C-SP1)'],
    ['cryptographic-erase', 'Destroying data by destroying keys; the GV.RR boundary sends cryptographic destruction here (C-GV11)'],
  ],
  'de-identification': [
    ['de-identification', 'The general process for using or sharing data without exposing the people in it'],
    ['pseudonymisation', 'A de-identification technique that replaces identifiers with pseudonyms'],
    ['anonymisation', 'Irreversible de-identification'],
    ['quasi-identifier', 'The attributes that re-identify people by linkage, which de-identification must treat'],
    ['k-anonymity', 'A privacy model for released tables, defined over quasi-identifiers'],
    ['differential-privacy', 'A mathematical privacy definition for analyses and releases (C-SP15)'],
  ],
  'privacy-rights': [
    ['personal-data', 'The data that every privacy principle and right governs'],
    ['data-subject', 'The person whose rights the sub-domain\'s question asks about'],
    ['consent', 'One basis on which personal data may be collected and used'],
    ['purpose-limitation', 'Answers for what purpose personal data may be used'],
    ['data-minimisation', 'Answers how much personal data may be collected and kept'],
    ['privacy-impact-assessment', 'Assesses, before processing, whether planned use of personal data meets these principles (C-GV6)'],
  ],
  'metadata-foundations': [
    ['metadata', 'Metadata is the subject of the whole domain; MS.MF asks what kinds of description data can carry'],
    ['metadata-schema', 'A schema standardises which elements a description has and how they are written'],
    ['application-profile', 'A profile standardises how schemas are used for one application or community'],
    ['metadata-registry', 'A registry is where descriptions of data are registered and administered (ISO/IEC 11179)'],
    ['persistent-identifier', 'Persistent identifiers answer how resources are identified, named in the MS.MF question'],
    ['crosswalk', 'A crosswalk maps the elements of one metadata schema to another; its subject is schemas, not term meaning'],
  ],
  'vocabularies': [
    ['controlled-vocabulary', 'The genus of the MS.VO structures: an agreed list of terms with fixed meanings'],
    ['taxonomy', 'A hierarchical controlled vocabulary; it answers what a term means by its place among broader and narrower terms'],
    ['thesaurus', 'A controlled vocabulary with equivalence, hierarchical, and associative relationships'],
    ['ontology', 'Formal shared meaning for people and machines beyond one system, which the MS.VO boundary keeps here (C-MS3)'],
    ['business-glossary', 'Defines what each business term means, the MS.VO question in its own words'],
    ['data-dictionary', 'Defines what each data element in a data set means and how it is represented'],
    ['data-element', 'The unit whose meaning and representation MS.VO defines; registered in MS.MF registries (C-MS5)'],
    ['business-rule', 'A statement of business meaning or policy, named in the MS.VO scope; checks that enforce it are DQ.VM (C-DQ9)'],
    ['vocabulary-mapping', 'Links the concepts of two vocabularies so that their meanings can be used together (C-MS7)'],
  ],
  'catalogue-discovery': [
    ['data-catalogue', 'The system that answers what data assets exist and how they are found'],
    ['dataset', 'The unit that catalogues describe and users find; foundational for the domain'],
    ['distribution-dataset', 'Describes the accessible forms a dataset takes, which users evaluate when choosing data'],
    ['fair-principles', 'The principles\' first aim is that data can be found and reused (C-MS20)'],
    ['dataset-discovery', 'Finding datasets that meet a need is the \'how are they found\' half of the MS.CD question; ranking stays in ML.RS'],
  ],
  'lineage-provenance': [
    ['provenance', 'Answers where data came from and who and what produced it (W3C PROV)'],
    ['data-lineage', 'Answers what changed data on the way, as flows and operations'],
    ['impact-analysis', 'Follows lineage forwards to find what a change would affect, named in the MS.LP scope'],
    ['derivation-provenance', 'Derivation is the link that says what a piece of data was made from, the core of the MS.LP question'],
    ['primary-source', 'Tracing data back to the firsthand source it came from answers where it came from (PROV-DM 5.2.4)'],
  ],
  'master-reference': [
    ['master-data', 'The shared core entities that everyone must use consistently, the first half of the MS.MR question'],
    ['reference-data', 'The permitted value sets that everyone must use consistently, the second half of the MS.MR question'],
    ['master-data-management', 'How the single agreed version of each core entity is assembled and kept'],
    ['golden-record', 'The single agreed version itself; matching is DQ.CR and merging into the agreed version is here (C-MS13)'],
    ['data-fusion-integration', 'Combining matched records into the single agreed version is MS.MR by its scope (survivorship) and by the DQ.CR boundary (C-MS13)'],
  ],
  'content-unstructured': [
    ['content-management', 'How documents and other content are captured, described, and managed, the MS.CM question'],
    ['document-content', 'The content object that MS.CM captures, describes, and manages; DM.NR\'s document model is a homonym (C-MS17)'],
    ['subject-indexing', 'How content is described with vocabulary terms (C-MS16)'],
    ['document-version', 'How versions of a content item are kept and managed; pipeline and schema versioning are elsewhere (C-MS24)'],
  ],
  'profiling-assessment': [
    ['data-profiling', 'The first look at what a data set actually contains, before any judgement is made.'],
    ['data-quality-assessment', 'Judges how good the data are now, against the requirements of a use.'],
    ['root-cause-analysis', 'Finds why a defect arises, so that it is fixed where it starts.'],
    ['data-quality-issue', 'What an assessment finds when data fall short of a stated requirement.'],
    ['data-smell', 'A suspicion found by inspecting what is actually in the data, before any rule fails.'],
  ],
  'validation-monitoring': [
    ['data-validation', 'The basic check that stops unacceptable data before they are used.'],
    ['data-quality-monitoring', 'Catches deterioration as it happens by measuring quality over time.'],
    ['data-drift', 'The change in a data set’s distribution that monitoring has to detect.'],
    ['data-quality-rule', 'The testable condition that every check before or as data arrive applies.'],
  ],
  'cleansing-remediation': [
    ['data-cleansing', 'The umbrella technique for correcting defects in data.'],
    ['data-standardisation', 'Makes representations uniform, the cleansing step that matching depends on.'],
    ['entity-resolution', 'Answers which records refer to the same real-world entity.'],
    ['blocking-record-linkage', 'Makes entity resolution feasible at scale by limiting the pairs compared.'],
    ['probabilistic-record-linkage', 'The classic statistical model for deciding which pairs match.'],
  ],
  'conceptual-logical': [
    ['data-model', 'The representation of a subject\'s entities, attributes, and relationships that the sub-domain\'s question asks for'],
    ['entity', 'The things that exist in a subject, the first construct of any conceptual model'],
    ['attribute', 'What is recorded about each entity or relationship, independent of technology'],
    ['relationship', 'How the things in a subject relate, the second half of the sub-domain\'s question'],
    ['cardinality-relationship', 'The limit on how many things relate, stated in the model before any design'],
    ['conceptual-data-model', 'The technology-independent model of one subject, the sub-domain\'s main product'],
  ],
  'relational-design': [
    ['relational-model', 'The formalism the sub-domain\'s question names'],
    ['relation-relational-model', 'The data structure of the relational model'],
    ['primary-key', 'How tuples of a relation are identified, the base of every relational design'],
    ['foreign-key', 'How relations refer to each other, defined against primary keys'],
    ['integrity-constraint', 'Rules declared in a relational schema that keep data valid'],
    ['functional-dependency', 'The constraint in which normal forms, and so anomalies and redundancy, are stated'],
    ['normal-form', 'The conditions that structure relations to avoid redundancy and anomalies'],
    ['normalisation-relational', 'The procedure that restructures relations into normal forms'],
  ],
  'analytical-modelling': [
    ['dimensional-model', 'The model of measurements and context that structures data for measuring and slicing'],
    ['fact-table', 'Where a dimensional model holds its measurements'],
    ['dimension-table', 'Where a dimensional model holds the context data are sliced by'],
    ['star-schema', 'The relational design that holds a dimensional model'],
    ['slowly-changing-dimension', 'How a dimensional model keeps the history of descriptive attributes'],
    ['bitemporal-table', 'Temporal modelling: keeping history by valid time and transaction time'],
  ],
  'non-relational-modelling': [
    ['document-model', 'The document data model named in the sub-domain\'s question'],
    ['key-value-model', 'The key-value data model named in the sub-domain\'s question'],
    ['wide-column-model', 'The wide-column data model named in the sub-domain\'s question'],
    ['property-graph-model', 'The property graph model, one of the two graph data models in scope'],
    ['rdf-data-model', 'The RDF model, the other graph data model in scope'],
  ],
  'structure-evolution': [
    ['schema', 'The structure whose imposition, encoding, and change the sub-domain\'s question is about'],
    ['structured-data', 'The first degree of structure: types and paths known in advance'],
    ['semi-structured-data', 'The middle degree of structure: structure carried in the data'],
    ['unstructured-data', 'The last degree of structure: none predefined'],
    ['schema-on-read', 'When structure is imposed: at read time rather than write time'],
    ['schema-evolution', 'How versions of a structure change while keeping stored data'],
  ],
  'architecture-principles': [
    ['fault-tolerance', 'Names the quality every data system must state against a failure model; the mechanisms that provide it live in AS.DS and AS.OP.'],
    ['latency', 'The delay a request waits for, the first quality traded against consistency, cost, and throughput.'],
    ['horizontal-scaling', 'The way data landscapes grow by adding machines, and what that growth costs in coordination.'],
    ['vertical-scaling', 'The alternative to adding machines: growing by making existing ones more powerful, until the ceiling.'],
    ['availability-system', 'The quality of being ready for correct service, the first target a data landscape is held to and traded against cost.'],
  ],
  'architecture-patterns': [
    ['data-warehouse', 'The founding named arrangement for analysis: integrated, historical data kept apart from operational systems.'],
    ['data-lake', 'The arrangement that keeps raw data in source formats and defers interpretation to each consumer.'],
    ['data-mart', 'The departmental arrangement chosen instead of, or alongside, an enterprise warehouse.'],
    ['data-federation', 'The arrangement that queries autonomous databases in place through one logical layer instead of copying them.'],
    ['lakehouse', 'The named arrangement that serves warehouse and lake workloads from one store of open files instead of two tiers.'],
  ],
  'system-categories': [
    ['transactional-database', 'The system category for many short transactions on current records.'],
    ['analytical-database', 'The system category for read-mostly scans and aggregates over large historical data.'],
    ['nosql-database', 'The umbrella category of systems whose data models do not follow relational algebra and that scale out.'],
    ['key-value-store', 'The simplest NoSQL category: values found only by a key, chosen for lookups at scale.'],
  ],
  'storage-engines': [
    ['index-data-structure', 'The basic structure that makes retrieval fast without reading everything; genus of the engines below.'],
    ['b-tree', 'The standard on-disk index of database systems, balanced for reads and in-place updates.'],
    ['log-structured-merge-tree', 'The write-optimised alternative to the B-tree that batches changes in memory and merges them to disk.'],
    ['column-oriented-storage', 'The on-disk layout that stores each column apart, which makes analytical scans and compression efficient.'],
  ],
  'transactions-consistency': [
    ['transaction', 'The unit of work every guarantee in this sub-domain is stated about.'],
    ['acid', 'The four guarantees a transaction gives, and the checklist for judging a store.'],
    ['isolation-level', 'The degree to which concurrent transactions may interfere, chosen per workload.'],
    ['write-ahead-logging', 'The recovery protocol that delivers atomicity and durability after a crash.'],
    ['eventual-consistency', 'The weakest common guarantee about what replicas return, and the trade it makes for availability.'],
  ],
  'query-processing': [
    ['query-plan', 'The operator tree that says how one query will run; what a practitioner reads to understand performance.'],
    ['query-optimisation', 'How a system turns a declarative query into an efficient plan by estimating costs.'],
    ['materialised-view', 'Answering queries from precomputed, stored results, at the cost of keeping them fresh.'],
    ['declarative-query-language', 'The kind of language in which queries are stated: what is wanted, not how, which is why planning and optimisation exist.'],
    ['join', 'The construct that combines relations in a query, and the operation whose order and method dominate query cost.'],
  ],
  'distribution-scale': [
    ['replication', 'The mechanism that keeps copies of data on several nodes for availability, fault tolerance, and reads.'],
    ['sharding', 'The mechanism that splits data across nodes so capacity grows by adding machines.'],
    ['consensus', 'How nodes agree on one value or order despite failures, the basis of replicated state machines.'],
    ['distributed-database', 'One database spread over nodes by one system, built from sharding and replication.'],
  ],
  'database-operations': [
    ['backup', 'The copy that makes recovery possible after loss, deletion, or corruption.'],
    ['recovery-point-objective', 'How much data loss is acceptable, which sets backup and replication frequency.'],
    ['recovery-time-objective', 'How long a system may be down, which sets the restore and standby design.'],
    ['failover', 'Switching automatically to a standby so a service keeps running when its active system fails.'],
  ],
  'ingestion-capture': [
    ['data-ingestion', 'The general answer to how data get from where they are produced into a platform; every other entry here is a way or a channel of doing it'],
    ['change-data-capture', 'An ingestion technique: it decides which changes leave the source on each run'],
    ['publish-subscribe', 'A messaging pattern for the channels data arrive through, which the boundary keeps here'],
    ['message-broker', 'The store-and-forward intermediary that data arrive through; a message channel, kept here by the boundary'],
    ['event-log', 'A retained, replayable channel that data arrive through; the boundary keeps logs used as a channel here, not with storage engines'],
    ['incremental-loading', 'How data keep getting from the sources into a target store after the first load: only what changed since the last run moves, as change data capture decides'],
  ],
  'transformation-integration': [
    ['data-integration', 'Combining and reconciling data from different sources into one view is the reconciling part of this question'],
    ['extract-transform-load', 'The classic way data are reshaped and combined on their way to a target store'],
    ['schema-mapping', 'The specification of how source structures correspond to a target, which reshaping and reconciling rest on'],
    ['extract-load-transform', 'A pipeline that reshapes data inside the target store after loading them; the order of reshaping and loading is what sets it apart from extract, transform, load'],
  ],
  'processing-models': [
    ['batch-processing', 'One of the two answers to whether data are computed as bounded batches or unbounded streams'],
    ['stream-processing', 'The other answer: continuous computation as data arrive'],
    ['unbounded-data', 'The property of the data set that the bounded versus unbounded question turns on'],
    ['event-time', 'The time semantics named in the question: which clock a computation groups and orders by'],
    ['windowing-streams', 'How computation over unbounded data is cut into finite groups; windows are named in the scope'],
    ['watermark-event-time', 'The progress measure over event time; watermarks are named in the scope'],
    ['delivery-guarantee', 'The delivery semantics named in the question: how many times each event is handled'],
  ],
  'pipelines-orchestration': [
    ['data-pipeline', 'The chain of dependent steps whose running this question is about'],
    ['idempotency', 'What makes a step safe to repeat; idempotency is named in the scope'],
    ['checkpointing-processing', 'What makes a long-running step safe to fail and resume without starting again; failure handling is named in the scope'],
  ],
  'data-operations': [
    ['continuous-integration', 'How changes to pipeline and transformation code are integrated and verified; CI is named in the scope'],
    ['continuous-delivery', 'How those changes are kept releasable and delivered; CD is named in the scope'],
    ['infrastructure-as-code', 'How changes to the infrastructure under pipelines are delivered reproducibly; named in the scope'],
    ['canary-release', 'A deployment strategy for delivering a changed pipeline with limited risk; deployment strategies are named in the scope'],
    ['dataops', 'The practice that applies automation and DevOps methods across the analytics life cycle, the frame for the operations entries here'],
  ],
  'serving-sharing': [
    ['data-serving', 'The general answer to how processed data are delivered to the applications that consume them'],
    ['data-service', 'The interface through which consumers request data; data APIs are named in the scope'],
    ['data-sharing', 'Delivering data to another party, named in the scope; the agreement around it is GV.OA'],
    ['data-marketplace', 'A platform for delivering data between holders and consumers for reward; named in the scope'],
  ],
  'probability-distributions': [
    ['probability-distribution', 'It is the basic object that describes uncertainty about a quantity mathematically.'],
    ['conditional-probability', 'It describes how the probability of an event changes once another event is known.'],
    ['expected-value', 'It is the central property of a distribution, its probability-weighted average.'],
    ['normal-distribution', 'It is the distribution most classical methods use to describe uncertainty.'],
    ['bayes-theorem', 'It is the rule of probability that reverses a conditional probability.'],
    ['central-limit-theorem', 'It describes mathematically why sample means are approximately normal.'],
  ],
  'sampling-design': [
    ['probability-sampling', 'Its delimiting characteristic is how units are selected so the sample represents the population.'],
    ['sampling-error', 'It is the gap that selecting a sample, rather than the whole, introduces into conclusions.'],
    ['stratified-sampling', 'It is a way of selecting a sample so that every important group is represented.'],
    ['sample-size-determination', 'It decides how much data to collect, which the scope names as sample size.'],
    ['missing-data-mechanism', 'It describes how gaps in the data arise and how they bias conclusions.'],
    ['imputation', 'It is the statistical treatment of gaps in collected data, which DQ.DM sends here.'],
  ],
  'estimation-testing': [
    ['statistical-hypothesis-test', 'It is the procedure that judges whether evidence supports rejecting a claim about a population.'],
    ['standard-error', 'It measures how precise an estimate of a population quantity is.'],
    ['confidence-interval', 'It states the strength of evidence about a population parameter as a range.'],
    ['p-value', 'It measures the strength of evidence against a null hypothesis.'],
    ['significance-level', 'It sets the evidence threshold a test requires before rejecting a claim.'],
    ['statistical-power', 'It is the chance that a test finds a real effect, which the scope names as power.'],
    ['multiple-comparisons-problem', 'It is how many tests at once weaken the evidence each one gives, which the scope names.'],
    ['bayesian-inference', 'It weighs evidence for claims about parameters as probabilities, which the scope names.'],
  ],
  'modelling-relationships': [
    ['regression-analysis', 'It models how an outcome depends on explanatory variables as a probability model.'],
    ['linear-regression', 'It is the basic regression model, linear in its parameters.'],
    ['time-series', 'It is the object of models in which an outcome depends on its own past.'],
    ['stationarity', 'It is the property most time series models assume about how a series depends on its past.'],
    ['seasonality', 'It is a calendar pattern in how a series depends on its own past, which models must include.'],
  ],
  'experiments-causal': [
    ['causal-effect', 'It is what the question of whether an intervention caused an effect asks about.'],
    ['confounding', 'It is the main thing that misleads a judgement that an intervention caused an effect.'],
    ['design-of-experiments', 'It plans experiments so that their data can show what an intervention caused.'],
    ['a-b-test', 'It is the randomised experiment the scope names, run online to judge a change.'],
  ],
  'analytical-framing': [
    ['problem-framing', 'States the question an analysis must answer and what would count as success, the sub-domain\'s first question'],
    ['key-assumptions-check', 'Tests the working assumptions an analysis rests on, part of deciding what evidence would answer it'],
    ['cognitive-bias-analysis', 'Errors in the analyst\'s own judgement that framing and method must guard against (C-AB2)'],
    ['analysis-of-competing-hypotheses', 'An analytical method that weighs alternative explanations against the same evidence'],
    ['structured-analytic-technique', 'The family of analytical methods (the scope\'s \'analytical method\') that make an analysis\'s assumptions and alternatives explicit; genus of the key assumptions check and ACH'],
  ],
  'exploratory-descriptive': [
    ['exploratory-data-analysis', 'The approach of examining data first, before a model is imposed'],
    ['summary-statistic', 'How data are summarised in numbers; ST\'s boundary sends descriptive summaries here'],
    ['measure-of-location', 'The summary of a data set\'s centre'],
    ['measure-of-scale', 'The summary of a data set\'s spread'],
    ['outlier', 'An observation seen to deviate when data are first described (NIST EDA chapter, C-AB1)'],
    ['histogram', 'A graph defined by the distribution summary it shows (C-AB3)'],
    ['box-plot', 'A graph defined by the quartile summary it shows (C-AB3)'],
  ],
  'metrics-semantic': [
    ['metric-analytics', 'What is measured: the quantity defined once over business facts'],
    ['measure-additivity', 'How each measure may be aggregated, so it is computed the same everywhere (C-AB6 leaned DM.AM; see report)'],
    ['summarisability', 'Whether totals can be computed correctly from precomputed subtotals, so every level agrees'],
    ['key-performance-indicator', 'A metric chosen because a critical objective is judged by it: what is measured, and against what'],
    ['derived-measure', 'How a measure computed from other measures is defined once, so it is recomputed the same way at every level'],
  ],
  'reporting-bi': [
    ['dashboard', 'Delivers the key measures for routine monitoring at a glance'],
    ['online-analytical-processing', 'Interactive analysis of measures along dimensions; the scope names OLAP (C-AB5)'],
    ['data-cube', 'The pre-aggregated structure for interactive slicing; DM.AM\'s boundary sends cubes here'],
    ['drill-down', 'An OLAP operation along a drill path, named in the scope'],
    ['roll-up', 'The converse OLAP operation along a drill path'],
    ['slice-and-dice', 'The OLAP operation that selects part of a cube'],
    ['pivot-olap', 'The OLAP operation that re-orients a view (C-AB10)'],
  ],
  'visualisation-communication': [
    ['data-visualisation', 'How patterns are made visible and findings shown, the sub-domain\'s whole subject'],
    ['visual-encoding', 'How data are mapped to what a viewer perceives; the scope names visual encoding and perception'],
    ['exploratory-visualisation', 'Visualisation that makes patterns visible to the analyst'],
    ['explanatory-visualisation', 'Visualisation that tells findings to an audience'],
    ['colour-map', 'How data values are made visible as colour; the scope names visual encoding and perception'],
  ],
  'learning-methods': [
    ['supervised-learning', 'The paradigm that learns from supplied target labels, the most common signal a model learns from'],
    ['self-supervised-learning', 'The paradigm that learns from targets derived from unlabelled data, the basis of pre-training'],
    ['reinforcement-learning', 'The paradigm that learns from a reward gained by acting in an environment'],
    ['regularisation', 'A method family applied while fitting a model to reduce error on new data; the scope names regularisation'],
    ['fine-tuning', 'A method for adapting a pre-trained model; the scope names transfer learning and fine-tuning'],
  ],
  'pattern-discovery': [
    ['unsupervised-learning', 'The paradigm that finds structure in data with no target labels, which is this sub-domain\'s question'],
    ['clustering-machine-learning', 'Finding groups in unlabelled data; the scope names clustering'],
    ['k-means-clustering', 'The standard partitioning method for clustering'],
    ['principal-component-analysis', 'The standard method of dimensionality reduction, named in the scope'],
    ['anomaly-detection', 'Finding observations that deviate from the rest, mostly without labels; the scope names anomaly and outlier detection'],
  ],
  'features-representations': [
    ['embedding-machine-learning', 'How inputs such as text are represented for a model; the scope names embeddings'],
    ['data-leakage-machine-learning', 'Inputs that carry information a model must not have; the scope names leakage'],
    ['class-imbalance', 'A property of the training data\'s labels that shapes how a model learns; the scope names class balance'],
  ],
  'evaluation-validation': [
    ['generalisation-machine-learning', 'Performance on unseen data, the property this sub-domain\'s question asks about'],
    ['overfitting', 'The main way a model fails to generalise; the scope names generalisation and the bias-variance trade-off'],
    ['train-validation-test-split', 'The basic validation scheme for estimating performance on unseen data'],
    ['cross-validation', 'The resampling validation scheme; the scope names validation schemes'],
    ['precision-classification', 'A core evaluation metric for classifiers and retrieval; the scope names metrics'],
    ['recall', 'The core evaluation metric paired with precision'],
  ],
  'ml-operations': [
    ['mlops', 'The practice of releasing, serving, monitoring, and retiring models, which is this sub-domain\'s question'],
    ['concept-drift', 'The change in the world that degrades a deployed model; the scope names drift monitoring'],
    ['adversarial-machine-learning', 'The class of attacks on deployed models, the genus of the attack entries; the scope names attacks on deployed models'],
    ['data-poisoning', 'An attack on a model through its training data, defended as part of protecting the model'],
    ['evasion-attack', 'An attack on a deployed model through crafted inputs'],
    ['prompt-injection', 'An attack on a deployed generative system through untrusted text'],
  ],
  'retrieval-search': [
    ['information-retrieval', 'Finding items that satisfy a need, which is this sub-domain\'s question'],
    ['relevance-information-retrieval', 'The property by which retrieval is ranked and judged; the scope names relevance'],
    ['bm25', 'The standard lexical ranking function; the scope names lexical search and ranking'],
    ['dense-retrieval', 'Retrieval by comparing embeddings; the scope names semantic search and nearest-neighbour retrieval'],
    ['retrieval-augmented-generation', 'Grounding a model\'s output in retrieved material; the scope names retrieval augmentation'],
  ],
  'strategy-maturity': [
    ['data-strategy', 'Answers why data is managed and how the effort is planned: the organisation-wide course of action for its data'],
    ['data-management-plan', 'Plans the handling of one project\'s data, the project-level answer to how the effort is planned and funded'],
    ['maturity-model', 'The instrument for the sub-domain\'s third question: how mature the organisation\'s data capability is'],
    ['data-literacy', 'The people side of data capability, named in the scope and a usual component of a data strategy'],
    ['ai-literacy-ai-act', 'The legal form of literacy for AI systems in the EU; a capability duty on organisations, not a decision right or an accountability'],
    ['data-monetisation', 'Value and monetisation are in the scope: how an organisation draws economic benefit from its data'],
  ],
};

/** Known gaps per sub-domain id, shown as planned entries. Filled as Phase 5 plans each sub-domain. */
const PLANNED: Record<string, string[]> = {
  'learning-methods': ['transformer (only the Vaswani et al. abstract defines it; a second defining book or paper not yet read)', 'large language model (no definition read; NIST AI 100-2 uses the term without a glossary entry)', 'in-context learning (only Brown et al. 2020 read, at abstract level)', 'decoding strategy (only Holtzman et al. 2019; also an open placement finding)', 'gradient descent (Goodfellow ch. 8 not re-read at a defining passage this wave)', 'foundation model (Bommasani et al. 2021 unread; distinct from general-purpose AI model (AI Act, EU); NEXT.md)'],
  'pattern-discovery': ['topic modelling (Blei et al. 2003 not read)', 'sequential pattern mining (Agrawal and Srikant 1995 not read)'],
  'features-representations': ['feature engineering (only Kuhn and Johnson define it; Murphy names it only by example)', 'training data (ISO/IEC 22989 clause 3 is outside the free preview; textbooks use the term without defining it)', 'feature store (only Kreuzberger et al. define it; other sources are vendor documentation)', 'point-in-time correctness (vendor sources only)', 'training-serving skew (Breck et al. and Sculley et al. use it without a definition read)', 'data labelling (no defining source read)', 'tokenisation (text) (only Sennrich et al. abstract; Croft et al. use it under a heading)', 'data augmentation (Goodfellow §7.4 read only as a contents heading; Shorten and Khoshgoftaar not read)', 'categorical encoding (Kuhn and Johnson chapter pages returned 404)'],
  'evaluation-validation': ['bias-variance trade-off (James et al. §2.2.2 and Goodfellow §5.4 not read at the defining passage this wave)', 'calibration (probability) (only the Guo et al. abstract read)', 'model card (only Mitchell et al. define it)', 'hallucination (Ji et al. read only at abstract level)', 'LLM-as-a-judge (only Zheng et al. define it)'],
  'ml-operations': ['model serving (only Kreuzberger et al. define it)', 'model registry (only Kreuzberger et al. define it)', 'model monitoring (only Kreuzberger et al. define it; ISO/IEC 22989 §6.2.6 read only as a heading)', 'feedback loop (machine learning) (Sculley et al. read only at abstract level)', 'shadow deployment (vendor sources only)', 'guardrail (generative AI) (vendor sources only)', 'AI agent (named in the scope; ISO/IEC 22989 unverified; Russell and Norvig ch. 2 unread; LANDSCAPE.md)'],
  'retrieval-search': ['nearest-neighbour search (only Malkov and Yashunin define it)', 'learning to rank (Croft et al. §7.6.1 read only as a heading)', 're-ranking (only Nogueira and Cho)', 'hybrid search (only Cormack et al. on rank fusion, plus vendor documentation)', 'document chunking (no defining source; Lewis et al. only describe their 100-word chunks)', 'recommender system (no source read; also a structural question, C-ML21)'],
  'analytical-framing': ['analytical goal (CRISP-DM only)', 'sensemaking (pirolli-card-2005 unread)', 'success criteria (CRISP-DM still the only defining source read)', 'analytical question type (leek-peng-2015 unread)'],
  'exploratory-descriptive': ['cohort analysis (glenn-2005 unread)', 'segmentation (no defining source read)', 'cross-tabulation (gray-1997 defines it; agresti-2013 unread)'],
  'metrics-semantic': ['Goodhart\'s law (only the Manheim and Garrabrant arXiv v4 2019 preprint read; goodhart-1975 and strathern-1997 unread)', 'proxy metric (no defining source read)', 'conformed measure (the Kimball Group page is the only defining source read)', 'leading and lagging indicators (quota reached; kaplan-norton-1996 still unread, and ISO 22400-1 4.2 h names predictiveness only as a KPI criterion)', 'semantic layer (no two consistent non-vendor definers: only vendor pages, an MIT Sloan article quoting researchers, and a 2026 arXiv preprint found)'],
  'reporting-bi': ['report (no defining source read)', 'ad hoc query (dmbok2-2024 unread)', 'self-service analytics (alpar-schulz-2016 unread)'],
  'visualisation-communication': ['grammar of graphics (wickham-2010 defines it but builds on wilkinson-2005, read to the chapter list only; a section of visual encoding for now)', 'overview first, details on demand (shneiderman-1996 is the only definer; a section of exploratory visualisation for now)', 'colour scale (harrower-brewer-2003 unread)', 'data-ink ratio (tufte-1983 unread)', 'chart type selection (munzner-2014 read to contents only)', 'small multiples (tufte-1983 unread)', 'narrative visualisation (segel-heer-2010 the only definer read)'],
  'probability-distributions': ['random variable (no free defining source read; ISO 3534-1 unreadable: OBP refused, Chrome extension not connected)', 'variance (kept as a section of expected value; ISO 3534-1 or a second text defining it on its own would allow an entry)', 'statistical independence (OpenStax §3.2 not read)'],
  'sampling-design': ['selection bias (Hernán and Robins PDF over the fetch size limit; survey sense not read in a defining source)', 'observational study (no defining source read)', 'sampling frame (UN F98 Table 3.1 only; one defining work)', 'non-probability sampling (UN F98 only; kept as a section of probability sampling)', 'cluster sampling (UN F98 definition is household-survey specific; OpenStax only otherwise)'],
  'estimation-testing': ['maximum likelihood estimation (NIST §1.3.6.5.2 not opened this wave)', 'bootstrap (NIST §1.3.3.4 not opened this wave)', 'false discovery rate (James et al. ISL PDF over the fetch size limit; Benjamini and Hochberg unread)', 'estimator (UN F98 glossary only)'],
  'modelling-relationships': ['logistic regression (James et al. ISL PDF over the fetch size limit; McCullagh and Nelder unread)', 'generalised linear model (as above)', 'autocorrelation (NIST §1.3.5.12 not opened this wave)', 'ARIMA model (NIST §6.4.4.5 not opened this wave)', 'exponential smoothing (NIST §6.4.3 and FPP3 ch. 8 not opened this wave)', 'forecasting (no defining source read)', 'prediction interval (FPP3 ch. 5 not opened this wave)'],
  'experiments-causal': ['Simpson\'s paradox (Pearl 2009 overview mentions it only; Hernán and Robins PDF over the fetch size limit)', 'sample ratio mismatch (Fabijan et al. 2019 §2.3.1 defines it; one defining work, Kohavi, Tang, and Xu 2020 unread)', 'randomised controlled experiment (no source read that defines it apart from A/B tests)', 'guardrail metric (no defining source read)', 'peeking (Johari et al. abstract only)', 'instrumental variable, propensity score, difference-in-differences (Hernán and Robins PDF over the fetch size limit)'],
  'ingestion-capture': ['dead-letter queue (only the Enterprise Integration Patterns site read; the book it summarises is unread)', 'event (data) (no defining source read; DDIA 2nd edition unreadable)', 'source system (no defining source read)', 'transactional outbox (one practitioner source read)', 'backpressure (only uses read, in Carbone 2015 §3.2 and NIST §4.2.3.3)'],
  'transformation-integration': ['data transformation (NIST §4.1.2.2 describes preparation, not transformation; foundation-level candidate)', 'staging area (one defining source, Vassiliadis and Simitsis 2009)', 'upsert (ISO/IEC 9075-2:2023 MERGE not read beyond the contents)', 'canonical data model (Enterprise Integration Patterns site only)', 'data enrichment (no defining source read)'],
  'pipelines-orchestration': ['workflow orchestration (vendor documentation and one passing characterisation in Foidl 2023 only)', 'retry with backoff (only the SRE book read, which gives guidance, not a definition)', 'backfill (reprocessing defined only by Kreps 2014; the backfill sense only in vendor documentation)', 'task dependency graph (vendor documentation only)', 'job scheduling (no non-vendor defining source read)'],
  'data-operations': ['postmortem (only the SRE book read; Allspaw 2012 could not be fetched)', 'incident response (only the SRE book read)', 'job monitoring (only the SRE book read)', 'blue-green deployment (one practitioner source read)', 'version control (no defining source read)', 'data versioning (no defining source read)'],
  'serving-sharing': ['bulk data export (W3C DWBP BP 17 title read; no definition)', 'data space (IDSA reference architecture and EU Data Act unread; NEXT.md)'],
  'architecture-principles': ['reliability (only the CSRC glossary quoting SP 800-160 Vol. 2 was seen in the registry; not opened in this wave)', 'throughput (one defining book read; otherwise a section of latency)', 'elasticity (NIST SP 800-145 §2 not opened in this wave)', 'coupling (Stevens, Myers and Constantine 1974 unread)', 'architecture description (ISO/IEC/IEEE 42010 terms beyond 3.1 not in the preview)', 'data flow diagram (DeMarco 1978, Gane and Sarson 1979 unread)', 'scalability (ISO/IEC 25010:2023 clause 3 still unread; Bondi 2000 not found open; held to the quota of 1)'],
  'architecture-patterns': ['lambda architecture (Marz and Warren 2015 unread; Kreps 2014 not opened in this wave)', 'event sourcing (Fowler 2005 only; needs a second independent definition)', 'command query responsibility segregation (Fowler 2011 only)', 'operational data store (Inmon 2005 and DMBOK2 unread)', 'layered data architecture (no defining source read; medallion is a vendor alias)'],
  'system-categories': ['document database (NIST SP 1500-1r2 §4.2.2 and Cattell §1 read; held to the 3 to 5 budget, next in rank)', 'vector database (Pan et al. 2024 is the only defining source read)', 'graph database (Angles and Gutierrez 2008 unread)', 'search engine (data system) (Manning et al. 2008 unreachable)', 'time-series database (Jensen et al. 2017 unread)', 'relational database (Codd 1990 unread; Cattell §1 read)', 'wide-column store (Cattell §1 and Chang 2006 read; held to the budget)', 'database management system (ISO/IEC 2382 unread)'],
  'storage-engines': ['inverted index (Manning et al. 2008 unreachable)', 'vector index (Pan et al. 2024 §3 not read; HNSW abstract only)', 'table format (two read sources share authors; needs an independent one)', 'columnar file format (no defining source read)', 'storage engine (Hellerstein §5 headings only)', 'Bloom filter (Bloom 1970 unread)', 'data compression (storage) (Abadi 2013 §4.2 not read)'],
  'transactions-consistency': ['linearizability (Herlihy and Wing 1990 and Gilbert and Lynch 2012 not opened in this wave; held to the budget)', 'serializability (Berenson §2.1 and Hellerstein §6.2 read; held to the budget, next in rank)', 'snapshot isolation (Berenson §4.2 read; a second defining source needed; a section of isolation level for now)', 'multi-version concurrency control (Hellerstein §6.2 read; held to the budget)', 'CAP theorem (Gilbert and Lynch 2002 proof unread; 2012 paper not opened in this wave)', 'two-phase commit (Gray and Lamport 2006 abstract only)', 'crash recovery (ARIES read only at §1.1; held to the budget)'],
  'query-processing': ['cardinality estimation (Leis et al. 2015b abstract only)', 'incremental view maintenance (one defining source, Gupta and Mumick 1995; a section of materialised view)', 'window function (Leis et al. 2015 is still the only defining source read; ISO/IEC 9075-2 paywalled)', 'relational algebra (Codd 1970 §2.1 and Abiteboul, Hull, and Vianu ch. 4 to 5 both readable; held to the quota of 2)', 'iterator model (Hellerstein §4.4 read, Abadi 2013 §4.1 not reopened; held to the quota)', 'cache (named in the scope; Dar et al. VLDB 1996 unread; LANDSCAPE.md)'],
  'distribution-scale': ['shared-nothing architecture (Hellerstein 2007 and Stonebraker 1986 share an author; the DeWitt and Gray 1992 copy is a scan with no text)', 'quorum (Gifford 1979 unread)', 'consistent hashing (Karger 1997 unread)', 'logical clock (Lamport 1978 not opened in this wave)', 'distributed file system (NIST §2 read; held to the budget)', 'object storage (no defining source read)'],
  'database-operations': ['disaster recovery (SP 800-34 App. G defines the plan, read; held to the budget)', 'performance tuning (Shasha and Bonnet 2002 unread)', 'database monitoring (no defining source read)', 'capacity planning (only a borrowed NISTIR 8183 definition)', 'database administration (DMBOK2 unread)'],
  'conceptual-logical': ['entity-relationship model (one defining source read, Chen 1976; a second independent defining book, such as Elmasri and Navathe, unread)', 'logical data model (FIPS 184 names a logical model of data but defines none; DMBOK2 and Elmasri and Navathe unread)', 'physical data model (no defining source read; DMBOK2 and Elmasri and Navathe unread)', 'party model (Silverston 2001, Hay 1996, and Fowler 1997 unread; in scope by name)', 'data modelling notation (FIPS 184 §3 read at heading level only; UML, ISO/IEC 19505-2, unread)'],
  'relational-design': ['denormalisation (Kent, Kimball Group, and Chaudhuri and Dayal use the word but none defines it; DMBOK2 and Elmasri and Navathe unread)', 'referential integrity (Codd 1990 unread; covered for now in foreign key and integrity constraint)'],
  'analytical-modelling': ['Data Vault (Linstedt and Olschimke 2015 and Hultgren 2012 unread; in scope by name)', 'conformed dimension (Kimball Group defines it; no second independent source read)'],
  'non-relational-modelling': ['aggregate-oriented design (only Fowler\'s bliki read; Sadalage and Fowler 2012 and Evans 2003 unread)', 'access-pattern-driven design (vendor documentation only; DDIA 2nd ed. ch. 3 unread)'],
  'structure-evolution': ['schema-on-write (no defining source read; DDIA 2nd ed. ch. 3 unread; NIST SP 1500-1r2 §5.3.1 describes the warehouse case without naming it)', 'schema compatibility (Avro 1.12 specification is an open-source specification with no authority level; DDIA 2nd ed. ch. 5 unread)', 'serialisation format (RFC 8259 defines JSON only, not the general concept; DDIA 2nd ed. ch. 5 unread)', 'schema inference (Baazizi et al. 2017 unread; vendor documentation only)'],
  'validation-monitoring': ['schema drift: still no non-vendor source that defines it. Song and He (SIGMOD 2021, Auto-Validate, arXiv 2104.04659) and Mirji (arXiv 2604.16986, 2026) only illustrate it by example (columns added, removed, renamed); every explicit definition found is vendor documentation (Microsoft, Workato, Boomi, Acceldata)', 'data test (unit test for data): Schelter and colleagues remain the only defining source found; the one other academic hit (PrismaDV, arXiv 2604.21765) is an unreviewed 2026 preprint, and vendor usage splits the term between assertions on data and unit tests of transformation code (a homonym to settle first). Distinctness against data validation and data quality rule is at best 2', 'reconciliation (data checks): only vendor and tutorial definitions found (IBM, Fivetran, Soda, Guru99, Experian); Kimball and Caserta and DMBOK2 not readable', 'write-audit-publish: Apache Iceberg\'s branching documentation (Audit Branch) and Spark configuration (spark.wap.id, spark.wap.branch) describe the mechanism but do not define the pattern; no second source read'],
  'cleansing-remediation': ['string similarity measure (string comparator): Elmagarmid §3 and Winkler §3.3 describe it, but only one is peer-reviewed; would be emerging'],
  'quality-dimensions': ['currentness: ISO/IEC 25012 clause 5.3 not openable (iso.org 403), so its relation to timeliness cannot be settled'],
  'metadata-foundations': ['business metadata (DAMA-DMBOK2 unread; van Gils ch. 16 abstract names it but does not define it)', 'technical metadata, data management sense (DAMA-DMBOK2 unread; the NISO and Getty senses differ)', 'operational metadata (DAMA-DMBOK2 unread)', 'metadata harvesting (named in the scope; OAI-PMH 2.0 unread; LANDSCAPE.md)', 'table catalogue (the technical catalogue table formats commit through, not the discovery data catalogue; ISO/IEC 9075-11 unread; LANDSCAPE.md L3)'],
  'vocabularies': ['knowledge graph (Hogan 2021 §1 and Ehrlinger and Wöß 2016 define it inconsistently; Hogan App. A calls the definition contentious; ISO/IEC 5392:2024 unread)'],
  'catalogue-discovery': ['data asset (CNSSI 4009 via the NIST glossary is government guidance; no second defining book, paper, or standard read)', 'data inventory (no defining source read)'],
  'master-reference': ['survivorship (Loshin 2009, Talburt 2011, Bleiholder and Naumann 2009 unread)', 'MDM implementation style: registry, consolidation, coexistence, centralised (still no non-vendor defining source read)', 'system of record (still no non-vendor defining source read)'],
  'content-unstructured': ['digital asset management (Getty glossary only)', 'embedded metadata (NISO primer only; ISO 16684-1 unread)', 'content capture (AIIM only)'],
  'classification-handling': ['data loss prevention (the CNSSI 4009 definition was read only on the CSRC glossary, a secondary page; ISO/IEC 27002 8.12 only as a heading)', 'handling rule (no defining source read)', 'sensitive data (no defining source read)'],
  'access-control': ['zero trust (SP 800-207 body not read)', 'mandatory access control (SP 800-53 App. A entry not located in the text read)', 'identity and access management (definition read only on the CSRC glossary)', 'privileged access management (ISO/IEC 27002 8.2 read only as a heading)'],
  'cryptographic-protection': ['hardware security module (FIPS 140-3 not read)'],
  'de-identification': ['tokenisation (data protection) (only PCI guidance read: not a standard under MODEL 1.1, and no second defining source)', 'privacy-enhancing technology and secure multi-party computation (UN PET Guide is guidance, not a standard; no second defining source read)', 'homomorphic encryption, trusted execution environment, data clean room (guidance, headings, or vendor sources only)', 'data masking (named in the scope; NIST SP 800-188 §5.2.3 describes masking tools; ISO/IEC 20889 unread; LANDSCAPE.md)', 'synthetic data (named in the scope; NIST SP 800-188 §4.4 opened; home contested with ML.FR; LANDSCAPE.md)'],
  'privacy-rights': ['data subject rights (GDPR ch. III read only as a heading)', 'privacy risk (NIST Privacy Framework glossary not reread this wave)', 'privacy by design (ISO 31700-1:2023 unread; GDPR Art. 25 names data protection by design; NEXT.md)'],
  'strategy-maturity': ['data management (the discipline) (only DMBOK2\'s definition, read second-hand through CNSSI 4009-2022 on the NIST CSRC glossary; DMBOK2 itself unread. When admitted, data governance\'s scope note, which says the model does not yet hold it, needs updating)', 'data valuation (value of data) (no defining source opened this session; candidates: OECD work on measuring the value of data, Fleckenstein et al. 2023 in Harvard Data Science Review)', 'data management strategy (DCAM v3 component 1 names it beside data strategy; DCAM is member-only and unread, so it cannot yet be separated from data strategy)'],
  'decision-rights-policy': ['evaluate-direct-monitor model (ISO/IEC 38500 §4.2 and ISO/IEC 38505-1 §8.4 to 8.6 not in previews)', 'data governance operating model (no defining source read; DMBOK2 or DCAM)'],
  'ownership-accountability': ['data product (only Dehghani defines it; Goedegebuure et al. take his definition; ODPS README does not define it)'],
  'ethics': ['human oversight (EU AI Act Art. 14 read, but it states a requirement rather than defining the term; needs ISO/IEC 22989 or 42001 Annex A)', 'automated decision-making (GDPR Art. 22 not reached in this session\'s reads)', 'data ethics (Floridi and Taddeo 2016 refused, 403)'],
  'regulation-compliance': ['model risk management (SR 11-7 and OCC 2011-12 returned 404; government guidance would give emerging at most)', 'data sovereignty (no defining source read)', 'data residency (no defining source read)', 'high-risk AI system (AI Act, EU) (Regulation (EU) 2024/1689 Art. 6 unread; NEXT.md)'],
  'records-retention': ['legal hold (one source read, SAA hold order; EDRM glossary page had no definition; needs Sedona Conference commentary)', 'archiving (needs NIST SP 800-57 glossary or SAA read directly; pairs with backup in AS.OP)', 'appraisal (ISO 15489-1 cl. 7 not in the preview; SAA entry not read this session)'],
};

export const DOMAINS: FrameworkDomain[] = HIERARCHY.map((d) => ({
  ...d,
  subdomains: d.subdomains.map((s) => ({ ...s, entries: PLACEMENTS[s.id] ?? [], planned: PLANNED[s.id] ?? [] })),
}));

/** Designed relations between domains. Real connections between entries should mostly follow these. Designed in Phase 5. */
export const INTERFACES: Array<{ from: string; to: string; label: string }> = [];

/** The designed interface between two domains, in either direction, if there is one. */
export function interfaceBetween(a: string, b: string) {
  return INTERFACES.find((i) => (i.from === a && i.to === b) || (i.from === b && i.to === a));
}

/** The named role overlaps (docs/MODEL.md §7, a closed list) that STANDARD.md M7 tests and the role lens compares. */
export const NAMED_OVERLAPS: Array<[Role, Role]> = [
  ['data-engineer', 'analytics-engineer'],
  ['analytics-engineer', 'data-analyst'],
  ['data-analyst', 'data-scientist'],
  ['data-scientist', 'ml-engineer'],
  ['data-engineer', 'data-architect'],
  ['data-engineer', 'database-administrator'],
  ['data-steward', 'data-governance-lead'],
  ['data-steward', 'information-records-manager'],
  ['data-analyst', 'information-analyst'],
  ['data-product-manager', 'data-governance-lead'],
];

/** The lifecycle facet as a list views can draw: each stage with its name and what it covers. */
export const LIFECYCLE: Array<{ id: LifecycleStage; name: string; question: string }> = LIFECYCLE_STAGES.map((id) => ({
  id,
  name: LIFECYCLE_LABEL[id],
  question: LIFECYCLE_HINT[id],
}));

/**
 * Permanent reference identifiers, in the style of a published standard: domain . sub-domain - number
 * (for example GV.SM-01). An identifier is never reused: an entry that moves gets a new one, and a
 * retired entry's identifier is retired with it. New entries take the next free number.
 * Domain and sub-domain references come from the frozen hierarchy's codes. Entry references are issued as Phase 5
 * admits entries, numbered in order of admission inside the sub-domain; views fall back to record codes (ENT-001)
 * for entries without one. Never number by hand: `npm run mint` prints the next free reference and persistent
 * identifier (shared/identifiers.ts). Gate C1c checks both maps against placement.
 */
export const DOMAIN_REFS: Record<string, string> = Object.fromEntries(HIERARCHY.map((d) => [d.id, d.code]));
export const SUBDOMAIN_REFS: Record<string, string> = Object.fromEntries(HIERARCHY.flatMap((d) => d.subdomains.map((s) => [s.id, s.code])));
/** Entry slug to reference code (DD.SS-NN). Append only; a moved or retired entry's old code goes to RETIRED_REFS. */
export const ENTRY_REFS: Record<string, string> = {};

/** The full reference of a domain, sub-domain, or entry; undefined for parts created outside the framework. */
export function refOf(kind: 'domain' | 'sub' | 'entry', id: string, domainId?: string): string | undefined {
  if (kind === 'entry') return ENTRY_REFS[id];
  if (kind === 'domain') return DOMAIN_REFS[id];
  const d = domainId ? DOMAIN_REFS[domainId] : undefined;
  return d && SUBDOMAIN_REFS[id] ? `${d}.${SUBDOMAIN_REFS[id]}` : undefined;
}

/**
 * Retired references, each mapped to the reference that now carries its content, or null
 * for a sub-domain that was dissolved. A retired reference is never reissued; a citation of it resolves to its successor.
 */
export const RETIRED_REFS: Record<string, string | null> = {};

/** Starter domains that existed before the framework, mapped to their successor for user-created entries. */
export const RETIRED_DOMAINS: Record<string, string> = { placeholder: 'governance' };

/** Lookups derived once. */
export const DOMAIN_BY_ID = new Map(DOMAINS.map((d) => [d.id, d]));
export const SUBDOMAIN_BY_ID = new Map(DOMAINS.flatMap((d) => d.subdomains.map((s) => [s.id, { ...s, domainId: d.id }] as const)));
export const PLACEMENT = new Map(DOMAINS.flatMap((d) => d.subdomains.flatMap((s) => s.entries.map(([id, why]) => [id, { domainId: d.id, subdomainId: s.id, why }] as const))));

/** Entries whose place is under review: overlaps or weak fits found while validating the framework. */
export const REVIEW: Record<string, string> = {};

/**
 * Starter entries retired by curation, each mapped to the entry that now carries its idea (null when
 * the idea is covered by its neighbours as a whole). Existing libraries retire untouched copies once,
 * as a soft delete that can be undone; entries a person has edited are kept.
 */
export const RETIRED_ENTRIES: Record<string, string | null> = {
  // The Phase 0 engine fixtures, retired by the first real batch (prompts/ENTITIES.md §7).
  'placeholder-concept': null,
  'placeholder-technique': null,
};
