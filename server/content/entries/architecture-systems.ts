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
        ['nist-sp-1500-1r2-2019', 'Latency as the delay in processing or in availability; low-latency processing and inexpensive servers', '§2; §4.1.3', 'defines'],
        ['beyer-2016', 'Request latency as how long it takes to return a response; throughput as a separate indicator; aggregation into averages and percentiles; load and latency', 'ch. 4, Indicators; Indicators in Practice', 'defines'],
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
      definition: 'An approach to increasing the capacity of a data system by adding machines and spreading the data and the workload across them.',
      scopeNote:
        'Covers adding machines. Making an existing machine more powerful is vertical scaling. The mechanisms that spread data across machines, such as sharding and replication, are AS.DS. Horizontal and vertical partitioning of tables are unrelated to horizontal and vertical scaling.',
      explanation:
        'NIST defines horizontal scaling as increasing the capacity of production output through the addition of contributing resources, and describes the shift from monolithic systems to parallel clusters of loosely coupled machines as the heart of the Big Data paradigm. Cattell defines horizontal scalability as the ability to distribute both the data and the load of simple operations over many servers, with no memory or disk shared among them. Ideally, NIST notes, capacity grows linearly: twice the data processed in the same time with twice the nodes. In practice the gain depends on how evenly data and work can be split, and on how much the nodes must coordinate.',
      use: 'Reach for it when one machine can no longer hold the data or serve the load at an acceptable cost. Before adding nodes, check that the workload can be split by a key that spreads data and requests evenly, and count the operations that must touch several nodes.',
      example:
        'A sensor platform grows from 2 to 20 terabytes. Instead of buying a larger server, the team spreads the readings across eight commodity nodes by sensor identifier, so each node stores and serves an eighth of the data.',
      watchOut:
        'Fact: Hellerstein, Stonebraker, and Hamilton note that in a shared-nothing cluster, transaction completion, load balancing, and distributed deadlock detection need explicit coordination between machines, which can become a bottleneck, and that good partitioning places a significant burden on the administrator and the optimiser. Fact: Cattell notes that the number of cores that can share memory is limited. Fact: Cattell also notes that horizontal scaling generally proves less expensive than vertical, using commodity servers. Inference: operations that span nodes, such as cross-shard joins and transactions, scale far worse than single-node ones.',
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
        ['nist-sp-1500-1r2-2019', 'Definition; the shift from vertical to horizontal scaling; linear scalability as the ideal', '§2; §3.1; §4.4.1', 'defines'],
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
      definition: 'An approach to increasing the capacity of a data system by improving the resources of the existing machines, such as processors, memory, or storage, rather than adding machines.',
      scopeNote: 'Covers making existing machines more powerful. Adding machines and spreading the data across them is horizontal scaling.',
      explanation:
        'NIST defines vertical scaling as the activity to increase data processing performance through improvements to algorithms, processors, memory, storage, or connectivity, and elsewhere as adding more power, such as faster processors or disks, to existing machines. Cattell describes it as a database system using many cores and processors that share memory and disks. It was the core method of increasing performance while components kept improving at the pace of Moore’s law.',
      use: 'Prefer it while one machine can still meet the need: it keeps transactions, joins, and administration on a single node. Plan the move to horizontal scaling before the largest affordable machine is reached, not after.',
      example:
        'A reporting database slows as the data double. Moving it to a server with four times the memory lets the working set fit in memory, and query times return to normal with no change to the schema or the application.',
      watchOut:
        'Fact: NIST’s definition also counts better algorithms as vertical scaling (aka optimization), which is wider than the hardware sense most authors use, so state which is meant. Fact: NIST notes that as physical limits of a technology were approached, entirely new technologies were needed to keep scaling. Fact: Cattell notes that the number of cores that can share memory is limited. Inference: the cost of the largest machines rises faster than their capacity, which is why vertical scaling has a ceiling. Inference: it needs no change to how data are partitioned, which is its main appeal.',
      authority: 'standard',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-sp-1500-1r2-2019', 'Definition, including improvements to algorithms (aka optimization); adding power to existing machines; limits of components', '§3.1; §4.4.1', 'defines'],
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
        'Covers the quality. The mechanisms that provide it live where they act: replication and consensus (AS.DS), failover (AS.OP), crash recovery from the log (AS.TC), checkpointing (processing) of running computations, IP.PM, and retries in pipelines (IP.PO). The fraction of time a service is usable is availability (system), which fault tolerance supports.',
      explanation:
        'NIST defines fault tolerance as the ability of a system to continue to run when a component of the system fails. In a distributed data system, components fail routinely, so the design question is which failures must be survived and at what cost. Raft, for example, keeps a cluster fully available as long as a majority of its servers work, so five servers tolerate the failure of any two. Hellerstein, Stonebraker, and Hamilton describe three answers when a node of a shared-nothing database fails: stop every node, keep running on the surviving nodes and skip the missing data, or keep redundant copies so that the work moves elsewhere.',
      use: 'State the failure model first: which components can fail, how many at once, and whether they stop cleanly. Then choose the redundancy that covers it, and test it by causing the failure on purpose.',
      example:
        'A three-node metadata store keeps a copy of every write on at least two nodes before it confirms the write. When one node loses power, the other two keep serving reads and writes; a second failure would stop writes until a node returns.',
      watchOut:
        'Fact: Hellerstein, Stonebraker, and Hamilton note that answering with the data on surviving nodes only gives best-effort results without well-defined semantics. Fact: NIST notes that non-relational systems built for fault tolerance replicate data to additional nodes, and a program that reads a replica not yet updated can get inconsistent results. Fact: Raft assumes servers fail by stopping, not by misbehaving. Inference: fault tolerance is always relative to a failure model; a claim without one says little. Inference: fault tolerance is often confused with high availability. A fault-tolerant system keeps operating through a fault; a highly available one recovers after a brief disruption.',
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
        ['nist-sp-1500-1r2-2019', 'Definition; replication to further nodes and inconsistent reads', '§2; §4.1.6', 'defines'],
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
        'Fact: Chaudhuri and Dayal note that an integrated enterprise warehouse needs extensive business modelling and may take years. Opinion (Fowler): many warehouse initiatives stalled on schema problems, because a single unified data model is impractical for all but the smallest organisations. Inference: a warehouse is often confused with an analytical database: the warehouse is the arrangement of integrated historical data, while the analytical database is the kind of system that runs the queries, and a warehouse can be built on several such systems. Inference: a data warehouse is often confused with an operational data store. The warehouse holds stable, integrated history for analysis; the operational data store holds current, volatile data for day-to-day operations.',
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
        'Each source in a federation stays autonomous. One database whose data a single management system spreads over several nodes is a distributed database (AS.DS). Combining data by copying and transforming it into one store is IP.TR. Training one model across separate data holders without pooling their data is federated learning (ML.LP).',
      explanation:
        'NIST defines a federated database system as a type of meta-database management system that transparently maps multiple autonomous database systems into a single cohesive database. Queries go to the federation layer, which translates them for each source, runs the parts where the data live, and combines the results. NIST distinguishes this from the distribution of one data set across nodes, which is how NoSQL systems scale: a federation processes data sets that reside in separate, autonomous systems.',
      use: 'Reach for it when data must be combined across systems that cannot or should not be copied, for example for a quick integration or where data must stay at the source. Check that the sources can answer the pushed-down parts of queries fast enough, and that the combined view has an owner.',
      example:
        'An insurer’s claims database and a separate policy database stay where they are. A federation layer presents both as one schema, so an analyst can join claims to policies in one query while each system keeps its own administration.',
      watchOut:
        'Fact: Cattell notes that the NoSQL and new SQL data stores he surveys have no federated database concept: each database is an island. Inference: a federated query is only as fast and as available as its slowest source, and heavy analytical queries can load operational sources. Inference: vendors often sell this arrangement as data virtualisation; the sources read here do not settle whether that label means exactly the same thing. Inference: federation is often confused with a distributed database, which NIST distinguishes from it: a federation joins separate autonomous databases, while a distributed database is one database spread over nodes by one system. Inference: it is often confused with federated learning, which trains a model across separate data holders rather than answering queries over them. Inference: data federation is often confused with data virtualization. Federation maps autonomous databases into one logical database through a meta-database system; virtualization is the wider approach of presenting any mix of sources as one queryable view.',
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
        'Fact: Chaudhuri and Dayal note that running complex analytical queries against operational databases gives unacceptable performance, and that operational databases hold only current data, not the history analysis needs. Fact: Hellerstein, Stonebraker, and Hamilton note that warehouses were put on separate hardware so that long business intelligence queries would not spoil transaction response times. Inference: the category describes a workload, not a product; the same software can serve either workload, tuned differently. Inference: a transactional database is often confused with an operational data store. The transactional database runs one application and records its transactions; the operational data store holds integrated copies from several applications.',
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
        'Covers the system category. The data models these systems implement (key-value, document, wide-column, graph) are DM.NR. Kinds with their own entry: key-value store, document database, and graph database; the wide-column store is a section.',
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
      status: 'draft',
      history: 'held: source unread: second independent definer (verify 2026-12-10)',
      sources: [
        ['nist-sp-1500-1r2-2019', 'Key-value structure: a key and data in the value, retrieved through the key; the document store as a variant', '§4.2.2 (record of a key and a value, retrieved through the key)'],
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
        'Covers the storage structure. Assigning vocabulary terms to content is subject indexing (MS.CM); grouping records before matching them, sometimes called indexing, is blocking (DQ.CR). Kinds with their own entry: B-tree, log-structured merge-tree, and inverted index. Data skipping, which checks per-block metadata instead of directing access to rows, is an alternative.',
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
        'Fact: Gray names limits that need further study: composing transactions from subtransactions and handling transactions that last days or months. Inference: a business process that spans several transactions, or several systems, loses all-or-nothing unless it is designed for it. Inference: long transactions hold resources and raise conflicts for everyone else.',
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
        ['gray-1981', 'A transformation of state with atomicity, durability, and consistency; origin in contract law; open problems', 'Abstract; Introduction', 'defines'],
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
        'Consistency in ACID means a committed transaction leaves the database within its integrity rules. It differs from consistency (data quality), the absence of contradiction in data (DQ.DM), and from consistency models such as eventual consistency, which govern what replicas return. Durability here is the transactional sense; the SRE sense, the likelihood that data are retained over a long period, is an operations concern. The C in the CAP theorem is narrower again: single-copy consistency of replicated data, which Brewer calls a strict subset of ACID consistency.',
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
      scopeNote: 'Covers the guarantee chosen per transaction. The mechanisms that provide it are concurrency control, with kinds such as two-phase locking and multi-version concurrency control; snapshot isolation has its own entry. A consistency model, the distributed-systems specification of what clients of shared, replicated data may observe, is a close counterpart, not the same idea.',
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
        ['berenson-1995', 'Levels characterised by forbidden phenomena; ANSI levels; ambiguity; lost update; snapshot isolation', '§1; §2.2; §3; §4.2', 'defines'],
        ['hellerstein-2007', 'ANSI isolation levels and their locking implementations; degrees of consistency; MVCC and serialisability', '§6.2; §6.3.1'],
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
      scopeNote: 'Covers the system’s automatic choice. A practitioner’s changes to queries, indexes, or settings to make them faster are performance tuning (AS.OP, not yet admitted). Two of its parts have their own entries: cardinality estimation, which supplies the row counts the cost model needs, and predicate pushdown.',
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
      scopeNote: 'Covers the plan for one query. A data flow diagram describes how data move between systems (AS.AP); a task dependency graph of pipeline steps is IP.PO.',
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
        'A plain view is a stored query recomputed on each use; it is a section here. Incremental view maintenance, computing only the changes to a view, is a section. Incremental builds of transformation outputs run by a pipeline are IP.TR; OLAP cubes are AB.RB.',
      explanation:
        'Gupta and Mumick define a view as a derived relation defined over base relations, normally recomputed every time it is referenced. A view is materialised by storing its rows in the database, where they can be indexed, so access is much faster than recomputing; a materialised view is thus like a cache. When base data change, the view becomes stale and must be maintained, ideally incrementally, by computing only the changes. Hellerstein, Stonebraker, and Hamilton list three aspects: choosing which views to materialise, keeping them fresh, and using them to answer queries that do not name them.',
      use: 'Reach for it when the same expensive join or aggregate is queried often and slightly stale results are acceptable, or when it can be refreshed incrementally. Agree the refresh rule and make the staleness visible to users.',
      example:
        'A dashboard shows daily revenue by product from a 2-billion-row sales table. A materialised view holding one row per day and product is refreshed every 15 minutes, so the dashboard reads thousands of rows instead of billions.',
      watchOut:
        'Fact: Hellerstein, Stonebraker, and Hamilton note that refresh techniques, from updating on every base change to periodic full rebuilds, trade run-time overhead against the freshness of the view, and that using views in ad hoc queries is theoretically hard and supported to varying degrees. Fact: Gupta and Mumick stress that incremental maintenance is only a heuristic; after large changes, recomputing can be cheaper. Inference: a materialised view and an index are alternatives a tuner often weighs: an index helps find rows, a materialised view stores a precomputed result; both slow writes. Inference: a materialized view is often confused with a cache. The view is a defined query result that the database keeps up to date; a cache holds copies of whatever was requested and may evict or expire them at any time.',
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
        'Each part is a shard. Splitting a table by columns, vertical partitioning, is a section of column-oriented storage (AS.SE). A network partition, a communication failure between nodes, is AS.TC. Partitions of a stream are IP.PM. Sharding is the main way to achieve horizontal scaling.',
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
      scopeNote: 'Covers agreement among nodes. Paxos and Raft are named algorithms and sections here; leader election is a section. Atomic commitment of one transaction across participants is two-phase commit (AS.TC, not yet admitted). Consensus is one way to provide fault tolerance.',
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
        'Covers copies kept to restore operations; restoring them is a section. Keeping data long term for future use or to meet retention rules is archiving (GV.RR). A live copy kept in step with the original is a replica (AS.DS). Recovery from the log after a crash is AS.TC. preventing sensitive data from leaving the organization is data loss prevention (SP.CL), not recovery of lost data. Restoring whole systems after the loss of a site, using backups among other means, is disaster recovery.',
      explanation:
        'NIST SP 800-34 defines a backup as a copy of files and programs made to facilitate recovery if necessary, and describes three methods. A full backup captures everything selected; an incremental backup captures what changed since the last backup of any type; a differential backup captures what changed since the last full backup. Incremental backups are faster to take but a restore may need the full backup and every incremental since; differential backups take longer each day but restore from two sets. The guide recommends storing backup media offsite, labelling them, and deciding how often to test them, guided by the recovery objectives.',
      use: 'Set the backup schedule from the recovery point objective and the restore method from the recovery time objective. Keep at least one copy away from the live system, and restore from backups regularly to prove that they work.',
      example:
        'A database takes a full backup every Sunday and a differential backup each night. When a disk fails on Thursday, the team restores Sunday’s full backup and Wednesday night’s differential, losing the changes made since Wednesday night.',
      watchOut:
        'Fact: NIST SP 800-34 asks how often backup media should be tested and how long they are kept, and lists mirrored systems and disc replication among backup strategies for high-impact systems. Inference: a replica copies deletions and corruption within seconds, so it does not replace a point-in-time backup; the two are often confused. Inference: an untested backup is an assumption, not a recovery capability. Inference: a backup is not an archive. A backup copies data that stay in use so they can be restored after a loss; archiving (GV.RR) moves inactive data out of the active system.',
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
      scopeNote: 'Covers switching to a standby in service. Keeping the standby in step is replication (AS.DS); choosing a new leader among replicas is a section of consensus (AS.DS). Failover is one way to provide fault tolerance and availability (system).',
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
        'Covers the operational sense. The sense used in the CAP theorem is narrower: a response to every request, even during a network partition. Reliability, continuity of correct service over a period, is a separate attribute. Keeping a system running when a component fails is fault tolerance; switching to a standby is failover (AS.OP); targets set on availability are service level objectives. Availability as one of the properties that information security preserves is availability (security), SP.CL.',
      explanation:
        'Beyer and colleagues call availability a service level indicator important to SREs: the fraction of the time that a service is usable, often defined as the fraction of well-formed requests that succeed, sometimes called yield. It is commonly expressed in nines: 99% is two nines and 99.999% five nines. Avizienis, Laprie, Randell, and Landwehr define it as readiness for correct service, one attribute of dependability beside reliability (continuity of correct service), safety, integrity, and maintainability; security combines availability for authorised actions with confidentiality and integrity. They separate the attributes from the means that attain them, such as fault tolerance, which avoids service failures in the presence of faults. For data storage, Beyer and colleagues add durability, the likelihood that data are retained over a long period, as a separate concern.',
      use: 'State the target as a fraction over a stated window, for the operations users depend on, and say whether it counts time or requests. Derive the redundancy, failover, and maintenance design from the target, and measure it as close to the user as you can.',
      example:
        'A target of 99.9% over 30 days allows about 43 minutes of downtime in the month; 99.99% allows about 4 minutes. A restore from backup takes an hour, so the second target needs a standby that takes over automatically.',
      watchOut:
        'Fact: Beyer and colleagues note that 100% availability is impossible and that insisting on meeting a target all of the time is unrealistic and undesirable; they allow an error budget instead. Fact: Avizienis and colleagues note that systems are never totally available, so the attribute is relative and probabilistic. Fact: the defining sources differ in form (S2): Avizienis and colleagues define a readiness, Beyer and colleagues a fraction; this entry adopts the readiness, measured as the fraction. Inference: availability is often confused with reliability and with durability; a service can be reachable yet lose data, or keep data safe while unreachable. Inference: time-based and request-based measures disagree when an outage falls in a quiet hour. availability (security) is the property, accessible and usable on demand by an authorized entity; availability (system) is the measured share of time or requests a service is usable.',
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
        ['beyer-2016', 'Availability as the fraction of time a service is usable; yield; nines; 100% impossible; error budget; durability as a separate indicator', 'ch. 4, Indicators; Objectives; Objectives in Practice', 'defines'],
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
    // AS.AA Patterns
    {
      id: 'event-sourcing',
      title: 'event sourcing',
      type: 'design',
      aliases: [],
      definition: 'An application design that records every change to the application’s state as an event in an append-only store, kept as the authoritative record from which current and past states can be rebuilt.',
      scopeNote:
        'Covers the design in which the stored events are the system of record (MS.MR). A retained, replayable channel that carries events between systems is an event log (IP.IC); event sourcing usually keeps its events in one, but uses it as the source of truth for one application’s state.',
      explanation:
        'Fowler describes event sourcing as storing every change to application state as an event object, in the order the changes were applied, for as long as the state itself is kept. Bakshi, Nair, and Braine define it as a data storage pattern in which changes to state are captured as events committed to an append-only event store, which is always the authoritative source of truth and a complete audit trail. Because the events are kept, the state is derived: it can be rebuilt from scratch, computed as of any past moment, or recomputed after a past event is corrected.',
      use: 'Reach for it when the history of changes matters as much as the current state: audit, regulatory reconstruction, or answering what the system knew at a given time. Decide early how events are versioned, how state is snapshotted to avoid long replays, and how calls to external systems behave during a replay.',
      example:
        'A shipping tracker records "ship arrived at port" and "ship departed port" events instead of overwriting each ship’s location. To answer where every ship was last Tuesday, it replays the events up to that date; to fix a misrecorded arrival, it corrects the event and replays from there.',
      watchOut:
        'Fact: Fowler notes that replays cause trouble with external systems that do not follow the approach: notifications sent to them must not be resent during a rebuild, and queries to them must be answered as they were at the time, so gateways are needed. Fact: he suggests periodic snapshots so that rebuilding does not replay every event from the beginning. Fact: Fowler’s page is marked as a draft from the mid-2000s, not updated since. Inference: changing the shape of an event type is a schema change on the permanent record; old events must still be readable.',
      authority: 'emerging',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'information-records-manager', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-12-10',
      sources: [
        ['fowler-2005-event-sourcing', 'Every state change captured as an event, stored in sequence; complete rebuild, temporal query, event replay; snapshots; external updates and queries', 'opening paragraph; How it Works; External Updates; External Queries', 'defines'],
        ['bakshi-2021', 'Definition as a data storage pattern with an append-only event store that is the authoritative source of truth and an audit trail', '§4.3.2 Event sourcing (ES)', 'defines'],
      ],
    },
    {
      id: 'lambda-architecture',
      title: 'lambda architecture',
      type: 'design',
      aliases: [],
      definition: 'A data processing architecture that feeds the same input to a batch processing layer and a real-time stream processing layer in parallel and merges their results when they are queried.',
      scopeNote:
        'Covers the two-path arrangement. The alternative that Kreps proposed, which keeps one stream processing path and reprocesses history by replaying a retained log (the kappa architecture), is described here.',
      explanation:
        'Kreps describes it as an approach to building stream processing applications on top of batch and stream frameworks: an immutable sequence of records feeds a batch system and a stream processing system in parallel, the transformation logic is written once for each, and the results are stitched together at query time. Lin describes the same three parts: a batch processing layer, a transient real-time layer, and a merging layer on top. The batch results are treated as the truth; the real-time results fill the gap until the slower batch results arrive, and are then discarded.',
      use: 'Consider it only when results must be fresh within seconds and must also be recomputed in full over history, and no single engine can do both. Before choosing it, budget for writing and maintaining every transformation twice, and check whether one stream processor that replays a retained log can do the job instead.',
      example:
        'A social network counts ad impressions. A nightly batch job over the full logs gives exact counts that are hours old; a stream job gives approximate counts for the last few hours. A query merges the two, using the batch figure wherever it exists.',
      watchOut:
        'Fact: Kreps argues that keeping code that must give the same result in two complex distributed systems in sync is painful and, in his view, not fixable, and proposes one stream processing path that reprocesses by replaying retained data. Fact: Lin reports that at Twitter everything had to be written twice, often in completely different ways, and that merged results could change suddenly when data dropped by the real-time layer reappeared in the batch layer. Fact: Kreps rejects the claim that the architecture beats the CAP theorem: its results are computed asynchronously and are not kept immediately consistent with the input. Opinion: Kreps sees it as a temporary state driven by the limits of the tools of the time.',
      authority: 'emerging',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-12-10',
      sources: [
        ['kreps-2014-lambda', 'Definition as an approach over batch and stream systems; immutable input fed to both, logic written twice, results merged at query time; criticism and the kappa alternative; the CAP claim', 'opening paragraph; What is a Lambda Architecture; And the bad; An alternative', 'defines'],
        ['lin-2017-lambda-kappa', 'Batch layer, transient real-time layer, and merging layer; experience at Twitter; double implementation and fluctuating results', 'section on the lambda architecture at Twitter, pp. 61-62', 'defines'],
      ],
    },
    {
      id: 'cloud-computing',
      title: 'cloud computing',
      type: 'design',
      aliases: [],
      definition: 'A model for providing network access to a shared, scalable, and elastic pool of configurable computing resources that consumers provision and release themselves, on demand, with little interaction with the provider.',
      explanation:
        'NIST defines cloud computing as a model for ubiquitous, convenient, on-demand network access to a shared pool of configurable computing resources, such as networks, servers, storage, applications, and services, that can be rapidly provisioned and released with minimal management effort. It names five essential characteristics (on-demand self-service, broad network access, resource pooling, rapid elasticity, and measured service), three service models (software, platform, and infrastructure as a service), and four deployment models (private, community, public, and hybrid). ITU-T Y.3500, published identically as ISO/IEC 17788, defines it as a paradigm for network access to a scalable and elastic pool of shareable physical or virtual resources, with self-service provisioning and administration on demand.',
      use: 'Use the NIST characteristics and service models to state precisely what a platform offers and who operates which layer. For data systems, decide per workload whether elastic, metered resources pay off against steady owned capacity, and where the data may reside.',
      example:
        'A research team runs a 200-node analysis cluster for two days each month. It provisions the nodes through a self-service interface, pays only for the hours used, and releases them when the run ends, instead of owning hardware that sits idle for four weeks.',
      watchOut:
        'Fact: NIST notes that, to the consumer, the capabilities available often appear unlimited; the resources are pooled across many consumers in a multi-tenant model. Fact: the two standards word the idea differently, as a model (NIST) and a paradigm (Y.3500), but agree on network access, a shared pool, and on-demand self-service. Inference: the apparent unlimited capacity is bounded by quotas, budgets, and the provider’s regions; cost grows with use, so an elastic workload left running can cost more than owned capacity.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-sp-800-145-2011', 'Definition; five essential characteristics, three service models, four deployment models', '§2 The NIST Definition of Cloud Computing', 'defines'],
        ['itu-t-y3500-2014', 'Definition as a paradigm for network access to a scalable and elastic pool of shareable resources with on-demand self-service', '3.2.5 cloud computing; §6', 'defines'],
      ],
    },
    // AS.AP Design trade-offs
    {
      id: 'reliability',
      title: 'reliability',
      type: 'concept',
      aliases: [],
      definition: 'A property of a system or component of continuing to perform its required functions correctly under stated conditions for a specified period of time.',
      scopeNote:
        'Covers continuity of correct service. Readiness for correct service at a given moment is availability (system); keeping a system running when a component fails is fault tolerance, one of the means of reaching reliability.',
      explanation:
        'IEEE Std 610.12 defines reliability as the ability of a system or component to perform its required functions under stated conditions for a specified period of time; NIST SP 800-160 Vol. 2 adopts that definition and notes that reliability engineering focuses on failures of systems or components. Avizienis, Laprie, Randell, and Landwehr define it more briefly as continuity of correct service, one attribute of dependability alongside availability, safety, integrity, and maintainability. Reliability is usually stated for a period, such as a mean time between failures, while availability is stated for a moment or as a fraction of time.',
      use: 'State reliability targets for the period and conditions that matter, such as "no data-loss incident over a year of normal load", and design and test against the failures that would break them. Do not use an availability figure as evidence of reliability.',
      example:
        'A nightly ingestion service fails briefly twice a week but restarts within a minute, so its monthly availability is over 99.9%. Its reliability is poor: it rarely runs a full night without failing, and each failure forces a partial reload.',
      watchOut:
        'Fact: the defining sources differ in form (S2): IEEE frames reliability as an ability under stated conditions for a period, Avizienis and colleagues as continuity of correct service; this entry combines them. Fact: Avizienis and colleagues separate the attributes of dependability from the means that attain them, such as fault tolerance. Inference: reliability and availability are often conflated; a system can be highly available yet unreliable if it fails often and recovers fast.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-12-10',
      sources: [
        ['ieee-610-12-1990', 'Definition: ability to perform required functions under stated conditions for a specified period', 'reliability', 'defines'],
        ['nist-sp-800-160v2r1-2021', 'Adopts the IEEE definition; reliability engineering focuses on failures', 'Appendix A Glossary, reliability [IEEE90]; appendix discussion of reliability', 'after:ieee-610-12-1990'],
        ['avizienis-2004', 'Reliability as continuity of correct service; attributes of dependability; means such as fault tolerance', '§2.3 Dependability, Security, and their Attributes', 'defines'],
      ],
    },
    {
      id: 'scalability',
      title: 'scalability',
      type: 'concept',
      aliases: [],
      definition: 'A property of a system of sustaining increasing workloads by making use of additional resources.',
      scopeNote:
        'Covers the property. The two ways of adding resources, horizontal scaling and vertical scaling, have their own entries. How quickly and closely a system matches its resources to a changing load is elasticity, for which scalability is a prerequisite.',
      explanation:
        'NIST defines scalable as the use of additional resources to handle additional load, and gives the ideal: twice the data processed in the same time with twice the resources. It names two fundamentally different methods, vertical and horizontal scaling. Herbst, Kounev, and Reussner define scalability as the ability of a system to sustain increasing workloads by making use of additional resources, and stress that it says nothing about how fast, how often, or at what granularity resources are added.',
      use: 'State scalability as a curve, not a yes or no: throughput or latency as load and resources grow, up to a stated bound. Test it before it is needed, because the parts that limit it, such as shared coordination or a single writer, are expensive to change later.',
      example:
        'A reporting database handles 50 concurrent users. Load tests show that doubling its nodes lets it serve 95 users at the same response time, but beyond eight nodes every addition helps less, because all nodes wait on one shared catalog.',
      watchOut:
        'Fact: NIST notes that linear scaling is an ideal; Herbst and colleagues note that scalability is a prerequisite for elasticity but not the same thing. Inference: scaling one dimension, such as data volume, does not imply scaling another, such as concurrent users or write rate. Inference: a system that scales only by adding resources by hand can be scalable without being elastic.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-sp-1500-1r2-2019', 'Scalable as the use of additional resources to handle additional load; linear scaling as the ideal; vertical and horizontal scaling', '§3.1 Big Data Definitions', 'defines'],
        ['herbst-2013', 'Definition of scalability; difference from elasticity', '§2.1 Prerequisites; §2.4 Differentiation', 'defines'],
      ],
    },
    {
      id: 'throughput',
      title: 'throughput',
      type: 'concept',
      aliases: [],
      definition: 'A measure of the amount of work that a system or component performs in a given period of time, such as the number of jobs or requests completed per second.',
      scopeNote:
        'Covers work done per unit of time. The delay a single request waits for is latency. In networking, throughput also means bits passing through a channel, or the channel’s maximum capacity; those senses are not this entry.',
      explanation:
        'IEEE Std 610.12 defines throughput as the amount of work that can be performed by a computer system or component in a given period of time, for example the number of jobs per day. The ATIS Telecom Glossary gives the same sense, beside two network senses. Jain lists it among the common performance metrics as a rate, in requests per unit of time, with examples such as jobs, requests, or transactions per second, and defines a system’s nominal capacity as its maximum achievable throughput.',
      use: 'Measure throughput for a named unit of work and a stated window, alongside latency at that load. When sizing a system, find the load at which latency starts to climb, and plan to run below it.',
      example:
        'An ingestion service processes 40,000 events per second at a median latency of 30 milliseconds. At 55,000 events per second the median latency jumps to two seconds: the service has passed its usable capacity even though its throughput still rises a little.',
      watchOut:
        'Fact: Jain distinguishes nominal capacity, the maximum achievable throughput, from usable capacity, the maximum throughput achievable without exceeding a set response-time limit. Inference: the ATIS wording follows the IEEE wording closely, so the two may share a lineage; the entry rests on the IEEE standard. Inference: throughput and latency are separate measures; raising one, for example by batching, often worsens the other.',
      authority: 'standard',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['ieee-610-12-1990', 'Definition: amount of work performed by a system or component in a given period', 'throughput', 'defines'],
        ['atis-telecom-glossary', 'Definition 3: a measure of the amount of work performed by a system over a period of time; definitions 1 and 2 are network senses', 'throughput, definition 3', 'defines'],
        ['jain-2017-cse567', 'Throughput as a rate in requests per unit of time; nominal and usable capacity', 'ch. 3, Common Performance Metrics, PDF p. 4'],
      ],
    },
    {
      id: 'elasticity',
      title: 'elasticity',
      type: 'concept',
      aliases: [],
      definition: 'A property of a system of adapting to workload changes by provisioning and releasing resources automatically, so that at each point in time the resources available match the current demand as closely as possible.',
      scopeNote:
        'Covers the matching of resources to a changing load over time. The ability to handle more load with more resources, regardless of how fast they are added, is scalability.',
      explanation:
        'Herbst, Kounev, and Reussner define elasticity as the degree to which a system adapts to workload changes by provisioning and deprovisioning resources in an autonomic manner, so that available resources match current demand as closely as possible. They measure it by speed (how long it takes to move from an under- or over-provisioned state to an optimal one) and precision (how far the allocation deviates from demand). NIST lists rapid elasticity as an essential characteristic of cloud computing: capabilities can be provisioned and released, in some cases automatically, to scale outward and inward with demand.',
      use: 'Specify elasticity by the load changes the system must follow, how fast, and how closely, and measure under- and over-provisioning over time. Use it when demand varies widely and resources are paid for by use.',
      example:
        'A query service runs on 4 nodes overnight. When analysts arrive at 9 a.m. and load triples, it adds 8 nodes within five minutes, and removes them again at 6 p.m., so that the company pays for the larger cluster only during working hours.',
      watchOut:
        'Fact: the sources disagree on automation (S2): Herbst and colleagues require the adaptation to be autonomic, while NIST allows provisioning that is only sometimes automatic. Fact: Herbst and colleagues note that existing definitions were inconsistent, and that NIST draws an idealized picture of unlimited resources. Inference: elasticity is bounded by scalability; a system that cannot use more resources gains nothing from receiving them faster.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['herbst-2013', 'Definition; core aspects speed and precision; criticism of earlier definitions; difference from scalability', '§1; §2.2 Definition; §2.3; §2.4 Differentiation', 'defines'],
        ['nist-sp-800-145-2011', 'Rapid elasticity as an essential characteristic: capabilities provisioned and released, sometimes automatically, with demand', '§2, Essential Characteristics, Rapid elasticity', 'defines'],
      ],
    },
    {
      id: 'big-data',
      title: 'big data',
      type: 'concept',
      aliases: [],
      definition: 'A body of data whose volume, variety, velocity, or variability is so great that storing, processing, and analyzing it efficiently requires a scalable architecture and specific technology.',
      scopeNote:
        'Covers the data and the need it creates. The practice of extracting knowledge from data is data science; the scaling approaches that big data systems rely on are horizontal scaling and scalability.',
      explanation:
        'NIST defines big data as extensive datasets, primarily in the characteristics of volume, variety, velocity, and variability, that require a scalable architecture for efficient storage, manipulation, and analysis. It notes that the definition joins a property of the data to the need for an architecture that scales, and that the innovation is horizontal scaling across clusters of independent nodes. De Mauro, Greco, and Grimaldi surveyed existing definitions and define big data as the information asset characterized by such high volume, velocity, and variety as to require specific technology and analytical methods for its transformation into value.',
      use: 'Use the term for the situation, not a size threshold: the data have outgrown what one machine or conventional tools can store or process in the time needed. Name which characteristic drives the problem, since volume, velocity, and variety call for different designs.',
      example:
        'A utility collects readings from two million smart meters every 15 minutes. The volume and arrival rate exceed what its relational warehouse can load and query in time, so it spreads storage and processing across a cluster.',
      watchOut:
        'Fact: NIST notes that big data is a catch-all term and that the definitions it samples vary widely. Fact: the defining sources differ (S2): NIST names four characteristics, including variability, and frames the need as an architecture; De Mauro and colleagues name three, and add analytical methods and value. Inference: what counts as big data shifts as hardware improves; the term describes a gap between data and tools, not a fixed size.',
      authority: 'standard',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['store', 'use'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-sp-1500-1r2-2019', 'Definition by volume, variety, velocity, and variability and the need for a scalable architecture; horizontal scaling as the innovation; sampled definitions', '§2 Terms and Definitions, p. 6; §3.1 Big Data Definitions', 'defines'],
        ['de-mauro-2016', 'Definition as an information asset of high volume, velocity, and variety requiring specific technology and analytical methods', 'Abstract, Findings', 'defines'],
      ],
    },
    // AS.DS Distribution
    {
      id: 'logical-clock',
      title: 'logical clock',
      type: 'design',
      aliases: [],
      definition: 'A mechanism that assigns each event in a distributed system a timestamp, without reference to physical time, such that an event that happened before another always receives the smaller timestamp.',
      scopeNote:
        'Covers the mechanism and its common forms: scalar clocks (Lamport clocks) and vector clocks are described here. Clocks that keep physical time, and their synchronization, are not this entry.',
      explanation:
        'Lamport introduced logical clocks in 1978: a clock is just a way of assigning a number to an event, thought of as the time it occurred, implemented by counters with no timing mechanism. His clock condition requires that if event a happened before event b, then C(a) is less than C(b); each process increments its counter between events and sets it past the timestamp carried by any message it receives. Raynal and Singhal define a logical clock as a function that maps each event to a timestamp in a time domain, and describe scalar, vector, and matrix forms. Vector clocks are strongly consistent: comparing two timestamps shows whether one event causally preceded the other.',
      use: 'Use logical clocks to order events across machines whose physical clocks cannot be trusted to agree, for example to order updates to replicas or to detect concurrent, conflicting writes. Choose scalar clocks when a total order consistent with causality is enough, and vector clocks when you must tell concurrent events apart.',
      example:
        'Two replicas of a shopping cart accept updates while disconnected. Each update carries a vector timestamp. When they reconnect, the timestamps show that two updates were concurrent, so the system merges them instead of letting the later wall-clock time silently overwrite one.',
      watchOut:
        'Fact: Raynal and Singhal note that scalar clocks are not strongly consistent: a smaller timestamp does not prove that one event caused the other. Fact: they list uses such as keeping replicated databases consistent, detecting inconsistencies between replicas, and deadlock detection. Fact: Lamport shows that ordering by logical clocks can still differ from the order users perceive in physical time, and adds physical clocks to remove such anomalies. Inference: vector clocks grow with the number of processes, which limits them in very large systems.',
      authority: 'established',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'database-administrator', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-12-10',
      sources: [
        ['lamport-1978', 'Clock as a way of assigning a number to an event; clock condition; implementation rules; anomalies and physical clocks', 'Logical Clocks; Anomalous Behavior; Physical Clocks', 'defines'],
        ['raynal-singhal-1996', 'Logical clock as a function from events to a time domain; scalar, vector, and matrix clocks; strong consistency; applications', 'Logical clocks: a mechanism to capture causality; Scalar time; Vector time', 'defines'],
      ],
    },
    {
      id: 'distributed-file-system',
      title: 'distributed file system',
      type: 'design',
      aliases: [{ term: 'DFS', type: 'abbreviation' }],
      definition: 'A file system whose files are stored across several machines and storage devices, and which uses a network protocol to let many clients share access to them as if they were local.',
      scopeNote:
        'Covers the system that stores and serves files across machines. A database spread over nodes under one database management system is a distributed database.',
      explanation:
        'Silberschatz and Galvin define a distributed file system as a distributed implementation of the classical time-sharing model of a file system, in which multiple users share files and storage resources; it manages sets of dispersed storage devices and, ideally, hides whether a file is local or remote. Minhas and Floratou define it as a system that uses a network protocol to let multiple clients transparently share access to files stored in a distributed fashion on one or more machines. It offers the usual file operations, access controls, and a global namespace, and files are sometimes replicated for redundancy and availability.',
      use: 'Use one when many machines must read and write the same large files, as in batch processing over a cluster or a data lake built on files. Check its consistency semantics and how it places replicas, since these differ widely between systems.',
      example:
        'A cluster of 50 nodes stores a 40-terabyte log archive in a distributed file system. Each file is split into blocks kept on three different nodes; a processing job reads the blocks on the nodes where they live, and a failed disk loses no data.',
      watchOut:
        'Fact: the defining sources differ in genus (S2): Silberschatz and Galvin define an implementation of a file-system model, Minhas and Floratou a system using a network protocol; both stress transparent sharing. Fact: Minhas and Floratou describe transparency as the ideal, a natural extension of the local file system. Inference: transparency is rarely complete; remote access is slower and can fail in ways a local disk does not, and many such systems relax local file semantics for scale.',
      authority: 'established',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'database-administrator', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-12-10',
      sources: [
        ['silberschatz-galvin-1998-slides', 'Definition; dispersed storage devices; transparency', 'Module 17, slides 17.2 Background, 17.3 Naming and Transparency', 'defines'],
        ['minhas-floratou-2018', 'Definition; file operations, permissions, global namespace, replication', 'Definition', 'defines'],
      ],
    },
    // AS.DT System types
    {
      id: 'database-management-system',
      title: 'database management system',
      type: 'design',
      aliases: [{ term: 'DBMS', type: 'abbreviation' }],
      definition: 'A software system that creates, stores, and maintains databases and manages access to the data they hold.',
      scopeNote:
        'Covers the software. The data it manages is the database; Elmasri and Navathe call the two together a database system. Its kinds by workload or data model, such as transactional, analytical, NoSQL, and in-memory, have their own entries.',
      explanation:
        'Elmasri and Navathe define a database management system as a software package or system that facilitates the creation and maintenance of a computerized database. Ramakrishnan defines it as a software package designed to store and manage databases. The reasons to use one, rather than files managed by each program, include data independence and efficient access, data integrity and security, uniform administration, and concurrent access with recovery from crashes.',
      use: 'Choose a database management system when several programs or people must share data reliably over time. Choose among its kinds by the workload, the data model, and the guarantees needed, not by habit.',
      example:
        'A clinic keeps appointments in spreadsheets, and two receptionists double-book a room. Moving the data into a database management system lets both work at once: the system enforces that a room has one booking per slot and keeps the data safe if a computer crashes.',
      watchOut:
        'Fact: Ramakrishnan lists data independence, integrity, security, concurrent access, and recovery as reasons to use one. Inference: "database" is often used for the software, the data, or both; say which is meant. Inference: what a given system guarantees for concurrency and durability varies widely between products and settings.',
      authority: 'established',
      foundation: true,
      roles: [],
      lifecycle: ['store'],
      reviewed: '2026-12-10',
      sources: [
        ['elmasri-navathe-2016-slides', 'Definitions of database, DBMS, and database system', 'ch. 1 slides, slide 1-7 Basic Definitions', 'defines'],
        ['ramakrishnan-1997-slides', 'Definition; reasons to use a DBMS', 'Module 1 Lecture 1, slides 1-2, What Is a DBMS?; Why Use a DBMS?', 'defines'],
      ],
    },
    {
      id: 'document-database',
      title: 'document database',
      type: 'design',
      aliases: [{ term: 'document store', type: 'synonym' }],
      definition: 'A NoSQL database that stores each record as a document of named, possibly nested fields under a key, and indexes the documents so they can be searched by their contents as well as by the key.',
      scopeNote:
        'Covers the system category. The data model it implements is the document model (DM.NR). A store that can find a value only by its key is a key-value store.',
      explanation:
        'NIST describes the document store as a variant of key-value storage in which the document in the value field can be indexed and searched, not just the key. Cattell defines document stores as systems that store documents, which are indexed, with a simple query mechanism. In his terms a document allows values to be nested documents or lists as well as scalars, and its attribute names are defined for each document at run time, not in a global schema.',
      use: 'Choose one when records are naturally self-contained and vary in structure, and are usually read and written whole, such as product catalogs or user profiles. Model data around the documents that applications fetch together, and check how the system handles queries and updates that span documents.',
      example:
        'An online store keeps each product as one document holding its name, price, and a list of attributes that differ by product type: sizes for shirts, voltage for lamps. A search for lamps under 40 watts uses an index on the nested attribute.',
      watchOut:
        'Fact: Cattell lists a simple call-level interface, in contrast to a SQL binding, and a weaker concurrency model than ACID transactions among the key features of NoSQL systems. Fact: NIST classes the document store as a variant of the key-value structure, while Cattell lists it as a separate category. Inference: because documents carry no global schema, the schema moves into application code and drifts unless it is checked.',
      authority: 'standard',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'database-administrator', level: 'core' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-sp-1500-1r2-2019', 'Document store as a key-value variant whose value can be indexed and searched', '§4.2.2 Non-relational Platforms (NoSQL)', 'defines'],
        ['cattell-2010', 'Document stores as systems that store indexed documents with a simple query mechanism; definition of a document', '§1.3 Data Model Terminology; §1.4 Data Store Categories', 'defines'],
      ],
    },
    {
      id: 'relational-database',
      title: 'relational database',
      type: 'design',
      aliases: [],
      definition: 'A database organized as a set of relations, each a uniquely named table whose rows are tuples of values over the same columns.',
      scopeNote:
        'Covers the database structured as relations. The formal model behind it is the relational model (DM.RD). The software that manages one, a relational database management system (RDBMS), is a kind of database management system and is described here.',
      explanation:
        'Ramakrishnan and Gehrke define a relational database as a set of relations, where each relation has a schema, naming the relation and each column with its type, and an instance, a table of distinct rows. Zaïane’s course notes describe it as a collection of tables, each with a unique name, in which a row represents a relationship among a set of values. Most operational systems keep their data in relational databases managed by relational database management systems, which query them with declarative languages based on relational algebra.',
      use: 'Use a relational database when data has a stable structure, must satisfy integrity constraints, and is queried in ways not all known in advance. Design the relations from a data model and normalize them, then denormalize only for measured performance needs.',
      example:
        'A library keeps tables for books, members, and loans. A loan row holds a book identifier, a member identifier, and dates; one query joins the three tables to list overdue books with the members who hold them.',
      watchOut:
        'Fact: Ramakrishnan and Gehrke note that all rows of a relation are distinct, so a relation is a set. Inference: SQL tables may hold duplicate rows, so a table in a relational database management system is not always a relation in this strict sense. Fact: Zaïane’s notes are course notes that follow a textbook, so they count only as practitioner work for this entry’s authority. Inference: "relational database" is used loosely for the database, the software, or both.',
      authority: 'emerging',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-12-10',
      sources: [
        ['ramakrishnan-gehrke-2003-slides', 'Relational database as a set of relations; schema and instance; rows distinct', 'Ch. 3 slides, slide 3 Relational Database: Definitions', 'defines'],
        ['zaiane-1995-cmpt354', 'Collection of uniquely named tables; a row as a relationship among values', 'ch. 3, Structure of Relational Database', 'defines'],
      ],
    },
    {
      id: 'graph-database',
      title: 'graph database',
      type: 'design',
      aliases: [{ term: 'graph database system', type: 'synonym' }],
      definition: 'A NoSQL database designed for data best represented as nodes with an open number of connections between them, which stores and queries those connections directly while following the basic principles of database systems.',
      scopeNote:
        'Covers the system category. The data models it implements, such as the property graph model and RDF, are DM.NR. A knowledge graph, a graph built to convey shared knowledge, is MS.VO.',
      explanation:
        'DAMA-DMBOK describes a graph database as designed for data whose relations are well represented as nodes with an undetermined number of connections, such as social relations, transport links, or road maps, where queries traverse the graph to find shortest routes or nearest neighbors. Angles defines a graph database system as one specifically designed for managing graph-like data following the basic principles of database systems, and notes that its fundamental abstraction is its database model; most current systems are designed to store property graphs.',
      use: 'Choose one when the questions are about paths and connections of unknown length, such as who is linked to whom through several steps, and when such traversals would need many self-joins in a relational database. Model the queries first, since a graph that is cheap to traverse one way can be expensive another way.',
      example:
        'A fraud team stores customers, devices, cards, and addresses as nodes, with edges for each use. A query finds every account within four steps of a confirmed fraudster through shared devices or cards, which would take a chain of joins in tables.',
      watchOut:
        'Fact: DMBOK notes that such traversals can be complex and time-consuming to navigate with a traditional relational database. Fact: DMBOK groups graph databases under NoSQL; Angles stresses that they follow the basic principles of database systems. Inference: graph databases do not suit every query; aggregations over many nodes are often faster in columnar analytical stores.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'database-administrator', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-12-10',
      sources: [
        ['dama-dmbok2-2017', 'Graph database designed for data well represented as nodes with an undetermined number of connections; uses; traversal is hard in a relational database', 'ch. 5 §1.3.4.6.4 Graph, p. 144', 'defines'],
        ['angles-2018', 'Graph database system as one designed for graph-like data following database principles; database model as its abstraction', '§1 Introduction, p. 1', 'defines'],
      ],
    },
    {
      id: 'search-engine-data-system',
      title: 'search engine (data system)',
      type: 'design',
      aliases: [],
      definition: 'A software system that applies information retrieval techniques to a large collection, usually of text, comparing each query with the stored items and returning those that match, typically as a ranked list.',
      scopeNote:
        'Covers the category of data system. Finding material that satisfies an information need is information retrieval (ML.RS); the index structure it relies on is the inverted index. A web search service is one kind, not the whole category.',
      explanation:
        'Croft, Metzler, and Strohman define a search engine as the practical application of information retrieval techniques to large-scale text collections, and note that from the mid-1980s the term gradually replaced "information retrieval system" as the name for software that compares queries to documents and produces ranked lists. They distinguish web, enterprise, desktop, and open source search engines. Weik defines a search engine as a computer program based on a specific search strategy and used to search a file, record, or database.',
      use: 'Choose a search engine, rather than a general database query, when users search text by words and expect the most relevant items first. Plan the indexing pipeline, the update delay, and how relevance will be tested.',
      example:
        'A law firm indexes two million documents. A lawyer types "indemnity cap software license" and gets the 20 most relevant contracts in under a second, ranked by how well each matches, instead of filtering rows by exact field values.',
      watchOut:
        'Fact: the defining sources differ in scope (S2): Croft and colleagues tie the term to large text collections and ranking, while Weik covers any program that searches a file, record, or database. Fact: Croft and colleagues note that the term was first used for specialized text-search hardware. Inference: a search engine usually trades transactional guarantees for fast, ranked retrieval; it is rarely the system of record.',
      authority: 'established',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'information-records-manager', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['croft-2015', 'Definition as the practical application of IR to large text collections; history of the term; kinds of search engine', '§1.3 Search Engines', 'defines'],
        ['weik-2000', 'Definition as a computer program based on a search strategy, used to search a file, record, or database', 'search engine', 'defines'],
      ],
    },
    {
      id: 'in-memory-database',
      title: 'in-memory database',
      type: 'design',
      aliases: [
        { term: 'main memory database system', type: 'synonym' },
        { term: 'in-memory DBMS', type: 'synonym' },
        { term: 'MMDB', type: 'abbreviation' },
      ],
      definition: 'A database management system that keeps the primary copy of its data permanently in main memory, rather than on disk, and is designed around that.',
      scopeNote:
        'Covers systems whose primary copy lives in memory. A disk-based system that caches pages in memory uses a buffer pool and is not this entry.',
      explanation:
        'Garcia-Molina and Salem define a main memory database system as one in which data resides permanently in main physical memory; a conventional system may cache data in memory, but its primary copy lives on disk. Boncz defines it as a database management system that primarily relies on main memory for data storage, and lists in-memory DBMS as a synonym. Removing disk I/O as the main cost changes the design: data layouts and indexes are tuned for processor caches, and durability comes from logging to stable storage, non-volatile memory, or replication to a standby.',
      use: 'Choose one when response times must be very short or predictable and the working data fit in memory, such as trading, telecommunications, or a fast tier in front of a disk-based system. Check how it makes committed data durable, since memory is volatile.',
      example:
        'A payments switch checks each card transaction against limits and recent activity within two milliseconds. It keeps all account state in an in-memory database, logs each change to disk, and fails over to a replica kept in step.',
      watchOut:
        'Fact: Garcia-Molina and Salem note that main memory is normally volatile and more exposed to software errors than disk. Fact: Boncz notes that most such systems offer ACID properties through transaction logging, non-volatile memory, or replication with failover. Fact: Graefe notes that cost per gigabyte rules out in-memory databases in most cases. Inference: the falling cost of memory widens where they fit, but data that outgrow memory force a redesign.',
      authority: 'established',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-12-10',
      sources: [
        ['garcia-molina-salem-1992', 'Definition; difference from caching in conventional systems; properties of main memory', 'Abstract; §I Introduction', 'defines'],
        ['boncz-2009', 'Definition; synonyms; performance, durability mechanisms, and uses', 'Synonyms; Definition; Main Text', 'defines'],
        ['graefe-2009-buffer-pool', 'Cost constraints prohibit in-memory databases in most cases', 'Definition'],
      ],
    },
    // AS.OP Database operations
    {
      id: 'service-level-agreement',
      title: 'service level agreement',
      type: 'practice',
      aliases: [
        { term: 'SLA', type: 'abbreviation' },
      ],
      definition: 'An agreement between a service provider and one or more customers that sets out the service, the performance levels expected of it, and the consequences of meeting or missing them.',
      scopeNote:
        'Covers the agreement. The internal targets it contains are service level objectives; an agreement on the data exchanged between a producer and its consumers is a data contract (GV.OA).',
      explanation:
        'NIST SP 800-47 defines a service-level agreement as a commitment between a service provider and one or more customers that addresses specific aspects of the service, such as responsibilities, the type of service, expected performance (reliability, quality, response times), and requirements for reporting, resolution, and termination; SLAs are often part of a formal contract. Beyer and colleagues define SLAs as explicit or implicit contracts with users that include the consequences of meeting or missing the service level objectives they contain, most visibly financial ones such as rebates or penalties.',
      use: 'Write one when a team depends on a service it does not run, or offers a data service to others. Keep its promises looser than the internal objectives, so that the provider is warned before the agreement is breached, and state how each level is measured.',
      example:
        'A data platform team agrees with finance that the daily revenue tables will be loaded by 6 a.m. on 99% of business days each quarter, with a root-cause report for each miss and a service credit if the quarter falls short.',
      watchOut:
        'Fact: Beyer and colleagues give a test: if missing the objective has no explicit consequence, it is an objective, not an agreement. Fact: NIST notes that SLAs are often part of a formal contract and suggests one when the loss of availability of an exchange would have moderate or high impact. Inference: an agreement whose levels cannot be measured by both parties invites disputes.',
      authority: 'standard',
      roles: [
        { role: 'data-product-manager', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-sp-800-47r1-2021', 'Definition as a commitment between provider and customers; contents; often part of a formal contract; when to use one', '§3.1.5.4 Service-Level Agreement; Glossary', 'defines'],
        ['beyer-2016', 'SLAs as contracts with consequences of meeting or missing the SLOs they contain; the consequence test', 'ch. 4 Service Level Terminology: Agreements', 'defines'],
      ],
    },
    {
      id: 'service-level-objective',
      title: 'service level objective',
      type: 'concept',
      aliases: [
        { term: 'SLO', type: 'abbreviation' },
      ],
      definition: 'A target value or range for a measured level of a service, to be maintained over a stated period.',
      scopeNote:
        'Covers the target. The measure it is set on, such as request latency or the share of successful requests, is a service level indicator (SLI), described here. A target with agreed consequences for missing it is part of a service level agreement.',
      explanation:
        'Beyer and colleagues define an SLO as a target value or range of values for a service level that is measured by a service level indicator (SLI), a carefully defined quantitative measure of some aspect of the service, so that an SLO takes the form SLI at or below a target, or between bounds. Keller and Ludwig define a service level objective as a commitment to maintain a particular state of the service in a given period, with an obliged party, validity periods, and an expression of what is promised.',
      use: 'Set objectives on the few indicators users actually feel, such as freshness of a table or latency of a query service, and over a window long enough to be meaningful. Use the gap between the objective and perfection as an error budget that decides when to slow changes and fix reliability.',
      example:
        'A team sets the objective that 99% of dashboard queries return within 2 seconds over each rolling 28 days. When a release pushes the figure to 98.5%, the team pauses new features until it recovers.',
      watchOut:
        'Fact: the defining sources differ in emphasis (S2): Beyer and colleagues define a target for a measured indicator, Keller and Ludwig a commitment to a state of the service over a period. Fact: Beyer and colleagues note that insisting that objectives be met 100% of the time is unrealistic and undesirable, and recommend an error budget instead. Inference: an objective on an indicator that users do not feel can be met while users suffer.',
      authority: 'established',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-product-manager', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['beyer-2016', 'Definitions of SLI and SLO; the SLI-target form; example latency objective', 'ch. 4 Service Level Terminology: Indicators; Objectives', 'defines'],
        ['keller-ludwig-2002', 'SLO as a commitment to maintain a state of the service in a period; its elements', 'Service Level Objectives', 'defines'],
      ],
    },
    {
      id: 'observability',
      title: 'observability',
      type: 'concept',
      aliases: [],
      definition: 'A property of a system of exposing enough information through its external outputs, such as metrics, logs, and traces, for its operators to understand its internal state and act on it.',
      scopeNote:
        'Covers the property of a running system. Monitoring, the collection and checking of predefined metrics, is described here as a subset. Checking the quality of the data a system carries is data quality monitoring (DQ.VM).',
      explanation:
        'The CNCF Cloud Native Glossary defines observability as a system property that defines the degree to which a system can generate actionable insights, so that users can understand its state from external outputs and take corrective action. Araujo and colleagues define it as a characteristic of systems that provide information about their internal states through external output, a notion taken from control theory: the more observable a system, the easier its current and past behavior are to understand. They name metrics, logs, and traces as the three instrumentation domains, and treat observability as a superset of monitoring.',
      use: 'Build it in: emit metrics for the service level indicators that matter, structured logs, and traces that follow a request or a batch across components, with shared identifiers. Judge it by whether the team can explain a new kind of failure from the outputs alone, without deploying new code.',
      example:
        'A nightly pipeline finishes two hours late. Traces show that one join stage waited 90 minutes for a lock in the warehouse, and the warehouse logs show which other job held it, so the team fixes the schedule the same morning.',
      watchOut:
        'Fact: Araujo and colleagues note that moving from monitoring to observability adds volume and variety of data, which needs its own storage and query technology. Fact: the CNCF glossary notes that how observable a system is affects its operating and development costs. Inference: collecting more telemetry does not by itself make a system observable; the outputs must answer the questions operators actually ask.',
      authority: 'emerging',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['cncf-glossary-observability', 'Definition as a system property; understanding state from external outputs; effect on costs', 'Observability', 'defines'],
        ['araujo-2024', 'Definition from control theory; metrics, logs, and traces; superset of monitoring; data volume', '§1.2.2 Observability', 'defines'],
      ],
    },
    // AS.QP Query processing
    {
      id: 'cardinality-estimation',
      title: 'cardinality estimation',
      type: 'technique',
      aliases: [],
      definition: 'A query optimization task that estimates the number of rows each operator or sub-plan of a query will produce, so that the optimizer can compare the costs of alternative plans.',
      scopeNote:
        'Covers the estimate of result sizes. The cardinality of a relationship in a data model, how many instances of one entity relate to another, is a different idea (DM.CL).',
      explanation:
        'Lan, Bao, and Peng define cardinality estimation as the ability to estimate the tuples generated by an operator, used by the cost model to calculate the cost of that operator. Yi and colleagues call it a fundamental task in query optimization that helps the optimizer choose efficient join strategies by estimating the result sizes of query sub-plans. Because the order of joins is chosen from these estimates, their accuracy directly affects plan quality. Classical optimizers estimate from statistics such as histograms and distinct counts; learned estimators use models trained on data or past queries.',
      use: 'When a query is slow, compare the optimizer’s estimated row counts with the actual counts in its plan: large gaps usually explain a poor join order. Keep statistics current, and add statistics on correlated columns where the system allows it.',
      example:
        'An optimizer estimates that a filter on city and postal code keeps 1,000 rows, assuming the two columns are independent; in fact it keeps 40,000, because postal code determines city. It chooses a nested-loop join that would suit 1,000 rows, and the query runs for minutes instead of seconds.',
      watchOut:
        'Fact: Lan and colleagues report that cost models introduce errors of at most about 30%, while cardinality estimation can easily be wrong by orders of magnitude; they trace the errors to correlated columns within a table, multi-join queries, and user-defined functions in conditions. Fact: Yi and colleagues note that most cost-based optimizers approximate join cardinalities from single-table estimates combined with heuristics. Fact: they note that in multi-join queries errors propagate and grow from the leaves to the root of the plan.',
      authority: 'emerging',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['lan-2021', 'Definition; role in the cost model; size of estimation errors and their causes', '§2.1 Cardinality Estimation', 'defines'],
        ['yi-2025', 'Fundamental task in query optimization; estimating result sizes of sub-plans; effect on join order', '§1 Introduction, opening paragraph', 'defines'],
      ],
    },
    {
      id: 'dataframe',
      title: 'dataframe',
      type: 'design',
      aliases: [{ term: 'data frame', type: 'variant' }],
      definition: 'A two-dimensional data structure of rows and columns, both ordered and labeled, in which each column holds values of one domain, manipulated through operators in a programming environment.',
      scopeNote:
        'Covers the data structure and its operators. A relation in the relational model, which is an unordered set of tuples with a declared schema, is a different idea (DM.RD).',
      explanation:
        'Petersohn and colleagues define a dataframe formally as an array of entries with a vector of row labels, a vector of column labels, and a vector of column domains, the schema, any of which may be left unspecified and induced from the data. Dataframes were introduced in the S language in 1990. London and Sehgal describe them as two-dimensional collections of data, like tables or spreadsheets, in which each row is an observation, each column a named variable, and each row carries an index label.',
      use: 'Use dataframes for interactive preparation and analysis of data that fits the engine’s limits, when the work mixes relational operations with reshaping, ordering, and statistics. For data larger than one machine, use a distributed engine with the same model, or push the work to a database.',
      example:
        'An analyst loads a CSV of daily sales into a dataframe, fills missing prices, pivots stores into columns, and computes a seven-day moving average per store, checking the result after each step.',
      watchOut:
        'Fact: Petersohn and colleagues stress that dataframes are not quite relations, matrices, or tensors: rows and columns are ordered, row and column labels are data, and the schema can be induced lazily. Fact: they note that this ordering makes some operators non-commutative, which complicates query optimization. Inference: code that relies on row order or position can give different results after a change of engine.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-12-10',
      sources: [
        ['petersohn-2020', 'Formal definition; history in S; differences from relations; ordering and query planning', '§4.1 A Brief History of Dataframes; §4.2 Dataframe Data Model, Definition 4.1; §5.2 Order and Equivalence', 'defines'],
        ['london-sehgal-2025', 'Dataframes as two-dimensional collections with named columns and labeled rows', 'ch. 5 DataFrames, opening', 'defines'],
      ],
    },
    {
      id: 'predicate-pushdown',
      title: 'predicate pushdown',
      type: 'technique',
      aliases: [],
      definition: 'A query optimization technique that moves selection predicates down a query plan, toward its leaves or into the data source, so that rows are filtered as early as possible.',
      scopeNote:
        'Covers moving filters earlier in a plan. Using stored metadata to avoid reading blocks or files that cannot match a filter is data skipping.',
      explanation:
        'Levy, Mumick, and Sagiv call predicate pushdown a common and important optimization technique for pushing selection predicates down a query graph so that selections are applied as early as possible during evaluation. Bártík, Strobl, and Holubová describe it as moving filters toward the leaves of a query execution plan so that they are evaluated before unnecessary intermediate results are retrieved. Early filtering shrinks intermediate results, and with them the cost of every later join, sort, and transfer; in systems that read external files or remote sources, pushing the filter into the reader saves I/O and network transfer too.',
      use: 'Write filters so that the optimizer can push them: on base columns, without functions that hide the column, and before views or subqueries that block movement. Check the plan to see where each filter is applied.',
      example:
        'A query joins a billion-row orders table with customers and then keeps orders from 2026. The optimizer pushes the date filter below the join and into the scan of the order files, so only one year’s rows are read and joined.',
      watchOut:
        'Fact: Levy and colleagues note that plain predicate pushdown works only on hierarchical queries, nonrecursive queries without common subexpressions, and propose moving predicates around a plan more generally. Fact: Bártík and colleagues note that in multi-model systems pushdown is not merely an algebraic rewrite, since a filter is expressed over a unified schema shared by several data models. Inference: a filter wrapped in a function or applied after an outer join often cannot be pushed without changing the result.',
      authority: 'emerging',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['levy-1994', 'Predicate pushdown as pushing selection predicates down a query graph; limit to hierarchical queries; predicate move-around', '§1 Introduction', 'defines'],
        ['bartik-2026', 'Moving filters toward the leaves of a plan; benefits; multi-model translation', '§3.2 Model-Aware Predicate Pushdown', 'defines'],
      ],
    },
    {
      id: 'relational-algebra',
      title: 'relational algebra',
      type: 'design',
      aliases: [],
      definition: 'A formal query language whose operations, such as selection, projection, product, union, difference, and join, each take one or two relations as input and produce a new relation.',
      scopeNote:
        'Covers the algebra and its operators. The relational model, which it was defined for, is DM.RD; declarative query languages build on it.',
      explanation:
        'Silberschatz, Korth, and Sudarshan define relational algebra as an algebraic language consisting of a set of operations that take one or two relations as input and produce a new relation, with six basic operators: select, project, union, set difference, Cartesian product, and rename. Tannen defines it formally as a many-sorted algebra whose sorts are the natural numbers, the elements of sort n being finite n-ary relations. Its operators were already described in Codd’s founding paper, and Codd showed its equivalence with the relational calculus, which makes it the standard for relational completeness. Because every operator yields a relation, operators compose into expressions, and query optimizers rewrite those expressions into cheaper equivalent ones.',
      use: 'Use it to reason about what a query means and whether two queries are equivalent, and to read query plans, which are trees of algebra-like operators. When a rewrite is proposed for speed, check it against the algebra’s equivalences.',
      example:
        'To list the names of customers in Toronto who placed an order in 2026, one algebra expression selects 2026 orders, joins them to customers, selects Toronto, and projects the names. An optimizer can move the Toronto selection below the join because the two expressions are equivalent.',
      watchOut:
        'Fact: Tannen describes the algebra in an unnamed perspective, with selection, projection, product, union, and difference, and some operators, such as the join, only in the named perspective. Fact: Tannen notes that the algebra is equivalent to the domain-independent relational calculus. Inference: SQL departs from the algebra, since tables can hold duplicate rows and nulls, so equivalences that hold in the algebra may not hold in SQL.',
      authority: 'established',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['silberschatz-korth-sudarshan-2019-slides', 'Definition as an algebraic language over relations; six basic operators', 'ch. 2 slides, slide 2.11 Relational Algebra', 'defines'],
        ['tannen-2018', 'Formal definition as a many-sorted algebra; history from Codd; equivalence with the relational calculus; named and unnamed perspectives', 'Definition; Key Points, para 1', 'defines'],
      ],
    },
    // AS.SE Storage engines
    {
      id: 'inverted-index',
      title: 'inverted index',
      type: 'design',
      aliases: [{ term: 'inverted file', type: 'synonym' }],
      definition: 'An index that holds, for each term in a vocabulary, a list of the identifiers of the documents that contain the term, often with the positions or frequencies of its occurrences.',
      scopeNote:
        'Covers the index structure. The search engines and retrieval methods built on it are AS.DT and ML.RS. Alternatives for text, such as suffix arrays and signature files, are described here.',
      explanation:
        'Zobel and Moffat define the inverted file as a collection of lists, one per term, recording the identifiers of the documents containing that term, and call it the most efficient index structure for text query evaluation. It has two parts: a vocabulary of distinct terms, and for each term an inverted list, or postings, of documents and usually term frequencies or positions. Croft, Metzler, and Strohman define an inverted index as containing a list for every index term of the documents that contain it, inverted in the sense that a document file lists the terms of each document. To answer a query, the engine reads only the lists of the query terms.',
      use: 'Use it for any search by words or tokens over a large collection: full-text search, log search, or tag lookups. Decide what to index per occurrence (presence, frequency, positions), since this trades index size against the queries it can answer, such as phrases.',
      example:
        'A collection of one million support tickets is indexed by word. The list for "refund" holds the 42,000 tickets that contain it, and the list for "duplicate" 9,000; a search for both intersects the two lists and never reads the other tickets.',
      watchOut:
        'Fact: Zobel and Moffat consider suffix arrays and signature files and find them not useful for general-purpose text querying. Fact: Croft and colleagues note that there are many variations of inverted indexes, and that the form used is one of the most important aspects of a search engine. Inference: inverted lists for very common terms are long and costly to process, which is why engines compress them and often skip such terms.',
      authority: 'established',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'database-administrator', level: 'adjacent' },
      ],
      lifecycle: ['store', 'use'],
      reviewed: '2026-12-10',
      sources: [
        ['zobel-moffat-2006', 'Definition of the inverted file; vocabulary and inverted lists; alternatives', '§3 Indexing and Query Evaluation; §11', 'defines'],
        ['croft-2015', 'Definition of the inverted index; the sense of inverted; variations', '§2.2 Basic Building Blocks', 'defines'],
      ],
    },
    {
      id: 'data-skipping',
      title: 'data skipping',
      type: 'technique',
      aliases: [],
      definition: 'A storage access technique that keeps summary metadata, such as minimum and maximum values, for each block or file of a data set and uses it to skip blocks or files that cannot satisfy a query’s filter.',
      scopeNote:
        'Covers skipping by per-block or per-file metadata. Partition pruning, which skips whole partitions by their partitioning key, is a special case described here. Moving filters earlier in a query plan is predicate pushdown.',
      explanation:
        'Sun describes the idea of data skipping as maintaining metadata for all columns, not just the partitioning column, for data blocks finer than partitions, such as the minimum and maximum values in each block; before scanning a block, the query’s filter is checked against the metadata, and the block is skipped if it cannot match. Ta-Shma and colleagues define data skipping as reducing I/O for SQL queries by skipping irrelevant data objects (files) based on their metadata, which may include min/max values, value lists, or Bloom filters. The technique matters most in analytical systems that scan large columnar files, where most blocks can be ruled out without reading them.',
      use: 'Use it for large analytical tables filtered on a few columns. Sort or cluster the data on those columns, so that each block covers a narrow range of values; otherwise the metadata rules out few blocks.',
      example:
        'A table of 5 billion sensor readings is stored in 20,000 files, each with the minimum and maximum temperature it holds. A query for readings above 90 degrees checks the metadata and reads the 120 files whose maximum exceeds 90.',
      watchOut:
        'Fact: Sun notes that data skipping resembles indexing but differs: blocks are large and read sequentially, and they can hold a columnar layout, where tree indexes cause random access. Fact: Ta-Shma and colleagues note that the technique is called a synopsis or a zone map in some products, often limited to min/max metadata. Inference: skipping works only as well as the data layout; randomly ordered data give every block a wide range, so little is skipped.',
      authority: 'emerging',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
      ],
      lifecycle: ['store', 'use'],
      reviewed: '2026-12-10',
      sources: [
        ['sun-2017', 'The idea of data skipping; block metadata; partition pruning; difference from indexing', '§1.2 What is Data Skipping', 'defines'],
        ['ta-shma-2020', 'Data skipping as skipping objects by their metadata; kinds of metadata; product names', 'Abstract; §I Introduction', 'defines'],
      ],
    },
    // AS.TC Transactions
    {
      id: 'snapshot-isolation',
      title: 'snapshot isolation',
      type: 'concept',
      aliases: [{ term: 'SI', type: 'abbreviation' }],
      definition: 'An isolation level in which each transaction reads from a snapshot of the data committed before it started, and may commit only if no concurrent transaction has already committed a write to the same data.',
      scopeNote:
        'Covers the isolation level. Its usual implementation, keeping several versions of each item, is multi-version concurrency control. Isolation level is the general idea.',
      explanation:
        'Berenson and colleagues introduced snapshot isolation as an isolation level in which each transaction reads data from a snapshot of the committed data as of its start; it is never blocked reading, sees its own writes, and does not see updates by transactions that commit after it started. A transaction commits only if no other transaction that committed during its run wrote data it also wrote, a rule they call first-committer-wins, which prevents lost updates. Fekete defines it as a multi-version concurrency control approach under which a transaction never observes effects of transactions that overlap it in duration, as if it worked on a private snapshot of the database.',
      use: 'Use it where reads must not block writes, such as reporting queries over a busy transactional database, and where the application can tolerate, or guard against, write skew. For invariants that span several rows, add explicit checks or locks, or use serializable isolation.',
      example:
        'Two doctors are on call and a rule says at least one must stay on call. Each, in a separate transaction under snapshot isolation, sees that the other is on call and takes themselves off. Both commit because they wrote different rows, and no one is left on call: the write skew anomaly.',
      watchOut:
        'Fact: Berenson and colleagues show that snapshot isolation avoids the ANSI phenomena but is not serializable, and place it between READ COMMITTED and REPEATABLE READ; write skew can occur. Fact: Fekete notes that it prevents many anomalies that serializability prevents, but not all. Fact: the defining sources differ in genus (S2): Berenson and colleagues define an isolation level, Fekete a concurrency control approach. Inference: products have used the name of a stronger level for snapshot isolation, so check what a level name actually provides.',
      authority: 'established',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-12-10',
      sources: [
        ['berenson-1995', 'Definition; start and commit timestamps; first-committer-wins; not serializable; write skew; place among ANSI levels', '§4.2 Snapshot Isolation', 'defines'],
        ['fekete-2009', 'Definition as a multi-version approach; no effects of overlapping transactions; anomalies prevented and allowed', 'Definition', 'defines'],
      ],
    },
    {
      id: 'multi-version-concurrency-control',
      title: 'multi-version concurrency control',
      type: 'technique',
      aliases: [
        { term: 'MVCC', type: 'abbreviation' },
        { term: 'multiversion concurrency control', type: 'variant' },
      ],
      definition: 'A concurrency control method in which each write creates a new version of a data item and each read is given a suitable existing version, so that readers and writers do not block each other.',
      scopeNote:
        'Covers the method of keeping and choosing versions. Snapshot isolation, the isolation level it most often provides, has its own entry; locking-based methods such as two-phase locking are the main alternative.',
      explanation:
        'Bernstein, Hadzilacos, and Goodman define multiversion concurrency control as algorithms in which each write on a data item produces a new copy, or version, of it; the data manager keeps a list of versions, and for each read the scheduler decides which version to read. Old values are never overwritten, so a late read need not be rejected. Pavlo’s course notes describe it from the system side: the system keeps several physical versions of one logical object, a write creates a new version, and a read sees the newest version that existed when its transaction started. The main benefit is that writers do not block readers and readers do not block writers.',
      use: 'Rely on it where long reads run beside frequent updates, such as reports on an operational database. Plan for its costs: old versions must be cleaned up, and long-running transactions hold back that cleanup.',
      example:
        'A monthly report reads 30 million order rows for an hour while customers keep placing orders. Under multi-version concurrency control, the report sees the orders as of its start and never waits, and the new orders are written as new versions without waiting for the report.',
      watchOut:
        'Fact: Pavlo’s notes describe the method as more than a protocol: it affects every part of a database system’s design, and writers may still block other writers of the same object. Fact: Pavlo’s notes say it naturally supports snapshot isolation, which is not serializable without further checks. Inference: a forgotten open transaction can stop old versions from being cleaned up and let storage grow.',
      authority: 'emerging',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-12-10',
      sources: [
        ['bernstein-hadzilacos-goodman-1987', 'Definition: each write produces a new version; the scheduler chooses the version to read; benefit and cost', 'ch. 5 §5.1 Introduction', 'defines'],
        ['pavlo-2024-cmu-mvcc', 'Multiple physical versions of a logical object; reads see the newest version at transaction start; readers and writers do not block; scope beyond a protocol', '§1 Multi-Version Concurrency Control', 'defines'],
      ],
    },
    {
      id: 'cap-theorem',
      title: 'CAP theorem',
      type: 'concept',
      aliases: [],
      definition: 'A theorem of distributed computing stating that, in a network subject to communication failures, no shared-data service can guarantee both atomic consistency of its data and a response to every request.',
      scopeNote:
        'Covers the theorem and its usual three-property reading. The C in CAP, single-copy consistency, differs from the C in ACID.',
      explanation:
        'Gilbert and Lynch state the theorem: in a network subject to communication failures, it is impossible for any web service to implement an atomic read/write shared memory that guarantees a response to every request. The proof is short: when the servers are split into two groups that cannot communicate, a server asked to read cannot know whether a write reached the other side. Brewer states it as the claim that any networked shared-data system can have at most two of three desirable properties: consistency (a single up-to-date copy of the data), high availability of the data for updates, and tolerance to network partitions. He first presented the conjecture in 1998 to 2000; Gilbert and Lynch proved it.',
      use: 'Use it to ask the right design question: when the network between replicas fails, should each side keep answering, and risk divergent data, or refuse some requests until the partition heals? Decide per operation, and plan how divergent data will be reconciled afterward.',
      example:
        'A booking system replicates seats between two data centers. The link between them fails. If both sides keep selling, the same seat can be sold twice; if one side stops selling until the link returns, no seat is double-sold but some customers are turned away.',
      watchOut:
        'Fact: Brewer writes that the "2 of 3" formulation was always misleading: partitions are rare, so consistency and availability need not be given up when there is no partition, the choice can differ per operation or data item, and all three properties are matters of degree. Fact: Brewer notes that the C in CAP is single-copy consistency, a strict subset of ACID consistency. Inference: CAP says nothing about latency in normal operation, which is often the cost designers actually trade against consistency.',
      authority: 'established',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'core' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-12-10',
      sources: [
        ['gilbert-lynch-2012', 'Statement of the theorem; proof sketch', '§2 The CAP Theorem', 'defines'],
        ['brewer-2012', 'Three-property statement; history; why "2 of 3" is misleading; C in CAP versus ACID', 'opening section; Why "2 of 3" is misleading', 'defines'],
      ],
    },
    {
      id: 'consistency-model',
      title: 'consistency model',
      type: 'concept',
      aliases: [{ term: 'consistency criterion', type: 'synonym' }],
      definition: 'A specification of the outcomes, and so of the anomalies, that processes may observe when they concurrently read and update shared, possibly replicated, data.',
      scopeNote:
        'Covers the specification in the distributed-systems sense. Its kinds, such as eventual consistency, have their own entries when admitted. The database community’s isolation level is a close counterpart for transactions.',
      explanation:
        'Shapiro and Sutra explain that a modern data store distributes and replicates its data, so it cannot be modeled as a strictly sequential process: applications observe non-sequential behaviors, called anomalies, and the set of possible behaviors, and conversely of possible anomalies, constitutes the consistency model of the data store. Almeida states that consistency models define the possible outcomes when concurrent processes use a shared abstraction. Models range from strong ones that behave like a single copy, such as linearizability, to weak ones that allow replicas to diverge for a time, such as eventual consistency.',
      use: 'Before relying on a replicated store, find out which consistency model it offers for each operation and setting, and check that the application tolerates its anomalies, such as reading stale data or seeing writes out of order. Choose stronger models where the cost of an anomaly is high.',
      example:
        'A user updates her profile photo and reloads the page. Under a strong model she always sees the new photo; under a weak one her reload may hit a replica that has not received the update yet, and she sees the old photo for a few seconds.',
      watchOut:
        'Fact: Shapiro and Sutra note that the distributed systems and database communities use "consistency" in different senses: what the first calls consistency the second roughly calls isolation, while in ACID consistency means that application code is sequentially safe. Fact: Almeida finds that several classic models allow histories that only physically impossible causality cycles could explain. Inference: product names for consistency levels are not standardized; read the guarantee, not the label.',
      authority: 'emerging',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-12-10',
      sources: [
        ['shapiro-sutra-2018', 'Consistency model as the set of possible behaviors and anomalies of a data store; senses of consistency in two communities; synonyms', 'Synonyms; Definition', 'defines'],
        ['almeida-2024', 'Consistency models define possible outcomes of concurrent use of a shared abstraction; causality cycles in classic models', 'Abstract', 'defines'],
      ],
    },
    {
      id: 'two-phase-commit',
      title: 'two-phase commit',
      type: 'technique',
      aliases: [{ term: '2PC', type: 'abbreviation' }],
      definition: 'An atomic commit protocol in which a coordinator first asks every participant in a distributed transaction to prepare and, only if all confirm, tells all of them to commit, and otherwise tells all of them to abort.',
      scopeNote:
        'Covers the commit protocol and its variants. Ordering lock acquisition to serialize concurrent transactions is two-phase locking, a different idea despite the similar name.',
      explanation:
        'Al-Houmaily and Samaras define two-phase commit as a synchronization protocol that solves the atomic commitment problem: it ensures that a transaction spanning several sites either commits at all of them or at none, despite site and communication failures, assuming failures are eventually repaired and each site guarantees atomicity locally. Gray and Lamport describe it as an implementation of transaction commit that uses a transaction manager to coordinate the decision: in the first phase the participating resource managers prepare and report that they are prepared; in the second, once all have prepared, the manager sends commit messages, or abort messages if any participant fails or aborts.',
      use: 'Use it when one transaction must update several databases or services atomically and they all support the protocol. Make the coordinator’s decision durable, and plan for the blocking case, since participants that have prepared must wait for the coordinator.',
      example:
        'A transfer debits an account in one bank database and credits an account in another. The coordinator asks both to prepare; both lock the rows and write a prepare record. Only when both confirm does it record the commit and tell both to commit.',
      watchOut:
        'Fact: Gray and Lamport show that if the transaction manager fails after every participant has prepared, the participants cannot know whether to commit or abort, and the protocol blocks until it is repaired; they propose Paxos Commit, which uses consensus to avoid this. Fact: Al-Houmaily and Samaras call it the simplest and most studied atomic commit protocol, with many variants. Inference: locks held by prepared participants during a blockage can stall other work.',
      authority: 'emerging',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-12-10',
      sources: [
        ['al-houmaily-samaras-2009', 'Definition as a protocol solving atomic commitment; assumptions; history and variants', 'Definition; Historical Background', 'defines'],
        ['gray-lamport-2004', 'The protocol with a transaction manager; message flow; blocking on coordinator failure; Paxos Commit', '§3.1 The Protocol; §3.3 The Problem with Two-Phase Commit', 'defines'],
      ],
    },
    {
      id: 'concurrency-control',
      title: 'concurrency control',
      type: 'technique',
      aliases: [],
      definition: 'A database management function that coordinates concurrent accesses to a database by several transactions so that their reads and updates do not interfere, preserving the appearance that each runs alone.',
      scopeNote:
        'Covers the function and its methods. Its main kinds, two-phase locking and multi-version concurrency control, have their own entries; timestamp ordering is described here. The guarantee chosen per transaction is the isolation level.',
      explanation:
        'Bernstein and Goodman define concurrency control as the activity of coordinating concurrent accesses to a database in a multiuser database management system: it lets users access the database at the same time while preserving the illusion that each is executing alone, chiefly by preventing one user’s updates from interfering with another’s reads and updates. Formally, it controls the relative order of conflicting operations. O’Neil describes concurrency control as a protocol to avoid interference in database updates by concurrently executing processes, a need first recognized in airline reservation systems of the early 1960s. The main families are locking, such as two-phase locking, timestamp ordering, and multi-version methods.',
      use: 'Know which method a system uses and at which isolation level it runs, since together they decide which anomalies can occur and where contention will show up as waits, aborts, or retries.',
      example:
        'Two clerks sell the last seat on a flight at the same moment. Without concurrency control, both reads see one seat left and both sales succeed. With it, the second sale waits for, or is rejected after, the first, and the seat is sold once.',
      watchOut:
        'Fact: Bernstein and Goodman note that the problem is harder in a distributed database, because users access data on many computers and a mechanism on one computer cannot instantly know about interactions on others. Fact: O’Neil’s chapter is an undated author draft whose publication was not confirmed. Inference: stronger coordination prevents more anomalies but costs throughput; the right balance depends on what the application can tolerate.',
      authority: 'emerging',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-12-10',
      sources: [
        ['bernstein-goodman-1981', 'Definition as the activity of coordinating concurrent accesses; illusion of running alone; distributed difficulty; control of conflicting operations', 'Introduction: The Concurrency Control Problem; §2.1', 'defines'],
        ['oneil-2007-cc-chapter', 'Concurrency control as a protocol to avoid interference by concurrently executing processes; history', 'Introduction, first sentence', 'defines'],
      ],
    },
    // AS.AP Design trade-offs
    {
      id: 'data-architecture',
      title: 'data architecture',
      type: 'design',
      aliases: [],
      definition:
        'A domain of enterprise architecture that identifies an organization’s data needs and designs and maintains the master blueprints, such as models, data flows, and standards, that meet those needs and guide integration and investment.',
      scopeNote:
        'Covers the design of an organization’s data landscape as a whole. The model of one subject area’s data is a data model (DM.CL); named arrangements such as a warehouse or a lakehouse are AS.AA. The description of the whole organization, of which data architecture is one domain, is enterprise architecture.',
      explanation:
        'DAMA-DMBOK2 defines data architecture as identifying the data needs of the enterprise, regardless of structure, and designing and maintaining the master blueprints to meet them, then using those blueprints to guide data integration, control data assets, and align data investments with business strategy. It places data architecture beside business, application, and technology architecture as a domain of enterprise architecture. Its artifacts include an enterprise data model, data flows, data value chains, and an implementation roadmap. Reis and Housley, in Fundamentals of Data Engineering, define it as the design of systems to support the evolving data needs of an enterprise, achieved by flexible and reversible decisions reached through a careful evaluation of trade-offs, and split it into operational architecture (what must happen) and technical architecture (how data are ingested, stored, transformed, and served).',
      use: 'Use data architecture to decide, before building, how data will flow from sources to consumers, where each kind of data rests, and which standards bind it. Record the current state, the target state, and the steps between them, and revisit the design when needs or technologies change.',
      example:
        'A retailer’s data architect documents that point-of-sale and e-commerce orders land in a raw zone of object storage, are conformed into a shared customer and product model, and are served to finance reporting and to a recommendation service. The roadmap retires two departmental databases that duplicate the customer data.',
      watchOut:
        'Fact: the sources differ in emphasis (S2). DMBOK stresses enterprise blueprints that align data with business strategy; Reis and Housley stress systems design and reversible decisions, and build their definition after quoting DMBOK’s. Fact: DMBOK counts physical data models as a product of data modeling and design, not of data architecture. Opinion: a data architecture that exists only as diagrams nobody updates no longer describes the systems; keep it as close to the running systems as the effort allows.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-governance-lead', level: 'adjacent' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-12-10',
      sources: [
        ['dama-dmbok2-2017', 'Data architecture as identifying enterprise data needs and designing and maintaining master blueprints; architecture domains; artifacts', 'ch. 4, 1.2 Data Architecture Outcomes and Practices (context diagram Definition), p. 100; 1.3.1, p. 101', 'defines'],
        ['reis-housley-2022', 'Data architecture as the design of systems to support evolving enterprise data needs through flexible and reversible decisions; operational and technical architecture', 'ch. 3, What Is Data Architecture? > Data Architecture Defined (Our definition), pp. 75-76', 'defines'],
      ],
    },
    // AS.OP Database operations
    {
      id: 'disaster-recovery',
      title: 'disaster recovery',
      type: 'practice',
      aliases: [{ term: 'DR', type: 'abbreviation' }],
      definition:
        'A set of planned activities that restores data, access to them, and the systems that process them after a disaster disables all or part of a data center, usually at a redundant site, so that the business can return to normal operations.',
      scopeNote:
        'Covers recovery after the loss of a site or of whole systems. Keeping the business running through a disruption is business continuity, of which disaster recovery is a part. Copies made so that data can be restored are backups.',
      explanation:
        'Fujimoto, in the Encyclopedia of Database Systems, defines disaster recovery as the recovery of necessary data, access to that data, and associated processing, through a process in which a redundant site with equipment and work space is set up after fire, earthquake, flood, terrorism, or a power grid failure takes out all or part of a data center. Recovery covers the hardware and software needed to go on processing, not only the data. Fujimoto names the recovery point objective and the recovery time objective as its key metrics. Chapple and Nijim define it as a subset of business continuity activities designed to restore a business to normal operations as quickly as possible after a disruption, using database backups, replication, and high availability controls.',
      use: 'Write and test a disaster recovery plan for every data system the business cannot do without. Agree its recovery point and recovery time objectives with the business, choose the means that meet them (off-site backups, replicas in another region, a standby site), and rehearse the recovery at least once a year.',
      example:
        'A payments company replicates its transaction database to a second region every few seconds and keeps nightly backups in a third. When a flood takes the primary data center offline, the team promotes the replica, points the applications at it, and is processing payments again within an hour, losing only the last few seconds of writes.',
      watchOut:
        'Fact: Chapple and Nijim stress that disaster recovery is not finished when a temporary system runs; it ends only when the organization is back to normal operations. Fact: they describe disaster recovery plans as tactical and technical, and business continuity as more strategic. Inference: an untested plan is an assumption; restores fail on missing keys, permissions, or dependencies that nobody wrote down. Inference: replication alone is not recovery, because it copies deletions and corruption to the replica within seconds.',
      authority: 'established',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-12-10',
      sources: [
        ['fujimoto-2016', 'Disaster recovery as recovery of data, access, and processing at a redundant site after the loss of a data center; RPO and RTO as key metrics', 'Definition; Key Points', 'defines'],
        ['chapple-nijim-2024', 'Disaster recovery as a subset of business continuity that restores normal operations after a disruption; backups, replication, high availability; plans tactical', 'ch. 1, Business Continuity; ch. 8 review answers', 'defines'],
      ],
    },
    // AS.AP Design trade-offs
    {
      id: 'enterprise-architecture',
      title: 'enterprise architecture',
      type: 'design',
      aliases: [{ term: 'EA', type: 'abbreviation' }],
      definition:
        'A strategic description of an organization that sets out its mission, the information and technologies needed to perform it, and the transition from a baseline to a target state, across business, data, application, and technology domains.',
      scopeNote:
        'Covers the organization as a whole. The data domain within it, the blueprints for an organization’s data, is data architecture.',
      explanation:
        'United States federal law (44 U.S.C. 3601) defines enterprise architecture as a strategic information asset base that defines the mission, the information and technologies necessary to perform it, and the transitional processes for implementing new technologies as mission needs change, and says it includes a baseline architecture, a target architecture, and a sequencing plan. DAMA-DMBOK2 describes enterprise architecture as defining the information assets and components of an enterprise, their interrelationships, and the business rules, principles, and guidelines that govern them. It treats it as a discipline that encompasses business, data, application, and technology architectures, and that helps an organization understand its current systems, move toward a future state, and comply with regulation. Architecture frameworks, such as the Zachman Framework that DMBOK describes, give it a common structure.',
      use: 'Use enterprise architecture when change crosses several systems or departments: describe the current and target states of business processes, data, applications, and technology, and plan the sequence of projects between them. Data architects use it to place data decisions in that whole picture rather than system by system.',
      example:
        'A public agency documents its baseline: three case management applications with overlapping citizen records. Its target architecture has one case platform and one shared citizen register, and its sequencing plan migrates one application a year, retiring each after its data move.',
      watchOut:
        'Fact: the sources differ in emphasis (S2). The US statute defines enterprise architecture by its contents (mission, information, technology, baseline, target, sequencing plan); DMBOK also uses the term for the discipline and the group that produces those blueprints. Fact: the statutory definition binds US federal agencies; elsewhere it is guidance. Inference: architecture documents that are not kept in step with the running systems stop describing them; review them when the systems change.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'data-governance-lead', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-12-10',
      sources: [
        ['uscode-44-3601', 'Enterprise architecture as a strategic information asset base defining mission, information, technologies, and transitional processes; includes baseline, target, and sequencing plan (US)', '44 U.S.C. 3601(4)', 'defines'],
        ['dama-dmbok2-2017', 'Enterprise architecture defines information assets and components, their interrelationships, and governing rules; encompasses business, data, application, and technology domains', 'ch. 7, 6.1 Data Security and Enterprise Architecture, p. 265; ch. 4, 1 Introduction, p. 98; ch. 16, 6.4, p. 566', 'defines'],
      ],
    },
    // AS.AA Patterns
    {
      id: 'operational-data-store',
      title: 'operational data store',
      type: 'design',
      aliases: [{ term: 'ODS', type: 'abbreviation' }],
      definition:
        'A database that integrates current or near-current data from several operational applications, is updated as those applications change, and serves operational reporting and decisions rather than long-term history.',
      explanation:
        'DAMA-DMBOK2 defines an operational data store as an integrated database of operational data, sourced directly from applications or from other databases. It usually holds current or near-term data, often 30 to 90 days, whereas a data warehouse also holds years of history. Its data are volatile: they are overwritten as the sources change, where warehouse data are stable. It arose to meet the need for low-latency integrated data, can feed or audit a data warehouse, and, because it holds a time window rather than full history, can be refreshed much faster than a warehouse.',
      use: 'Use an operational data store when people need an integrated, up-to-date view across several applications for day-to-day work, such as a customer service screen, and a warehouse refreshed overnight is too stale. Keep history and heavy analysis in the warehouse.',
      example:
        'A bank’s contact center needs a customer’s accounts, cards, and open complaints in one view. An operational data store takes changes from the three source systems every few minutes and keeps the last 60 days; the agent screen reads from it, and the warehouse loads from it nightly.',
      watchOut:
        'Fact: DMBOK notes that many organizations have merged their operational data store into the warehouse or data mart as real-time integration into warehouses improved. Inference: it is often confused with the data warehouse; the store holds current, volatile data for operations, the warehouse holds integrated history for analysis. Inference: it is also confused with the transactional database; the transactional database runs one application and records its transactions, while the store holds integrated copies from several.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'database-administrator', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-12-10',
      status: 'draft',
      history: 'held: source unread: second independent definer (Inmon, Building the Operational Data Store, not read)',
      sources: [
        ['dama-dmbok2-2017', 'Operational data store as an integrated database of operational data; current or near-term, volatile; low latency; feeds or audits the warehouse; merged into warehouses over time', 'ch. 11, 1.3.5 Corporate Information Factory (Inmon), p. 387; p. 392', 'defines'],
      ],
    },
    {
      id: 'data-virtualization',
      title: 'data virtualization',
      type: 'design',
      aliases: [{ term: 'data virtualisation', type: 'synonym' }],
      definition:
        'A data integration approach that lets applications and users query several distributed and heterogeneous data stores as a single database, retrieving and combining the data from their sources at query time instead of copying them into one store.',
      explanation:
        'DAMA-DMBOK2 lists data virtualization among the ways of bringing data from disparate stores together other than physical integration: it enables distributed databases and multiple heterogeneous stores to be accessed and viewed as a single database. Reis and Housley describe it as a data processing and query system that does not store data internally, closely related to federated queries; any query engine that supports external tables can serve as one. Performance depends on query pushdown, which moves filtering and other work into the source systems to reduce the data sent across the network.',
      use: 'Use data virtualization to give one query interface over data that stays in several systems, for exploration, for occasional joins across sources, or as a step in ingestion. Copy the data into a warehouse or lake instead when the same heavy queries run often or when the sources cannot take the extra load.',
      example:
        'An analyst needs orders from a cloud warehouse joined with stock levels from an operational database. A virtualization engine defines both as external tables, pushes the date filter down to each source, and joins the results, without a pipeline that copies the stock data.',
      watchOut:
        'Fact: Reis and Housley warn that virtualizing a production database does not protect it from analytics load, because the engine reads from the source every time a query runs. Inference: it is often confused with data federation; federation is the narrower arrangement in which a meta-database system maps several autonomous databases into one logical database, while virtualization is the wider approach of presenting any mix of sources as one queryable view. Inference: it is also confused with data fabric, which is a whole metadata-driven integration design that may use virtualization as one of its parts.',
      authority: 'standard',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['dama-dmbok2-2017', 'Data virtualization enables distributed and heterogeneous data stores to be accessed and viewed as a single database; an alternative to physical integration', 'ch. 8, 1.3.7.7 Data Federation and Virtualization, p. 285', 'defines'],
        ['reis-housley-2022', 'Data virtualization as a query system that does not store data internally; external tables; query pushdown; not a protection for production sources', 'ch. 8, Federated Queries > Data virtualization, pp. 325-326', 'defines'],
      ],
    },
    {
      id: 'data-fabric',
      title: 'data fabric',
      type: 'design',
      aliases: [],
      definition:
        'An architecture for data integration that provides reusable integration services, pipelines, and shared semantics over data left in many heterogeneous systems, driven by metadata that is collected and managed automatically, often as a knowledge graph.',
      explanation:
        'Hoseini, Quix, and Decker trace the term to a 2016 white paper and to Gartner, which in 2019 defined it as a design concept for reusable and augmented data integration services, data pipelines, and semantics for flexible, integrated data delivery. They adopt the definition of Blohm and colleagues, which builds the concept on the analysis, creation, and use of metadata, modeled as a knowledge graph. The data stay in their existing stores (lakes, warehouses, file systems, cloud storage); the fabric centralizes only metadata, turns passive metadata such as schemas and logs into active metadata that reflects actual use, and uses it to automate discovery, integration, and governance and to offer self-service pipelines.',
      use: 'Consider a data fabric when data are spread across many platforms that will not be consolidated and the main cost is finding, understanding, and connecting them. Start with the metadata: catalog the sources, capture usage, and build shared definitions, then automate integration on that basis.',
      example:
        'A manufacturer has plant data in local databases, finance in a cloud warehouse, and sensor files in a lake. It builds a knowledge graph of their schemas, owners, and usage; analysts search it, and standard pipelines generated from it deliver joined data on request without moving the sources into one platform.',
      watchOut:
        'Fact: Hoseini and colleagues report that no reference architecture exists and that authors disagree on whether virtualization and knowledge graphs are essential and whether storage is in scope. Fact: the term was propagated mainly by an analyst firm and vendors. Inference: it is often confused with data mesh; a fabric is a technical, metadata-driven integration design, while a mesh is an organizational approach in which domains own and serve their data as products; the two can be combined. Inference: it is also confused with data virtualization, which is one mechanism a fabric may use, not the whole design.',
      authority: 'emerging',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      status: 'draft',
      history: 'held: source unread: blohm-2024 (Blohm et al. 2024, Business & Information Systems Engineering; publisher site blocked)',
      sources: [
        ['hoseini-quix-decker-2026', 'Data fabric history (2016 white paper; Gartner 2019 and 2021); definition adopted from Blohm et al.; metadata as knowledge graph; active metadata; no reference architecture; disputed components', '§3.5 Data Fabric (Definition 5); §3.5.1; §3.5.2; §3.6'],
      ],
    },
    // AS.DT System types
    {
      id: 'vector-database',
      title: 'vector database',
      type: 'design',
      aliases: [
        { term: 'vector database management system', type: 'synonym' },
        { term: 'VDBMS', type: 'abbreviation' },
      ],
      definition:
        'A database management system built mainly to store high-dimensional vectors and to find, efficiently and at scale, the stored vectors most similar to a query vector.',
      explanation:
        'Ma and colleagues define vector databases as tools designed to store and manage high-dimensional vectors efficiently, the mathematical representations that machine learning models give to text, images, and other unstructured data. Taipalus defines the vector database management system as a specialized type of database management system that focuses on the efficient management of high-dimensional vector data. The core operation is similarity search: given a query vector, return the nearest stored vectors under a distance measure. Exact search compares the query with every vector, which is too slow at scale, so these systems build approximate nearest neighbor indexes that trade a little accuracy for large gains in speed, and often store metadata with each vector so that results can also be filtered.',
      use: 'Use a vector database when an application must retrieve items by similarity of meaning rather than by exact values, as in semantic search, recommendations, or retrieval for a language model. Choose the embedding model first; the database stores and searches whatever vectors that model produces.',
      example:
        'A support site turns each help article into an embedding and stores it with the article’s product and language. When a customer types a question, the site embeds the question, asks the database for the ten nearest article vectors filtered to the customer’s product, and shows those articles.',
      watchOut:
        'Fact: Taipalus distinguishes the vector database, a collection of data, from the vector database management system, the software; common usage, followed here, gives the shorter name to the system. Inference: approximate indexes can miss some true nearest neighbors, so recall should be measured. Inference: retrieval quality depends more on the embedding model than on the database. Inference: many general-purpose databases now add vector indexes, so a separate system is a choice, not a requirement.',
      authority: 'emerging',
      roles: [
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
      ],
      lifecycle: ['store', 'use'],
      reviewed: '2026-12-10',
      sources: [
        ['ma-2025', 'Vector databases as tools designed to efficiently store and manage high-dimensional vectors that represent unstructured data', '§I Introduction', 'defines'],
        ['taipalus-2024', 'Vector database management system as a specialized DBMS for efficient management of high-dimensional vector data; vector database as the collection of data', '§2.2', 'defines'],
      ],
    },
    {
      id: 'time-series-database',
      title: 'time-series database',
      type: 'design',
      aliases: [
        { term: 'TSDB', type: 'abbreviation' },
        { term: 'time series management system', type: 'synonym' },
      ],
      definition:
        'A database management system built to store data points that each carry a timestamp, value, and optional tags, grouped into series, and to query them by timestamp and time range.',
      explanation:
        'Bader, Kopp, and Falkenthal define a time series database as a database management system that can store rows of a timestamp, a value, and optional tags, group rows into series, query them, and accept a timestamp or time range in a query; the time-series character must be built in. Reis and Housley define it as a database optimized for retrieving and statistically processing time-series data. Such systems arose for high-velocity data from sensors, logs, ad tech, and finance; the workloads are write-heavy, so they often buffer writes in memory. Data are ordered by timestamp, schemas are small, and joins are rare.',
      use: 'Use a time-series database for measurements and events that arrive continuously and are read mostly by time window and series, such as monitoring metrics or sensor readings. Keep reference and transactional data elsewhere and join them in the analysis layer.',
      example:
        'A wind farm records rotor speed, power output, and temperature from 300 turbines every second, tagged by turbine. The operations dashboard asks for the average output per turbine over the last hour in one-minute buckets, a range query the database answers from data ordered by time.',
      watchOut:
        'Fact: Bader and colleagues note that the term is not used consistently, and that it usually means the management system rather than the stored data. Fact: Reis and Housley note that the structure suits operational analytics but not general business intelligence. Inference: the data need not arrive at regular intervals; event-based series are irregular, so the narrower statistical sense of a time series does not limit what these systems hold.',
      authority: 'established',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-12-10',
      sources: [
        ['bader-kopp-falkenthal-2017', 'TSDB as a DBMS storing timestamp, value, and tags rows grouped in series, queryable by timestamp and time range; term used inconsistently', '§2 Definitions', 'defines'],
        ['reis-housley-2022', 'Time-series database as optimized for retrieving and statistical processing of time-series data; write-heavy, memory buffering, ordered by timestamp, few joins; measurement and event data', 'ch. 5, Source System Practical Details > Databases > Time series, pp. 173-174', 'defines'],
      ],
    },
    // AS.SE Storage engines
    {
      id: 'object-storage',
      title: 'object storage',
      type: 'design',
      aliases: [{ term: 'object store', type: 'synonym' }],
      definition:
        'A storage system that keeps data as whole objects of any size in flat containers, each object addressed by a unique identifier and carrying its own metadata, rather than as files in a directory tree or as fixed-size blocks.',
      explanation:
        'NIST SP 800-209 describes an object storage service as presenting data as flexible-size buckets or containers of objects; unlike the fixed-size blocks of block storage or the directories of a file system, each object can be of arbitrary size, has a unique identifier compiled into a flat index, and can carry dynamic metadata for search and addressing. Reis and Housley define an object store as a key-value store for immutable data objects: objects are written once as a stream of bytes, cannot be appended to or changed in place, and must be rewritten in full to change. Reads can fetch byte ranges. Cloud object storage separates storage from compute, so data lakes and many cloud warehouses keep their files there.',
      use: 'Use object storage for large volumes of files that are written once and read many times, such as raw data in a lake, table files in a lakehouse, backups, and archives. Choose file or block storage instead for workloads that update data in place or need low-latency random writes.',
      example:
        'A media company stores each day’s click logs as compressed files in an object storage bucket, under keys that start with the date. Its query engine reads only the keys for the dates a query asks for, and a lifecycle rule moves files older than a year to a cheaper archive tier.',
      watchOut:
        'Fact: the term object here means a file-like unit of data, not an object in the programming sense, as Reis and Housley point out. Inference: keys that look like folder paths are only names, because the index is flat. Inference: rewriting a whole object to change one record makes small, frequent updates costly; table formats and compaction exist to work around it.',
      authority: 'standard',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-sp-800-209-2020', 'Object storage service presents data as flexible-size buckets or containers of objects; unique object IDs in a flat index; dynamic metadata', '§2.3 Object Storage Service', 'defines'],
        ['reis-housley-2022', 'Object store as a key-value store for immutable data objects; write once, no append or random writes; range reads; cloud object storage under lakes and warehouses', 'ch. 6, Data Storage Systems > Object Storage, pp. 205-207', 'defines'],
      ],
    },
    // AS.QP Query processing
    {
      id: 'cache',
      title: 'cache',
      type: 'design',
      aliases: [{ term: 'caching', type: 'synonym' }],
      definition:
        'A fast storage layer that temporarily holds copies of frequently or recently requested data, so that later requests for them are answered without returning to the slower store that holds the originals.',
      explanation:
        'Reis and Housley state the core idea of caching as storing frequently or recently accessed data in a fast access layer: the faster the layer, the higher its cost and the less space it has, so less used data stay on cheaper, slower storage. They place every kind of storage in a cache hierarchy, from CPU caches through RAM and SSDs down to cloud object storage. Ruparelia defines a cache as storing data temporarily so that websites, browsers, and applications respond faster. A request found in the cache is a hit; one that is not is a miss, and the data must be fetched from the original store. Because space is limited, a cache evicts entries by a policy such as least recently used, and because the originals can change, it needs a rule for when copies expire or are invalidated.',
      use: 'Add a cache in front of a slower store when the same data are read far more often than they change, as with query results behind a dashboard or reference data behind an API. Decide how stale a copy may be, set expiry or invalidation to match, and measure the hit rate to confirm the cache helps.',
      example:
        'A product page reads prices from a database that answers in 40 milliseconds. An in-memory cache keeps each price for 60 seconds; 95% of reads are hits served in under a millisecond, and a price change reaches shoppers within a minute.',
      watchOut:
        'Fact: Ruparelia’s glossary uses spatial locality in a cloud sense: the cache is stored physically close to the data source. Inference: stale data are the main risk; invalidation must follow every path by which the originals change. Inference: a cache is often confused with a materialized view; the view is a defined, stored query result that the database keeps up to date, while a cache holds copies of whatever was requested and may evict or expire them at any time.',
      authority: 'established',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['reis-housley-2022', 'Caching as storing frequently or recently accessed data in a fast access layer; cost and capacity trade-off; cache hierarchy from CPU to object storage', 'ch. 6, Raw Ingredients of Data Storage > Caching, p. 197', 'defines'],
        ['ruparelia-2023', 'Cache as temporary storage of data to make websites, browsers, and apps more responsive; hits and misses; spatial and temporal locality', 'Glossary, Cache, p. 264', 'defines'],
      ],
    },
    // AS.OP Database operations
    {
      id: 'high-availability',
      title: 'high availability',
      type: 'design',
      aliases: [{ term: 'HA', type: 'abbreviation' }],
      definition:
        'A system design that uses redundant components and automatic failover so that a service recovers from the failure of a device or component after only a brief disruption.',
      explanation:
        'Chapple and Nijim define high availability as the use of redundant technology components to let a system recover quickly from a failure after a brief disruption, usually achieved with load balancing and failover servers; its goal is to remove single points of failure. NIST SP 800-113 defines it as a failover feature that ensures availability during device or component interruptions. Common forms are database clusters, either active-active, where all nodes share the load, or active-passive, where a standby takes over, and replicas in other zones or regions. Its success is measured by availability: the percentage of time the system is usable, such as 99.9% or three nines.',
      use: 'Design for high availability when the business cannot tolerate the time it would take to repair or restore a failed component. Remove single points of failure, keep a synchronized standby or cluster, automate failover, and test it regularly. Size the design to the availability target, since each extra nine costs more.',
      example:
        'An order database runs as a primary with a synchronous standby in another availability zone. When the primary’s host fails, the cluster promotes the standby within about 30 seconds and the application reconnects; customers see a short pause, not an outage.',
      watchOut:
        'Fact: Chapple and Nijim separate high availability, which recovers after a brief disruption, from fault tolerance, which keeps operating through a fault. Inference: the two are often confused; the difference is whether users see an interruption at all. Inference: high availability does not protect against data corruption or deletion, which replicate to the standby; it complements backup and disaster recovery, it does not replace them. Inference: availability is the property measured; high availability is a design that aims at a high value of it.',
      authority: 'standard',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-sp-800-113-2008', 'High availability as a failover feature to ensure availability during device or component interruptions', '§3.3 SSL VPN Features and Security Services; Appendix A Glossary', 'defines'],
        ['chapple-nijim-2024', 'High availability as redundant components that let a system recover quickly after a brief disruption; load balancing and failover; removing single points of failure; clustering; availability percentages', 'ch. 8, Disaster Recovery Technology > System Resilience', 'defines'],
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
    // AS.AA
    ['event-sourcing', 'related_to', 'write-ahead-logging', 'Both record each change in an append-only log; a write-ahead log serves recovery of stored pages and is trimmed, while in event sourcing the event store is the permanent record from which state is rebuilt.'],
    ['lambda-architecture', 'related_to', 'latency', 'The architecture exists to give results within seconds over data that a batch path processes only hours later.'],
    ['cloud-computing', 'requires', 'elasticity', 'Rapid elasticity is one of the five essential characteristics in the NIST definition, so the model cannot be understood without it.'],
    // AS.AP
    ['reliability', 'confused_with', 'availability-system', 'Reliability is continuity of correct service over a period; availability is readiness for correct service at a moment, so a system that fails often but recovers fast can be available yet unreliable.'],
    ['horizontal-scaling', 'implements', 'scalability', 'Adding machines and spreading data and work across them is one of the two ways NIST names to let a system use more resources for more load.'],
    ['vertical-scaling', 'implements', 'scalability', 'Making existing machines more powerful is the other way NIST names to let a system use more resources for more load.'],
    ['throughput', 'confused_with', 'latency', 'Throughput is work completed per unit of time; latency is the delay one request waits, and raising one often worsens the other.'],
    ['elasticity', 'confused_with', 'scalability', 'Scalability is the ability to use more resources for more load; elasticity is how quickly and closely resources are matched to a changing load, and needs scalability first.'],
    ['big-data', 'requires', 'scalability', 'NIST defines big data by the need for a scalable architecture for its storage, manipulation, and analysis.'],
    ['big-data', 'related_to', 'horizontal-scaling', 'NIST names horizontal scaling across clusters of independent nodes as the innovation at the heart of big data systems.'],
    // AS.DS
    ['logical-clock', 'related_to', 'replication', 'Raynal and Singhal note that tracking causality with logical time helps keep replicated databases consistent and detect inconsistencies between replicas.'],
    ['distributed-file-system', 'related_to', 'replication', 'Files in a distributed file system are often replicated across machines for redundancy, availability, and fault tolerance.'],
    // AS.DT
    ['transactional-database', 'kind_of', 'database-management-system', 'A transactional database is the kind of database management system designed for online transaction processing.'],
    ['analytical-database', 'kind_of', 'database-management-system', 'An analytical database is the kind of database management system optimized for read-mostly analytical queries.'],
    ['nosql-database', 'kind_of', 'database-management-system', 'A NoSQL database is the kind of database management system whose data models do not follow relational algebra.'],
    ['in-memory-database', 'kind_of', 'database-management-system', 'An in-memory database is the kind of database management system whose primary copy of the data lives in main memory.'],
    ['document-database', 'kind_of', 'nosql-database', 'A document database is the NoSQL system whose records are searchable documents.'],
    ['graph-database', 'kind_of', 'nosql-database', 'DMBOK and NIST group the graph database with the other non-relational systems.'],
    ['relational-database', 'contrasts_with', 'nosql-database', 'Both are answers to how to store a system’s data; an architect chooses between relations queried by relational algebra and the non-relational models.'],
    ['search-engine-data-system', 'requires', 'inverted-index', 'Croft and colleagues call the form of inverted index one of the most important aspects of a search engine.'],
    // AS.OP
    ['service-level-agreement', 'confused_with', 'service-level-objective', 'An agreement carries consequences for missing its levels; an objective is a target with no explicit consequence, and an agreement usually contains objectives.'],
    ['service-level-objective', 'related_to', 'latency', 'Request latency is one of the most common indicators on which objectives are set.'],
    ['observability', 'related_to', 'service-level-agreement', 'Araujo and colleagues note that observability lets operators act on falling service quality before it breaches an agreement.'],
    // AS.QP
    ['cardinality-estimation', 'part_of', 'query-optimisation', 'The optimizer compares plans by cost, and the cost model rests on estimated row counts.'],
    ['predicate-pushdown', 'part_of', 'query-optimisation', 'Pushing filters down is one of the rewrites an optimizer applies when it chooses a plan.'],
    ['predicate-pushdown', 'requires', 'query-plan', 'Pushdown moves filters toward the leaves of the plan tree, so the plan must be understood first.'],
    ['join', 'part_of', 'relational-algebra', 'The join is one of the operators of the relational algebra in its named perspective.'],
    ['dataframe', 'related_to', 'relational-algebra', 'Petersohn and colleagues define dataframe operators by contrast with relational algebra, including operators such as transpose that it lacks.'],
    // AS.SE
    ['inverted-index', 'kind_of', 'index-data-structure', 'The inverted index is the index structure for searching text by terms.'],
    ['data-skipping', 'contrasts_with', 'index-data-structure', 'Both avoid reading irrelevant data; data skipping checks small per-block metadata and reads whole blocks sequentially, where a tree index directs random access to rows.'],
    // AS.TC
    ['snapshot-isolation', 'kind_of', 'isolation-level', 'Berenson and colleagues introduced snapshot isolation as a level between READ COMMITTED and REPEATABLE READ.'],
    ['multi-version-concurrency-control', 'kind_of', 'concurrency-control', 'Keeping versions is one of the main methods of concurrency control, beside locking and timestamp ordering.'],
    ['multi-version-concurrency-control', 'implements', 'snapshot-isolation', 'Keeping versions lets each transaction read the snapshot that snapshot isolation promises without blocking writers.'],
    ['concurrency-control', 'implements', 'isolation-level', 'Concurrency control is how a database delivers the isolation level a transaction runs at.'],
    ['two-phase-commit', 'implements', 'acid', 'Two-phase commit extends the atomicity of ACID to a transaction that spans several sites.'],
    ['cap-theorem', 'requires', 'consistency-model', 'The C in CAP is a specific consistency model, atomic or single-copy consistency, so the idea of a consistency model comes first.'],
    ['cap-theorem', 'confused_with', 'acid', 'The C in CAP is single-copy consistency of replicated data; the C in ACID is preservation of the database’s integrity rules by each transaction.'],
    ['eventual-consistency', 'kind_of', 'consistency-model', 'Eventual consistency is the weak consistency model that guarantees only convergence of replicas.'],
    ['consistency-model', 'confused_with', 'isolation-level', 'Shapiro and Sutra note that what distributed systems call consistency, databases roughly call isolation; a consistency model covers any shared, replicated data, an isolation level the anomalies between transactions.'],
    // Cross-domain links (scripts/link-batch.ts)
    ['event-sourcing', 'requires', 'event-log', 'An event-sourced application keeps its events in an append-only, ordered log, so the log abstraction comes first.'],
    ['event-sourcing', 'related_to', 'audit-trail', 'Bakshi and colleagues note that the event store provides a complete audit trail of every change.'],
    ['lambda-architecture', 'requires', 'batch-processing', 'The architecture\'s authoritative layer is a batch computation over the full input.'],
    ['lambda-architecture', 'requires', 'stream-processing', 'Its second layer is a stream computation that covers the data the batch layer has not reached yet.'],
    ['document-database', 'implements', 'document-model', 'A document database is the kind of system that implements the document model.'],
    ['relational-database', 'implements', 'relational-model', 'A relational database organizes data as the relations the relational model defines.'],
    ['graph-database', 'implements', 'property-graph-model', 'Angles notes that most current graph database systems are designed to store property graphs.'],
    ['search-engine-data-system', 'implements', 'information-retrieval', 'Croft and colleagues define a search engine as the practical application of information retrieval techniques.'],
    ['relational-algebra', 'related_to', 'relational-model', 'Tannen notes that the algebra\'s operators were already described in Codd\'s paper founding the relational model.'],
    ['cardinality-estimation', 'confused_with', 'cardinality-relationship', 'Cardinality estimation predicts how many rows a query operator returns; relationship cardinality constrains how many instances of one entity may relate to another.'],
    ['dataframe', 'confused_with', 'relation-relational-model', 'A relation is an unordered set of distinct tuples with a declared schema; a dataframe\'s rows and columns are ordered and labeled, and its schema can be induced from the data.'],
    ['service-level-agreement', 'related_to', 'data-contract', 'A data contract between a producer and its consumers may carry service levels for the data, which is where SLA terms meet data products.'],
  // AS.AP
  ['data-architecture', 'requires', 'scalability', 'A data architecture is judged by the qualities it must provide and what each costs; Reis and Housley list architecting for scalability among its principles.'],
  // AS.OP
  ['disaster-recovery', 'requires', 'recovery-point-objective', 'A recovery plan cannot be designed without knowing how much data loss the business can tolerate.'],
  ['disaster-recovery', 'requires', 'recovery-time-objective', 'A recovery plan cannot be designed without knowing how long the business can be without the system.'],
  ['disaster-recovery', 'requires', 'backup', 'Recovery after the loss of a site depends on copies of the data kept somewhere else.'],
    // Cross-domain links (scripts/link-batch.ts)
    ['data-architecture', 'confused_with', 'data-model', 'A data model represents one subject area\'s entities, attributes, and relationships; data architecture is the design of an organization\'s whole data landscape, of which models are one artifact.'],
  // AS.AP
  ['data-architecture', 'part_of', 'enterprise-architecture', 'Data architecture is one of the domains, beside business, application, and technology, that enterprise architecture encompasses.'],
  // AS.AA
  ['operational-data-store', 'confused_with', 'data-warehouse', 'Both integrate data from several sources, but the store holds current, volatile data for operations and the warehouse holds stable history for analysis.'],
  ['operational-data-store', 'confused_with', 'transactional-database', 'A transactional database runs one application and records its transactions; the operational data store holds integrated copies from several.'],
  ['data-virtualization', 'confused_with', 'data-federation', 'Federation maps autonomous databases into one logical database through a meta-database system; virtualization is the wider approach of presenting any mix of sources as one queryable view.'],
  ['data-fabric', 'confused_with', 'data-virtualization', 'Virtualization is one mechanism a fabric may use; the fabric is a whole metadata-driven integration design.'],
  ['data-fabric', 'contrasts_with', 'data-lake', 'Both answer how to bring scattered data together: the lake consolidates copies into one store, the fabric leaves data in place and connects it through metadata.'],
  // AS.DT
  ['vector-database', 'kind_of', 'database-management-system', 'A vector database is a database management system specialized for high-dimensional vectors and similarity search.'],
  ['time-series-database', 'kind_of', 'database-management-system', 'A time-series database is a database management system specialized for timestamped series and time-range queries.'],
  // AS.SE
  ['object-storage', 'contrasts_with', 'distributed-file-system', 'Both hold large data sets across machines: object storage uses a flat namespace of immutable objects, a distributed file system a directory tree of files that can be changed.'],
  // AS.QP
  ['cache', 'confused_with', 'materialised-view', 'A materialized view is a defined query result the database keeps up to date; a cache holds copies of whatever was requested and may evict or expire them.'],
  // AS.OP
  ['high-availability', 'implements', 'availability-system', 'High availability is a design for reaching a high availability target.'],
  ['high-availability', 'requires', 'failover', 'Recovery after a component failure depends on switching to a redundant component.'],
  ['high-availability', 'confused_with', 'fault-tolerance', 'High availability recovers after a brief disruption; fault tolerance keeps operating through the fault without one.'],
    // Cross-domain links (scripts/link-batch.ts)
    ['data-virtualization', 'kind_of', 'data-integration', 'DMBOK lists data virtualization among the techniques data integration covers (ch. 11, 1.3.7.2, p. 390).'],
    ['data-fabric', 'confused_with', 'data-mesh', 'A data fabric is a technical, metadata-driven integration design; a data mesh is an organizational approach in which domains own and serve their data as products; the two can be combined.'],
    ['data-fabric', 'requires', 'metadata', 'The fabric is built on collecting, managing, and using metadata, often as a knowledge graph.'],
    ['vector-database', 'requires', 'embedding-machine-learning', 'The vectors it stores and searches are embeddings produced by a model.'],
    ['time-series-database', 'requires', 'time-series', 'The system is built around data organized as series of timestamped values.'],
  ],
};
