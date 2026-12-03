import type { DomainContent } from '../types.ts';

// AS Architecture. Wave 1: all eight sub-domains (prompts/ENTITIES.md, 2026-11-25).
// Placement and why-lines: data/pipeline/batch/architecture-systems.json (merged into shared/framework.ts PLACEMENTS by the lead).
// Sources: server/content/sources.ts (new works listed in the sidecar).
export const content: DomainContent = {
  domainId: 'architecture-systems',
  entries: [
    // AS.AP Architecture principles and trade-offs
    {
      id: 'latency',
      title: 'latency',
      type: 'concept',
      aliases: [],
      definition: 'A measure of the delay between a request for data or processing and the moment the result is available.',
      scopeNote:
        'Latency is the delay for one request. Throughput, the number of requests served per unit of time, is a separate measure, often traded against it. Targets set on latency for a service are service level objectives, which belong where the service is run.',
      explanation:
        'NIST defines latency as the delay in processing or in availability. The SRE book treats request latency, how long it takes to return a response to a request, as a key service level indicator, alongside error rate and system throughput. Latency is measured per request and then aggregated over a window into an average or a percentile. It matters because users and downstream systems wait on it: a query that takes ten seconds instead of one changes what people can do with the data, even when the answer is the same.',
      use: 'State latency targets as percentiles over a stated window, for the operation the user actually waits on, and measure where the user sees it when you can. When a design choice is made for speed, such as replication, caching, or a precomputed result, say which latency it lowers and what it costs elsewhere.',
      example:
        'An order lookup service answers 95% of requests within 40 milliseconds, but 1% take over two seconds because they miss the cache and read from disk. The average looks healthy at 60 milliseconds; the 99th percentile shows the problem the slowest customers see.',
      watchOut:
        'Fact: the SRE book notes that client-side latency is often the more relevant measure but may only be measurable at the server, and that higher request rates often lead to larger latencies, with a performance cliff beyond some load. Fact: NIST notes that clusters of inexpensive servers suit batch-speed work but do not give good performance for applications that need low-latency processing. Inference: an average hides the slowest requests, so a single mean is a weak target. Inference: latency and throughput are different; a system can serve many requests per second while each one is slow.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-sp-1500-1r2-2019', 'Latency as the delay in processing or in availability; low-latency processing and inexpensive servers', '§2', 'defines'],
        ['beyer-2016', 'Request latency as how long it takes to return a response; throughput as a separate indicator; aggregation into averages and percentiles; load and latency', 'ch. 4, Indicators', 'defines'],
      ],
    },
    {
      id: 'horizontal-scaling',
      title: 'horizontal scaling',
      type: 'concept',
      aliases: [
        { term: 'scale-out', type: 'synonym' },
        { term: 'scaling out', type: 'variant' },
      ],
      definition: 'An increase in the capacity of a data system that is achieved by adding machines and spreading the data and the workload across them.',
      scopeNote:
        'Covers adding machines. Making an existing machine more powerful is vertical scaling. The mechanisms that spread data across machines, such as sharding and replication, are AS.DS. Horizontal and vertical partitioning of tables are unrelated to horizontal and vertical scaling.',
      explanation:
        'NIST defines horizontal scaling as increasing the capacity of production output through the addition of contributing resources, and describes the shift from monolithic systems to parallel clusters of loosely coupled machines as the heart of the Big Data paradigm. Cattell defines horizontal scalability as the ability to distribute both the data and the load of simple operations over many servers, with no memory or disk shared among them. Ideally, NIST notes, capacity grows linearly: twice the data processed in the same time with twice the nodes. In practice the gain depends on how evenly data and work can be split, and on how much the nodes must coordinate.',
      use: 'Reach for it when one machine can no longer hold the data or serve the load at an acceptable cost. Before adding nodes, check that the workload can be split by a key that spreads data and requests evenly, and count the operations that must touch several nodes.',
      example:
        'A sensor platform grows from 2 to 20 terabytes. Instead of buying a larger server, the team spreads the readings across eight commodity nodes by sensor identifier, so each node stores and serves an eighth of the data.',
      watchOut:
        'Fact: Hellerstein, Stonebraker, and Hamilton note that in a shared-nothing cluster, transaction completion, load balancing, and distributed deadlock detection need explicit coordination between machines, which can become a bottleneck, and that good partitioning places a significant burden on the administrator and the optimiser. Fact: Cattell notes that horizontal scaling generally proves less expensive than vertical, using commodity servers, because the number of cores that can share memory is limited. Inference: operations that span nodes, such as cross-shard joins and transactions, scale far worse than single-node ones.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-sp-1500-1r2-2019', 'Definition; the shift from vertical to horizontal scaling; linear scalability as the ideal', '§2', 'defines'],
        ['cattell-2010', 'Horizontal scalability as distributing data and load over many servers sharing no RAM or disk; contrast with vertical scaling; partitioning is unrelated', '§1, §1.1', 'defines'],
        ['hellerstein-2007', 'Coordination costs and partitioning burden in shared-nothing clusters', '§3.2'],
      ],
    },
    {
      id: 'vertical-scaling',
      title: 'vertical scaling',
      type: 'concept',
      aliases: [
        { term: 'scale-up', type: 'synonym' },
        { term: 'scaling up', type: 'variant' },
      ],
      definition: 'An increase in the performance of a data system that is achieved by improving the resources of the existing machines, such as processors, memory, or storage, rather than adding machines.',
      scopeNote: 'Covers making existing machines more powerful. Adding machines and spreading the data across them is horizontal scaling.',
      explanation:
        'NIST defines vertical scaling as the activity to increase data processing performance through improvements to algorithms, processors, memory, storage, or connectivity, and elsewhere as adding more power, such as faster processors or disks, to existing machines. Cattell describes it as a database system using many cores and processors that share memory and disks. It was the core method of increasing performance while components kept improving at the pace of Moore’s law. It needs no change to how data are partitioned, which is its main appeal.',
      use: 'Prefer it while one machine can still meet the need: it keeps transactions, joins, and administration on a single node. Plan the move to horizontal scaling before the largest affordable machine is reached, not after.',
      example:
        'A reporting database slows as the data double. Moving it to a server with four times the memory lets the working set fit in memory, and query times return to normal with no change to the schema or the application.',
      watchOut:
        'Fact: NIST’s definition also counts better algorithms as vertical scaling (aka optimization), which is wider than the hardware sense most authors use, so state which is meant. Fact: NIST notes that as physical limits of a technology were approached, entirely new technologies were needed to keep scaling. Fact: Cattell notes that the number of cores that can share memory is limited. Inference: the cost of the largest machines rises faster than their capacity, which is why vertical scaling has a ceiling.',
      authority: 'standard',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-sp-1500-1r2-2019', 'Definition, including improvements to algorithms (aka optimization); adding power to existing machines; limits of components', '§3.1', 'defines'],
        ['cattell-2010', 'Vertical scaling as using many cores and CPUs that share RAM and disks; the limit on shared-memory cores', '§1.1', 'defines'],
      ],
    },
    {
      id: 'fault-tolerance',
      title: 'fault tolerance',
      type: 'concept',
      aliases: [],
      definition: 'A property of a system that lets it continue to run when one of its components fails.',
      scopeNote:
        'Covers the quality. The mechanisms that provide it live where they act: replication and consensus (AS.DS), failover (AS.OP), crash recovery from the log (AS.TC), checkpointing of running computations (IP.PM), and retries in pipelines (IP.PO).',
      explanation:
        'NIST defines fault tolerance as the ability of a system to continue to run when a component of the system fails. In a distributed data system, components fail routinely, so the design question is which failures must be survived and at what cost. Raft, for example, keeps a cluster fully available as long as a majority of its servers work, so five servers tolerate the failure of any two. Hellerstein, Stonebraker, and Hamilton describe three answers when a node of a shared-nothing database fails: stop every node, keep running on the surviving nodes and skip the missing data, or keep redundant copies so that the work moves elsewhere.',
      use: 'State the failure model first: which components can fail, how many at once, and whether they stop cleanly. Then choose the redundancy that covers it, and test it by causing the failure on purpose.',
      example:
        'A three-node metadata store keeps a copy of every write on at least two nodes before it confirms the write. When one node loses power, the other two keep serving reads and writes; a second failure would stop writes until a node returns.',
      watchOut:
        'Fact: Hellerstein, Stonebraker, and Hamilton note that answering with the data on surviving nodes only gives best-effort results without well-defined semantics. Fact: NIST notes that non-relational systems built for fault tolerance replicate data to additional nodes, and a program that reads a replica not yet updated can get inconsistent results. Fact: Raft assumes servers fail by stopping, not by misbehaving. Inference: fault tolerance is always relative to a failure model; a claim without one says little.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-sp-1500-1r2-2019', 'Definition; replication to further nodes and inconsistent reads', '§2', 'defines'],
        ['ongaro-ousterhout-2014', 'Availability while a majority of servers work; fail-stop assumption', '§2'],
        ['hellerstein-2007', 'Three approaches to node failure in shared-nothing systems', '§3.2'],
      ],
    },

    // AS.AA Architecture patterns
    {
      id: 'data-warehouse',
      title: 'data warehouse',
      type: 'design',
      aliases: [{ term: 'DW', type: 'abbreviation' }],
      definition: 'A collection of integrated, historical, non-volatile data, kept separate from the operational databases and loaded from them periodically, that is used primarily for analysis and decision making.',
      scopeNote:
        'Covers the arrangement. The kind of database system that serves analytical workloads is an analytical database (AS.DT). The schemas inside a warehouse, such as dimensional models, are DM.AM; OLAP cubes are AB.RB.',
      explanation:
        'Chaudhuri and Dayal quote Inmon: a subject-oriented, integrated, time-varying, non-volatile collection of data used primarily in organisational decision making. Hellerstein, Stonebraker, and Hamilton describe warehouses as large historical databases for decision support, loaded with new data periodically. The data are copied out of the operational systems for three reasons they give: long analytical queries would spoil transaction response times, warehouses deal with history while operational systems deal with now, and the schema wanted for history differs from the one for current data, so data are transformed on the way in. Warehouses also need their own query techniques, such as bitmap indexes, fast bulk load, and materialised views.',
      use: 'Reach for it when several operational sources must be analysed together, over time, under one consistent set of definitions. Decide early whether to build one enterprise warehouse or start with data marts, and who owns the shared definitions.',
      example:
        'A retailer copies each night’s sales, stock, and returns from its shop systems into a warehouse that keeps two years of history. Buyers query it to see which products sell in which stores, without touching the systems that run the tills.',
      watchOut:
        'Fact: Chaudhuri and Dayal note that an integrated enterprise warehouse needs extensive business modelling and may take years. Opinion (Fowler): many warehouse initiatives stalled on schema problems, because a single unified data model is impractical for all but the smallest organisations. Inference: a warehouse is often confused with an analytical database: the warehouse is the arrangement of integrated historical data, while the analytical database is the kind of system that runs the queries, and a warehouse can be built on several such systems.',
      authority: 'established',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['store', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['chaudhuri-dayal-1997', 'Definition quoting Inmon; separate from operational databases; OLAP versus OLTP; enterprise warehouse versus data marts', 'Abstract; §1', 'defines'],
        ['hellerstein-2007', 'Large historical databases for decision support loaded periodically; reasons for separation; specialised query support', '§4.6', 'defines'],
        ['fowler-datalake-2015', 'Schema problems of warehouse initiatives', 'body'],
      ],
    },
    {
      id: 'data-lake',
      title: 'data lake',
      type: 'design',
      aliases: [],
      definition: 'A store that holds large collections of data sets in the formats their sources provide, without a schema imposed when the data are written, so that consumers can interpret them later for their own analyses.',
      scopeNote:
        'Covers the arrangement. Applying a schema when data are read (schema-on-read) is DM.SE. Finding and describing the data sets in a lake is MS.CD. A lake that adds warehouse features such as transactions over open files is a lakehouse, not yet admitted.',
      explanation:
        'Fowler describes the idea as a single store for all the raw data anyone in an organisation might need to analyse, kept in whatever form the source provides, with no assumption about schema: each consumer makes sense of the data for their own purpose. Nargesian and colleagues define a lake as a massive collection of data sets that may sit in different storage systems, vary in format, lack useful metadata, and change autonomously over time; lakes decouple the producers of data from its consumers. Armbrust and colleagues describe lakes as low-cost storage with a file interface holding data in generic, usually open file formats, a schema-on-read architecture.',
      use: 'Reach for it when many kinds of data must be kept cheaply before anyone knows every use, for example for data science or machine learning. Pair it from the start with a catalogue, ownership, and quality checks, or the data will be hard to find and trust.',
      example:
        'A hospital group lands device logs, scanned forms, and nightly database extracts in one object store, each in its source format. A research team later reads a year of device logs to train a model, while a finance team reads only the extracts.',
      watchOut:
        'Fact: the defining sources differ on the genus (S2): Nargesian and colleagues define a collection of data sets, Armbrust and colleagues a kind of storage system. Fact: Fowler records the criticism that a lake becomes a dumping ground of varying quality, a data swamp; in his opinion it is valid and irrelevant, since analysts expect to handle quality. Fact: Nargesian and colleagues note that data sets in a lake may lack useful metadata, which makes discovery a central problem. Inference: a lake moves the cost of understanding data from the writer to every reader. Fowler contrasts the lake with the warehouse: the lake stores raw data, the warehouse integrated, cleaned data.',
      authority: 'emerging',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'store'],
      reviewed: '2026-11-25',
      sources: [
        ['nargesian-2019', 'Definition as a massive collection of data sets with four properties; decoupling producers from consumers; metadata and discovery problems', '§1', 'defines'],
        ['armbrust-2021', 'Lakes as low-cost storage with a file API in open formats; a schema-on-read architecture', '§1'],
        ['fowler-datalake-2015', 'A single store for raw data in source form; no schema assumption; data swamp criticism; contrast with the warehouse', 'body', 'defines'],
      ],
    },
    {
      id: 'data-mart',
      title: 'data mart',
      type: 'design',
      aliases: [],
      definition: 'A store of analytical data focused on the subjects of one department or business area, rather than on the whole organisation.',
      scopeNote: 'A data mart serves one department; a data warehouse integrates across departments. The dimensional schemas marts are often built with are DM.AM.',
      explanation:
        'Chaudhuri and Dayal describe data marts as departmental subsets focused on selected subjects, such as a marketing mart holding customer, product, and sales data. Some organisations settle for marts instead of an enterprise warehouse, because marts roll out faster and need no enterprise-wide agreement; others run several departmental marts alongside a main warehouse. Fowler gives the usual distinction: a mart is for a single department, while a warehouse integrates across all departments.',
      use: 'Use a mart when one department needs a focused, fast-to-build analytical store. Agree up front which shared definitions it reuses, so that later marts and any warehouse can be joined without reconciling each one by hand.',
      example:
        'A marketing team builds a mart with three subjects, customers, campaigns, and responses, refreshed each morning. It answers campaign questions in seconds, but finance cannot reuse it because its customer records differ from the billing view.',
      watchOut:
        'Fact: Chaudhuri and Dayal warn that marts may lead to complex integration problems in the long run if a complete business model is not developed. Fact: Fowler notes that opinions differ on whether a warehouse should be the union of all marts or a mart should be a logical subset (a view) of the warehouse. Inference: independent marts built with different definitions are a common cause of reports that disagree.',
      authority: 'emerging',
      roles: [
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['store', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['chaudhuri-dayal-1997', 'Departmental subsets focused on selected subjects; faster roll out; long-run integration problems; marts alongside the warehouse', '§1; §2', 'defines'],
        ['fowler-datalake-2015', 'A mart is for a single department; opinions differ on marts and the warehouse', 'note 1', 'defines'],
      ],
    },
    {
      id: 'data-federation',
      title: 'data federation',
      type: 'design',
      aliases: [{ term: 'federated database system', type: 'synonym' }],
      definition: 'An arrangement in which a meta-database management system transparently maps several autonomous database systems into a single logical database that can be queried while the data stay in their sources.',
      scopeNote:
        'Each source in a federation stays autonomous. One database whose data a single management system spreads over several nodes is a distributed database (AS.DS). Combining data by copying and transforming it into one store is IP.TR.',
      explanation:
        'NIST defines a federated database system as a type of meta-database management system that transparently maps multiple autonomous database systems into a single cohesive database. Queries go to the federation layer, which translates them for each source, runs the parts where the data live, and combines the results. NIST distinguishes this from the distribution of one data set across nodes, which is how NoSQL systems scale: a federation processes data sets that reside in separate, autonomous systems.',
      use: 'Reach for it when data must be combined across systems that cannot or should not be copied, for example for a quick integration or where data must stay at the source. Check that the sources can answer the pushed-down parts of queries fast enough, and that the combined view has an owner.',
      example:
        'An insurer’s claims database and a separate policy database stay where they are. A federation layer presents both as one schema, so an analyst can join claims to policies in one query while each system keeps its own administration.',
      watchOut:
        'Fact: Cattell notes that the NoSQL and new SQL data stores he surveys have no federated database concept: each database is an island. Inference: a federated query is only as fast and as available as its slowest source, and heavy analytical queries can load operational sources. Inference: vendors often sell this arrangement as data virtualisation; the sources read here do not settle whether that label means exactly the same thing. Inference: federation is often confused with a distributed database, which NIST distinguishes from it: a federation joins separate autonomous databases, while a distributed database is one database spread over nodes by one system.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'database-administrator', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-sp-1500-1r2-2019', 'Definition of a federated database system; distinct from distributing one data set across nodes', '§2', 'defines'],
        ['cattell-2010', 'No federated database concept in the data stores surveyed', '§1'],
      ],
    },

    // AS.DT Data system categories
    {
      id: 'transactional-database',
      title: 'transactional database',
      type: 'design',
      aliases: [
        { term: 'OLTP database', type: 'abbreviation' },
        { term: 'operational database', type: 'synonym' },
      ],
      definition: 'A database management system designed for online transaction processing: many short, atomic, isolated transactions that each read or update a few records, usually located by primary key.',
      scopeNote: 'Covers the system category for the transactional workload. The analytical workload is served by an analytical database; an operational data store, which integrates operational data from several systems, is an AS.AA arrangement.',
      explanation:
        'Chaudhuri and Dayal describe online transaction processing as automating clerical tasks such as order entry and banking: structured, repetitive, short, atomic, isolated transactions that need detailed, up-to-date data and touch tens of records by primary key. Consistency and recoverability are critical, and transaction throughput is the key performance measure. Stonebraker and colleagues explain why such systems store whole rows together: one disk write pushes all fields of a record to disk, which makes them write-optimised and especially effective for these workloads. Hellerstein, Stonebraker, and Hamilton add that response time is crucial, since people and customers wait on each transaction.',
      use: 'Choose it for systems that record and change the state of the business, such as orders, payments, and bookings. Keep heavy analysis off it: copy the data to an analytical database or warehouse instead.',
      example:
        'A ticketing site records each seat sale as one transaction that checks the seat is free, marks it sold, and charges the card, in a few milliseconds, thousands of times a minute.',
      watchOut:
        'Fact: Chaudhuri and Dayal note that running complex analytical queries against operational databases gives unacceptable performance, and that operational databases hold only current data, not the history analysis needs. Fact: Hellerstein, Stonebraker, and Hamilton note that warehouses were put on separate hardware so that long business intelligence queries would not spoil transaction response times. Inference: the category describes a workload, not a product; the same software can serve either workload, tuned differently.',
      authority: 'established',
      status: 'draft',
      history: 'held: source unread: Silberschatz, Korth and Sudarshan, Database System Concepts, glossary',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'store'],
      reviewed: '2026-11-25',
      sources: [
        ['chaudhuri-dayal-1997', 'OLTP applications, their transactions, and their requirements; operational databases; analytical queries against them', '§1'],
        ['stonebraker-2005', 'Row stores as write-optimised systems effective for OLTP-style applications', 'Abstract; §1'],
        ['hellerstein-2007', 'OLTP response time; separating warehouses from OLTP systems', '§4.6'],
      ],
    },
    {
      id: 'analytical-database',
      title: 'analytical database',
      type: 'design',
      aliases: [{ term: 'OLAP database', type: 'abbreviation' }],
      definition: 'A database management system optimised for read-mostly, ad hoc queries that scan, join, and aggregate large volumes of historical data for analysis and decision support.',
      scopeNote:
        'Covers the system category for the analytical workload. A data warehouse (AS.AA) is the arrangement of integrated historical data, which may run on one or more such systems. Online analytical processing as an analysis practice, and OLAP cubes, are AB.RB.',
      explanation:
        'Chaudhuri and Dayal describe the decision-support workload: query-intensive, mostly ad hoc, complex queries that access millions of records with many scans, joins, and aggregates over historical, summarised, and consolidated data. Stonebraker and colleagues call systems for this workload read-optimised, in contrast to write-optimised transactional systems, and argue for storing data by column. Abadi and colleagues tie the column-store revival to analytic queries that scan and aggregate large parts of a few columns. Such systems trade fast single-record updates for fast large reads.',
      use: 'Choose it when the main work is reading and summarising large volumes of data rather than changing individual records. Load it in batches or micro-batches, and design tables around the columns that queries filter and group by.',
      example:
        'A subscription business keeps five years of billing events in an analytical database. A query that sums revenue by month and region reads two columns of 800 million rows in a few seconds, which would take minutes on the transactional system.',
      watchOut:
        'Fact: Stonebraker and colleagues note that row stores with B-tree indexes suit write-optimised work but do not perform well in a read-optimised world; their design pairs a read-optimised store with a small writeable store to absorb updates. Inference: an analytical database is often confused with a data warehouse: the database is the kind of system, the warehouse is the arrangement of integrated, historical data that it may hold. Inference: frequent single-row updates are slow in many analytical systems, so a design that mixes both workloads needs care.',
      authority: 'established',
      status: 'draft',
      history: 'held: source unread: Silberschatz, Korth and Sudarshan, Database System Concepts, glossary',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
      ],
      lifecycle: ['store', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['chaudhuri-dayal-1997', 'The decision-support workload: ad hoc complex queries over historical, consolidated data', '§1'],
        ['stonebraker-2005', 'Read-optimised versus write-optimised systems; column storage for read-optimised systems', 'Abstract; §1'],
        ['abadi-2013', 'Column-stores and analytic queries that scan and aggregate a few columns', 'Abstract; §1'],
      ],
    },
    {
      id: 'nosql-database',
      title: 'NoSQL database',
      type: 'design',
      aliases: [
        { term: 'NoSQL', type: 'synonym' },
        { term: 'non-relational database', type: 'synonym' },
        { term: 'not only SQL', type: 'synonym' },
      ],
      definition: 'A database management system whose logical data models do not follow relational algebra for storing and manipulating data, and which typically distributes its data over many nodes.',
      scopeNote:
        'Covers the system category. The data models these systems implement (key-value, document, wide-column, graph) are DM.NR. Kinds with their own entry: key-value store.',
      explanation:
        'NIST defines non-relational models, frequently called NoSQL, as logical data models that do not follow relational algebra for the storage and manipulation of data, and names the distribution of a data set across many nodes as the fundamental characteristic of NoSQL systems. Cattell lists six features: horizontal scaling of simple operations over many servers, replication and partitioning, a simple call-level interface instead of SQL, a weaker concurrency model than ACID transactions, efficient use of distributed indexes and memory, and records to which new attributes can be added dynamically. He groups the systems as key-value stores, document stores, and extensible record (wide-column) stores. Some authors contrast their BASE guarantees (basically available, soft state, eventually consistent) with ACID.',
      use: 'Treat the label as a starting point, not a choice. Pick a system by its data model, its consistency and transaction guarantees, and how it partitions data, and check those against the access patterns of the application.',
      example:
        'A game studio stores player profiles in a document database spread over 12 nodes. Each profile is read and written whole by player identifier, so the system needs no joins and scales by adding nodes.',
      watchOut:
        'Fact: Cattell notes that the definition of NoSQL is not entirely agreed upon, and that the systems differ in how much of ACID they give up; many call themselves eventually consistent but offer mechanisms for some consistency, such as multi-version concurrency control. Fact: NIST criticises the label because it describes storage in terms of a query language, while SQL extensions are increasingly applied to non-relational stores. Inference: the name says what a system is not; it predicts little about what it guarantees.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-sp-1500-1r2-2019', 'Non-relational models (NoSQL) defined; distribution as the fundamental characteristic; criticism of the label; kinds of store', '§2', 'defines'],
        ['cattell-2010', 'Six key features; not agreed definition; BASE; system groups; weaker concurrency', '§1', 'defines'],
      ],
    },
    {
      id: 'key-value-store',
      title: 'key-value store',
      type: 'design',
      aliases: [
        { term: 'key-value database', type: 'synonym' },
        { term: 'KV store', type: 'abbreviation' },
      ],
      definition: 'A NoSQL database that stores each record as a value retrieved through a programmer-defined key, leaving the structure of the value to the application.',
      scopeNote: 'Covers the system category. The key-value data model is DM.NR. A document store is a variant in which the value can be indexed and searched, not just the key.',
      explanation:
        'NIST describes the key-value structure as a record consisting of a key and a string of data in the value, retrieved through the key, with the database software handling access to the value. Cattell defines key-value stores as systems that store values and an index to find them, based on a programmer-defined key. The interface is small: put a value under a key, get it back, delete it. That simplicity makes the data easy to partition by key and to replicate, which is why these stores range from simple distributed caches to large, highly available stores.',
      use: 'Choose it when the application always knows the key it needs, such as a session identifier, a user identifier, or a cache key, and reads or writes whole values. Design keys so that load spreads evenly across nodes.',
      example:
        'A web application keeps each signed-in user’s session under the key session:<identifier>. Every request reads one value by key in under a millisecond, and expired sessions are simply deleted.',
      watchOut:
        'Fact: NIST notes that while values can be arbitrarily complex, all handling of that complexity must be provided by the application. Fact: NIST describes the document store as a variant in which the value can be indexed and searched, not just the key. Inference: any question that is not a lookup by key, such as all users in one city, needs a separate index or a full scan.',
      authority: 'standard',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-sp-1500-1r2-2019', 'Key-value structure: a key and data in the value, retrieved through the key; the document store as a variant', '§4.2.2 (record of a key and a value, retrieved through the key)', 'defines'],
        ['cattell-2010', 'Key-value stores store values and an index to find them by a programmer-defined key', '§1', 'defines'],
        ['nist-sp-1500-6r2-2019', 'Complexity in values handled by the application', '§4.2.3.2.3.2'],
      ],
    },

    // AS.SE Storage engines and formats
    {
      id: 'index-data-structure',
      title: 'index (data structure)',
      type: 'design',
      aliases: [],
      definition: 'A data structure, kept with or apart from the stored data, that speeds retrieval by directing a search to the small part of the data that holds the wanted items.',
      scopeNote:
        'Covers the storage structure. Assigning vocabulary terms to content is subject indexing (MS.CM); grouping records before matching them, sometimes called indexing, is blocking (DQ.CR). Kinds with their own entry: B-tree and log-structured merge-tree.',
      explanation:
        'Comer compares an index to the labels on the drawers and folders of a filing cabinet: it speeds retrieval by directing the searcher to the small part of the file containing the desired item. An index may be integrated with the file or kept separate, and is usually itself a file, so a large index can have an index of its own. In System R, Selinger and colleagues describe indexes stored on separate pages from the rows, implemented as B-trees whose leaves hold keys and row identifiers; the optimiser uses an index when a query predicate matches its key. Database systems implement several kinds: B+-trees, hash indexes for equality lookups, multi-dimensional indexes such as R-trees, and bitmap indexes for read-mostly warehouses.',
      use: 'Index the columns that selective filters, joins, and sorts use, and check that queries actually use the index. Drop indexes nothing uses, since each one slows writes.',
      example:
        'A table of 50 million parcels is searched by tracking number. Without an index every search reads the whole table; with an index on tracking number a search reads a handful of pages.',
      watchOut:
        'Fact: O’Neil and colleagues show that maintaining a B-tree index on a fast-growing table can double the I/O cost of each transaction. Fact: Stonebraker and colleagues note that B-tree indexes suit write-optimised work but perform poorly in read-optimised warehouses. Inference: every index is paid for on every write and in storage, and the optimiser may ignore an index on a column with few distinct values. The word is a homonym: subject indexing (MS.CM) and blocking in record matching (DQ.CR) are different ideas.',
      authority: 'established',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-11-25',
      sources: [
        ['comer-1979', 'An index speeds retrieval by directing the searcher to the small part of the file; integrated or separate; usually a file', 'Introduction', 'defines'],
        ['selinger-1979', 'Indexes on separate pages, implemented as B-trees with key and tuple identifiers; matching predicates', '§3, §4'],
        ['hellerstein-2007', 'Kinds of index: B+-tree, hash, R-tree, bitmap', '§4.5, §4.6.1'],
        ['nist-sp-1500-6r2-2019', 'Indexing so data elements are located without scanning the whole data set', '§4.2.3.2.3'],
        ['oneil-1996', 'B-tree maintenance cost at high insert rates', 'Abstract'],
        ['croft-2015', 'Defines an index as a data structure that improves the speed of search', '§1.3 Search Engines, p. 6 of the authors\' edition', 'defines'],
      ],
    },
    {
      id: 'b-tree',
      title: 'B-tree',
      type: 'design',
      aliases: [],
      definition: 'An index that holds keys in a balanced tree of multi-key nodes and restores the balance on every insertion and deletion, so that all leaves stay at the same depth and a lookup visits few nodes.',
      scopeNote: 'The B+-tree, which major database systems implement, is a variant and a section of this entry. The log-structured merge-tree is the main alternative for write-heavy data.',
      explanation:
        'Comer calls the B-tree, de facto, the standard organisation for indexes in a database system. In a B-tree of order d, each node holds between d and 2d keys and one more pointer than keys, so each node is at least half full. The insertion and deletion methods always leave the tree balanced, with every leaf at the same depth, so the longest path in a tree of n keys has about log to base d of n nodes. Because a node fills one disk page, a lookup in millions of keys reads only a few pages. Hellerstein, Stonebraker, and Hamilton note that all major commercial systems implement B+-tree indexes.',
      use: 'It is the default index in most relational systems; reach for something else only for a reason. It suits mixed reads and writes, point lookups, and range scans in key order.',
      example:
        'A B-tree of order 100 over 10 million customer numbers is four levels deep. Finding one customer reads four pages, and listing all customers between two numbers reads the path down and then the leaves in order.',
      watchOut:
        'Fact: O’Neil and colleagues note that standard disk-based structures such as the B-tree effectively double the I/O cost of a transaction that must maintain an index on a table with a very high insert rate, which motivates the log-structured merge-tree. Fact: Comer notes that the origin of the name has never been explained by its authors. Inference: random inserts into a B-tree touch pages all over the disk, so ever-increasing keys and bulk loads in key order are cheaper.',
      authority: 'emerging',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-11-25',
      sources: [
        ['comer-1979', 'The B-tree as the standard index organisation; nodes of order d; balance on insertion and deletion; path length; name origin', 'Abstract; Introduction; §1', 'defines'],
        ['hellerstein-2007', 'All major commercial systems implement B+-tree indexes', '§4.5'],
        ['oneil-1996', 'B-tree I/O cost at high insert rates', 'Abstract'],
        ['bayer-mccreight-1970', 'Defines B-trees: all root-to-leaf paths have equal length, each non-root inner node has at least k+1 and at most 2k+1 sons, kept so by insertion and deletion', '§2 Def. 2.1; §3', 'defines'],
      ],
    },
    {
      id: 'log-structured-merge-tree',
      title: 'log-structured merge-tree',
      type: 'design',
      aliases: [{ term: 'LSM-tree', type: 'abbreviation' }],
      definition: 'An index structure that collects inserted and deleted entries in a sorted component in memory and merges them in batches into larger sorted components on disk, so that a high rate of inserts costs little disk I/O.',
      scopeNote:
        'Covers the on-disk layout. Its parts (the memory component, often called a memtable; sorted files, often called SSTables; compaction) are sections. The commit log that makes writes durable is write-ahead logging (AS.TC); an event log used as a channel for data is IP.IC.',
      explanation:
        'O’Neil and colleagues designed the LSM-tree for files with a high rate of inserts and deletes over a long period. New entries go into a memory-resident tree at no I/O cost; when it nears its size limit, a rolling merge moves contiguous runs of entries into a tree on disk, written in large sequential blocks. Bigtable, as Chang and colleagues describe, applies the same idea: recent updates sit in a sorted buffer in memory (the memtable), older ones in immutable sorted files (SSTables). A full memtable is written out as a new file (a minor compaction), and files are periodically merged (merging and major compactions) so reads do not have to consult too many files.',
      use: 'Choose it for write-heavy data such as event histories, metrics, and logs, where inserts far outnumber reads of old values. Watch read cost and compaction load, and tune them with Bloom filters and compaction settings.',
      example:
        'A metrics store receives 200,000 readings a second. Each reading goes into memory and the commit log; every few seconds the sorted memory buffer is written out as one sequential file, so the disk sees large writes instead of 200,000 random ones.',
      watchOut:
        'Fact: Chang and colleagues note that a read must merge the memtable and every SSTable of a tablet, and use Bloom filters to avoid disk reads of SSTables that cannot hold the row. Fact: compactions rewrite data in the background, and files from minor compactions keep deletion entries until a major compaction removes them. Inference: the structure trades read cost and background work for cheap writes, the reverse of the B-tree’s trade. Inference: the word log here means sequential writing, not the recovery log or an event log.',
      authority: 'established',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-11-25',
      sources: [
        ['oneil-1996', 'Definition: a disk-based structure for low-cost indexing under high insert rates; memory and disk components; rolling merge', 'Abstract; §2', 'defines'],
        ['chang-2006', 'Memtable, SSTables, minor, merging, and major compactions; Bloom filters to reduce disk reads', '§5.3; §5.4'],
        ['luo-carey-2020', 'Describes an LSM-tree as appending writes to a memory component and merging disk components over time; each component may use any index structure', '§2.2.1 Basic Structure', 'defines'],
      ],
    },
    {
      id: 'column-oriented-storage',
      title: 'column-oriented storage',
      type: 'design',
      aliases: [
        { term: 'column-store', type: 'synonym' },
        { term: 'columnar storage', type: 'synonym' },
      ],
      definition: 'A physical layout in which the values of each column of a table are stored together, in a separate file or region, rather than storing each row’s values together.',
      scopeNote:
        'Covers the on-disk layout. A wide-column store, which partitions extensible records across nodes, is a different idea despite the name (its data model is DM.NR). Splitting a table by columns, vertical partitioning, is a section here. Columnar file formats used for exchange are DM.SE.',
      explanation:
        'Abadi and colleagues define column-stores as systems where each attribute of a table is stored in a separate file or region on storage, so a query reads only the columns it needs. Hellerstein, Stonebraker, and Hamilton note that this is especially efficient for wide tables whose queries touch few columns, and that it enables simple, effective compression because all values in a column share a type. Stonebraker and colleagues contrast it with row storage, where one disk write saves a whole record: row stores are write-optimised, column stores read-optimised.',
      use: 'Choose it for analytical workloads that scan many rows but few columns. Load data in batches, sort or cluster by common filter columns so compression and skipping work well, and avoid frequent single-row updates.',
      example:
        'A table of web visits has 60 columns, but most queries sum page views by date. With column storage, such a query reads two columns, a thirtieth of the data, and the date column compresses to a small fraction of its size because it holds long runs of the same value.',
      watchOut:
        'Fact: Hellerstein, Stonebraker, and Hamilton note that row positions must stay consistent across all stored columns, or extra mechanisms are needed to join columns up, which is a big problem for OLTP but not for append-mostly warehouses. Fact: Stonebraker and colleagues pair a read-optimised column store with a small writeable store and a tuple mover to absorb updates. Fact: NIST SP 1500-6r2 groups BigTable-style wide-column stores with columnar storage, a looser use than Abadi’s. Inference: the shared word column causes the confusion with wide-column stores; check whether a system lays data out by column on disk.',
      authority: 'established',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-11-25',
      sources: [
        ['abadi-2013', 'Definition: each attribute stored in a separate file or region; reading only needed columns', 'Abstract; §1', 'defines'],
        ['hellerstein-2007', 'Efficiency for wide tables and few columns; compression; row position consistency problem', '§4.6.6'],
        ['stonebraker-2005', 'Row versus column storage; write-optimised versus read-optimised; writeable store and tuple mover (shares authors with abadi-2013)', 'Abstract; §1'],
        ['nist-sp-1500-6r2-2019', 'BigTable-style stores grouped under columnar storage', '§4.2.3.2.3.3'],
        ['copeland-khoshafian-1985', 'Describes the decomposed storage model, a transposed layout that stores each attribute separately as a binary relation of surrogate and value, in contrast to the row-wise layout', '§1 Introduction', 'defines'],
      ],
    },

    // AS.TC Transactions, consistency, and recovery
    {
      id: 'transaction',
      title: 'transaction',
      type: 'concept',
      aliases: [{ term: 'database transaction', type: 'synonym' }],
      definition: 'A unit of work that groups a set of reads and writes on a database so that, together, they move it from one consistent state to another and either take effect completely or not at all.',
      scopeNote: 'Covers the database sense. A business transaction, such as a sale, is a real-world event that data record. The guarantees a transaction gives are summarised as ACID; how far concurrent transactions are shielded from each other is set by the isolation level.',
      explanation:
        'Berenson and colleagues define a transaction as grouping a set of actions that transform the database from one consistent state to another. Gray describes it as a transformation of state with the properties of atomicity (all or nothing), durability (effects survive failures), and consistency (a correct transformation), and traces the idea to contract law. Haerder and Reuter frame it as everything between begin and commit, executed indivisibly: either all actions are reflected in the database or nothing has happened. A transaction ends in one of three ways: it commits, the program aborts it, or the system aborts it, for example after a deadlock or a crash.',
      use: 'Put every set of changes that must succeed or fail together into one transaction, and keep it short. Decide what the application does when the database aborts a transaction, since retries are normal under concurrency.',
      example:
        'Moving 100 euros between two accounts debits one and credits the other. In one transaction, a crash between the two writes leaves neither applied, so no money is lost or created.',
      watchOut:
        'Fact: Gray names limits that need further study: composing transactions from subtransactions and handling transactions that last days or months. Fact: Hellerstein, Stonebraker, and Hamilton note that the ACID terms were never formally defined. Inference: a business process that spans several transactions, or several systems, loses all-or-nothing unless it is designed for it. Inference: long transactions hold resources and raise conflicts for everyone else.',
      authority: 'established',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-11-25',
      sources: [
        ['berenson-1995', 'A transaction groups actions that transform the database from one consistent state to another', '§2.1', 'defines'],
        ['gray-1981', 'A transformation of state with atomicity, durability, and consistency; origin in contract law; open problems', 'Abstract', 'defines'],
        ['haerder-reuter-1983', 'Indivisible execution between begin and commit; three outcomes', '§1.1', 'defines'],
      ],
    },
    {
      id: 'acid',
      title: 'ACID',
      type: 'concept',
      aliases: [
        { term: 'ACID properties', type: 'synonym' },
        { term: 'atomicity, consistency, isolation, and durability', type: 'synonym' },
      ],
      definition: 'A set of four guarantees for database transactions: all or nothing, preservation of the database’s integrity rules, invisibility of uncommitted work to concurrent transactions, and survival of committed results across later failures.',
      scopeNote:
        'Consistency in ACID means a committed transaction leaves the database within its integrity rules. It differs from consistency (data quality), the absence of contradiction in data (DQ.DM), and from consistency models such as eventual consistency, which govern what replicas return. Durability here is the transactional sense; the SRE sense, the likelihood that data are retained over a long period, is an operations concern.',
      explanation:
        'Haerder and Reuter coined the mnemonic. Atomicity: a transaction is all or nothing, and the user knows which state it is in. Consistency: a transaction that commits preserves the consistency of the database. Isolation: events within a transaction are hidden from concurrent transactions. Durability: once committed, results survive any later malfunction. Hellerstein, Stonebraker, and Hamilton describe how systems deliver them: isolation through locking, durability through logging and recovery, atomicity through both, and consistency through runtime checks of integrity constraints that abort a violating transaction.',
      use: 'Use it as a checklist when choosing or configuring a data store: ask how each of the four is provided, and which are weakened by default. For a non-relational store, ask which it gives up and for which operations.',
      example:
        'A booking system confirms a hotel room. Atomicity means the booking and the payment record are written together; isolation means two guests cannot both see the room as free and book it; durability means the confirmed booking survives a power cut a second later.',
      watchOut:
        'Fact: Hellerstein, Stonebraker, and Hamilton stress that the terms were not formally defined and are not axioms that together guarantee transactional consistency. Fact: Cattell notes that the NoSQL systems he surveys generally do not provide ACID properties, and that some authors propose BASE (basically available, soft state, eventually consistent) as a contrast. Inference: a claim of ACID support says nothing about the isolation level in use, which is often weaker than serialisable. Inference: the C is the one the application defines, through its constraints.',
      authority: 'established',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-11-25',
      sources: [
        ['haerder-reuter-1983', 'The four properties and the ACID acronym', '§1.1', 'defines'],
        ['hellerstein-2007', 'Each guarantee and how systems implement it; not formally defined', '§6.1', 'defines'],
        ['cattell-2010', 'NoSQL systems generally do not provide ACID; BASE', '§1'],
        ['beyer-2016', 'Durability as the likelihood that data will be retained over a long period', 'ch. 4, Indicators'],
      ],
    },
    {
      id: 'isolation-level',
      title: 'isolation level',
      type: 'concept',
      aliases: [{ term: 'transaction isolation level', type: 'synonym' }],
      definition: 'A named degree of protection between concurrent database transactions, characterised by the concurrency phenomena, such as dirty reads, that a transaction at that degree is forbidden to experience.',
      scopeNote: 'Covers the guarantee chosen per transaction. The mechanisms that provide it, such as locking and multi-version concurrency control, are sections here until admitted. Snapshot isolation is a section.',
      explanation:
        'Berenson and colleagues characterise each ANSI SQL isolation level by the phenomena it forbids: a dirty read (reading data another transaction has not committed), a non-repeatable or fuzzy read (a re-read returns a changed value), and a phantom (a re-run search returns new rows). The four ANSI levels are READ UNCOMMITTED, READ COMMITTED, REPEATABLE READ, and SERIALIZABLE. Hellerstein, Stonebraker, and Hamilton describe how a locking system implements each one, from reads that take no locks to read locks held to the end of the transaction, and trace the idea to Gray’s degrees of consistency. Berenson and colleagues add the lost update and define snapshot isolation, in which each transaction reads a snapshot of committed data as of its start.',
      use: 'Choose the weakest level whose anomalies the application can tolerate, write the choice down, and test the cases that matter under concurrency. Check what your database actually provides at each named level.',
      example:
        'Two clerks read the same stock count of 5 and each sells 3 at READ COMMITTED. Both updates succeed and the count ends at 2 instead of failing the second sale: a lost update that a stricter level, or an explicit lock, would prevent.',
      watchOut:
        'Fact: Berenson and colleagues show that the ANSI phenomena are ambiguous and fail to characterise several popular levels, and that SERIALIZABLE must provide fully serialisable execution, which the phenomena table alone does not express. Fact: they show that snapshot isolation avoids the ANSI phenomena but is not serialisable; it lies between READ COMMITTED and REPEATABLE READ. Fact: Hellerstein, Stonebraker, and Hamilton note that multi-version systems often give up full serialisability. Inference: the same level name can behave differently in different products.',
      authority: 'standard',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-11-25',
      sources: [
        ['berenson-1995', 'Levels characterised by forbidden phenomena; ANSI levels; ambiguity; lost update; snapshot isolation', '§1; §2.2', 'defines'],
        ['hellerstein-2007', 'ANSI isolation levels and their locking implementations; degrees of consistency; MVCC and serialisability', '§6.3.1'],
        ['iso-iec-9075-1992', 'The isolation level of an SQL-transaction defines the degree to which its operations are affected by, and can affect, concurrent SQL-transactions, and specifies which phenomena (dirty read, non-repeatable read, phantom) can occur', '§4.28 SQL-transactions', 'defines'],
      ],
    },
    {
      id: 'write-ahead-logging',
      title: 'write-ahead logging',
      type: 'technique',
      aliases: [{ term: 'WAL', type: 'abbreviation' }],
      definition: 'A recovery protocol in which every change is recorded in a log on stable storage before the changed data replace their previous version on disk, and a transaction’s commit record reaches the log before the commit is confirmed.',
      scopeNote:
        'Covers the recovery protocol. A log-structured merge-tree (AS.SE) is a storage layout; an event log (IP.IC) is a channel data arrive through; log-based replication (AS.DS) ships this log to other nodes.',
      explanation:
        'Hellerstein, Stonebraker, and Hamilton give the protocol as three rules: each change to a page generates a log record that is flushed before the page is; log records are flushed in order; and a commit record is flushed before the commit returns. The first rule lets the system undo the effects of transactions that did not commit; the others let it redo committed changes lost from memory in a crash, which together provide atomicity and durability. Mohan and colleagues, whose ARIES method is the canonical reference, state the core rule: log records for changes must be on stable storage before the changed data may overwrite the previous version on non-volatile storage.',
      use: 'Know where the log lives, how fast it can be written, and how long it is kept, because commit latency, recovery time, and replication all depend on it. Keep the log on reliable storage and back it up with the database if you need point-in-time recovery.',
      example:
        'A payment is committed: the database writes the change and a commit record to the log and flushes it, then confirms. The changed data page is still only in memory when the server loses power; on restart the database replays the log and the payment is there.',
      watchOut:
        'Fact: Hellerstein, Stonebraker, and Hamilton describe logging as extremely complex and detail-oriented, with a large gap between textbook and journal descriptions. Fact: Mohan and colleagues contrast it with shadow paging, used in System R, which writes updated pages to a new location instead. Inference: settings that confirm a commit before the log is flushed trade durability for latency, and recent commits can be lost in a crash.',
      authority: 'established',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-11-25',
      sources: [
        ['hellerstein-2007', 'The three WAL rules; undo and redo; log manager duties; complexity', '§6.4', 'defines'],
        ['mohan-1992', 'The WAL protocol; ARIES; shadow paging as the alternative', 'Abstract; §1.1', 'defines'],
      ],
    },
    {
      id: 'eventual-consistency',
      title: 'eventual consistency',
      type: 'concept',
      aliases: [
        { term: 'convergence (replication)', type: 'synonym' },
      ],
      definition: 'A consistency model for replicated data that guarantees only that, if no new updates are made to an item, all replicas eventually agree and every read eventually returns the last updated value.',
      scopeNote:
        'Covers a guarantee about replicas. ACID’s consistency (integrity rules kept by a transaction) and consistency (data quality) in DQ.DM are different concepts. The replication that creates the replicas is AS.DS.',
      explanation:
        'Vogels defines eventual consistency as a specific form of weak consistency: the storage system guarantees that if no new updates are made to an object, eventually all accesses return the last updated value. The period in which readers may see old values is the inconsistency window; without failures its size depends on communication delays, load, and the number of replicas. Bailis and colleagues call the same property convergence and note that it is usually achieved by anti-entropy protocols that periodically update neighbouring servers. Vogels shows how quorum settings decide it: with N replicas, W replicas per write, and R per read, W + R > N gives strong consistency, while W + R ≤ N allows reads to miss the latest write.',
      use: 'Accept it where a short window of stale reads does no harm, such as counters, feeds, or caches, and add session guarantees such as read-your-writes where users must see their own changes. Avoid it where a decision must see the latest value, such as stock that cannot be oversold.',
      example:
        'A user changes their display name. For about a second, some replicas still show the old name to other users; after that every replica returns the new name.',
      watchOut:
        'Fact: Bailis and colleagues show that highly available systems cannot prevent concurrent updates to the same item and cannot guarantee that a read sees a recent write. Fact: Vogels notes that relational systems with asynchronous replication, such as log shipping, are eventually consistent when reads go to a backup. Fact: Cattell notes that many systems calling themselves eventually consistent offer some stronger mechanisms. Inference: the guarantee says nothing about which of two conflicting writes wins; the system’s conflict rule, such as last writer wins, decides.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['store', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['vogels-2009', 'Definition; weak and strong consistency; inconsistency window; N, W, R; session and monotonic guarantees; asynchronous replication', 'Client-side Consistency (definition under \'Eventual consistency\')', 'defines'],
        ['bailis-2013', 'Convergence as eventual consistency; anti-entropy; limits of highly available systems', 'Convergence (§5)', 'after:vogels-2009'],
        ['cattell-2010', 'Eventually consistent NoSQL systems with additional mechanisms', '§1'],
        ['nist-sp-1500-6r2-2019', 'Defines (t-)eventual consistency: barring any updates to a piece of data, all nodes in the distributed system will eventually return the most recent value', '§4.2.3.2.3.1 Relational Storage Platforms, lines 1439 to 1441', 'defines'],
      ],
    },

    // AS.QP Query languages and processing
    {
      id: 'query-optimisation',
      title: 'query optimisation',
      type: 'technique',
      aliases: [
        { term: 'query optimization', type: 'variant' },
        { term: 'access path selection', type: 'synonym' },
      ],
      definition: 'The process by which a database system chooses an efficient plan for executing a declarative query from the many equivalent plans, usually by estimating the cost of each.',
      scopeNote: 'Covers the system’s automatic choice. A practitioner’s changes to queries, indexes, or settings to make them faster are performance tuning (AS.OP, not yet admitted).',
      explanation:
        'In a language such as SQL, Selinger and colleagues note, requests are stated non-procedurally, without reference to access paths, so the system must choose them: which indexes to use, in which order to join tables, and with which join method. Their System R optimiser estimates the cost of each candidate from selectivity factors and table statistics and keeps the cheapest. Chaudhuri describes the three parts of an optimiser: a space of plans to search, a cost estimation technique, and an enumeration algorithm. Hellerstein, Stonebraker, and Hamilton summarise its job as transforming an internal query representation into an efficient query plan.',
      use: 'When a query is slow, read its plan before rewriting it: check the estimated against the actual row counts, the join order, and the access paths. Keep statistics current, since the optimiser’s choices rest on them.',
      example:
        'A query joins a 10-row table of regions to a 100-million-row table of sales and filters on one region. The optimiser estimates that filtering first leaves 10 million rows and picks an index on region, instead of scanning every sale and joining afterwards.',
      watchOut:
        'Fact: Chaudhuri notes that a single query can have a very large number of possible operator trees, so optimisers search a restricted space; System R, for example, considers only linear sequences of joins. Fact: cost estimation relies on statistics such as the number of pages and of distinct values in a column. Inference: stale or missing statistics are a common cause of sudden slow plans, and a plan that suits today’s data may not suit next year’s.',
      authority: 'established',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['selinger-1979', 'Non-procedural requests; choosing access paths for simple and join queries; cost formulas and selectivity factors', 'Abstract; §4'],
        ['chaudhuri-1998', 'Search space, cost estimation, and enumeration; number of operator trees; System R linear join sequences; statistics', '§2', 'defines'],
        ['hellerstein-2007', 'The optimiser transforms an internal query representation into an efficient plan', '§4.3'],
        ['jarke-koch-1984', 'Query optimization generates alternative access plans for a query, computes the cost of each, and chooses the cheapest', '§1.3 Steps 3 and 4; §5', 'defines'],
      ],
    },
    {
      id: 'query-plan',
      title: 'query plan',
      type: 'design',
      aliases: [
        { term: 'execution plan', type: 'synonym' },
        { term: 'query evaluation plan', type: 'synonym' },
        { term: 'physical operator tree', type: 'synonym' },
      ],
      definition: 'A tree of physical operators, such as scans, joins, and sorts, that specifies how a database system will execute one query, with edges that carry data between the operators.',
      scopeNote: 'Covers the plan for one query. A data flow diagram describes how data move between systems (AS.AP); a dependency graph of pipeline steps is IP.PO.',
      explanation:
        'Hellerstein, Stonebraker, and Hamilton describe a query plan as a dataflow diagram that pipes table data through a graph of query operators. Chaudhuri calls it a physical operator tree: the operators, such as sequential scan, index scan, nested-loop join, sort-merge join, and sort, are the building blocks the execution engine runs, and they need not match relational operators one to one. The optimiser produces the plan and the execution engine runs it.',
      use: 'Read the plan of any slow or important query: look for full scans of large tables, joins in an unexpected order, and steps where estimated and actual rows differ by orders of magnitude. Compare plans before and after a change.',
      example:
        'The plan for a monthly report shows an index scan of orders feeding a hash join with customers, then a sort. The estimate for the index scan is 1,000 rows but the actual is 4 million, which explains why the sort spills to disk.',
      watchOut:
        'Fact: Graefe describes dynamic query evaluation plans that delay some optimisation decisions until run time, so the plan shown before execution may not be the one that runs. Inference: the same query can get a different plan as data and statistics change. Inference: a plan’s costs are the optimiser’s estimates in its own units, not times.',
      authority: 'established',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['hellerstein-2007', 'A query plan as a dataflow diagram through a graph of operators', '§4.3'],
        ['chaudhuri-1998', 'The physical operator tree, or execution plan; physical operators; edges as data flow', '§2', 'defines'],
        ['graefe-1994', 'Dynamic query evaluation plans', 'Abstract'],
        ['jarke-koch-1984', 'An access plan is the sequence of operations that leads from stored relations to the result of a query, chosen as the cheapest', '§5 Access Plans', 'defines'],
      ],
    },
    {
      id: 'materialised-view',
      title: 'materialised view',
      type: 'design',
      aliases: [
        { term: 'materialized view', type: 'variant' },
        { term: 'MV', type: 'abbreviation' },
      ],
      definition: 'A view whose result rows are computed and stored in the database, so that queries read them directly instead of recomputing the view, at the cost of keeping them up to date as the base data change.',
      scopeNote:
        'A plain view is a stored query recomputed on each use; it is a section here. Incremental view maintenance is a section. Incremental builds of transformation outputs run by a pipeline are IP.TR; OLAP cubes are AB.RB.',
      explanation:
        'Gupta and Mumick define a view as a derived relation defined over base relations, normally recomputed every time it is referenced. A view is materialised by storing its rows in the database, where they can be indexed, so access is much faster than recomputing; a materialised view is thus like a cache. When base data change, the view becomes stale and must be maintained, ideally incrementally, by computing only the changes. Hellerstein, Stonebraker, and Hamilton list three aspects: choosing which views to materialise, keeping them fresh, and using them to answer queries that do not name them.',
      use: 'Reach for it when the same expensive join or aggregate is queried often and slightly stale results are acceptable, or when it can be refreshed incrementally. Agree the refresh rule and make the staleness visible to users.',
      example:
        'A dashboard shows daily revenue by product from a 2-billion-row sales table. A materialised view holding one row per day and product is refreshed every 15 minutes, so the dashboard reads thousands of rows instead of billions.',
      watchOut:
        'Fact: Hellerstein, Stonebraker, and Hamilton note that refresh techniques, from updating on every base change to periodic full rebuilds, trade run-time overhead against the freshness of the view, and that using views in ad hoc queries is theoretically hard and supported to varying degrees. Fact: Gupta and Mumick stress that incremental maintenance is only a heuristic; after large changes, recomputing can be cheaper. Inference: a materialised view and an index are alternatives a tuner often weighs: an index helps find rows, a materialised view stores a precomputed result; both slow writes.',
      authority: 'established',
      roles: [
        { role: 'analytics-engineer', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['transform', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['gupta-mumick-1995', 'View as a derived relation; materialisation like a cache; view maintenance; incremental maintenance as a heuristic; applications', '§1', 'defines'],
        ['hellerstein-2007', 'Materialised views as tables over a view expression; three aspects; refresh trade-off', '§4.6.3', 'defines'],
      ],
    },

    // AS.DS Distribution and scale
    {
      id: 'replication',
      title: 'replication',
      type: 'technique',
      aliases: [{ term: 'data replication', type: 'synonym' }],
      definition: 'A process that keeps copies of the same data, called replicas, on several nodes and propagates each update to them, for availability, fault tolerance, or read performance.',
      scopeNote:
        'Covers keeping copies of one database in step. Capturing source changes to move them into other systems is change data capture (IP.IC), though log-based replication reads the same log. A point-in-time copy kept for restore is a backup (AS.OP).',
      explanation:
        'Gray, Helland, O’Neil, and Shasha note that data are replicated at multiple nodes for performance and availability, and classify schemes on two axes. Eager replication updates all replicas inside the same atomic transaction, giving serialisable execution at the cost of slower updates; lazy replication propagates updates after the transaction commits, which is faster but leaves stale replicas. Group (update-anywhere) schemes let any copy be updated; master (primary copy) schemes route updates through one owner. Hellerstein, Stonebraker, and Hamilton describe physical, trigger-based, and log-based replication, the last shipping the database log to a standby that replays it, and use replicas as warm standbys and as a pragmatic form of distributed database.',
      use: 'Decide for each data set how many replicas, where they sit, whether writes wait for them (eager) or not (lazy), and which replica is authoritative. Monitor replication lag, and test promoting a replica.',
      example:
        'A primary database in one data centre ships its log to a replica in another. Reports read from the replica, and if the primary fails, the replica is promoted; with lazy replication, commits made in the last second or so before the failure may be lost.',
      watchOut:
        'Fact: Gray, Helland, O’Neil, and Shasha show that update-anywhere transactional replication is unstable as it scales: ten times the nodes and traffic gives about a thousand times the deadlocks or reconciliations. Fact: lazy schemes can commit conflicting updates that a person or program must later reconcile. Fact: Hellerstein, Stonebraker, and Hamilton note that log-based replication across vendors is hard. Inference: a replica is not a backup: deletions and corruption reach every replica within the lag.',
      authority: 'established',
      status: 'draft',
      history: 'held: source unread: Wiesmann and colleagues 2000 or Kemme and Alonso 2000 (publisher PDFs blocked)',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-11-25',
      sources: [
        ['gray-1996', 'Replication for performance and availability; eager and lazy; group and master; instability at scale; reconciliation', '§1', 'defines'],
        ['hellerstein-2007', 'Physical, trigger-based, and log-based replication; warm standby; distributed functionality', '§7.4'],
        ['vogels-2009', 'Synchronous and asynchronous replication in relational systems', 'Server-side Consistency'],
      ],
    },
    {
      id: 'sharding',
      title: 'sharding',
      type: 'technique',
      aliases: [
        { term: 'horizontal partitioning', type: 'synonym' },
        { term: 'partitioning (data distribution)', type: 'synonym' },
      ],
      definition: 'A process that splits a data set or database across nodes by assigning each record to exactly one part, by a rule such as a hash or a range of a key, so that each node stores and serves only its part.',
      scopeNote:
        'Each part is a shard. Splitting a table by columns, vertical partitioning, is a section of column-oriented storage (AS.SE). A network partition, a communication failure between nodes, is AS.TC. Partitions of a stream are IP.PM.',
      explanation:
        'NIST defines sharding as the splitting of a data set or database across nodes. Hellerstein, Stonebraker, and Hamilton describe the mechanism in shared-nothing systems: each row is assigned to one machine, by hash or range of an attribute, round-robin, or a hybrid, and each machine handles access, locking, and logging for its local data. Queries run in parallel on the shards and exchange rows as needed; the optimiser decides how to re-partition intermediate results. Because each node holds only part of the data, capacity grows by adding nodes.',
      use: 'Choose the shard key from the access pattern: most queries and transactions should touch one shard, and data and load should spread evenly. Plan how shards will be split or moved as data grow.',
      example:
        'A messaging service shards conversations by a hash of the conversation identifier across 16 nodes. Loading one conversation touches one node; a search across all of a user’s conversations must ask every node.',
      watchOut:
        'Fact: Hellerstein, Stonebraker, and Hamilton note that good partitioning is required for good performance and places a significant burden on the administrator and the optimiser, and that transaction completion and deadlock detection across shards need explicit coordination, such as two-phase commit. Fact: Cattell notes that horizontal and vertical partitioning are not related to horizontal and vertical scaling, except that both partitionings help horizontal scaling. Inference: a skewed key, such as a date for time-ordered writes, sends most load to one hot shard.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'core' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-sp-1500-1r2-2019', 'Sharding as the splitting of a data set or database across nodes', '§4.2.3 (Sharding is the splitting of a dataset or database across nodes)', 'defines'],
        ['hellerstein-2007', 'Horizontal data partitioning by hash, range, round-robin, or hybrid; local responsibility; coordination; burden of good partitioning', '§3.2'],
        ['cattell-2010', 'Partitioning is unrelated to horizontal and vertical scaling', '§1.1', 'defines'],
      ],
    },
    {
      id: 'consensus',
      title: 'consensus',
      type: 'technique',
      aliases: [
        { term: 'distributed consensus', type: 'synonym' },
        { term: 'consensus algorithm', type: 'synonym' },
      ],
      definition: 'A distributed procedure by which a group of processes chooses exactly one value from those proposed, so that the group can act as one and keep working when some of its members fail.',
      scopeNote: 'Covers agreement among nodes. Paxos and Raft are named algorithms and sections here; leader election is a section. Atomic commitment of one transaction across participants is two-phase commit (AS.TC, not yet admitted).',
      explanation:
        'Lamport defines the problem: processes propose values, and a consensus algorithm ensures that a single one of them is chosen. Its safety rules are that only a proposed value may be chosen, only one value is chosen, and no process learns a value was chosen unless it was. Ongaro and Ousterhout describe consensus algorithms as letting a collection of machines work as a coherent group that survives the failure of some members. They arise in replicated state machines: each server keeps a log of commands, consensus keeps the logs identical, and each server applies them in order to reach the same state. Choosing by majority works because any two majorities share a member, so a cluster stays available while a majority of servers works.',
      use: 'Use a proven implementation, usually inside a coordination service or a database, rather than writing one. Size the cluster for the failures to survive: three nodes survive one failure, five survive two.',
      example:
        'A five-node cluster stores which node currently leads each shard. When the leader of one shard stops responding, the nodes run an election, a majority agrees on a new leader, and no two nodes ever believe they lead the same shard.',
      watchOut:
        'Fact: Lamport’s algorithm assumes the customary asynchronous, non-Byzantine model: agents may stop and restart but do not lie. Fact: Ongaro and Ousterhout designed Raft because Paxos is exceptionally difficult to understand and needs complex changes for practical systems. Fact: Raft assumes servers fail by stopping. Inference: when a majority is lost, a consensus-based system stops accepting writes rather than risk two conflicting answers.',
      authority: 'established',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'database-administrator', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-11-25',
      sources: [
        ['lamport-2001', 'The consensus problem; safety requirements; majorities; asynchronous, non-Byzantine model', '§2', 'defines'],
        ['ongaro-ousterhout-2014', 'Consensus algorithms keep a group working through failures; replicated state machines and logs; majority availability; Paxos difficulty', 'Abstract; §1; §2; §3; §5.2', 'defines'],
      ],
    },
    {
      id: 'distributed-database',
      title: 'distributed database',
      type: 'design',
      aliases: [],
      definition: 'A database that is physically spread over several nodes but handled by one database management system so that users see a single, logically centralised database.',
      scopeNote:
        'Covers one database spread over nodes. Several autonomous databases mapped into one logical view are a data federation (AS.AA). The mechanisms that spread the data are sharding and replication.',
      explanation:
        'NIST defines a distributed database as one that is physically decentralised and handled by a database management system in a way that provides a logically centralised view to the user. The system decides where each part of the data lives, usually by sharding it, often keeps copies by replication, and runs each query on the nodes that hold the relevant data. Hellerstein, Stonebraker, and Hamilton describe the shared-nothing parallel database, where each node stores only a portion of the data and all nodes run a query in parallel, and note that enterprises also use replication between regional databases as a pragmatic form of distributed database.',
      use: 'Reach for it when one node cannot hold the data or serve the load, or when data must sit near users in several regions, and the application still needs one database. Find out which operations stay local to a node and which need coordination across nodes.',
      example:
        'A payments company runs one logical database over nine nodes in three regions. Each customer’s data live on three nodes, and a query for one customer goes only to those nodes.',
      watchOut:
        'Fact: NIST notes that distributing one data set across nodes is distinct from a federated database, which processes data sets residing in autonomous database systems. Fact: Hellerstein, Stonebraker, and Hamilton note that partial failure must be managed, since a failed node holds part of the data. Fact: NIST notes that reads from replicas not yet updated can return inconsistent results. Inference: a distributed database is often confused with a federation; the test is whether one system manages all the parts.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'core' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-sp-1500-1r2-2019', 'Definition; distinct from a federated database; inconsistent reads from replicas', '§2', 'defines'],
        ['hellerstein-2007', 'Shared-nothing parallel databases; partial failure; replication as pragmatic distribution', '§3.2; §7.4'],
      ],
    },

    // AS.OP Database operations
    {
      id: 'backup',
      title: 'backup',
      type: 'technique',
      aliases: [{ term: 'backup copy', type: 'synonym' }],
      definition: 'A copy of files, data, and programs that is made so that they can be recovered if the originals are lost or damaged.',
      scopeNote:
        'Covers copies kept to restore operations; restoring them is a section. Keeping data long term for future use or to meet retention rules is archiving (GV.RR). A live copy kept in step with the original is a replica (AS.DS). Recovery from the log after a crash is AS.TC.',
      explanation:
        'NIST SP 800-34 defines a backup as a copy of files and programs made to facilitate recovery if necessary, and describes three methods. A full backup captures everything selected; an incremental backup captures what changed since the last backup of any type; a differential backup captures what changed since the last full backup. Incremental backups are faster to take but a restore may need the full backup and every incremental since; differential backups take longer each day but restore from two sets. The guide recommends storing backup media offsite, labelling them, and deciding how often to test them, guided by the recovery objectives.',
      use: 'Set the backup schedule from the recovery point objective and the restore method from the recovery time objective. Keep at least one copy away from the live system, and restore from backups regularly to prove that they work.',
      example:
        'A database takes a full backup every Sunday and a differential backup each night. When a disk fails on Thursday, the team restores Sunday’s full backup and Wednesday night’s differential, losing the changes made since Wednesday night.',
      watchOut:
        'Fact: NIST SP 800-34 asks how often backup media should be tested and how long they are kept, and lists mirrored systems and disc replication among backup strategies for high-impact systems. Inference: a replica copies deletions and corruption within seconds, so it does not replace a point-in-time backup; the two are often confused. Inference: an untested backup is an assumption, not a recovery capability.',
      authority: 'standard',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'information-records-manager', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-sp-800-34r1-2010', 'Definition; full, incremental, and differential backups; offsite storage, labelling, testing; replication among strategies', 'App. G glossary', 'defines'],
      ],
    },
    {
      id: 'recovery-point-objective',
      title: 'recovery point objective',
      type: 'concept',
      aliases: [{ term: 'RPO', type: 'abbreviation' }],
      definition: 'A point in time before a disruption to which a system’s data must be recoverable after an outage, which states how much data loss the business can tolerate.',
      scopeNote: 'The RPO is about data lost; the recovery time objective is about time without service. NIST SP 800-34 sets both in the business impact analysis.',
      explanation:
        'NIST SP 800-34 defines the RPO as the point in time, prior to a disruption or outage, to which mission or business process data can be recovered, given the most recent backup copy, and its glossary as the point in time to which data must be recovered after an outage. Unlike the recovery time objective, it is not part of the maximum tolerable downtime; it is a factor of how much data loss the business process can tolerate during recovery. An RPO of one hour means that at most the last hour of changes may be lost.',
      use: 'Agree the RPO with the business owner for each system, then choose backup frequency, log shipping, or replication that meets it, and test that a restore actually lands within it.',
      example:
        'An online shop sets an RPO of 15 minutes for orders. Nightly backups alone could lose a day of orders, so it also ships the transaction log to another site every five minutes.',
      watchOut:
        'Fact: NIST SP 800-34 ties the RPO to the most recent backup copy. Inference: the RPO is often confused with the recovery time objective; the RPO limits how much data is lost, the RTO how long the service is down, and a design can meet one and miss the other. Inference: replication can shrink the RPO towards zero for hardware failures but not for deletions or corruption, which replicate too.',
      authority: 'standard',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-governance-lead', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-sp-800-34r1-2010', 'Definition; set in the business impact analysis; not part of MTD; tolerance of data loss; glossary definition', '§3.2.1', 'defines'],
      ],
    },
    {
      id: 'recovery-time-objective',
      title: 'recovery time objective',
      type: 'concept',
      aliases: [{ term: 'RTO', type: 'abbreviation' }],
      definition: 'A maximum length of time that a system resource can remain unavailable after a disruption before the impact on other resources and the business processes it supports becomes unacceptable.',
      scopeNote: 'The RTO is about time without service; the recovery point objective is about data lost. The maximum tolerable downtime that bounds the RTO is a section here.',
      explanation:
        'NIST SP 800-34 defines the RTO as the maximum amount of time that a system resource can remain unavailable before there is an unacceptable impact on other system resources, supported business processes, and the maximum tolerable downtime (MTD), the total outage the owner is willing to accept. Because reprocessing data after recovery also takes time, the RTO must normally be shorter than the MTD. Determining the RTO is what lets planners choose technologies that can meet it, from restoring at a cold site to switching to a hot site.',
      use: 'Agree the RTO with the business owner, then measure how long a full restore and restart actually take in a test, including finding staff, getting backups, and checking data. If the measured time exceeds the RTO, change the design or record the gap.',
      example:
        'A clinic booking system has an RTO of 4 hours. A restore test takes 6 hours because the backup must first be fetched from offsite storage, so the clinic adds a standby copy at a second site.',
      watchOut:
        'Fact: the guide’s glossary words the RTO differently, as the overall length of time a system’s components can be in the recovery phase before negatively impacting the mission, so state which wording a plan uses (S2). Fact: when the RTO cannot be met and the MTD is inflexible, the guide calls for a plan of action and milestones. Inference: the RTO is often confused with the recovery point objective; the RTO limits time without service, the RPO data lost.',
      authority: 'standard',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-governance-lead', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-sp-800-34r1-2010', 'Definition; relation to MTD; choice of technologies and alternate sites; glossary wording; plan of action', '§3.2.1', 'defines'],
      ],
    },
    {
      id: 'failover',
      title: 'failover',
      type: 'technique',
      aliases: [],
      definition: 'A capability to switch over automatically, typically without human intervention or warning, to a redundant or standby system when the active system fails or terminates abnormally.',
      scopeNote: 'Covers switching to a standby in service. Keeping the standby in step is replication (AS.DS); choosing a new leader among replicas is a section of consensus (AS.DS).',
      explanation:
        'NIST SP 800-53 defines failover as the capability to switch over automatically, typically without human intervention or warning, to a redundant or standby system upon the failure or abnormal termination of the previously active system. For a database, the standby is usually a replica kept current from the primary’s log; on failure, clients are redirected to it. NIST SP 800-34 describes high availability as building redundancy and failover into a system to maximise uptime, often aiming for 99.999 percent, which is expensive and suits systems that cannot tolerate downtime. Hellerstein, Stonebraker, and Hamilton note that full database failover needs double the machines and licences, and describe finer-grained redundancy as an alternative.',
      use: 'Use it where the recovery time objective is shorter than a restore from backup can meet. Decide how failure is detected, how clients find the new primary, and what happens to writes the standby had not yet received, and rehearse it.',
      example:
        'The primary of a ticketing database stops responding. After 10 seconds without a heartbeat, the cluster promotes the standby and moves the service address to it, and the application reconnects within half a minute.',
      watchOut:
        'Fact: NIST SP 800-34 says that, for high-impact systems, a full-scale functional exercise should include a system failover to the alternate location. Fact: NIST SP 1500-1r2 notes that when a system switches to a replica, data not yet updated there can give inconsistent results. Inference: with asynchronous replication, failover can lose the last commits, so the recovery point objective still applies. Inference: a detector that triggers too eagerly can fail over on a brief network glitch and leave two primaries.',
      authority: 'standard',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-sp-800-53r5-2020', 'Definition of failover', 'App. A Glossary', 'defines'],
        ['nist-sp-800-34r1-2010', 'High availability with redundancy and failover; failover in functional exercises', '§3.5.4; §5.1.6'],
        ['hellerstein-2007', 'Full database failover versus finer-grained redundancy', '§3.2'],
        ['nist-sp-1500-1r2-2019', 'Switching to a replica and inconsistent results', '§4.1.6'],
      ],
    },

    // Top-up to 300 entries (model 1.2; data/pipeline/batch/architecture-systems-topup.json)
    // AS.QP Query processing
    {
      id: 'declarative-query-language',
      title: 'declarative query language',
      type: 'design',
      aliases: [
        { term: 'non-procedural query language', type: 'synonym' },
        { term: 'nonprocedural query language', type: 'variant' },
      ],
      definition: 'A data manipulation language in which a query states the data wanted, without the steps or access paths for retrieving them, so that the database system chooses how to execute it.',
      scopeNote:
        'Covers the kind of language. Named languages, such as SQL, are examples here, not entries (model 1.1). The operations a query combines, such as the join, and the system’s choice of how to run it, query optimisation, have their own entries. Deciding which question to ask of the data is AB.',
      explanation:
        'Selinger and colleagues state the idea for System R: in a high-level query and data manipulation language such as SQL, requests are stated non-procedurally, without reference to access paths, so the system must choose them. Abiteboul, Hull, and Vianu define declarative in the same way: a query is specified in a high-level manner, and an efficient execution does not have to follow its specification exactly. They trace it to Codd’s relational model: the data manipulation languages of network and hierarchical systems focused on navigation through physically stored data, while relational systems offered more declarative languages and hid indexes from users. Hellerstein, Stonebraker, and Hamilton describe what happens to such a query: the query processor takes a declarative SQL statement, validates it, optimises it into a procedural dataflow plan, and executes that plan. In virtually all relational query languages, the result of a query is itself a table.',
      use: 'Write queries that state the result wanted and leave access paths and join methods to the system. When a query is slow, read its plan rather than rewriting it by trial, and keep statistics current so the system’s choices stay good as the data change.',
      example:
        'An analyst asks for the ten customers who spent most last month, written as a filter, a grouping, a sum, and an ordering. She names no index and no join method. The database uses an index on order date today, and chooses a different plan next year, when the table is ten times larger, without any change to the query.',
      watchOut:
        'Fact: Abiteboul, Hull, and Vianu note that because execution need not follow the query as written, query compilation and optimisation had to be solved before relational databases were practical. Fact: they note that the relational algebra has a procedural feel, yet most relational systems use algebraic queries as high-level specifications of the output wanted. Inference: declarative is a matter of degree; two queries with the same meaning can still receive different plans, so the way a query is written can affect its speed. Inference: a short declarative query can hide a very expensive computation, which only the plan reveals.',
      authority: 'established',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['selinger-1979', 'Requests in a high-level query language such as SQL are stated non-procedurally, without reference to access paths, and the system chooses them', 'Abstract'],
        ['abiteboul-hull-vianu-1995', 'Declarative defined: specified in a high-level manner, execution need not follow it; navigational DMLs versus declarative relational languages; results are tables; the algebra as a high-level specification', 'ch. 3, introduction', 'defines'],
        ['hellerstein-2007', 'A declarative SQL statement validated, optimised into a procedural dataflow plan, and executed', '§4, introduction'],
        ['astrahan-1976', 'A high-level non-procedural interface lets the user specify the properties of the data required without describing the access path or the sequence of operations', '§I High Level Non-Procedural Relational Data Interface', 'defines'],
      ],
    },
    {
      id: 'join',
      title: 'join',
      type: 'technique',
      aliases: [{ term: 'join operation', type: 'synonym' }],
      definition: 'A relational operation that combines two relations into one whose tuples each concatenate a tuple from each input that satisfies a matching condition, usually equal values in their common attributes.',
      scopeNote:
        'Covers the operation on relations and tables. Its kinds (natural join, equi-join) and the algorithms that compute it (nested loops, merge, hash) are sections. Matching records that refer to the same real-world entity, entity resolution (DQ.CR), is a different idea, though it is sometimes loosely called joining records.',
      explanation:
        'Codd defines it for two relations that share a domain: any relation whose projections give back the two originals is a join of them, and the natural join pairs every tuple of R with every tuple of S that has the same value in the shared domain. Abiteboul, Hull, and Vianu give the two forms in use. The equi-join combines a cross-product with a selection of equality conditions between columns; the natural join requires the concatenated tuples to agree on all common attributes, and is associative and commutative. Selinger and colleagues name a predicate that relates columns of the two tables a join predicate, and describe the System R methods: nested loops, which scans the inner relation for each tuple of the outer one, and merging scans, which reads both in join-column order. Hellerstein, Stonebraker, and Hamilton list nested-loops, merge, and hash joins among the usual operators of a query executor.',
      use: 'Join on columns the data model says are related, usually a foreign key and the key it refers to, and check the number of rows the join returns against what the keys imply. Before joining, check that the columns hold the same kind of value, and decide how duplicates and missing values in them should behave.',
      example:
        'Joining 2 million orders to 50,000 customers on customer identifier gives one row per order with the customer’s region attached. If the customer table held two rows for one customer, every order of that customer would appear twice and revenue by region would be overstated.',
      watchOut:
        'Fact: Codd notes that when neither relation is a function on the joining domain, several different joins of the same two relations can exist. Fact: Selinger and colleagues note that the result of joining n relations is the same in any order, but the cost of different orders can differ substantially, so the optimiser chooses the order and the method. Fact: Abiteboul, Hull, and Vianu note that a natural join of relations with no attributes in common is their cross-product. Inference: a missing or wrong join condition multiplies rows without any error, so row counts after a join are worth checking. Inference: in data quality work, joining records often means entity resolution, which matches records about the same entity that share no reliable key.',
      authority: 'established',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
      ],
      lifecycle: ['transform', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['codd-1970', 'Join of two relations with a common domain; natural join; points of ambiguity and several possible joins', '§2.1.3', 'defines'],
        ['abiteboul-hull-vianu-1995', 'Equi-join as cross-product with selection; natural join on common attributes; associative and commutative; cross-product when no attributes are shared', '§4.4', 'defines'],
        ['selinger-1979', 'Join predicates and join columns; nested loops and merging scans; join order changes cost, not result', '§5'],
        ['hellerstein-2007', 'Nested-loops, merge, and hash joins as executor operators', '§4.4'],
      ],
    },

    // AS.AP Design trade-offs
    {
      id: 'availability-system',
      title: 'availability (system)',
      type: 'concept',
      aliases: [],
      definition: 'A property of a data system or service of being ready to deliver correct service when it is needed, usually measured as the fraction of time, or of well-formed requests, for which it is usable.',
      scopeNote:
        'Covers the operational sense. Availability as one of the properties that information security preserves is SP. The sense used in the CAP theorem is narrower and belongs to AS.TC (not yet admitted). Keeping a system running when a component fails is fault tolerance; switching to a standby is failover (AS.OP); targets set on availability are service level objectives, which belong where the service is run.',
      explanation:
        'Beyer and colleagues call availability a service level indicator important to SREs: the fraction of the time that a service is usable, often defined as the fraction of well-formed requests that succeed, sometimes called yield. It is commonly expressed in nines: 99% is two nines and 99.999% five nines. Avizienis, Laprie, Randell, and Landwehr define it as readiness for correct service, one attribute of dependability beside reliability (continuity of correct service), safety, integrity, and maintainability; security combines availability for authorised actions with confidentiality and integrity. They separate the attributes from the means that attain them, such as fault tolerance, which avoids service failures in the presence of faults. For data storage, Beyer and colleagues add durability, the likelihood that data are retained over a long period, as a separate concern.',
      use: 'State the target as a fraction over a stated window, for the operations users depend on, and say whether it counts time or requests. Derive the redundancy, failover, and maintenance design from the target, and measure it as close to the user as you can.',
      example:
        'A target of 99.9% over 30 days allows about 43 minutes of downtime in the month; 99.99% allows about 4 minutes. A restore from backup takes an hour, so the second target needs a standby that takes over automatically.',
      watchOut:
        'Fact: Beyer and colleagues note that 100% availability is impossible and that insisting on meeting a target all of the time is unrealistic and undesirable; they allow an error budget instead. Fact: Avizienis and colleagues note that systems are never totally available, so the attribute is relative and probabilistic. Fact: the defining sources differ in form (S2): Avizienis and colleagues define a readiness, Beyer and colleagues a fraction; this entry adopts the readiness, measured as the fraction. Inference: availability is often confused with reliability and with durability; a service can be reachable yet lose data, or keep data safe while unreachable. Inference: time-based and request-based measures disagree when an outage falls in a quiet hour.',
      authority: 'emerging',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['beyer-2016', 'Availability as the fraction of time a service is usable; yield; nines; 100% impossible; error budget; durability as a separate indicator', 'ch. 4, Indicators; Objectives', 'defines'],
        ['avizienis-2004', 'Availability as readiness for correct service; attributes of dependability and security; fault tolerance as a means; never totally available', '§2.3; §2.4; §4.3', 'defines'],
      ],
    },

    // AS.AA Patterns
    {
      id: 'lakehouse',
      title: 'lakehouse',
      type: 'design',
      aliases: [
        { term: 'data lakehouse', type: 'synonym' },
        { term: 'lake house', type: 'variant' },
      ],
      definition: 'A data platform that keeps all its data in open file formats on one low-cost, directly accessible store and adds analytical database features over it, such as transactions and versioning, so that reporting, machine learning, and streaming workloads share the same stored data.',
      scopeNote:
        'Covers the arrangement. A data lake keeps files without these management features. The two-tier arrangement, a lake feeding a separate warehouse, is a section here and its usual alternative. The table formats that implement it, a transactional metadata layer over files, are AS.SE (table format, not yet admitted).',
      explanation:
        'Armbrust and colleagues describe how it arose. Warehouses were loaded by ETL from operational systems; data lakes then stored raw data cheaply in open file formats, and a subset was loaded again into a downstream warehouse. This two-tier lake and warehouse architecture brings complexity, stale warehouse data, and poor support for machine learning. They define the lakehouse as a data management system based on low-cost, directly accessible storage that also provides analytical database management and performance features such as ACID transactions, versioning, auditing, indexing, caching, and query optimisation. Their design keeps the data in an object store in a standard file format, with a transactional metadata layer that records which files make up each table version. Schneider and colleagues define it as an integrated data platform that uses the same storage type and data format for reporting and OLAP, data mining and machine learning, and streaming, so data are neither copied to other stores nor converted to other formats.',
      use: 'Consider it when the same data serve both reporting and machine learning, and the cost, delay, and disagreement of copying between a lake and a warehouse hurt. Check that the table format and query engines give the transactions, versioning, and performance each workload needs, and keep the catalogue and access rules in one place.',
      example:
        'A retailer keeps sales, stock, and web events as tables of open-format files in one object store. Finance dashboards query them through a SQL engine, a forecasting team reads the same files directly from notebooks to train models, and a streaming job appends new sales every minute, with no nightly copy into a warehouse.',
      watchOut:
        'Fact: Armbrust and colleagues, who build such a platform at Databricks, note that direct access gives up some data independence, a cornerstone of relational database design, and that a metadata layer alone does not give good SQL performance. Fact: Schneider and colleagues find no generally accepted definition: some authors count a two-tier lake and warehouse with a uniform access layer as a lakehouse, one calls the term a metaphor, and many definitions come from vendors. Fact: the defining sources differ in emphasis (S2): Armbrust and colleagues stress warehouse features on lake storage, Schneider and colleagues one storage type and format for every workload. Inference: a product sold as a lakehouse may be two tiers underneath; check whether every workload reads the same stored data.',
      authority: 'established',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['store', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['armbrust-2021', 'Two-tier lake and warehouse architecture and its problems; definition; transactional metadata layer over an object store; loss of data independence; performance', 'Abstract; §1', 'defines'],
        ['schneider-groeger-2024', 'Definition as an integrated platform with one storage type and data format for reporting and OLAP, data mining and machine learning, and streaming; no accepted definition; competing views', 'Definition 1', 'defines'],
      ],
    },
  ],
  relations: [
    ['transactional-database', 'requires', 'transaction', 'A transactional database is defined by the transactions it runs, so the transaction must be understood first.'],
    // AS.AP
    ['horizontal-scaling', 'contrasts_with', 'vertical-scaling', 'Both increase capacity, and an architect chooses between adding machines and making existing machines more powerful.'],
    ['replication', 'implements', 'fault-tolerance', 'Keeping copies on several nodes lets a system keep running when one node fails.'],
    ['failover', 'implements', 'fault-tolerance', 'Switching automatically to a standby keeps a service running when its active system fails.'],
    ['consensus', 'implements', 'fault-tolerance', 'Agreement by majority lets a group of servers keep working while a minority of them fail.'],
    [
      'replication',
      'related_to',
      'latency',
      'Eager replication adds messages to every update and raises its latency, while lazy replication avoids that cost at the price of stale replicas.',
    ],
    // AS.AA
    [
      'data-lake',
      'contrasts_with',
      'data-warehouse',
      'Both gather data for analysis; a lake keeps raw data in source formats for each consumer to interpret, a warehouse integrates and transforms data into one schema.',
    ],
    [
      'data-mart',
      'contrasts_with',
      'data-warehouse',
      'Organisations choose between a departmental mart that is quick to build and an enterprise warehouse that integrates across departments.',
    ],
    [
      'data-federation',
      'contrasts_with',
      'data-warehouse',
      'To combine data from several systems, an architect chooses between querying them in place through a federation and copying them into one warehouse.',
    ],
    [
      'data-federation',
      'confused_with',
      'distributed-database',
      'A federation maps separate autonomous databases into one view, while a distributed database is one database spread over nodes by a single management system.',
    ],
    // AS.DT
    [
      'transactional-database',
      'contrasts_with',
      'analytical-database',
      'A workload is served by one or the other: many short transactions on current records, or large read-mostly scans and aggregates over history.',
    ],
    [
      'analytical-database',
      'confused_with',
      'data-warehouse',
      'An analytical database is a kind of system that runs read-mostly queries; a data warehouse is the arrangement of integrated historical data that such systems may hold.',
    ],
    ['key-value-store', 'kind_of', 'nosql-database', 'A key-value store is the NoSQL system whose records are values found only by a key.'],
    ['nosql-database', 'implements', 'horizontal-scaling', 'NoSQL systems are built to spread data and simple operations over many servers.'],
    // AS.SE
    ['b-tree', 'kind_of', 'index-data-structure', 'The B-tree is the standard index organisation in database systems.'],
    ['log-structured-merge-tree', 'kind_of', 'index-data-structure', 'The LSM-tree is an index designed for files with very high insert rates.'],
    [
      'log-structured-merge-tree',
      'contrasts_with',
      'b-tree',
      'Both index data on disk; the LSM-tree batches writes in memory for cheap inserts, the B-tree updates pages in place for cheaper reads.',
    ],
    ['column-oriented-storage', 'implements', 'analytical-database', 'Storing columns separately is the usual layout that makes read-mostly analytical systems fast.'],
    // AS.TC
    ['acid', 'requires', 'transaction', 'The four guarantees are properties of transactions, so the transaction must be understood first.'],
    ['isolation-level', 'requires', 'transaction', 'An isolation level states how concurrent transactions may interfere, so it presupposes transactions.'],
    ['write-ahead-logging', 'implements', 'acid', 'Logging changes before data pages gives transactions their atomicity and durability.'],
    ['eventual-consistency', 'requires', 'replication', 'Eventual consistency is a guarantee about what replicas return, so it presupposes replicated data.'],
    // AS.QP
    ['query-optimisation', 'requires', 'query-plan', 'The optimiser’s output is a plan, so reading plans is the way to understand its choices.'],
    [
      'materialised-view',
      'contrasts_with',
      'index-data-structure',
      'To speed a slow query a tuner weighs an index, which helps find rows, against a materialised view, which stores a precomputed result.',
    ],
    // AS.DS
    ['sharding', 'implements', 'horizontal-scaling', 'Splitting data across nodes is how a system adds capacity by adding machines.'],
    ['sharding', 'implements', 'distributed-database', 'A distributed database places its data on nodes mainly by sharding it.'],
    ['replication', 'implements', 'distributed-database', 'Replicas on several nodes, including regional copies, give a database its distributed form and its resilience.'],
    // AS.OP
    [
      'backup',
      'confused_with',
      'replication',
      'A backup is a copy from a past point in time that can undo deletions and corruption; a replica follows the live data and copies those mistakes too.',
    ],
    ['recovery-point-objective', 'requires', 'backup', 'The RPO is stated against the most recent recoverable copy, so it presupposes backups or replicas.'],
    [
      'recovery-time-objective',
      'confused_with',
      'recovery-point-objective',
      'The RTO limits how long a system may be down, while the RPO limits how much data may be lost; a design can meet one and miss the other.',
    ],
    // Cross-domain links (scripts/link-batch.ts)
    ['acid', 'confused_with', 'consistency-data-quality', 'ACID\'s consistency is a transaction keeping the database within its integrity rules; data quality consistency is the absence of contradiction among data values.'],
    ['eventual-consistency', 'confused_with', 'consistency-data-quality', 'Eventual consistency is a guarantee about when replicas agree; data quality consistency is whether values contradict each other, which replicas can agree on and still violate.'],
    ['data-lake', 'related_to', 'data-catalogue', 'Data sets in a lake often lack metadata, so a catalogue is what makes them findable.'],
    ['data-mart', 'related_to', 'dimensional-model', 'Departmental marts are commonly built as dimensional models of a few subjects.'],
    ['data-federation', 'contrasts_with', 'data-integration', 'Combining sources by querying them in place is the alternative to copying and transforming them into one store.'],
    ['key-value-store', 'implements', 'key-value-model', 'A key-value store is the system category that implements the key-value data model.'],
    ['nosql-database', 'related_to', 'document-model', 'Document databases are a NoSQL category implementing the document model.'],
    ['write-ahead-logging', 'confused_with', 'event-log', 'A write-ahead log is a database\'s recovery record; an event log is a channel through which data arrive in other systems.'],
    ['replication', 'confused_with', 'change-data-capture', 'Log-based replication keeps copies of one database in step; change data capture reads the same log to move changes into other systems.'],
    // Cross-domain links (scripts/link-batch.ts)
    ['analytical-database', 'related_to', 'online-analytical-processing', 'The analytical database is the system category that runs OLAP-style analysis.'],
    ['materialised-view', 'related_to', 'data-cube', 'Both answer analytical queries from precomputed aggregates.'],
    // Top-up (model 1.2)
    ['query-optimisation', 'requires', 'declarative-query-language', 'An optimiser exists because a declarative query leaves the choice of access paths and methods to the system.'],
    ['join', 'related_to', 'query-optimisation', 'Choosing the order and the method of each join is a central task of the optimiser, since the order changes the cost but not the result.'],
    ['replication', 'implements', 'availability-system', 'Copies on several nodes let a service keep answering when one node is down.'],
    ['failover', 'implements', 'availability-system', 'Switching automatically to a standby shortens outages, which keeps the service usable for more of the time.'],
    [
      'lakehouse',
      'contrasts_with',
      'data-warehouse',
      'To serve reporting and machine learning together, an architect chooses between one platform over open files for every workload and copying curated data into a separate warehouse.',
    ],
    [
      'lakehouse',
      'confused_with',
      'data-lake',
      'A data lake holds files without management features; a lakehouse adds transactions, versioning, and table definitions over the same kind of storage, so it also serves warehouse workloads.',
    ],
  ],
};
