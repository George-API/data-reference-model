import type { DomainContent } from '../types.ts';

// IP Integration. Wave 1: IP.IC, IP.TR, IP.PM, IP.PO, IP.DO, IP.SS (prompts/ENTITIES.md, 2026-11-25).
// Placement, why-lines, sources, icons, and cross-domain links: data/pipeline/batch/integration-processing.json (merged by the lead).
export const content: DomainContent = {
  domainId: 'integration-processing',
  entries: [
    // IP.IC Ingestion and capture
    {
      id: 'data-ingestion',
      title: 'data ingestion',
      type: 'technique',
      aliases: [
        { term: 'ingestion', type: 'synonym' },
        { term: 'ingest', type: 'variant' },
      ],
      definition:
        'A process that brings data from the systems that produce them into a data platform, by pulling them or receiving pushes, and holds them until they are stored.',
      scopeNote:
        'Covers bringing data in. Capturing only what changed in a source is change data capture, one ingestion technique. Delivering processed data out to consumers is data serving (IP.SS). The computation done on data once they arrive is IP.PM.',
      explanation:
        'NIST’s reference architecture describes this as the collection activity: it handles the interface with the data provider, either as a general service such as a file or web server, or as an application-specific service that pulls data or receives pushes. Because it receives data, it must buffer them until they are persisted, possibly only in an in-memory queue. It is likely where the extraction part of an ETL or ELT cycle runs, and where initial metadata, such as keys, are first attached. NIST names data ingestion as the first of three processing phases, before analysis and dissemination, and notes that each phase can sit at a different point between batch and streaming. Sources vary: database extracts, files, API calls, and event streams.',
      use: 'For each source, decide how data leave it (file, query, API, or event stream), whether the platform pulls or the source pushes, how often, and whether each run takes the whole source or only the changes. Land an unchanged copy before transforming it, so later fixes can be replayed.',
      example:
        'A retailer’s tills write sales to a store database. Each night a job pulls the day’s rows into the analytics platform, while clicks on the website are pushed continuously as events into a message channel that the platform reads.',
      watchOut:
        'Fact: NIST notes that ingestion and analysis need not share a latency: ingestion may have to keep up with a fast stream while the analysis runs as a batch at a set time. Fact: Vassiliadis and Simitsis call extracting the whole source on every run the most naive policy, and describe comparing snapshots, triggers, and reading the source’s log as alternatives. Inference: ingestion that keeps no raw copy makes later reprocessing impossible. Opinion: agree each source interface with its owner, since an unannounced change in a source is a common way for ingestion to break.',
      authority: 'emerging',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['acquire'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-sp-1500-6r2-2019', 'Collection activity: interface with the data provider, pull or push, buffer until persisted, extraction part of ETL/ELT; ingestion as the first processing phase', '§4.1.2.1; §4.2.3.3'],
        ['vassiliadis-simitsis-2009', 'Extraction policies: whole source, snapshot comparison, triggers, log reading', 'Scientific fundamentals, Part II'],
        ['huang-2026-ingestion', 'Data ingestion is the first step in a data architecture, in which data from various sources are moved to storage systems such as data lakes and data warehouses for analysis', 'Abstract; §VII Conclusion', 'defines'],
        ['irfan-george-2022', 'Collecting data from different heterogeneous sources and creating a single lake of data is called data ingestion', 'Abstract', 'defines'],
      ],
    },
    {
      id: 'change-data-capture',
      title: 'change data capture',
      type: 'technique',
      aliases: [{ term: 'CDC', type: 'abbreviation' }],
      definition:
        'An ingestion technique that identifies the records inserted, updated, or deleted in a source since the previous extraction and passes on only those changes.',
      scopeNote:
        'Capturing changes in order to move them into another system is here. Keeping copies of one database in step is replication (AS.DS), even when it reads the same database log. The low and high watermarks some capture methods write into the log are unrelated to watermark (event time).',
      explanation:
        'Vassiliadis and Simitsis note that the extraction step of ETL is usually also called change data capture, and that normally only data that changed since the previous run should be extracted. They list the methods: extract the whole source (the naive case), compare a new snapshot with the previous one, fire triggers in the source database on every change, or parse the source’s log to replay committed changes. Andreakis and Papapanagiotou describe the log-based form: changed rows are read from a database’s transaction log and delivered downstream with low delay, which keeps several stores in step without dual writes or distributed transactions. Because a transaction log is usually kept only for a limited time, the full current state must also be captured, which their DBLog framework does by interleaving log events with chunks selected from the tables.',
      use: 'Use it when a source is too large or changes too often to copy whole on every run, or when consumers need changes within minutes. Prefer reading the log where the source allows it. Start every new consumer from a full snapshot, then apply the change stream.',
      example:
        'An orders table holds 50 million rows, of which about 200,000 change each day. Reading the database’s change log every minute sends only those changes to the warehouse, instead of copying the whole table every night.',
      watchOut:
        'Fact: authorities differ in scope. Vassiliadis and Simitsis use the name for the extraction step whatever its method, snapshot comparison included; Andreakis and Papapanagiotou use it for capture from the transaction log. Fact: Vassiliadis and Simitsis note that triggers interfere with the source system and add runtime overhead. Fact: Andreakis and Papapanagiotou note that a transaction log rarely holds the full history, so the full state has to be captured as well. Inference: a method that reads only the rows still present, such as a query on a last-modified column, cannot see deletes.',
      authority: 'emerging',
      status: 'draft',
      history: 'held: source unread: Kleppmann, Designing Data-Intensive Applications, chapter 11',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
      ],
      lifecycle: ['acquire'],
      reviewed: '2026-11-25',
      sources: [
        ['vassiliadis-simitsis-2009', 'The extraction step is usually also called change data capture; only changed data extracted; snapshot, trigger, and log methods; trigger overhead', 'Definition; Scientific fundamentals, Part II'],
        ['andreakis-2020-dblog', 'Capturing changed rows from the transaction log and delivering them downstream; full-state capture needed; low and high watermarks', 'Abstract; §1; §3'],
        ['vassiliadis-2009', 'Snapshot difference as an extraction method; the delta relation loaded incrementally', 'Individual operators and tasks: data extraction tasks; data loading tasks'],
      ],
    },
    {
      id: 'publish-subscribe',
      title: 'publish-subscribe',
      type: 'design',
      aliases: [{ term: 'pub/sub', type: 'abbreviation' }],
      definition:
        'A messaging pattern in which senders publish messages to a channel without naming any receiver, and every receiver that has registered interest in that channel gets its own copy.',
      scopeNote:
        'In a point-to-point channel each message goes to one receiver; that contrast is described here. The intermediary that stores and forwards messages is a message broker; a retained, replayable channel is an event log.',
      explanation:
        'Eugster and colleagues describe the scheme: subscribers register their interest in an event, or a pattern of events, and are then notified asynchronously of events that publishers generate. An event service between them stores subscriptions and delivers events, so the parties are decoupled in space (they need not know each other), in time (they need not be active at the same time), and in synchronisation (publishers are not blocked, and subscribers are notified while doing other work). Subscribers choose events by topic, a named channel, or by content, a filter on the event’s attributes. NIST describes the same idea as multicast messaging, one sender to many receivers, and notes that multicast run through a store-and-forward broker is frequently called a pub/sub model.',
      use: 'Use it when several consumers need the same data independently, such as a search index, a warehouse loader, and a cache, and when consumers should be added or removed without changing the producer.',
      example:
        'An order service publishes an event for each order placed. Billing, the warehouse loader, and a fraud check each subscribe and each receive every event. A fourth consumer is added later without any change to the order service.',
      watchOut:
        'Fact: Eugster and colleagues note that message queuing hands each message to one of several consumers (one-of-n), while publish-subscribe notifies every subscriber of every event that matches its interest. Fact: NIST notes that multicast messaging outside a broker typically gives no guarantee of receipt. Inference: decoupling hides who depends on a channel, so a change to a message’s structure can break consumers the producer does not know about; keep a register of subscribers or a schema contract.',
      authority: 'standard',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
      ],
      lifecycle: ['acquire'],
      reviewed: '2026-11-25',
      status: 'draft',
      history: 'held: source unread: second independent definer (verify 2026-12-10)',
      sources: [
        ['nist-sp-1500-6r2-2019', 'Point-to-point and store-and-forward models; multicast through a broker frequently referred to as pub/sub; multicast without guaranteed receipt', '§4.2.3.4.1'],
        ['eugster-2003', 'Subscribers register interest and are notified asynchronously; space, time, and synchronisation decoupling; topic- and content-based schemes; message queuing as one-of-n', '§1; §2; §3.5; §4.1, §4.2', 'defines'],
        ['oasis-wsn-base-1-3-2006', 'The Notification pattern: a producer disseminates information to a set of consumers without prior knowledge of them; each Subscribe request names a consumer and the subset of notifications wanted, by topic or filter', '§1 Introduction (the family is described as a topic-based publish/subscribe pattern)'],
      ],
    },
    {
      id: 'message-broker',
      title: 'message broker',
      type: 'design',
      aliases: [],
      definition:
        'A messaging intermediary that receives messages from senders, stores them, and forwards them to the intended receivers, so that the two sides never connect directly.',
      scopeNote:
        '“Message queue” is used loosely both for a broker and for a point-to-point channel, so it is not an alias here. A channel that keeps every record in order for replay by any consumer is an event log.',
      explanation:
        'NIST describes two transfer models for messaging frameworks. In the point-to-point model, data go directly from sender to receivers, and most implementations cannot recover messages after a crash or a broken link. In the store-and-forward model, the sender addresses a message to one or more receivers and sends it to an intermediate broker, which stores it and forwards it; many implementations persist messages not yet delivered, so they survive a failure. A broker can serve point-to-point queues, where each message goes to one consumer, and publish-subscribe, where each subscriber gets a copy. NIST also notes that messaging provides the buffering needed when producers and consumers run at different rates. Eugster and colleagues note that centralised brokers favour strong delivery guarantees over throughput, and that larger systems spread the work over a network of brokers.',
      use: 'Put a broker between producers and consumers that run at different speeds or fail independently, or when one producer must reach several consumers. Choose its delivery guarantee, its retention of undelivered messages, and what happens to a message that cannot be delivered.',
      example:
        'Machines in a factory send readings every second. The analytics job that consumes them is restarted for an upgrade; the broker keeps the readings that arrive meanwhile and forwards them when the job reconnects.',
      watchOut:
        'Fact: NIST notes that most point-to-point implementations offer no message recovery, while store-and-forward brokers often persist undelivered messages. Fact: Eugster and colleagues note that a failure of a centralised broker may delay delivery, and that the term message queuing often names a family of products rather than one interaction scheme. Inference: a broker that deletes a message once it is delivered cannot replay history to a new consumer; that needs an event log.',
      authority: 'standard',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['acquire'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-sp-1500-6r2-2019', 'Store-and-forward model: an intermediate broker stores the message and forwards it; persistence of undelivered messages; point-to-point contrast; buffering for differences in data rate', '§4.2.3.4.1; §4.2.3.3'],
        ['eugster-2003', 'Message queuing as a product family; centralised and distributed brokers; delay when a central broker fails', '§3.5; §5'],
        ['oasis-wsn-brokered-1-3-2006', 'A NotificationBroker is an intermediary between message publishers and subscribers that decouples producers from consumers and allows publication from entities that are not themselves service providers', '§1 Introduction', 'defines'],
      ],
    },
    {
      id: 'event-log',
      title: 'event log',
      type: 'design',
      aliases: [],
      definition:
        'A durable, append-only, ordered sequence of records that producers add to and that any number of consumers read independently, each from its own position.',
      scopeNote:
        'Here the log is a channel that data arrive through. Logs inside a storage engine are AS.SE; logs written for crash recovery are AS.TC; designs in which the log of events is the system of record (event sourcing) are AS.AA. A message broker that deletes delivered messages is the contrast.',
      explanation:
        'Kreps describes a log as perhaps the simplest storage abstraction: an append-only, totally ordered sequence of records ordered by time, where each entry has a unique sequential number and the order defines time. Kleppmann, Beresford, and Svingen list the properties a log needs to serve as the backbone of a data system: durable and replicated, append-only (old events may be dropped by a retention period or by key-based compaction), read sequentially so that every subscriber sees the same events in the same order from a position it chooses, fault-tolerant, and partitioned for scale. Each subscriber records the last position it processed and resumes from there after a crash. Because the log is kept, a new consumer or a rebuilt view can read it from the beginning.',
      use: 'Use a log when many consumers need the same changes, when a new consumer must catch up from history, or when derived stores such as a search index must be rebuilt by replaying. Partition by the key whose order matters.',
      example:
        'A bank appends every payment request to a log partitioned by account. A fraud check, the ledger, and a notification service each read at their own pace; a new search index is built by reading the log from the first record.',
      watchOut:
        'Fact: Kleppmann and colleagues note that there is no ordering guarantee across partitions, and that each subscriber processes events at least once, so after a crash it may append duplicate events to other logs. Fact: the same authors note that old events may be discarded by retention or compaction, so a full replay is only possible within what is kept. Inference: consumers of a log need idempotent processing. Inference: ordering holds only per partition, so events that must stay in order need the same partition key.',
      authority: 'emerging',
      status: 'draft',
      history: 'held: source unread: Kleppmann, Designing Data-Intensive Applications, chapter 11',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['acquire'],
      reviewed: '2026-11-25',
      sources: [
        ['kreps-2013', 'A log as an append-only, totally ordered sequence of records ordered by time, with sequential entry numbers', 'Part One: What Is a Log?', 'defines'],
        ['kleppmann-2019-olep', 'Durable, append-only, sequentially read, fault-tolerant, partitioned log; per-partition order; at-least-once subscribers; retention and compaction', 'Building upon event logs'],
      ],
    },

    // IP.TR Transformation and integration
    {
      id: 'extract-transform-load',
      title: 'extract, transform, load',
      type: 'technique',
      aliases: [
        { term: 'ETL', type: 'abbreviation' },
        { term: 'ETL process', type: 'synonym' },
        { term: 'extraction, transformation, and loading', type: 'variant' },
      ],
      definition:
        'A data pipeline that takes data from one or more sources, reshapes and checks them in an intermediate area, and then writes the result into a target store.',
      scopeNote:
        'The order matters: data are transformed before the target receives them. Loading raw data first and transforming them inside the target (ELT) is the contrast described here. Correcting defects in the data is DQ.CR.',
      explanation:
        'Vassiliadis and Simitsis describe ETL as the back stage of a data warehouse. Data are extracted from sources such as transactional systems, files, web pages, or streams, usually only what changed since the last run. They then go to a data staging area, where they are transformed, made uniform, and cleansed: filters and checks enforce business rules and integrity constraints, and schema transformations fit the data to the target. Finally they are loaded into the warehouse and its marts. Traditionally this ran nightly within a fixed time window. The SRE workbook uses ETL more widely, for any pipeline that extracts data from one or more sources, transforms them, and loads them into another store. NIST places extraction in its collection activity and transformation in preparation, and contrasts a warehouse, which stores data after preparing them, with systems that store data in original form and prepare them on read.',
      use: 'Use it when the target must receive only conforming data, or when it cannot do the transformation work itself. Keep each step restartable, and keep the raw extracts so that a corrected rule can be re-applied.',
      example:
        'Each night a hospital extracts the day’s admissions from three ward systems, converts their different ward codes and date formats to one standard in a staging area, rejects records that break the rules, and loads the rest into the reporting warehouse.',
      watchOut:
        'Fact: authorities differ in scope: Vassiliadis and Simitsis tie ETL to refreshing a data warehouse, while the SRE workbook applies it to any target data source. Fact: NIST contrasts warehouses that persist data after preparation with systems that store raw data first and prepare it on read (schema on read). Fact: Vassiliadis and Simitsis note that intermediate results are often staged so that a failed workflow can resume quickly. Inference: transforming before loading discards source detail, so a changed rule cannot be applied to history unless raw extracts are kept. Inference: ETL is often confused with reverse ETL. ETL moves data from sources into an analytical store; reverse ETL moves processed results from that store back into operational systems.',
      authority: 'established',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'transform'],
      reviewed: '2026-11-25',
      sources: [
        ['vassiliadis-simitsis-2009', 'Definition: extraction, transformation and cleansing in the staging area, loading to the warehouse; synonyms; periodic refresh; staging to resume failures', 'Definition', 'defines'],
        ['vassiliadis-2009', 'ETL processes as the loading and periodic refreshment of warehouse contents; initial and incremental loading', 'Abstract', 'defines'],
        ['beyer-2018-srw', 'ETL as extracting from one or more sources, transforming, and loading into another data source', 'ch. 13, Extract Transform Load', 'defines'],
        ['nist-sp-1500-6r2-2019', 'Extraction in collection, transformation in preparation, within the ETL/ELT cycle', '§4.1.2.1, §4.1.2.2'],
        ['nist-sp-1500-1r2-2019', 'Warehouses persist after preparation; volume systems store data in original form and prepare on read', '§5.3.1'],
      ],
    },
    {
      id: 'data-integration',
      title: 'data integration',
      type: 'technique',
      aliases: [],
      definition:
        'A process that combines data residing in different sources and gives their users a single, unified view of them through one shared schema.',
      scopeNote:
        'Covers combining sources into one view, whether queries are translated to the sources or the data are copied. Matching records that refer to the same real-world entity is DQ.CR; agreeing the authoritative version of core entities is MS.MR; federation as a named architecture is AS.AA.',
      explanation:
        'Lenzerini defines it as the problem of combining data residing at different sources and providing the user with a unified view of these data. He formalises an integration system as three parts: a global schema, the sources, and the mapping between them. The global schema gives a reconciled, integrated view, often virtual; a query posed on it is reformulated into queries on the sources. Halevy, Rajaraman, and Ordille describe it as the challenge of querying across many autonomous and heterogeneous sources through a mediated schema, and trace how products built on it appeared. Integration can also be materialised: an ETL process copies integrated data into a warehouse, which Vassiliadis and Simitsis describe as a typical integration problem combined with cleaning.',
      use: 'Reach for it when one question needs data held in several systems. Define the shared schema first, then the mapping from each source, and decide whether to answer queries in place or copy the data.',
      example:
        'A university keeps student records, library loans, and course enrolments in three systems. A global schema defines student and enrolment once; mappings from each source let one query find which students on a course have overdue loans.',
      watchOut:
        'Fact: Halevy and colleagues report that writing and maintaining the mappings needs both database expertise and business knowledge, and is a major bottleneck. Fact: Lenzerini treats inconsistent sources as a problem of its own. Inference: integration exposes contradictions between sources but does not decide which is right; that needs a rule for the authoritative source (MS.MR). Information integration is used by some authors in a similar sense; it is not an alias here, as no source read settles it. Inference: integration is often confused with data interoperability (IP.SS). Integration combines sources into one view; interoperability is the capability of systems to exchange and use each other’s data, which may never be combined. Inference: data integration is often confused with data migration. Migration is usually a one-time move that retires the source; integration combines data from sources that keep running.',
      authority: 'established',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-11-25',
      sources: [
        ['lenzerini-2002', 'Defines it as combining data residing at different sources and providing a unified view; global schema, sources, and mapping; inconsistent sources', 'Abstract; §1', 'defines'],
        ['halevy-2006', 'Querying across multiple autonomous, heterogeneous sources through a mediated schema; mappings as a bottleneck; products', '§1', 'defines'],
        ['vassiliadis-simitsis-2009', 'ETL as a typical integration problem combined with data cleaning', 'Historical background'],
      ],
    },
    {
      id: 'schema-mapping',
      title: 'schema mapping',
      type: 'design',
      aliases: [],
      definition:
        'A specification of how the elements of source schemas correspond to the elements of a target or global schema, written so that data or queries can be translated between them.',
      scopeNote:
        'A mapping makes correspondences usable. Finding candidate correspondences, often semi-automatically, is schema matching, described here. Mapping elements between metadata schemas is a crosswalk (MS.MF); mapping concepts between vocabularies is MS.VO.',
      explanation:
        'Lenzerini makes the mapping one of the three parts of an integration system: a set of assertions, each stating that a query over the sources corresponds to a query over the global schema. In global-as-view mappings, each element of the global schema is defined as a view over the sources; in local-as-view mappings, each source is described as a view over the global schema. Global-as-view tells the system directly how to fetch data, so query answering is simpler, but a new source may force several definitions to change. Local-as-view suits a stable global schema: adding a source adds one assertion, but answering queries is harder. Halevy and colleagues describe the mappings as semantic relationships between the mediated schema and the source schemas, and report research on generating them semi-automatically from clues such as similar names and overlapping values.',
      use: 'Write a mapping for each source when building an integration, a warehouse load, or a migration. Record each correspondence and its conversion rule, review them with the people who know the source, and version them with the pipeline code.',
      example:
        'A source table has the columns cust_nm and dob, held as text. The target schema has Customer(name, birthDate). The mapping states that each source row gives one Customer, with name taken from cust_nm and birthDate converted from dob in day-month-year order.',
      watchOut:
        'Fact: Halevy and colleagues call automatic schema mapping an AI-complete problem: tools speed up writing mappings but do not remove human effort. Fact: Lenzerini compares the two styles: local-as-view is easier to extend, global-as-view easier to query. Inference: a mapping encodes a judgement about meaning, so an unreviewed automatic match can join fields that share a name and differ in meaning.',
      authority: 'emerging',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'transform'],
      reviewed: '2026-11-25',
      sources: [
        ['lenzerini-2002', 'The mapping as a set of assertions between source and global queries; GAV and LAV and their trade-offs', '§2', 'defines'],
        ['halevy-2006', 'Mappings as semantic relationships between mediated and source schemas; semi-automatic schema mapping, AI-complete', '§2; §3.1'],
        ['arenas-2010-composition', 'Defines a schema mapping as a specification that describes how data from a source schema is to be mapped to a target schema', '§1', 'defines'],
      ],
    },
    // IP.TR top-up (2026-11-25)
    {
      id: 'extract-load-transform',
      title: 'extract, load, transform',
      type: 'technique',
      aliases: [{ term: 'ELT', type: 'abbreviation' }],
      definition:
        'A data pipeline that copies data from their sources into the target store in the form the sources provide, and transforms them there only after they have been loaded.',
      scopeNote:
        'The order matters: data reach the target before any transformation. Transforming data on the way, so that the target receives only conforming data, is extract, transform, load, the contrast. Hybrids that transform partly before and partly after loading (EtLT) are described here.',
      explanation:
        'Himpe describes ELT as a process pattern closely related to data lakes: data are extracted from a source system, loaded as they are into the destination system, and transformed on demand. In ETL, by contrast, data are transformed to fit the destination’s schema before they are loaded. Mbata, Sripada, and Zhong describe the same order: raw data are extracted and loaded into places such as data warehouses and data lakes before transformation, and they note that big data pipelines often prefer it to ETL. NIST names the ETL/ELT cycle and describes the underlying shift: a warehouse stores data after preparing them, while a big data volume system stores data immediately in original form and prepares them when they are read (schema on read). Himpe also uses a hybrid, EtLT, that transforms data partly to fit the target’s schema while keeping the raw data for later transformation.',
      use: 'Use it when the target store can do the transformation work at scale and keeping the raw source data has value: new questions, reprocessing history after a rule changes, or audit. Land raw data in a separate area with restricted access, and build the transformed tables from it with versioned, tested code.',
      example:
        'A retailer copies each night’s orders, stock levels, and web events unchanged into raw tables in its warehouse. Transformations run inside the warehouse afterwards to build cleaned sales tables; when the rule for counting a returned order changes, the team rebuilds three years of sales from the raw tables.',
      watchOut:
        'Fact: the defining sources differ on timing (S2): Himpe has data transformed on demand, while Mbata and colleagues say only that transformation follows loading. Fact: NIST contrasts warehouses, which persist data after preparation, with volume systems that store raw data first and prepare them on read. Inference: the raw area holds whatever the sources send, including defects and personal data, so access controls and quality checks must cover it, not only the transformed tables. Inference: because the raw data are kept, a corrected rule can be re-applied to history, which ETL allows only if raw extracts are kept as well.',
      authority: 'emerging',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'transform'],
      reviewed: '2026-11-25',
      sources: [
        ['himpe-2024', 'Defines ELT: extract from a source, load as-is into the destination, transform on demand; the ETL contrast; the EtLT hybrid', '§5.1.1 Data-Lake Architecture', 'defines'],
        ['mbata-2024', 'Defines ELT: raw data extracted and loaded into warehouses or lakes before transformation; the ETL contrast; preferred for big data', '§2; §4.1', 'defines'],
        ['nist-sp-1500-1r2-2019', 'Warehouses persist data after preparation; volume systems store data in original form and prepare on read (schema on read)', '§2; §5.3.1'],
        ['nist-sp-1500-6r2-2019', 'Extraction in collection and transformation in preparation within the ETL/ELT cycle', '§4.1.2.1, §4.1.2.2'],
      ],
    },
    {
      id: 'incremental-loading',
      title: 'incremental loading',
      type: 'technique',
      aliases: [{ term: 'incremental load', type: 'synonym' }],
      definition:
        'A loading technique that, once an initial load has populated a target store, propagates to it only the records created, updated, or deleted in the sources since the previous run.',
      scopeNote:
        'Covers applying source changes to a target in a pipeline. Rerunning the initial load and comparing the result with the target (full reloading) is the contrast described here. Keeping a materialised view up to date inside one database is incremental view maintenance, a section of materialised view (AS.QP).',
      explanation:
        'Jörg and Dessloch name three ways to fill a data warehouse. The initial load is its very first population, usually extracting the sources exhaustively. Full reloading reruns that job and compares the result with the warehouse, which is inefficient because only a small fraction of source data changes between cycles. Incremental loading captures the changes at the sources and propagates only those. It needs dedicated jobs, which tend to be far more complex than initial-load jobs, and it depends on change data capture: reading the database log, audit columns that record when a row last changed, or comparing snapshots. They also note that it differs from incremental maintenance of materialised views, which works inside one database at commit time with full knowledge of the changes. Henke and colleagues give the same definition for a hospital research database: after an initial load, process only the records created, updated, or deleted since the last run. Their process lets the user switch between bulk and incremental loading, reads only the changed records, and checks each one against the target so that no duplicates or obsolete records remain.',
      use: 'Use it when sources are large and only a small part changes between runs. Start with a full initial load, record the point each run reached, take only the changes since then, and apply them keyed on the record identifier, so that repeating a run leaves the same result. Keep a full reload as the fallback.',
      example:
        'A research database receives patient records from a hospital. The first run loads all 3 million records. Each night after that, the job reads only the records whose last-updated time falls after the previous run, removes their old versions from the target, and writes the new ones, finishing in minutes rather than hours.',
      watchOut:
        'Fact: Jörg and Dessloch note that audit columns cannot detect deletions, and that a single audit column cannot tell an insert from an update. Fact: Henke and colleagues report that an incremental run took 87.5% less time than the bulk load for one day of changes and gave the same data, and recommend a bulk load for the initial load. Fact: they also report that assigning new identifiers on every incremental run reached the target’s maximum identifier, a failure the bulk load did not have. Inference: a change that one run misses stays wrong in the target indefinitely, since nothing reloads that record; compare counts or totals with the source from time to time. Inference: a run repeated after a failure must not apply the same changes twice.',
      authority: 'established',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'transform'],
      reviewed: '2026-11-25',
      sources: [
        ['jorg-dessloch-2009', 'Defines initial load, full reloading, and incremental loading; dedicated, more complex jobs; CDC approaches and their limitations; difference from view maintenance', 'Abstract; §1; §2.2; §3.2', 'defines'],
        ['henke-2023', 'Defines incremental loading as processing only records created, updated, or deleted since the last run after an initial load; requirements; 87.5% less time; identifier exhaustion', 'Introduction; Methods; Results; Discussion', 'defines'],
        ['vassiliadis-2009', 'Bulk loading at first construction and incrementally in everyday maintenance; the delta relation of insertions, deletions, and updates', 'Research efforts concerning data loading tasks'],
      ],
    },

    // IP.PM Processing models
    {
      id: 'batch-processing',
      title: 'batch processing',
      type: 'technique',
      aliases: [],
      definition:
        'A processing model that runs a computation over a finite set of input data gathered beforehand and delivers its results only when the run over that input is complete.',
      scopeNote:
        'Batch and streaming name kinds of processing; whether the data set itself is finite is bounded versus unbounded data. Stream processing is the contrast. Architectures that combine batch and stream paths are AS.AA.',
      explanation:
        'NIST places processing frameworks along a continuum between batch and streaming, from high latency to near real time, and notes that the split is usually judged by how fast a user gets a response. It describes batch frameworks as among the most mature parts of a big data architecture, rooted in the mainframe era, offering a general programming model and usually distributed across the nodes of a cluster. Batch suits strategic decisions that the latest small changes do not affect, such as a nightly report. Carbone and colleagues describe batch processing as processing finite data sets, and treat a bounded data set as a special case of an unbounded stream. Akidau and colleagues note that unbounded data have long been processed by repeated batch runs, each over a slice of time.',
      use: 'Use it when results can wait and need the whole input at once: daily totals, billing runs, model training, or recomputing history after a fix. Schedule each run after its input is complete, and make it safe to re-run.',
      example:
        'At 02:00 each day a job reads all of the previous day’s 40 million card transactions, totals spending by merchant, and writes a table that the morning report reads.',
      watchOut:
        'Fact: Akidau and colleagues reserve batch and streaming for execution engines and prefer bounded and unbounded for data sets, since streaming systems can process bounded data and batch systems unbounded data. Fact: NIST notes that the lines between batch and streaming frameworks are not solid, and some frameworks provide aspects of both. Fact: Akidau and colleagues note that a batch result is correct only if the input was complete when the job ran; if data keep changing, jobs must be re-run. Inference: a nightly job over one day of data silently misses records that arrive after it runs.',
      authority: 'standard',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-sp-1500-6r2-2019', 'The batch to streaming continuum by latency; batch suits strategic decisions; lines between categories not solid; batch frameworks mature, a general programming model, distributed', '§4.2.3.3; §4.2.3.3.1'],
        ['carbone-2015', 'Processing finite data sets, often referred to as batch processing; a bounded data set as a special case of an unbounded stream', '§1; §5'],
        ['akidau-2015', 'Batch and streaming as engine terms; unbounded data processed by repeated batch runs; batch output correct only if input complete', '§1.1; §2.3 (note 10)'],
        ['ieee-sevocab', 'Defines batch as a system or mode of operation in which inputs are collected and processed all at one time, rather than as they arrive, and a job, once started, proceeds to completion without additional input', 'term \'batch\', sense (1), ISO/IEC/IEEE 24765:2017; accessed 2026-12-03', 'defines'],
      ],
    },
    {
      id: 'stream-processing',
      title: 'stream processing',
      type: 'technique',
      aliases: [{ term: 'data stream processing', type: 'synonym' }],
      definition:
        'A processing model that computes continuously over data as they arrive, keeping pace with their arrival so that results follow the input with low delay.',
      scopeNote:
        'Names a kind of processing, not a kind of data: whether the data set ever ends is unbounded data. Batch processing is the contrast. Complex event processing, which infers events or patterns from one or more streams in near real time, and micro-batch processing are described here. Combined batch and stream architectures are AS.AA.',
      explanation:
        'NIST describes streaming frameworks as built for data that must be processed as fast as, or faster than, they arrive, with the goal of reducing the delay between arrival and the creation, storage, or presentation of results. Most pass data objects, often called events, between steps through a messaging framework, and they differ in three characteristics: event ordering and processing guarantees, state management, and partitioning. Complex event processing is one problem they address. Carbone and colleagues treat data-stream processing as a unifying model, with sources such as logs, sensors, and database change records read from durable, replayable queues. Zaharia and colleagues contrast long-running stateful operators that handle each record with micro-batches: a stream processed as a series of small, deterministic batch computations on short time intervals.',
      use: 'Use it when a decision must follow the data within seconds or less, such as fraud checks, alerting, or live metrics, or when data arrive without end. Decide the time domain, windows, delivery guarantee, and how state survives failure before writing the logic.',
      example:
        'A card issuer scores each transaction for fraud within 200 milliseconds of the card being used, keeping each card’s recent spending pattern as state, rather than waiting for a nightly run.',
      watchOut:
        'Fact: Akidau and colleagues note that well-designed streaming systems can process bounded data, so streaming does not imply unbounded input. Fact: NIST notes that in distributed processing, guarantees must be enforced for each partition, and complications arise when a task fails. Fact: Zaharia and colleagues note that continuous operator systems recover by replication or by replaying buffered messages, which is costly or slow. Inference: “real time” states a latency target, not a processing model; ask what delay the use can bear.',
      authority: 'established',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-sp-1500-6r2-2019', 'Streaming frameworks process data as fast or faster than they arrive to reduce latency; CEP; events; ordering, state, and partitioning', '§4.2.3.3.2; §4.2.3.3.2.1'],
        ['carbone-2015', 'Data-stream processing as a unifying model; continuous sources; durable, replayable queues', '§1'],
        ['zaharia-2013', 'Continuous operator model and its recovery; a stream as a series of deterministic batch computations on small intervals', '§1; §2; §3'],
        ['akidau-2015', 'Streaming systems can process bounded data', '§1.1'],
        ['babcock-2002', 'Data stream model: elements arrive online; continuous queries are evaluated continuously as streams arrive, answers reflecting the data seen so far', '§2; §2.1', 'defines'],
        ['cugola-2012', 'The data stream processing model: processing streams of data from different sources to produce streams of new data; standing queries run continuously', '§1; §2.2.2', 'defines'],
        ['fragkoulis-2023', 'A streaming query ingests events and produces results continuously, in one or a limited number of passes', '§2.1', 'defines'],
      ],
    },
    {
      id: 'unbounded-data',
      title: 'unbounded data',
      type: 'concept',
      aliases: [{ term: 'unbounded dataset', type: 'synonym' }],
      definition:
        'A data set that is infinite in principle, because new records keep arriving and it is never known whether all of them have been seen.',
      scopeNote:
        'Bounded data, a finite set, are the contrast described here. Unbounded describes the data; stream processing describes a way of computing, and either way of computing can handle either kind of data.',
      explanation:
        'Akidau and colleagues prefer unbounded and bounded for infinite and finite data sets over streaming and batch, because the latter imply a particular kind of engine. They argue that the field must stop treating unbounded data as something that will eventually become complete: new data will arrive, old data may be retracted, and the system never knows if or when it has seen everything. Carbone and colleagues treat a stream as a possibly unbounded collection of elements, and a bounded data set as a special case of an unbounded stream. For unbounded data, grouping operations such as aggregations need windows, since there is no end at which to compute a total.',
      use: 'Classify each input before choosing how to compute over it. If it is unbounded, decide how to window it, which time to group by, and how to handle records that arrive late, whether the engine is batch or streaming.',
      example:
        'Last year’s flight bookings form a bounded data set: the table will not grow. The feed of booking events from the live website is unbounded: there is no last record, so a total only makes sense per window, such as per hour.',
      watchOut:
        'Fact: Akidau and colleagues name the assumption that input will at some point become complete as a major shortcoming of earlier models. Fact: they also note that unbounded data have long been processed by repeated runs of batch systems. Inference: an unbounded source delivered as daily files is still unbounded; each file is a window, and records that arrive late fall into the wrong one.',
      authority: 'established',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'transform'],
      reviewed: '2026-11-25',
      sources: [
        ['akidau-2015', 'Unbounded and bounded for infinite and finite data sets; never knowing whether all data have been seen; windowing needed for grouping', '§1.2', 'defines'],
        ['carbone-2015', 'A possibly unbounded stream of elements; a bounded data set as a special case of an unbounded stream', '§4; §5'],
        ['babcock-2002', 'Data streams are potentially unbounded in size; elements cannot be retrieved once discarded', '§2', 'defines'],
        ['cugola-2012', 'Streams are usually unbounded; no assumption on arrival order; one-time processing', '§2.2.2', 'defines'],
      ],
    },
    {
      id: 'event-time',
      title: 'event time',
      type: 'concept',
      aliases: [],
      definition:
        'The time at which an event actually occurred, as recorded by the system that generated it, as distinct from the time at which the event is later observed or processed.',
      scopeNote:
        'Processing time, the time at which a pipeline observes an event, and ingestion time, the time it enters the processing system, are the contrasts described here.',
      explanation:
        'Akidau and colleagues name two time domains. Event time is when the event itself happened; processing time is when it is observed at a given point in the pipeline. An event’s event time essentially never changes, while its processing time changes at every step. Delays in networks, scheduling, and processing create a skew between the two that changes over time. Carbone and colleagues define event time as the time when an event originates, such as the timestamp of a sensor reading, and processing time as the clock of the machine processing it. They add ingestion time, the time an event enters the system, as a special case of event time.',
      use: 'Group, order, and join by event time whenever results must reflect when things happened, especially with mobile or offline sources, retries, or replays of history. Keep both timestamps on each record.',
      example:
        'A phone records a video view at 09:58 while offline and uploads it at 10:20. By event time the view belongs to the 09:00 to 10:00 hour; by processing time it lands in the 10:00 to 11:00 hour.',
      watchOut:
        'Fact: Carbone and colleagues note that programs based on processing time can give inconsistent results when replayed after recovery, while programs based on event time give the most reliable semantics but may be delayed by the lag between the two. Fact: Akidau and colleagues note that the skew between the domains changes over time. Inference: event time is only as reliable as the clock of the system that recorded it. Opinion: record which time a metric uses, since the same count differs by domain.',
      authority: 'established',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'transform'],
      reviewed: '2026-11-25',
      sources: [
        ['akidau-2015', 'Event time as when the event occurred; processing time; skew between the domains', '§1.3', 'defines'],
        ['carbone-2015', 'Event time as when an event originates; processing time; ingestion time; replay consistency and latency', '§4.1', 'defines'],
      ],
    },
    {
      id: 'windowing-streams',
      title: 'windowing (streams)',
      type: 'technique',
      aliases: [],
      definition:
        'A process that slices a data set into finite groups, usually by time, so that grouping operations such as aggregations and joins can produce results over data that do not end.',
      scopeNote:
        'Window functions in SQL, which compute over a frame of rows in a query, are a different concept (AS.QP). When the result of a window is emitted is decided by a trigger, described here.',
      explanation:
        'Akidau and colleagues describe windowing as slicing a data set into finite chunks for processing as a group. Over unbounded data it is required for grouping operations such as aggregations and outer joins, and unnecessary for element-wise ones such as filtering. They describe three main types. Fixed windows, sometimes called tumbling windows, have a static size, such as one hour. Sliding windows have a size and a period, so they may overlap and an element can belong to several. Sessions capture a period of activity for one key and end after a gap of inactivity. Windows are aligned when they span all the data for a period, and unaligned when they apply per key, as sessions do. Windowing decides where in event time data are grouped; a trigger decides when in processing time results are emitted. Carbone and colleagues describe a window as a window assigner plus an optional trigger and evictor.',
      use: 'Choose the window type from the question: fixed for regular totals, sliding for moving averages, sessions for bursts of activity. Window by event time when results must match when things happened, and decide how late data update results.',
      example:
        'A video service counts views per video in fixed one-hour windows, ranks trending videos over sliding 24-hour windows that advance every hour, and groups each viewer’s activity into sessions that close after 30 minutes without a view.',
      watchOut:
        'Fact: Akidau and colleagues note that with sliding windows one element is copied into each window it overlaps. Fact: they show that when a watermark is too fast, late data arrive after a window was emitted, and when it is too slow, results wait; their triggers allow several results (panes) per window, either discarding or accumulating earlier contents. Inference: a consumer of windowed results must accept updates to a window, or the pipeline must drop late data and accept the error.',
      authority: 'established',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-11-25',
      sources: [
        ['akidau-2015', 'Windowing slices a data set into finite chunks; fixed, sliding, and session windows; aligned and unaligned; triggers and panes', '§1.2', 'defines'],
        ['carbone-2015', 'Windows as evolving logical views over unbounded streams; assigner, trigger, evictor; time, count, and session windows', '§4.3'],
        ['arasu-2006-cql', 'A sliding window over a stream is a window that at any point holds a snapshot of a finite portion of the stream; time-based, tuple-based, partitioned', '§6.1', 'defines'],
      ],
    },
    {
      id: 'watermark-event-time',
      title: 'watermark (event time)',
      type: 'concept',
      aliases: [{ term: 'low watermark', type: 'synonym' }],
      definition:
        'A progress estimate in a processing system asserting that all records with timestamps earlier than a stated time are believed to have arrived.',
      scopeNote:
        'Covers the progress measure over event time. The low and high watermarks that some change data capture methods write into a database log mark positions in that log and are a different concept.',
      explanation:
        'Akidau and colleagues describe the watermark of the MillWheel system as a lower bound, often established by heuristics, on the event times that the pipeline has processed. It tells the system when it is likely that all data up to a point in event time have been seen, and is also useful for monitoring progress and system health. Carbone and colleagues describe low watermarks as special events inserted into the stream: a watermark with time t states that all events earlier than t have entered an operator. Watermarks start at the sources and flow through the operators; an operator with several inputs forwards the minimum of their watermarks. An event whose timestamp falls behind the current watermark is late.',
      use: 'Use watermarks to decide when an event-time window can emit its result, and track how far the watermark lags behind the clock as a health measure. Set how long to keep a window open for late data.',
      example:
        'At 10:05 a pipeline’s watermark reaches 10:00, so it emits the count for 09:00 to 10:00. A view recorded offline at 09:58 arrives at 10:20; it is late, and the pipeline must either update the count or drop it.',
      watchOut:
        'Fact: Akidau and colleagues note that most real-world watermarks are heuristic, since the system cannot know about data such as views from a phone that is offline. Fact: they note that a watermark can be too fast, letting late data through, or too slow, held back for the whole pipeline by a single slow record. Fact: Carbone and colleagues note that an operator with several inputs forwards the minimum watermark. Inference: one stalled source can delay every window downstream.',
      authority: 'established',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-11-25',
      sources: [
        ['akidau-2015', 'A lower bound, often heuristic, on event times processed; too fast and too slow; late data', '§1.3', 'defines'],
        ['carbone-2015', 'Low watermarks as events marking progress; propagation from sources; minimum of several inputs', '§4.1', 'defines'],
        ['andreakis-2020-dblog', 'Low and high watermarks as log positions in a change data capture method', '§3'],
      ],
    },
    {
      id: 'delivery-guarantee',
      title: 'delivery guarantee',
      type: 'concept',
      aliases: [{ term: 'processing guarantee', type: 'synonym' }],
      definition:
        'A property of a messaging or data-processing system stating how many times each message or event will be handled when failures occur: at most once, at least once, or exactly once.',
      scopeNote:
        'Covers how often a message or event is handled. What concurrent readers of a database may see is a consistency model (AS.TC). Exactly-once processing, the strongest class, is described here.',
      explanation:
        'NIST divides processing guarantees into three classes. At-most-once is the simplest: messages may be dropped if processing or communication fails, which suits data where new events do not depend on earlier ones. At-least-once tracks each message and re-introduces any not processed in time, so messages may be processed more than once and out of order; the application must tolerate or remove duplicates. Exactly-once adds mechanisms to detect and ignore duplicates, often also keeps order, and is needed when processing an event depends on earlier ones. Both stronger classes need a unique key per message, such as a timestamp plus a stream identifier. With distributed processing, the guarantees hold per partition. Carbone and colleagues achieve exactly-once by checkpointing, assuming sources that can be replayed.',
      use: 'State the guarantee for every channel and job, from source to sink. Where the framework offers exactly-once but the output goes to an outside store, make the writes idempotent, for example keyed on a message identifier.',
      example:
        'A payments job reads a log and updates balances in a database. After a crash it re-reads the last few seconds of events. Under at-least-once, a payment can be applied twice; with an idempotent write keyed on the payment identifier, the balance stays right.',
      watchOut:
        'Fact: NIST notes that the guarantees apply only to data handling within the framework; data passed outside it may be duplicated. Fact: Kleppmann and colleagues note that exactly-once means the effect is as if each event were processed once, even though some are processed more than once, and that it cannot be ensured when a consumer writes to external storage without an atomic commit across both. Fact: Carbone and colleagues assume persistent, replayable sources. Inference: end-to-end exactly-once needs an idempotent or transactional sink.',
      authority: 'standard',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'database-administrator', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'transform'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-sp-1500-6r2-2019', 'At-most-once, at-least-once, and exactly-once classes; unique keys; per-partition enforcement; only within the framework', '§4.2.3.3.2.1'],
        ['carbone-2015', 'Exactly-once processing through checkpointing; persistent, replayable sources assumed', '§3.3'],
        ['kleppmann-2019-olep', 'Exactly-once as an effect; at-least-once when writing to external storage', 'Building upon event logs (Aside: exactly-once semantics)'],
        ['oasis-mqtt-5-2019', 'Defines three delivery levels for a published message: QoS 0 at most once, QoS 1 at least once, QoS 2 exactly once (neither loss nor duplication), with the sender and receiver actions that provide each', '§4.3 Quality of Service levels and protocol flows', 'defines'],
        ['fragkoulis-2023', 'Defines at-most-once, at-least-once (duplicates after recovery), and exactly-once processing semantics, on state and on output', '§5.1 Processing semantics', 'defines'],
      ],
    },

    // IP.PO Pipelines and orchestration
    {
      id: 'data-pipeline',
      title: 'data pipeline',
      type: 'design',
      aliases: [{ term: 'pipeline', type: 'synonym' }],
      definition:
        'A chain of dependent processing steps that automatically moves data from one or more sources to one or more destinations, each step taking the output of earlier steps as its input.',
      scopeNote:
        'Covers the chain of steps and how it runs: dependencies, scheduling, orchestration, re-runs, and failure handling. What each step does to the data is IP.TR; delivering and servicing changes to pipelines is IP.DO; a pipeline that trains or serves models is ML.OP. Scheduling and running the steps in dependency order is workflow orchestration; the graph of those dependencies is a task dependency graph.',
      explanation:
        'The SRE workbook describes a pipeline as having multiple stages, each a separate process with dependencies on other stages, often written as a high-level specification that hides the stages. Foidl and colleagues describe it in theory as a directed acyclic graph of nodes that process data, where one node’s output is the next node’s input, starting at one or more sources and ending at one or more sinks; in practice it is software that automates the manipulation of data and moves them from source systems to destinations. Its components are sources, processing, storage, and sinks, and managing it includes orchestrating the dependencies between tasks. Vassiliadis and Simitsis likewise picture an ETL process as a graph of activities and record sets.',
      use: 'Draw the steps and their dependencies first, then give each step a clear input and output, a way to re-run it safely, and a check that it produced what was expected. Agree with consumers how fresh and how correct the output must be.',
      example:
        'A weekly sales pipeline loads orders from the shop database, loads returns from a file drop, joins and totals them, and publishes a table. The totals step waits for both loads, and a failed returns load stops the run instead of publishing partial numbers.',
      watchOut:
        'Fact: Foidl and colleagues note that pipelines are often unreliable and deliver poor-quality data, and identify 41 factors that influence their ability to deliver quality data. Fact: the SRE workbook notes that when a pipeline fails some data must be reprocessed, and gives data freshness targets such as a share of data processed within a stated time. Inference: a run that completes without error can still deliver wrong data, so job success is not evidence of correct output (DQ.VM).',
      authority: 'emerging',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'transform'],
      reviewed: '2026-11-25',
      sources: [
        ['beyer-2018-srw', 'Multiple stages, each a separate process with dependencies; reprocessing after failure; freshness and correctness targets', 'ch. 13, Pipeline Applications; Pipeline Best Practices', 'defines'],
        ['foidl-2023', 'A directed acyclic graph of processing nodes from sources to sinks; software that moves data from sources to destinations; components; workflow management', '§2.1', 'defines'],
        ['vassiliadis-simitsis-2009', 'An ETL process as a directed acyclic graph of activities and record sets', 'Scientific fundamentals, Part I'],
      ],
    },
    {
      id: 'idempotency',
      title: 'idempotency',
      type: 'concept',
      aliases: [{ term: 'idempotence', type: 'variant' }],
      definition:
        'A property of an operation that applying it several times to the same input has the same effect as applying it once.',
      explanation:
        'Retries and re-runs mean that the same work is often done twice. The SRE workbook notes that when a pipeline fails some data must be reprocessed, and describes idempotent mutations, which can be applied several times with the same result, so that separate runs over the same input always produce the same output and store no duplicate or incorrect data. It pairs them with two-phase mutation: write results to a temporary location, validate them, and only then apply them. The Enterprise Integration Patterns catalogue describes an idempotent receiver, one that can safely receive the same message several times, achieved either by removing duplicates explicitly or by defining messages so that receiving one twice has no further effect.',
      use: 'Make every pipeline step and every message consumer idempotent before adding retries. Common ways: overwrite a whole partition for the period a run covers rather than appending; write with an insert-or-update keyed on a business or message identifier; record processed message identifiers and skip repeats.',
      example:
        'A daily job appends yesterday’s sales to a table. It fails half-way and is re-run, and half the rows appear twice. Rewritten to replace the partition for that day, the job gives the same table however many times it runs.',
      watchOut:
        'Fact: the SRE workbook ties idempotency to reprocessing: separate executions with the same input must produce the same result. Fact: the integration patterns catalogue gives two means, de-duplication and message semantics that tolerate repeats. Inference: an operation that reads the current time, or the latest available data, gives different results on each run and is not idempotent. Inference: idempotency is a property of one operation; a delivery guarantee describes how often a system handles each message, and the two are often confused.',
      authority: 'emerging',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-11-25',
      sources: [
        ['beyer-2018-srw', 'An idempotent mutation can be applied multiple times with the same result; reprocessing; two-phase mutation', 'ch. 13, Idempotent and Two-Phase Mutations', 'defines'],
        ['eip-site', 'An idempotent receiver can safely receive the same message multiple times; de-duplication or message semantics', 'Idempotent Receiver', 'defines'],
      ],
    },
    {
      id: 'checkpointing-processing',
      title: 'checkpointing (processing)',
      type: 'technique',
      aliases: [],
      definition:
        'A fault-tolerance technique that periodically saves the state of a running computation, and its position in the input, to durable storage so that after a failure it resumes from the saved point instead of starting again.',
      scopeNote:
        'Covers the state of running computations and pipelines. Database checkpoints that bound log replay in crash recovery are AS.TC; backups of a data system are AS.OP. Recomputing lost results from the record of how they were derived (lineage-based recovery) is the alternative described here. Checkpointing is one way to provide fault tolerance.',
      explanation:
        'The SRE workbook notes that long-running pipelines stopped early lose their state and must run again from the start, and describes checkpointing as periodically saving partial state to storage so the process can resume later, also when a job is pre-empted or rescheduled. Carbone and colleagues explain why it matters for streams: over unbounded data, recomputing from the beginning is impractical, so at regular intervals the system takes a consistent snapshot of every operator’s state, including the current position in each input stream. Recovery reverts all operators to the last complete snapshot and replays input from there, so re-computation is limited to what arrived since. Kleppmann and colleagues describe the simplest form: a consumer of a log periodically records the last position it processed and resumes from it after a crash. Zaharia and colleagues instead recompute lost data from its lineage.',
      use: 'Checkpoint any computation that runs for long or keeps state, such as windows, joins, or counters. Choose the interval by weighing the cost of each checkpoint against the work you can afford to redo, and test recovery.',
      example:
        'A job enriching 2 billion log lines saves its progress every 10 minutes. When its machine is reclaimed after five hours, the restarted job loads the last checkpoint and loses at most 10 minutes of work.',
      watchOut:
        'Fact: Kleppmann and colleagues note that events processed between the last checkpoint and a crash are processed again, so each event is handled at least once. Fact: Carbone and colleagues assume sources that are persistent and can be replayed. Fact: NIST notes that persisting state adds latency, a trade-off that depends on where the state is stored. Inference: restoring state does not undo writes already made to outside systems, so outputs must be idempotent or transactional.',
      authority: 'established',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-11-25',
      sources: [
        ['beyer-2018-srw', 'Checkpointing lets long-running processes periodically save partial state to resume later', 'ch. 13, Checkpointing', 'defines'],
        ['carbone-2015', 'Consistent snapshots of operator state and input positions at regular intervals; recovery from the last snapshot', '§3.3'],
        ['kleppmann-2019-olep', 'Subscribers checkpoint the latest processed position and resume from it; at-least-once processing', 'Building upon event logs'],
        ['zaharia-2013', 'Upstream backup since a checkpoint; recomputation of lost state from lineage', '§2; §3'],
        ['nist-sp-1500-6r2-2019', 'State management by persistence; the latency trade-off', '§4.2.3.3.2.2'],
        ['elnozahy-2002', 'Processes achieve fault tolerance by periodically saving recovery information on stable storage during failure-free execution and restarting from the saved state after a failure; checkpoint-based protocols rely on checkpointing alone', '§1 Introduction; §3 Checkpoint-based rollback recovery', 'defines'],
      ],
    },

    // IP.DO Data operations
    {
      id: 'continuous-integration',
      title: 'continuous integration',
      type: 'practice',
      aliases: [{ term: 'CI (software delivery)', type: 'abbreviation' }],
      definition:
        'A software development practice in which each team member merges their changes into a shared codebase at least daily, and every merge is verified by an automated build and tests.',
      scopeNote:
        'Covers integrating code, including pipeline and transformation code. Keeping software releasable at any time is continuous delivery, which builds on it. Tests on the data themselves are DQ.VM.',
      explanation:
        'Fowler defines it as members of a team merging their changes into a codebase together with their colleagues’ changes at least daily, each integration verified by an automated build, including tests, to detect integration errors quickly. He reports that it reduces the risk of delivery delays and the effort of integration. Shahin, Ali Babar, and Zhu describe it as team members integrating and merging their work frequently, for example several times a day, and treat it as the foundation for continuous delivery. In data work the same discipline applies to the code that defines pipelines, transformations, and their tests.',
      use: 'Keep pipeline and transformation code in one shared repository, merge small changes often, and run a build on every merge that compiles the code and runs its tests against a small, representative data set. Fix a broken build before anything else.',
      example:
        'An analytics team keeps its transformation SQL in one repository. Each change is merged the same day; the merge triggers a build that runs every model against a sample database and its tests, and a failing test blocks the merge.',
      watchOut:
        'Fact: Fowler distinguishes rare merges of long-lived branches, which he calls semi-integration, from continuous integration. Fact: Shahin and colleagues note that continuous integration, delivery, and deployment are closely intertwined and their definitions are debated. Inference: pipeline code that passes its build can still fail on production data, because tests run on samples; data checks in production are still needed.',
      authority: 'emerging',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-11-25',
      sources: [
        ['fowler-ci-2024', 'Defines it: merging into a shared codebase at least daily, each integration verified by an automated build with tests; semi-integration', 'Opening definition', 'defines'],
        ['shahin-2017', 'Team members integrate and merge work frequently; the foundation for continuous delivery; definitions debated', '§I Introduction', 'defines'],
      ],
    },
    {
      id: 'continuous-delivery',
      title: 'continuous delivery',
      type: 'practice',
      aliases: [{ term: 'CD (delivery)', type: 'abbreviation' }],
      definition:
        'A software development discipline in which software is kept releasable to production at any time, with every change passing an automated path of builds, tests, and deployments to production-like environments.',
      scopeNote:
        'Continuous deployment, where every change that passes the automated path goes to production without a manual decision, is the stricter variant described here. Integrating code at least daily is continuous integration.',
      explanation:
        'Fowler defines it as building software so that it can be released to production at any time. Its signs: the software is deployable throughout its life, the team keeps it deployable before adding features, anyone gets fast automated feedback on production readiness after any change, and any version can be deployed to any environment at the push of a button. It is reached by continuous integration, automated tests, and pushing builds into increasingly production-like environments through a deployment pipeline. Shahin and colleagues describe it as keeping an application always production-ready after automated tests and quality checks, and continuous deployment as going a step further by deploying every change to production automatically.',
      use: 'Automate the path from merge to a production-like environment for pipelines and their infrastructure, including a run against realistic data, so that releasing becomes a business decision rather than a technical event.',
      example:
        'A change to a pipeline’s deduplication rule is merged, built, tested, deployed to a staging environment holding a copy of last week’s data, and compared with production output. It is then ready, and the team releases it on Monday with one command.',
      watchOut:
        'Fact: Fowler notes that continuous delivery is often confused with continuous deployment: in continuous delivery a team is able to deploy frequently but may choose not to. Fact: Shahin and colleagues report a robust debate on how to define and distinguish the two. Inference: for data pipelines, releasing new code is often not enough, since a changed rule may also need history to be reprocessed. Inference: in machine learning it is often confused with continuous training, which produces new model versions from new data.',
      authority: 'emerging',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-11-25',
      sources: [
        ['fowler-cd-2013', 'Defines it: software that can be released to production at any time; indicators; deployment pipeline; contrast with continuous deployment', 'Full article', 'defines'],
        ['shahin-2017', 'Continuous delivery keeps an application production-ready; continuous deployment goes further; definitions debated', '§I Introduction', 'defines'],
      ],
    },
    {
      id: 'infrastructure-as-code',
      title: 'infrastructure as code',
      type: 'technique',
      aliases: [{ term: 'IaC', type: 'abbreviation' }],
      definition:
        'A method that defines computing and network infrastructure in source files that are versioned, tested, and executed to create and change that infrastructure automatically.',
      scopeNote:
        'expressing the policies systems enforce as code is policy as code (GV.DR).',
      explanation:
        'Fowler defines it as defining computing and network infrastructure through source code that can then be treated like any software system: kept in source control for auditability and reproducible builds, tested, and released through continuous delivery. Its first practice is to define all configuration in executable definition files, so that nobody adjusts a server by hand. Rahman, Mahdavi-Hezaveh, and Williams describe it as the practice of automatically configuring system dependencies and provisioning local and remote instances, and note that it underpins automated deployment. For data platforms the same applies to warehouses, storage, clusters, and access roles.',
      use: 'Define the storage, compute, networking, and access roles of a data platform in files, review changes to them like code, and apply them through the same automated path in every environment, so that test and production stay alike.',
      example:
        'A team defines its warehouse, its storage buckets, and the access roles of its pipelines in definition files. A reviewer approves a change that adds a bucket; applying the files creates it the same way in test and production.',
      watchOut:
        'Fact: Fowler warns that adjusting a server by hand creates a snowflake server that the code no longer describes. Fact: Rahman and colleagues find that the published research concentrates on frameworks and tools, and point to defects and security flaws in infrastructure scripts as an area needing study. Inference: a change made by hand outside the files is undone or lost at the next apply.',
      authority: 'emerging',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-11-25',
      sources: [
        ['fowler-iac-2016', 'Defines it: infrastructure defined through source code treated like software; definition files; snowflake servers', 'Full article', 'defines'],
        ['rahman-2018-iac', 'The practice of automatically configuring dependencies and provisioning instances; research gaps on defects and security', 'Abstract', 'defines'],
      ],
    },
    // IP.DO top-up (2026-11-25)
    {
      id: 'dataops',
      title: 'DataOps',
      type: 'practice',
      aliases: [],
      definition:
        'A set of practices, processes, and technologies that applies automation and the methods of agile software engineering and DevOps across the data analytics life cycle, to deliver results of higher quality faster and to build a culture of collaboration and continuous improvement.',
      scopeNote:
        'Covers the practice as a whole for data and analytics work. Operating machine learning models is MLOps (ML.OP); checks on the data themselves are DQ.VM.',
      explanation:
        'Ereth found no generally accepted definition and proposed a working one: a set of practices, processes, and technologies that combines an integrated, process-oriented perspective on data with automation and methods from agile software engineering to improve quality, speed, and collaboration and promote continuous improvement. He describes it as a collection of practices and technologies rather than one method or tool, with data-driven improvement, reuse, testing, and monitoring as key principles. Munappy and colleagues, from a multivocal literature review and a case study at a telecommunications company, define it as an approach that accelerates the delivery of high-quality results by automating and orchestrating the stages of the data life cycle, adopting practices from agile software engineering and DevOps. They note that, unlike DevOps for software, it must manage both data and code, and they describe stages of evolution from ad hoc data collection through data pipelines, agile data science, and continuous testing and monitoring, to DataOps. Continuous integration and continuous delivery are among the practices it draws on.',
      use: 'Adopt it when analytics changes are slow, manual, or often break. Keep pipeline and analytics code under version control, test code and data automatically on every change, deliver changes through one repeatable path, monitor pipelines in production with alerts, and have the people who produce and consume data work together in short cycles.',
      example:
        'Analysts at an operator used to download raw extracts by hand and rebuild reports for each request. The team moves the steps into versioned pipelines with automated tests on both code and data, deploys every change through one automated path, and adds alerts when a stage fails, so a new measure reaches the dashboard in days rather than weeks.',
      watchOut:
        'Fact: Ereth and Munappy and colleagues each report that no clear, generally accepted definition existed, and both drew partly on practitioner and grey literature. Fact: Ereth offers his definition as a starting point, not a final one; Munappy and colleagues say theirs mostly aligns with it. Fact: Munappy and colleagues report organisational restructuring, a shortage of staff skilled in both analytics and DevOps, and data silos as obstacles. Opinion: buying a tool labelled for this practice does not establish it; the substance is in how teams work and what they automate.',
      authority: 'established',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-11-25',
      sources: [
        ['ereth-2018', 'Working definition; no generally accepted definition; a collection of practices and technologies; key principles', '§4; §5', 'defines'],
        ['munappy-2020', 'Definition from a multivocal review and case study; manages data and code; evolution stages; challenges; aligns with Ereth', '§1; §4.1; §4.3', 'defines'],
      ],
    },

    // IP.SS Serving and sharing
    {
      id: 'data-serving',
      title: 'data serving',
      type: 'technique',
      aliases: [{ term: 'data dissemination', type: 'synonym' }],
      definition:
        'A process that delivers processed data from a data platform to the applications and people that consume them, by answering their requests or pushing data to them.',
      scopeNote:
        'Covers the mechanics of delivery out of a platform. Providing data to another party under an agreement or a law is data sharing; the interface used is a data service; ownership of a published data product is GV.OA; reports and dashboards are AB.RB.',
      explanation:
        'NIST describes this as the access activity: it handles communication with the data consumer, often as a web or application server configured to answer specific requests, and uses the processing and storage frameworks to retrieve the data for each request. It also makes sure descriptive and administrative metadata are kept available as data are transferred. The interface may be synchronous or asynchronous, and may use a pull or a push pattern. NIST calls data dissemination the last of the three processing phases, and notes that consumers’ needs range from a nightly report sent by email to an immediate alert when critical data arrive.',
      use: 'Design each serving path from its consumer: how fast an answer must come, how fresh the data must be, how many requests arrive, and whether the consumer asks (pull) or is sent data (push). Precompute what must be fast.',
      example:
        'A table of product recommendations is computed every night. The shop’s product page requests a customer’s top five items through an endpoint that answers in under 50 milliseconds from a key-value store, while the marketing tool receives the same table as a daily file.',
      watchOut:
        'Fact: NIST notes that the interface to the consumer may be synchronous or asynchronous, pull or push, and that consumers’ latency needs range from nightly batches to immediate alerts. Fact: NIST makes keeping metadata available part of the access activity. Inference: one serving path rarely fits every consumer; a store built for fast lookups by key is poor for scans, and the reverse.',
      authority: 'standard',
      status: 'draft',
      history: 'held: source unread: Reis and Housley, Fundamentals of Data Engineering, chapter 2',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-sp-1500-6r2-2019', 'Access activity: interaction with the data consumer, retrieval, metadata, synchronous or asynchronous, pull or push; dissemination phase; consumers’ latency needs', '§4.1.2.5; §4.2.3.3'],
      ],
    },
    {
      id: 'data-sharing',
      title: 'data sharing',
      type: 'technique',
      aliases: [],
      definition:
        'The provision of data by the party entitled to grant access to them to another party for that party’s own or joint use, under a voluntary agreement or a legal obligation, directly or through an intermediary.',
      scopeNote:
        'Covers the provision of data to another party. The agreement that governs it is GV.OA; delivering data from a platform to consuming applications is data serving; a platform that brings holders and users together for reward is a data marketplace.',
      explanation:
        'The EU Data Governance Act (Regulation (EU) 2022/868, Article 2(10)) defines it as the provision of data by a data subject or a data holder to a data user for the joint or individual use of such data, based on voluntary agreements or Union or national law, directly or through an intermediary, for example under open or commercial licences, for a fee or free of charge. A data holder is a person with the right to grant access to or share certain data; a data user is a person with lawful access and the right to use them. The Act treats data intermediation services, which set up commercial relationships for sharing between an undetermined number of holders and users, as a separate category with its own conditions.',
      use: 'Before sharing, establish who holds the right to share, the user’s purpose and right to use, the legal basis or agreement, the licence, and the channel. Then choose the technical route: file transfer, a data service, or access in place.',
      example:
        'A city transport authority provides anonymised journey counts to a university research team under a licence that allows research use only. The data are delivered as a monthly file through a secure transfer service.',
      watchOut:
        'Fact: the Data Governance Act definition is binding law in the European Union, and frames sharing by roles and lawful basis rather than by technique. Fact: the Act excludes from data intermediation services those that aggregate, enrich, or transform data and license the result without creating a relationship between holders and users. Fact: Castro Fernandez and colleagues argue that sharing is held back by a lack of information and incentives. Inference: once data are shared, technical control over them ends, so purpose limits rest on the agreement and on controls applied before release (SP).',
      authority: 'standard',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-product-manager', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['eu-dga-2022', 'Defines data sharing, data holder, data user, and data intermediation service with its exclusions (EU law)', 'Art. 2(10)', 'defines'],
        ['fernandez-2020', 'Lack of information and incentives as obstacles to sharing', 'Abstract; §1'],
      ],
    },
    {
      id: 'data-service',
      title: 'data service',
      type: 'design',
      aliases: [],
      definition:
        'A collection of operations, offered through an interface such as an API, that gives access to one or more data sets or to data processing functions.',
      scopeNote:
        'Covers the interface through which data are accessed; a data API is its most common form. The data set itself, and its description in a catalogue, are MS.CD. Delivering processed data to consumers as a whole is data serving.',
      explanation:
        'The W3C Data Catalog Vocabulary defines a data service as a collection of operations that provides access to one or more datasets or data processing functions. A catalogue records which data sets it serves, the root location of its endpoint, and a description of the endpoint, and may classify its kind against a controlled list. The W3C Data on the Web Best Practices advise offering an API to serve data where resources allow: it gives consumers the most flexibility, supports real-time use, filtering on request, and work at the level of single records, and is the best option for large, frequently updated, or complex data. They also advise building on Web standards, documenting the API completely, and avoiding breaking changes, and offering bulk download as an alternative.',
      use: 'Offer a data service when consumers need parts of the data on request, or current values, rather than whole files. Document every operation, version the interface, list it in the catalogue against the data sets it serves, and keep a bulk download for consumers who need everything.',
      example:
        'A weather agency offers a service whose one endpoint returns hourly observations for a station and a date range. It documents the endpoint, lists it in its catalogue as serving the station observations data set, and also offers the full archive as a bulk download.',
      watchOut:
        'Fact: the Best Practices advise avoiding breaking changes to an API and documenting it completely. Fact: the Data Catalog Vocabulary lets a data service give access to processing functions rather than data sets, so not every data service serves a data set. Inference: an interface without a versioning policy turns every change into a break for consumers you may not know. Inference: a data service is often confused with the application programming interface that exposes it. The API is the interface contract; the data service is the set of operations and the capability behind it.',
      authority: 'standard',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['w3c-dcat-3-2024', 'Defines the class Data Service; serves dataset, endpoint URL, endpoint description, type', '§6.9 dcat:DataService', 'defines'],
        ['w3c-dwbp-2017', 'Offer an API to serve data; Web standards; documentation; avoid breaking changes; bulk download', 'BP 17, BP 23-26'],
      ],
    },
    // IP.IC Ingestion
    {
      id: 'event-data',
      title: 'event (data)',
      type: 'concept',
      aliases: [{ term: 'event object', type: 'synonym' }],
      definition: 'A data record that represents an occurrence, something that happened, together with its context, so that computer systems can transmit and process it.',
      explanation:
        'The Event Processing Technical Society glossary separates two meanings of the word: anything that happens, and an object that represents, encodes, or records such a happening, generally for computer processing. It chooses to use one word for both and let context decide. The CloudEvents specification defines an event as a data record expressing an occurrence and its context. An event carries two kinds of information: the event data, or payload, about the occurrence, and context attributes, such as an identifier, a source, and a type. Events are routed from a producer to interested consumers, carried by messages, and do not name a destination. One occurrence may produce more than one event.',
      use: 'Design events when systems must react to, or later analyze, things that happen: an order placed, a sensor reading, a page viewed. Give every event a unique identifier, its source, its type, and the time of the occurrence, and keep events immutable once published.',
      example:
        'When a customer places an order, the shop emits an event with an identifier, the source "checkout", the type "order.placed", the time of the order, and a payload holding the order number and total. Billing, stock, and analytics each read it.',
      watchOut:
        'Fact: the word means both the happening and the record of it; the EPTS glossary keeps both meanings deliberately. Fact: CloudEvents separates the event from the message that carries it. Inference: confusing the time an event occurred with the time it was received or processed gives wrong results in time-based analysis. Opinion: an event that holds only an identifier forces every consumer to call back to the source, which couples them again.',
      authority: 'emerging',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['acquire'],
      reviewed: '2026-12-10',
      sources: [
        ['epts-glossary-2011', 'Event as anything that happens; event (event object) as an object that represents, encodes, or records an event for computer processing; overloading of the word', 'Content; Event; Event (event object, event message, event tuple)', 'defines'],
        ['cloudevents-spec-1-0-3', 'An event as a data record expressing an occurrence and its context; event data and context attributes; messages; routing', 'Terminology: Occurrence, Event, Message', 'defines'],
      ],
    },
    // IP.TR Transformation
    {
      id: 'canonical-data-model',
      title: 'canonical data model',
      type: 'design',
      aliases: [
        { term: 'canonical model', type: 'synonym' },
        { term: 'CDM (integration)', type: 'abbreviation' },
      ],
      definition: 'A data model for data in motion that fixes one common structure for the messages passed between systems, so that each system translates only between its own format and that structure.',
      explanation:
        'DAMA-DMBOK2 describes the canonical model as a variant of a physical data model used for data in motion between systems: it describes the structure of the packets or messages passed between them. When data are sent through web services, an enterprise service bus, or enterprise application integration, it fixes the structure the sending and receiving services use, and it should be as generic as possible for reuse. Ritter, following the enterprise integration patterns of Hohpe and Woolf, describes messages being converted into an internal format, the canonical data model, before being transformed to the target format. So adding a new application needs only conversions between its format and the canonical model, not one per partner system.',
      use: 'Consider one when many systems exchange the same kinds of data, such as customers or orders, and point-to-point translations are multiplying. Define the model for the shared business entities, version it, and give each system one mapping to it.',
      example:
        'Six systems exchange customer data. Without a common model, each pair needs a translation, up to 30 one-way mappings. With a canonical customer message, each system maps once to it and once from it, 12 mappings in all.',
      watchOut:
        'Fact: DMBOK2 notes that the canonical structure may exist only as a buffer or queue structure in middleware, holding message contents temporarily. Inference: a model generic enough for every system can become large and vague, and a change to it touches every connected system. Opinion: keep it to the shared entities and govern its changes like a published interface.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'transform'],
      reviewed: '2026-12-10',
      sources: [
        ['dama-dmbok2-2017', 'Canonical model as a variant of a physical data model for data in motion; message structure for services, ESB, EAI; generic for reuse; may exist only in middleware', 'ch. 5 §1.3.5.3.1 Canonical, p. 148', 'defines'],
        ['ritter-2015', 'Messages converted into an internal format, the canonical data model, before transformation to the target; new applications need only conversions to and from it', '§3.1 Canonical Data Model', 'defines'],
      ],
    },
    // IP.PM Batch and streaming
    // IP.PO Orchestration
    {
      id: 'workflow-orchestration',
      title: 'workflow orchestration',
      type: 'technique',
      aliases: [{ term: 'orchestration (workflows)', type: 'synonym' }],
      definition: 'A coordination technique that deploys, schedules, and executes the tasks of a workflow or set of processes in the order their dependencies require, so that the whole runs consistently.',
      scopeNote:
        'Covers deciding when, where, and in what order the steps run. The chain of steps itself is a data pipeline; the graph of dependencies the orchestration follows is a task dependency graph. Starting jobs at set times or on events, without tracking the dependencies between them, is job scheduling.',
      explanation:
        'DAMA-DMBOK2 uses orchestration for how multiple processes are organized and executed in a system, and says every system that handles messages or data packets must manage the order of execution to preserve consistency and continuity. Beside it, it places process controls: activity and job logs, alerts, exception logs, job dependency charts, and timing information. Suter and colleagues, in a terminology for scientific workflow systems, define orchestration as the methods a workflow system uses to deploy, schedule, and execute the workflow’s computational components. They distinguish planning that is fixed before the run, planning that adapts during it, and execution triggered by events, and systems that run tasks themselves from those that hand them to a resource manager or a serverless service.',
      use: 'Use an orchestrator when a pipeline has more than a few dependent steps, needs scheduled or triggered runs, or must retry and resume after failures. Declare the dependencies explicitly, make each task safe to re-run, and record every run with its inputs and outcome.',
      example:
        'Each night an orchestrator starts three extract jobs in parallel, waits for all three, runs the transformation, and then refreshes the reports. When one extract fails, it retries twice and then stops the downstream steps and alerts the on-call engineer.',
      watchOut:
        'Fact: Suter and colleagues exclude optimization techniques from their definition; orchestration decides how tasks run, not how to make them faster. Fact: DMBOK2 treats job logs and dependency charts as process controls that are often overlooked. Inference: an orchestrator that reports a successful run says only that tasks completed, not that the data are right. Opinion: keep transformation logic out of the orchestration code, so each can change without the other. Fact: Reis and Housley note that orchestration tools are often called schedulers, which is not quite accurate: a pure scheduler such as cron is aware only of time. Inference: workflow orchestration is often confused with job scheduling; a scheduler decides when a job starts, an orchestrator also tracks which jobs must finish first, and retries and recovers failed runs.',
      authority: 'standard',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'transform'],
      reviewed: '2026-12-10',
      sources: [
        ['dama-dmbok2-2017', 'Orchestration as how multiple processes are organized and executed in a system; order of execution; process controls', 'ch. 8 §1.3.7.2 Orchestration and Process Controls, p. 282', 'defines'],
        ['suter-2025', 'Orchestration as the methods a workflow system uses to deploy, schedule, and execute components; execution planning and task execution methods', '§2.3 Orchestration', 'defines'],
      ],
    },
    {
      id: 'task-dependency-graph',
      title: 'task dependency graph',
      type: 'design',
      aliases: [],
      definition: 'A directed acyclic graph whose nodes are tasks and whose edges state that one task must finish before another can start, used to order and schedule the tasks.',
      scopeNote:
        'Covers the graph of dependencies between tasks. Running the tasks in the order it allows is workflow orchestration. The plan of operators for one query is a query plan (AS.QP).',
      explanation:
        'Grama, Gupta, Karypis, and Kumar describe a decomposition of a problem into tasks as a directed graph with nodes for tasks and edges showing that the result of one task is required for processing the next, and call it a task dependency graph. A directed path is a sequence of tasks that must run one after another; the longest path, the critical path, sets the shortest possible running time however many processors are used. Geneson and Tsai define it as a directed acyclic graph where vertices are tasks and an edge (a, b) means that the completion of task b depends on the completion of task a, and note its use for scheduling parts of a program and bounding total running time. Workflow and pipeline tools use the same structure to decide what can run in parallel and what must wait.',
      use: 'Draw the graph before building or changing a pipeline: list every task, its inputs, and the tasks it waits for. Use it to find steps that can run in parallel, to see the critical path that sets the run time, and to know what must re-run after a failure.',
      example:
        'A reporting pipeline has five tasks: load orders, load customers, load products, build the sales table, refresh the dashboard. The three loads have no edges between them and run in parallel; the sales table waits for all three; the dashboard waits for the sales table.',
      watchOut:
        'Fact: Grama and colleagues note that the critical path length bounds how fast the work can finish in parallel, so adding workers does not shorten it. Fact: the graph must be acyclic; a cycle means no valid order exists. Inference: dependencies that exist but are not declared, such as two tasks writing the same table, let the scheduler run tasks in the wrong order. Opinion: tools often call this graph a DAG; that is its shape, not a separate concept.',
      authority: 'emerging',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-12-10',
      sources: [
        ['grama-2003-slides', 'Directed graph of tasks with edges where one task’s result is required for the next, called a task dependency graph; critical path length', 'Preliminaries: Decomposition, Tasks, and Dependency Graphs; Critical Path Length', 'defines'],
        ['geneson-tsai-2023', 'A task-dependency graph as a directed acyclic graph of tasks where an edge means completion depends on another; use for scheduling', '§1 Introduction', 'defines'],
      ],
    },
    // IP.DO Pipeline operations
    {
      id: 'reproducibility',
      title: 'reproducibility',
      type: 'concept',
      aliases: [{ term: 'computational reproducibility', type: 'synonym' }],
      definition: 'A property of an analysis or computation that running it again with the same input data, computational steps, methods, and conditions gives consistent results.',
      explanation:
        'The US National Academies define reproducibility as obtaining consistent results using the same input data, computational steps, methods, and conditions of analysis, and treat it as synonymous with computational reproducibility. They separate it from replicability: consistent results across studies that each obtain their own data. The Turing Way handbook calls a result reproducible when the same analysis steps on the same dataset consistently produce the same answer, and replicable when the same analysis on different datasets gives qualitatively similar answers. In data work, a reproducible pipeline is one whose output can be rebuilt from versioned code, data, and environment, which is what makes a figure auditable and a fix testable.',
      use: 'Make every published number rebuildable: version the code, record the exact input data or a snapshot of it, pin the software environment, and record parameters and random seeds. Test it by having someone else rebuild a result from those records alone.',
      example:
        'An analyst’s quarterly churn figure is challenged. Because the report records the commit of the code, the snapshot date of the data, and the container image used, a colleague reruns it and gets the same figure, then shows the difference came from a later data correction.',
      watchOut:
        'Fact: the terms are used inconsistently. The Turing Way notes that the ACM definitions swap the meanings of reproducible and replicable relative to Claerbout and Karrenbach, and that some fields use them interchangeably. Fact: the National Academies note that a successful replication does not guarantee the original result was correct. Inference: rerunning on data that have since changed in place cannot reproduce anything, so snapshot or version the inputs. Opinion: reproducibility is cheap to build in and costly to add later.',
      authority: 'emerging',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['transform', 'use'],
      reviewed: '2026-12-10',
      sources: [
        ['nasem-2019-ten-things', 'Reproducibility as consistent results using the same input data, computational steps, methods, and conditions; synonymous with computational reproducibility; replicability distinguished', 'Item 1; Item 4', 'defines'],
        ['turing-way-2022', 'A result is reproducible when the same analysis steps on the same dataset consistently produce the same answer; replicable distinguished; swapped ACM usage', 'Definitions, Table of Definitions for Reproducibility', 'defines'],
      ],
    },
    // IP.SS Serving
    {
      id: 'data-interoperability',
      title: 'data interoperability',
      type: 'concept',
      aliases: [],
      definition:
        'A capability of two or more systems or organizations to exchange data and to interpret and use the exchanged data consistently, without manual translation.',
      scopeNote:
        'Covers the capability to exchange and use data across systems and organizations. Combining data from several sources into one unified view is data integration (IP.TR), which interoperability makes easier but does not replace.',
      explanation:
        'DAMA-DMBOK2 treats it together with integration in one knowledge area, Data Integration and Interoperability, and defines it as the ability for multiple systems to communicate. Lalli (2025), after reviewing more than a hundred published definitions of interoperability, defines data interoperability as enabling the seamless exchange, interpretation, and integration of data across systems and organizational boundaries, with shared expectations for content, context, and quality. Lalli separates levels that must all hold: syntactic (a compatible format), semantic (a shared meaning), and organizational and legal (agreed processes and rules). Data can be exchanged in a common format and still be misread if the parties understand a field differently. The FAIR principles name interoperability as one of their four goals for research data.',
      use: 'Aim for interoperability when data must flow repeatedly between many systems or partners. Agree on formats, identifiers, and vocabularies, publish them as data standards, and test each exchange against them, so that a new partner can connect without a custom translation.',
      example:
        'Several hospitals exchange lab results in one agreed message format and code every test from one shared code list. A result sent by any hospital is read and filed correctly by any other, with no one retyping or remapping it.',
      watchOut:
        'Fact: the sources differ in breadth (S2). DMBOK speaks of systems communicating; Lalli adds interpretation and integration across organizations, and notes that data interoperability has been defined inconsistently. Inference: a shared file format is often taken for the whole; without shared meaning it still produces wrong joins and totals. Opinion: interoperability rests on an agreement more than on a system, so it decays when the agreement is not maintained.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['dama-dmbok2-2017', 'Data interoperability as the ability for multiple systems to communicate; paired with integration in one knowledge area', 'ch. 8, 1. Introduction, p. 269', 'defines'],
        ['lalli-2025', 'Data interoperability as seamless exchange, interpretation, and integration of data across systems and organizational boundaries; syntactic, semantic, organizational, and legal levels', '3 Proposed Definition, pp. 142-144', 'defines'],
      ],
    },
    // IP.DO Pipeline operations
    {
      id: 'version-control',
      title: 'version control',
      type: 'design',
      aliases: [
        { term: 'VCS', type: 'abbreviation' },
        { term: 'version control system', type: 'synonym' },
        { term: 'source control', type: 'synonym' },
      ],
      definition:
        'A software system that records changes to a set of files over time, so that earlier versions can be recalled, compared, and restored, and so that the work of several people on the same files can be coordinated.',
      scopeNote:
        'Covers versioning of files such as code, configuration, and data definitions. Saved states of content items in a document repository are document versions (MS.CM).',
      explanation:
        'Chacon and Straub, in Pro Git, define version control as a system that records changes to a file or set of files over time so that specific versions can be recalled later. Winters, in Software Engineering at Google, defines a version control system as one that tracks revisions of files over time, and calls the files together with the metadata about their history a repository. Such a system lets several people change the same files at once, records a change to several files as one unit (a commit), and keeps who changed what and when. In data work it holds pipeline code, transformation definitions, schemas, infrastructure definitions, and tests, so that every deployed state can be traced to a commit and rolled back.',
      use: 'Put everything that defines a data platform under version control: SQL models, pipeline code, schemas, configuration, and infrastructure definitions. Review each change before it is merged, and deploy only from the repository, so that what runs can always be traced to a commit.',
      example:
        'An analytics team keeps its SQL transformation models in a repository. A change to the revenue model is made on a branch, reviewed, tested by continuous integration, and merged. When a figure later looks wrong, the team finds the commit that changed it and reverts it.',
      watchOut:
        'Fact: Winters notes that early systems which did not commit a change to several files as one unit were subject to corruption and lost changes. Inference: general-purpose systems are built for text files; large or fast-changing data sets are usually versioned by reference or by snapshots in the storage layer rather than stored in the repository. Opinion: a repository that holds the code but not the configuration and schemas it runs with does not make a deployment reproducible. Inference: version control is often confused with data versioning. Version control systems track files of code and text; data versioning tracks data sets, which are often too large or change too often for those systems.',
      authority: 'established',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-12-10',
      sources: [
        ['chacon-straub-2014', 'Version control as a system that records changes to files over time so that specific versions can be recalled later', '1.1 About Version Control', 'defines'],
        ['winters-2020', 'A version control system as one that tracks revisions of files over time; repository; atomic commits', 'ch. 16, What Is Version Control?', 'defines'],
      ],
    },
    // IP.TR Transformation
    {
      id: 'data-migration',
      title: 'data migration',
      type: 'technique',
      aliases: [],
      definition:
        'A process that moves data from one storage type, format, or computer system to another, changing them as little as the target requires, usually once, as part of replacing, upgrading, or consolidating systems.',
      explanation:
        'DAMA-DMBOK2 defines data migration as transferring data between storage types, formats, or computer systems with as little change as possible, and calls it a key consideration in any system implementation, upgrade, or consolidation. It is usually automated by rules, with people checking that the rules run correctly. Reasons include replacing storage equipment, consolidating websites, maintaining servers, and relocating data centers. For complex applications the phases of design, extraction, remediation, load, and verification are commonly repeated several times before the new system goes live, and remediation in flight removes redundant or obsolete data and fits the data to the new system’s requirements.',
      use: 'Plan a migration as a project of its own when a system is replaced or moved. Map every source structure to the target, profile and clean the data before the move, rehearse the full run more than once, reconcile record counts and totals after each run, and agree how and when the old system is switched off.',
      example:
        'A hospital replaces its patient administration system. The team maps 400 source tables to the new schema, runs three rehearsal loads in a test environment, fixes duplicate patient records found in the first, and on cutover weekend loads the data, reconciles patient and appointment counts, and makes the old system read-only.',
      watchOut:
        'Fact: DMBOK separates migration, which moves data with as little change as possible, from changing data during the move, which it covers under data integration. Inference: data migration is often confused with data integration; migration is usually a one-time move that retires the source, while integration combines data from sources that keep running. Inference: most migration failures come from data nobody profiled; rehearsals find them before cutover.',
      authority: 'standard',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-12-10',
      status: 'draft',
      history: 'held: source unread: second independent definer (NNLM glossary wording near-identical to DMBOK; independence unconfirmed)',
      sources: [
        ['dama-dmbok2-2017', 'Data migration as transferring data between storage types, formats, or systems with as little change as possible; reasons; automated rules; repeated phases and remediation', 'ch. 6, 2.2.6 Manage Data Migration, pp. 208-209', 'defines'],
      ],
    },
    // IP.SS Serving
    {
      id: 'application-programming-interface',
      title: 'application programming interface',
      type: 'design',
      aliases: [
        { term: 'API', type: 'abbreviation' },
        { term: 'application program interface', type: 'variant' },
      ],
      definition:
        'A software interface with a well-defined syntax through which one program calls the functions or requests the data of another, without needing to know how that other program is built.',
      explanation:
        'The NIST glossary, from NISTIR 5153, defines an application programming interface as a system access point or library function with a well-defined syntax, accessible from application programs or user code, that provides well-defined functionality. Ruparelia defines it as a software interface that lets computer programs communicate: a program sends a request and receives a response, often over HTTP using the verbs GET, POST, PUT, PATCH, and DELETE to create, read, update, and delete data. An endpoint is one end of that channel, and a software development kit helps programs use it. DAMA-DMBOK2 describes integration in which software modules interact only through well-defined interface calls of this kind. In data work, APIs are both a source to ingest from and a way to serve data to applications.',
      use: 'Use an API to give other systems controlled, documented access to data or functions without giving them access to the underlying database. When ingesting from one, read its limits on rate, page size, and history, and handle errors and retries. When serving through one, version it so that changes do not break its callers.',
      example:
        'A weather service publishes an HTTP API. A logistics team’s pipeline sends a GET request with a city and date range to its forecast endpoint every hour, receives JSON with temperatures and wind speeds, and loads it into a table that its routing model reads.',
      watchOut:
        'Fact: the sources differ in breadth (S2): NIST includes library functions called within one program, while Ruparelia stresses communication between programs, usually over a network. Inference: the API is the contract, not the service behind it; a data service is the set of operations and the capability that delivers them, which an API exposes, and the two are often confused. Inference: an API that changes without versioning breaks every pipeline that depends on it.',
      authority: 'emerging',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'use'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-csrc-glossary', 'Application programming interface as a system access point or library function with well-defined syntax, accessible from application programs or user code (from NISTIR 5153)', 'Term: application programming interface', 'defines'],
        ['ruparelia-2023', 'API as a software interface that lets programs communicate by request and response, often over HTTP verbs; endpoint; SDK', 'Glossary, Application programming interface, p. 263', 'defines'],
        ['dama-dmbok2-2017', 'Software modules interacting only through well-defined interface calls (APIs) in enterprise application integration', 'ch. 8, 1.3.7.3 Enterprise Application Integration (EAI), p. 283'],
      ],
    },
    {
      id: 'reverse-etl',
      title: 'reverse ETL',
      type: 'technique',
      aliases: [],
      definition:
        'A data pipeline that loads processed data from an analytical store, such as a data warehouse, back into the operational source systems where people and applications act on them.',
      explanation:
        'Reis and Housley define reverse ETL as the process of sending data back to data sources, and describe it as serving data by loading it from an analytical (OLAP) database back into a source system. It takes processed data from the output side of the data engineering lifecycle and feeds it back into source systems, so that results such as scores, segments, and bids reach the tools where work is done instead of sitting in a dashboard. The authors note that the practice is older than the name, which grew popular in the late 2010s and early 2020s, and that it is now recognized as a data engineering responsibility. They half-jokingly suggest bidirectional load and transform as a more accurate name.',
      use: 'Use reverse ETL when the users of a result work in an operational tool, such as a CRM, a marketing platform, or a support desk, and the result is computed in the warehouse. Sync only the fields they need, on a schedule that matches how fast they act, and monitor what the target system does with the data.',
      example:
        'A company trains a lead-scoring model on customer and order data in its warehouse. Each night, a reverse ETL job writes each lead’s score into a field in the CRM, so salespeople see it on the record they already work from.',
      watchOut:
        'Fact: Reis and Housley warn that reverse ETL creates feedback loops: an error in a model whose output is loaded back into a source can compound with each cycle, as when ad bids computed from ad data trend ever higher. Fact: they note the name does not describe the process well. Inference: it is often confused with ETL; ETL moves data from sources into an analytical store, reverse ETL moves processed results from that store back into operational systems.',
      authority: 'emerging',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      status: 'draft',
      history: 'held: source unread: second independent definer (only vendor definitions found)',
      sources: [
        ['reis-housley-2022', 'Reverse ETL as sending data back to data sources; loading from an OLAP database back into a source system; history of the term; feedback loops', 'ch. 9, Ways to Serve Data, p. 338; Reverse ETL, pp. 358-360', 'defines'],
      ],
    },
    // IP.DO Pipeline operations
    {
      id: 'data-versioning',
      title: 'data versioning',
      type: 'technique',
      aliases: [{ term: 'dataset versioning', type: 'synonym' }],
      definition:
        'A method of data management that records each change to a data set as a distinct, identifiable version, so that any earlier state can be retrieved, cited, and compared with others.',
      explanation:
        'Klump and colleagues, for the Research Data Alliance, treat versioning as essential to the reproducibility of research and propose principles for it: distinguish revisions of a data set from releases published for use; identify and version collections and time series as wholes and in their parts; treat the same content in different formats as manifestations of one work, not new versions; and record provenance, since each revision or release derives from a precursor. Reis and Housley note that cloud object storage can version data, which helps recovery when a process fails and corrupts data, and lets machine learning engineers trace changes in training data that lead to worse model performance, as code version control traces bugs to commits.',
      use: 'Version any data set whose results must be reproduced or audited, such as training data, published statistics, or reference data. Give every version an identifier, record what changed and why, and store the version used with each model, report, or citation that depends on it.',
      example:
        'A team retrains a fraud model every month. Each training set is saved as an immutable version with an identifier recorded in the model registry, so when the April model underperforms, the team compares the April and March data versions and finds a source that stopped sending one region.',
      watchOut:
        'Fact: the Research Data Alliance working group reported that definitions of data versioning concepts and recommended practices were still missing, and found the word version used loosely. Inference: it is often confused with version control; version control systems track changes to files of code and text, while data versioning tracks data sets, which are often too large or change too often for those systems. Inference: keeping full copies of every version can be costly; many tools store only the changes.',
      authority: 'emerging',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'information-records-manager', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-12-10',
      status: 'draft',
      history: 'held: source unread: two independent definers (RDA report states definitions are missing; only vendor definitions found)',
      sources: [
        ['klump-2020-rda', 'Principles for versioning research data: revision, release, collections, manifestation, provenance; definitions of versioning concepts still missing', '§1 Principles; §2 Related work in RDA and the W3C'],
        ['reis-housley-2022', 'Data versioning in object storage for error recovery and for tracing changes in model training data', 'ch. 6, Data versioning in object storage, p. 229'],
      ],
    },
    // IP.PO Orchestration
    {
      id: 'job-scheduling',
      title: 'job scheduling',
      type: 'technique',
      aliases: [],
      definition:
        'An automation technique that starts computing jobs at set times, at regular intervals, or when a stated event occurs, so that no person has to launch each run.',
      scopeNote:
        'Covers deciding when each job starts. Running many jobs in the order their dependencies require, with retries, monitoring, and recovery, is workflow orchestration, which usually includes a scheduler. Allocating jobs to processors or machines, as an operating system or cluster manager does, is a different sense of the phrase and is not covered here.',
      explanation:
        'DAMA-DMBOK2 says batch data integration is usually coded into a scheduler that triggers the start at a certain time, at a set periodicity, or when an event occurs, and that batch data flows are built in an enterprise scheduler that manages the order, frequency, and dependencies of the steps. The Google SRE book describes cron, the common Unix utility designed to launch arbitrary jobs periodically at user-defined times or intervals, and what changes when it runs across many machines: a launch can be skipped or run twice, and the system must choose which risk to take. Reis and Housley draw the line with orchestration: a pure scheduler such as cron is aware only of time, while an orchestration engine also knows the dependencies between jobs, usually as a directed acyclic graph.',
      use: 'Use a schedule for independent jobs that must run at a known time, such as a nightly extract, a monthly report, or a weekly cleanup. Make each job safe to run twice, record every run and its outcome, and alert when a job fails or does not finish by its deadline. When jobs start to depend on each other, move them to an orchestrator instead of spacing their start times apart.',
      example:
        'A retailer’s stores close at 10 p.m. A scheduled job starts at 1 a.m. each night, extracts the day’s sales from the point-of-sale database, and writes them to a file for the finance team. On the first day of each month, a second schedule starts a job that archives the previous month’s files.',
      watchOut:
        'Fact: Reis and Housley describe teams that chain transformation steps with cron jobs; as gaps between jobs shrink, one runs long, the next fails or produces stale data, and nobody notices until analysts report out-of-date figures. Fact: the SRE book favors skipping a launch over risking a double launch, since a double launch, such as a newsletter sent twice, can be impossible to undo. Fact: the sources differ on scope (S2): DMBOK2’s scheduler also manages dependencies, while Reis and Housley keep dependencies for orchestration. Inference: job scheduling is often confused with workflow orchestration; a scheduler decides when a job starts, an orchestrator also decides what must finish first.',
      authority: 'emerging',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-12-10',
      status: 'draft',
      history: 'held: source unread: two independent definers (read sources define cron or describe schedulers, not the term; ISO/IEC/IEEE 24765 scheduler entry and ISO/IEC 2382 not reachable; rest vendor)',
      sources: [
        ['dama-dmbok2-2017', 'Batch data integration coded into a scheduler that triggers the start at a time, periodicity, or event; enterprise scheduler managing order, frequency, and dependency', 'ch. 8, 2.2.4 Design Data Orchestration and 2.3.2 Develop Data Flows, p. 291'],
        ['beyer-2016', 'Cron as a Unix utility that periodically launches jobs at user-defined times or intervals; skipped versus double launches; idempotent jobs', 'ch. 24 Distributed Periodic Scheduling with Cron (Š. Davidovič), online edition'],
        ['reis-housley-2022', 'A pure scheduler such as cron is aware only of time, unlike an orchestration engine; cron-job chains failing as pipelines grow', 'ch. 2, DataOps, p. 61; Orchestration, pp. 64-65'],
      ],
    },
  ],
  relations: [
    ['extract-load-transform', 'kind_of', 'data-pipeline', 'ELT is a data pipeline that loads data into the target store before it transforms them there.'],
    ['extract-load-transform', 'confused_with', 'extract-transform-load', 'ETL transforms data before loading them into the target; ELT loads them first and transforms them inside the target.'],
    ['incremental-loading', 'related_to', 'change-data-capture', 'Change data capture is one way to find the changes an incremental load propagates; audit columns and snapshot comparison are others.'],
    ['dataops', 'related_to', 'data-pipeline', 'DataOps is the practice of building, testing, and running data pipelines with automation and DevOps methods.'],
    // IP.IC
    ['change-data-capture', 'kind_of', 'data-ingestion', 'Change data capture is the ingestion technique that moves only what changed in a source.'],
    ['message-broker', 'implements', 'publish-subscribe', 'A store-and-forward broker is the usual way to realise publish-subscribe with persistence and delivery guarantees.'],
    ['event-log', 'contrasts_with', 'message-broker', 'Both carry data from producers to consumers: a log keeps every record in order for replay by any consumer, while a broker typically forwards and then removes each message.'],
    // IP.TR
    ['extract-transform-load', 'kind_of', 'data-pipeline', 'ETL is the pipeline whose steps extract, transform, and then load data into a target.'],
    ['extract-transform-load', 'related_to', 'data-integration', 'ETL is the usual way to materialise integrated data in a warehouse rather than answering queries across the sources.'],
    ['data-integration', 'requires', 'schema-mapping', 'An integration system cannot answer queries over its shared schema without mappings from each source to it.'],
    // IP.PM
    ['stream-processing', 'contrasts_with', 'batch-processing', 'Alternative answers to how a computation runs: continuously as data arrive, or once over input gathered beforehand.'],
    [
      'unbounded-data',
      'confused_with',
      'stream-processing',
      'Unbounded describes a data set that never ends; stream processing describes a way of computing, and batch engines can process unbounded data while streaming engines can process bounded data.',
    ],
    ['watermark-event-time', 'requires', 'event-time', 'A watermark is an estimate of progress in event time, so it cannot be understood without event time.'],
    ['watermark-event-time', 'related_to', 'windowing-streams', 'Watermarks are the usual signal that an event-time window is complete enough to emit its result.'],
    ['windowing-streams', 'related_to', 'unbounded-data', 'Grouping operations over unbounded data need windows, because there is no end at which to compute a total.'],
    ['checkpointing-processing', 'implements', 'fault-tolerance', 'Processes that periodically save their state can restart from it after a failure, which is how checkpointing lets a computation keep going when a component fails.'],
    ['checkpointing-processing', 'implements', 'delivery-guarantee', 'Consistent checkpoints with replayable input are how stream processors provide exactly-once processing within the framework.'],
    // IP.PO
    ['idempotency', 'related_to', 'delivery-guarantee', 'Idempotent writes make at-least-once delivery give the same result as exactly-once at the sink.'],
    // IP.DO
    ['continuous-delivery', 'requires', 'continuous-integration', 'Continuous delivery is reached by integrating and testing every change continuously.'],
    ['infrastructure-as-code', 'related_to', 'continuous-delivery', 'Infrastructure defined as code can be tested and released through the same continuous delivery path as the pipelines that run on it.'],
    // IP.SS
    [
      'data-sharing',
      'confused_with',
      'data-serving',
      'Data sharing is the provision of data to another party under an agreement or law; data serving is the technical delivery of processed data to consuming applications, inside or outside the organisation.',
    ],
    ['data-service', 'related_to', 'data-serving', 'A data service is the interface through which serving delivers data on request.'],
    // Cross-domain links (scripts/link-batch.ts)
    ['extract-transform-load', 'related_to', 'data-cleansing', 'The transform step of ETL is where cleansing (DQ.CR) usually runs, but correcting defects is a separate concern.'],
    ['data-integration', 'related_to', 'entity-resolution', 'Integrating sources raises the question of which records refer to the same entity, which entity resolution answers (DQ.CR).'],
    ['data-integration', 'related_to', 'master-data', 'Integration exposes contradictions between sources; master data management (MS.MR) decides the authoritative version.'],
    ['data-pipeline', 'related_to', 'data-lineage', 'A pipeline\'s steps are what lineage (MS.LP) records data as having passed through.'],
    ['data-pipeline', 'related_to', 'data-quality-monitoring', 'A pipeline run can succeed and still deliver wrong data, which data quality monitoring (DQ.VM) is there to catch.'],
    ['data-serving', 'related_to', 'timeliness', 'How fresh served data must be is a timeliness requirement (DQ.DM) of each consumer.'],
    ['unbounded-data', 'kind_of', 'dataset', 'Unbounded data is a dataset whose records never stop arriving, which is what sets stream processing apart from batch.'],
  ['event-data', 'related_to', 'event-log', 'An event log is the durable, ordered channel that event records are appended to and read from.'],
  ['event-data', 'related_to', 'event-time', 'An event records an occurrence; event time is when that occurrence happened, as distinct from when the event is processed.'],
  ['canonical-data-model', 'related_to', 'schema-mapping', 'With a canonical model, each system needs one mapping to and from the common structure instead of one per partner.'],
  ['workflow-orchestration', 'requires', 'task-dependency-graph', 'An orchestrator runs tasks in the order their dependencies allow, so the dependency graph must be known first.'],
  ['workflow-orchestration', 'related_to', 'data-pipeline', 'Orchestration is how the dependent steps of a pipeline are scheduled, started, retried, and stopped.'],
  ['task-dependency-graph', 'related_to', 'data-pipeline', 'Foidl and colleagues describe a pipeline in theory as a directed acyclic graph of processing steps, which is its task dependency graph.'],
  ['reproducibility', 'related_to', 'infrastructure-as-code', 'Fowler gives reproducible builds as a reason to keep infrastructure definitions in source control, one condition for rerunning a computation in the same environment.'],
    // Cross-domain links (scripts/link-batch.ts)
    ['canonical-data-model', 'kind_of', 'data-model', 'DMBOK2 treats the canonical model as a variant of a physical data model, for data in motion.'],
    ['reproducibility', 'requires', 'provenance', 'Rerunning with the same inputs, steps, and conditions needs a record of what those were.'],
    // Cross-domain links (scripts/link-batch.ts)
    ['event-data', 'related_to', 'event-sourcing', 'Event sourcing keeps an application\'s state as the sequence of event records that changed it.'],
  // IP.SS
  ['data-interoperability', 'confused_with', 'data-integration', 'Data integration combines sources into one unified view; interoperability is the capability of systems to exchange and use each other’s data, which may never be combined.'],
  ['canonical-data-model', 'implements', 'data-interoperability', 'One common message structure is a way to let many systems exchange data that each of them can read.'],
  // IP.DO
  ['version-control', 'implements', 'reproducibility', 'Keeping every version of code, configuration, and definitions is one way to let a computation be run again exactly as it was.'],
  ['continuous-integration', 'requires', 'version-control', 'Continuous integration merges each change into a shared codebase, which a version control system holds.'],
  // IP.TR
  ['data-migration', 'confused_with', 'data-integration', 'Migration is usually a one-time move that retires the source; integration combines data from sources that keep running.'],
  ['data-migration', 'requires', 'schema-mapping', 'Every source structure must be mapped to the target before data can move.'],
  // IP.SS
  ['application-programming-interface', 'confused_with', 'data-service', 'The API is the interface contract; the data service is the set of operations and the capability behind it.'],
  ['reverse-etl', 'kind_of', 'data-pipeline', 'Reverse ETL is a data pipeline whose target is an operational system.'],
  ['reverse-etl', 'confused_with', 'extract-transform-load', 'ETL moves data from sources into an analytical store; reverse ETL moves processed results from that store back to operational systems.'],
  // IP.DO
  ['data-versioning', 'confused_with', 'version-control', 'Version control tracks files of code and text; data versioning tracks data sets, often too large or changeable for those systems.'],
  ['data-versioning', 'implements', 'reproducibility', 'Recording which version of the data produced a result is a way of making that result reproducible.'],
  // IP.PO
  ['job-scheduling', 'confused_with', 'workflow-orchestration', 'A scheduler decides when a job starts, by time or event; an orchestrator also tracks which jobs must finish first, and retries and recovers failed runs.'],
  ],
};
