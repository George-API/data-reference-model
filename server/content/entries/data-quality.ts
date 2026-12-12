import type { DomainContent } from '../types.ts';

// DQ Data quality. Batch 1: DQ.DM Quality dimensions and measurement (prompts/ENTITIES.md, 2026-11-25),
// fixed after the independent review (data/pipeline/verify-dqdm-findings.md).
// Wave 1: DQ.PA Profiling and assessment, DQ.VM Validation and monitoring, DQ.CR Cleansing and remediation (2026-11-25).
// Placement and why-lines: shared/framework.ts PLACEMENTS. Sources: server/content/sources.ts.
export const content: DomainContent = {
  domainId: 'data-quality',
  entries: [
    // DQ.DM Quality dimensions and measurement
    {
      id: 'data-quality',
      title: 'data quality',
      type: 'concept',
      aliases: [{ term: 'DQ', type: 'abbreviation' }],
      definition: 'The degree to which the characteristics of data meet the requirements of the use they are put to.',
      scopeNote:
        'Covers the quality of data as a whole. Each separate aspect of it is a data quality dimension. Judging one data set against its requirements is data quality assessment (DQ.PA). Some authors use information quality as a synonym; it is not an alias here, because the sources read do not settle whether it means the same thing.',
      explanation:
        'Quality is not an absolute property of data. ISO 8000-2 follows ISO 9000 in treating quality as the conformance of characteristics to requirements, so the same data can be good enough for one purpose and not for another. Wang and Strong reach the same view from the consumer side: data are of high quality when they are fit for use by the people who use them. Taleb and colleagues report the same two readings, fitness for use and the capability of data to satisfy stated and implied needs. Because requirements differ by use, quality is judged along several dimensions, such as accuracy, completeness, consistency, and timeliness, each against what the use needs.',
      use: 'Start any quality discussion by naming the use and its requirements. Ask which decision or process the data serve, which dimensions matter for it, and what level is good enough. Then choose measures and thresholds for those dimensions, rather than aiming for perfect data everywhere.',
      example:
        'A customer address list can be fit for a regional sales report that counts customers by city, yet unfit for posting parcels. Posting needs every house number and postcode to be correct; the report needs only the city.',
      watchOut:
        'Fact: the standards and the research define quality relative to requirements, not as a fixed score. Fact: Pipino, Lee, and Wang warn that a single aggregate quality index rests on subjective weights and mixes scale types. Fact: the UK Government framework notes that dimensions trade off against each other, so perfect quality may not be reachable. Inference: an organisation-wide quality score hides which use is failing. Opinion: treat a claim that data are simply good or bad as incomplete until the use is stated.',
      authority: 'emerging',
      roles: [],
      foundation: true,
      lifecycle: ['transform', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['wang-strong-1996', 'Defines data quality as data that are fit for use by data consumers', 'Related research', 'defines'],
        ['taleb-2021', 'Data quality as fitness for use, or the capability of data to satisfy stated and implied needs, after its references [20] and [21]', 'Data quality, quality dimensions, and metrics'],
        ['iso-8000-2-2022', 'Quality as the conformance of characteristics to requirements; data can be of high quality for one purpose and not another (the term entry 3.8.1 was not opened)', 'Introduction'],
        ['gov-uk-dqf-2020', 'Data quality as fitness for purpose; dimensions can trade off', 'Why do we need a data quality framework?; User needs and trade-offs', 'defines'],
        ['pipino-2002', 'Limits of a single aggregate data quality index', 'Assessments in practice'],
      ],
    },
    {
      id: 'data-quality-dimension',
      title: 'data quality dimension',
      type: 'concept',
      aliases: [
        { term: 'data quality characteristic', type: 'synonym' },
        { term: 'DQ dimension', type: 'abbreviation' },
      ],
      definition: 'A characteristic of data that represents one aspect of their fitness for use and can be measured or assessed against stated requirements.',
      scopeNote:
        'A dimension is one aspect of data quality; data quality is the whole. Each dimension is quantified by one or more data quality measures. The quality sense is unrelated to a dimension in a dimensional model (a dimension table).',
      explanation:
        'Data quality has many aspects, so it is judged one aspect at a time. Wang and Strong define a dimension as a set of quality attributes that represent a single aspect of data quality, and group dimensions as intrinsic, contextual, representational, and accessibility. ISO/IEC 25012 calls them data quality characteristics and sorts its fifteen by point of view. ISO/IEC 5259-2, which builds on it, lists them as inherent to the data (accuracy, completeness, consistency, credibility, currentness), dependent on the system that holds them (availability, portability, recoverability), or both (accessibility, compliance, efficiency, precision, traceability, understandability), and adds characteristics for analytics and machine learning, such as balance, diversity, relevance, and representativeness. DAMA UK names six core dimensions: completeness, uniqueness, timeliness, validity, accuracy, and consistency. A chosen set of characteristics is a data quality model, the frame a data quality assessment is built on. Characteristics without their own entry, such as credibility (believability) and precision, are covered here.',
      use: 'Pick the dimensions that matter for a use before measuring anything. For each one, agree what counts as good, choose a measure, and set a threshold. DAMA UK advises weighting the dimensions, since each contributes differently to fitness for a given purpose, and assessing the data items critical to the business first.',
      example:
        'A school records an emergency contact number for each student. Completeness asks whether every student has one. Validity asks whether each is a well-formed phone number. Accuracy asks whether it reaches the right parent. Timeliness asks whether a change is recorded within the agreed two days.',
      watchOut:
        'Fact: there is no single agreed list. DAMA UK notes that even quality professionals do not agree on the key dimensions, and ISO/IEC 25012, ISO/IEC 5259-2, and DAMA UK each list different ones (validity and uniqueness are DAMA UK dimensions, not ISO/IEC 25012 characteristics). Fact: ISO/IEC 25012 conformance requires each of its characteristics to be addressed, or a mapping from your own categories to them. Inference: map whatever list you use to one reference model, so results stay comparable. DAMA UK also warns not to confuse the quality sense with a data warehouse dimension.',
      authority: 'emerging',
      roles: [
        { role: 'data-steward', level: 'core' },
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-11-25',
      sources: [
        ['wang-strong-1996', 'Defines a dimension as a set of attributes that represent a single aspect of data quality; four categories', 'Related research', 'defines'],
        ['ehrlinger-woss-2022', 'Each dimension refers to a specific aspect of the quality of data', '§2.2'],
        ['dama-uk-dqd-2013', 'A dimension as a feature of data measured or assessed against defined standards; six core dimensions; weighting; homonym warning', 'p. 3', 'defines'],
        ['iso-iec-25012-2008', 'Names them data quality characteristics; conformance needs each addressed or mapped', 'cl. 1, 2'],
        ['iso-iec-5259-2-2024', 'Characteristics grouped by point of view, and additional characteristics for analytics and ML', 'Contents, §6.2 to §6.5'],
        ['iso25000-25012', 'Secondary: a third-party page quoting ISO/IEC 25012 on inherent and system-dependent points of view', 'Inherent and system dependent data quality'],
        ['w3c-dqv-2016', 'A dimension as a quality-related characteristic of a dataset relevant to the consumer, with one or more metrics', '§3', 'defines'],
      ],
    },
    {
      id: 'accuracy-data-quality',
      title: 'accuracy (data quality)',
      type: 'concept',
      aliases: [],
      definition: 'A data quality dimension that describes the degree to which data values correctly represent the true value of the real-world object or event they describe.',
      scopeNote:
        'Covers the quality of data only. Accuracy as the share of correct predictions of a classification model is accuracy (classification) (ML.EV). Conformance to format, type, and range is validity in DAMA UK terms, although ISO/IEC 25012 counts it as syntactic accuracy. Protection of data against unauthorised change is integrity in the security sense (SP): unaltered data can still be inaccurate.',
      explanation:
        'Accuracy compares data with the reality they stand for. ISO/IEC 25012, in the text quoted on the ISO 25000 portal, separates syntactic accuracy, the closeness of a value to the set of values defined as syntactically correct in its domain, from semantic accuracy, its closeness to the values that are semantically correct. Schelter and colleagues draw the same line: a well-formed colour that is the wrong colour is syntactically but not semantically accurate. A misspelt city name is syntactically inaccurate; a well-formed name of the wrong city is semantically inaccurate. DAMA UK notes that most dimensions can be assessed from the data alone, but accuracy only against the real thing or an authoritative reference data set. Pipino, Lee, and Wang measure correctness as a free-of-error dimension.',
      use: 'Measure accuracy where wrong values cause harm even when they look valid: addresses, dates of birth, prices, measurements. Sample records, check them against the real object or a trusted reference, and report the share that pass.',
      example:
        'A European school admits children who are five by 31 August. A parent writes a date of birth month first, the school reads it day first, and a child who is too young is admitted. The value was a valid date, but it was not accurate.',
      watchOut:
        'Fact: authorities draw the line with validity differently. ISO/IEC 25012 includes syntactic accuracy within accuracy; DAMA UK treats conformance to syntax as validity, and says values must be valid to be accurate. State which reading a measure uses. Fact: the UK Government framework warns not to confuse accuracy with completeness: a field can be filled and wrong. Fact: DAMA UK notes that data can be consistent without being accurate: two systems can agree on the same wrong value. Inference: checks that run only inside the data, such as format or cross-field rules, show validity or consistency, not accuracy. Fact: DAMA UK notes that accuracy decays with time, which links it to timeliness. Inference: it is often confused with accuracy (classification), the share of a model’s predictions that are correct. validity (data quality) now has its own entry; a value can be valid and still inaccurate.',
      authority: 'emerging',
      roles: [
        { role: 'data-steward', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['wang-strong-1996', 'Accuracy as the extent to which data are correct, reliable, and certified free of error', 'Appendix D1'],
        ['ehrlinger-woss-2022', 'Accuracy as the closeness between an information system and the part of the real world it models, after Batini and Scannapieco', '§2.2.1'],
        ['schelter-2018', 'Accuracy as the correctness of the data, measured as syntactic and semantic accuracy', '§2', 'defines'],
        ['dama-uk-dqd-2013', 'Definition; assessed against the real world or trusted reference data; validity as a related dimension; decays with time; date of birth example', 'p. 12', 'defines'],
        ['gov-uk-dqf-2020', 'Accuracy as the degree to which data match reality; completeness not to be confused with accuracy', 'Core data quality dimensions', 'after:dama-uk-dqd-2013'],
        ['pipino-2002', 'The free-of-error dimension represents data correctness; simple-ratio metric', 'Functional forms: simple ratio'],
        ['iso25000-25012', 'Secondary: a third-party page quoting the ISO/IEC 25012 definitions of accuracy, syntactic accuracy, and semantic accuracy', 'Accuracy', 'after:iso-iec-25012-2008'],
      ],
    },
    {
      id: 'completeness',
      title: 'completeness',
      type: 'concept',
      aliases: [{ term: 'data completeness', type: 'synonym' }],
      definition: 'A data quality dimension that describes the degree to which the records, attributes, and values that a use expects are present.',
      scopeNote: 'Covers the completeness of data. Completeness in logic, or of a statistic in statistics, is a different concept.',
      explanation:
        'Completeness asks whether what should be there is there. Pipino, Lee, and Wang separate three levels: schema completeness (entities and attributes missing from the design), column completeness (missing values in a column), and population completeness (missing members of the population, such as a column that should hold all 50 states but holds 43). Schelter and colleagues define it as the degree to which an entity includes the data required to describe a real-world object. ISO/IEC 25012, in the text quoted on the ISO 25000 portal, frames it per entity: values for all expected attributes and related entity instances. Wang and Strong class it as contextual, since what is expected depends on the task.',
      use: 'Define what complete means before measuring; DAMA UK calls this the business rule for 100% complete. Then measure the share of expected items that are present, critical data first. Compare record counts with an independent count of the real population, not only blank fields within the records you hold.',
      example:
        'A school with 300 students holds a first emergency contact number for 294 of them, so that field is 98% complete. If 20 enrolled students were missing from the table altogether, counting blank fields would not show it; only population completeness would.',
      watchOut:
        'Fact: completeness is not accuracy. The UK Government framework warns not to confuse them, and DAMA UK notes that a mandatory field can be 100% complete and still wrong. Fact: DAMA UK measures completeness as the absence of blank (null or empty string) values. Fact: Schelter and colleagues measure completeness only where an attribute applies: a shoe size missing for a notebook is not a gap. Inference: a count of nulls understates gaps when missing values are disguised as defaults, and overstates them when nulls mean not applicable. Statistical treatment of missing values, such as imputation, belongs to sampling and study design (ST.SD).',
      authority: 'emerging',
      roles: [
        { role: 'data-steward', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'transform'],
      reviewed: '2026-11-25',
      sources: [
        ['wang-strong-1996', 'Completeness as sufficient breadth, depth, and scope for the task at hand; a contextual dimension', 'Appendix D1; Summary and conclusions'],
        ['schelter-2018', 'Completeness as the degree to which an entity includes the data required to describe a real-world object; measured only where an attribute applies', '§2', 'defines'],
        ['pipino-2002', 'Schema, column, and population completeness, each as a simple ratio', 'Table 1; Functional forms: simple ratio'],
        ['dama-uk-dqd-2013', 'Proportion of stored data against 100% complete; absence of blank values; related to validity and accuracy; school example', 'p. 8', 'defines'],
        ['gov-uk-dqf-2020', 'Completeness as the degree to which records are present; not to be confused with accuracy', 'Core data quality dimensions', 'after:dama-uk-dqd-2013'],
        ['abedjan-2015', 'Explicit missing data as null or default values; disguised missing values', '§3.4'],
        ['iso25000-25012', 'Secondary: a third-party page quoting the ISO/IEC 25012 definition of completeness', 'Completeness', 'after:iso-iec-25012-2008'],
      ],
    },
    {
      id: 'consistency-data-quality',
      title: 'consistency (data quality)',
      type: 'concept',
      aliases: [],
      definition: 'A data quality dimension that describes the degree to which data are free from contradiction, both among the values about one entity and with other data.',
      scopeNote:
        'Covers the quality of data only. The guarantees a database gives when data change concurrently or are replicated, such as transaction consistency and consistency models, are different concepts (AS.TC). Presenting data always in the same format is representational consistency, which Wang and Strong treat as a separate dimension.',
      explanation:
        'Consistency checks data against other data, not against the world. ISO/IEC 25012, in the text quoted on the ISO 25000 portal, applies it among the data about one entity and across similar data for comparable entities; an order recorded as delivered before it was placed is an illustration. DAMA UK applies it across representations of the same thing, such as one student’s date of birth held in two systems. Batini and Scannapieco, as cited by Ehrlinger and Wöß, frame it as the violation of semantic rules defined over data items, and Schelter and colleagues define it as the degree to which a set of semantic rules is violated. Pipino, Lee, and Wang measure it as the share of consistency checks passed, and give referential integrity as one instance.',
      use: 'Check consistency wherever the same fact is held in more than one place, after data are integrated, and where fields constrain each other. Write each rule as a testable condition, count the violations, and report the share of checks passed.',
      example:
        'A student’s date of birth is 4 March 2014 in the school register and 3 April 2014 in the student database. The two values contradict each other, so at least one is wrong, but the check alone cannot say which.',
      watchOut:
        'Fact: DAMA UK notes that data can be consistent without being valid or accurate: two systems can agree on the same wrong value. Fact: sources draw the boundary differently (S2). Schelter and colleagues include intra-relation constraints, such as data types and value ranges, in consistency, while DAMA UK treats conformance to type and range as validity. Fact: the word is a homonym; transaction and replica consistency in databases mean something else, so qualify it. Inference: a consistency failure shows that something is wrong but not what; resolving it needs a rule for which source is authoritative, which is a master data question (MS.MR).',
      authority: 'emerging',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['store', 'transform'],
      reviewed: '2026-11-25',
      sources: [
        ['ehrlinger-woss-2022', 'Consistency as the violation of semantic rules over data items, after Batini and Scannapieco', '§2.2.3'],
        ['schelter-2018', 'Consistency as the degree to which a set of semantic rules is violated; intra- and inter-relation constraints', '§2', 'defines'],
        ['dama-uk-dqd-2013', 'Absence of difference between representations of a thing; consistency possible without validity or accuracy; school example', 'p. 13', 'defines'],
        ['pipino-2002', 'Consistency as a simple ratio of violations to checks; referential integrity as an instance', 'Functional forms: simple ratio'],
        ['gov-uk-dqf-2020', 'Consistency as values that do not contradict other values for the same entity', 'Core data quality dimensions', 'after:dama-uk-dqd-2013'],
        ['wang-strong-1996', 'Representational consistency as a separate representational dimension', 'Appendix D1'],
        ['iso25000-25012', 'Secondary: a third-party page quoting the ISO/IEC 25012 definition of consistency, within one entity and across comparable entities', 'Consistency', 'after:iso-iec-25012-2008'],
      ],
    },
    {
      id: 'timeliness',
      title: 'timeliness',
      type: 'concept',
      aliases: [],
      definition: 'A data quality dimension that describes the degree to which the age of data suits the task that uses them.',
      scopeNote:
        'Timeliness is relative to a task. Currency, the age of the data in the measure of Ballou and colleagues that Pipino, Lee, and Wang report, is one input to timeliness. ISO/IEC 25012 names a related characteristic currentness; its text was not read for this entry, so whether the two are one concept is left open.',
      explanation:
        'Data age from the moment the event they record happens. Timeliness asks whether that age is acceptable for the job: yesterday’s stock levels may suit a monthly report and fail a same-day delivery promise. Pipino, Lee, and Wang give the measure of Ballou and colleagues: the larger of zero and one minus the ratio of currency to volatility, where currency is the age of the data when received plus the time until delivery, and volatility is how long data stay valid. An exponent tunes how fast data lose value for a task. DAMA UK measures it simply as the time between the real-world event and its recording.',
      use: 'Set a timeliness requirement for each use, as a maximum acceptable delay or age, and measure the lag from event to availability against it. Judge volatile data more strictly than static data, since time acts differently on each.',
      example:
        'A parent gives a new emergency contact number on 1 June, and the school enters it on 4 June. The agreed limit for changes is two days, so the three-day delay breaches the timeliness requirement.',
      watchOut:
        'Fact: authorities differ. Wang and Strong, and Batini and Scannapieco as cited by Ehrlinger and Wöß, make timeliness relative to the task; DAMA UK frames it against a required point in time and measures delay. Inference: keep timeliness apart from currency, since data can be fully up to date and still arrive too late for a decision. Fact: DAMA UK relates timeliness to accuracy, because accuracy decays with time.',
      authority: 'emerging',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['wang-strong-1996', 'Timeliness as the extent to which the age of the data is appropriate for the task at hand', 'Appendix D1'],
        ['ehrlinger-woss-2022', 'Timeliness as how current the data are for the task at hand, after Batini and Scannapieco', '§2.2.4'],
        ['pipino-2002', 'Timeliness relative to the task; the currency and volatility measure of Ballou and colleagues', 'Functional forms: min or max operation', 'defines'],
        ['dama-uk-dqd-2013', 'Data representing reality from the required point in time; measured as a time difference; related to accuracy', 'p. 10', 'defines'],
        ['gov-uk-dqf-2020', 'Timeliness as an accurate reflection of the period represented; lag suited to the use', 'Core data quality dimensions', 'after:dama-uk-dqd-2013'],
      ],
    },
    {
      id: 'null',
      title: 'null',
      type: 'concept',
      aliases: [{ term: 'null value', type: 'synonym' }],
      definition:
        'A condition in which an attribute has no value for an entity instance, because the value does not apply or is not known, shown in a database by a marker in place of the value.',
      scopeNote:
        'A null is how a missing value is represented explicitly. An empty string, a zero, or a default such as 1 January is a value, not a null; when one stands in for a missing value, it is a disguised missing value. The statistical treatment of missing data, such as missingness mechanisms and imputation, is ST.SD. The null hypothesis of a statistical test is a different concept (ST.EH).',
      explanation:
        'A database needs a way to record that a value is missing. FIPS 184 (IDEF1X) defines null as a condition where the value of an attribute is not applicable or not known for an entity instance, and gives a window whose colour is null because a clear window has no colour. The SQL-92 draft text marks the absence of a value with a single null that belongs to every data type. Abiteboul, Hull, and Vianu describe several kinds: an unknown null, where a value exists but is not recorded (a phone number nobody collected); a nonexisting null, where no value can exist (the direct manager of a chief executive); and a no-information null, where it is not known which applies. SQL uses one marker for all of them, so the reason a value is missing is lost unless it is recorded elsewhere. Under SQL’s three-valued logic, a comparison with a null is unknown, neither true nor false.',
      use: 'Decide for each field what a null means and whether it is allowed, and declare mandatory fields as not null. Where the reason for a missing value matters, record it in a separate field rather than overloading the value. When querying, test for nulls explicitly and check how each operation treats them.',
      example:
        'An employee table has a column for the date someone left. For current staff it does not apply, and for a few leavers the date was never captured. Both show as null, so a query for staff with no leaving date counts those leavers as current staff.',
      watchOut:
        'Fact: FIPS 184 was withdrawn as a federal standard in 2008, and no later NIST definition of null replacing it was found; it is cited for its definition. Fact: FIPS 184 calls a null a condition and the SQL text a special value or mark; both mean that no value is present. Fact: SQL treats nulls differently in different places. Libkin and Peterfreund show that WHERE keeps only rows whose condition is true, constraints such as UNIQUE hold unless they evaluate to false, and grouping and set operations treat two nulls as equal; queries that look equivalent, such as NOT IN and NOT EXISTS, can then return different rows. Fact: a null is not a zero, an empty string, or a default. Inference: counting nulls is a weak completeness measure, since a null may be correct and a missing value may hide behind a default. Opinion: an explicit reason code for missing values is worth its cost wherever missingness drives decisions.',
      authority: 'standard',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['store', 'transform'],
      reviewed: '2026-11-25',
      sources: [
        ['fips-184-1993', 'Null as a condition where a value of an attribute is not applicable or not known for an entity instance; the clear-window example', '§2.45; §3.4.1', 'defines'],
        ['abiteboul-hull-vianu-1995', 'Null values for unknown values; nonexisting and no-information nulls', 'ch. 19, §19.1'],
        ['iso-iec-9075-1992', 'Supporting only (draft text): null value as a special value, or mark, that indicates the absence of any data value; one null in every data type', '§3.1.3 r); §4.1', 'defines'],
        ['libkin-peterfreund-2023', 'Three-valued logic and the different treatments of nulls in conditions, constraints, and grouping', '§1'],
        ['dama-uk-dqd-2013', 'Completeness measured as the absence of blank (null or empty string) values', 'p. 8'],
      ],
    },
    {
      id: 'data-quality-measure',
      title: 'data quality measure',
      type: 'concept',
      aliases: [{ term: 'data quality metric', type: 'synonym' }],
      definition: 'A method of measurement that maps data to a value showing how well they meet one data quality dimension.',
      scopeNote:
        'A measure quantifies a data quality dimension; the dimension is the aspect being measured, and a measurement is one result of applying the measure to a data set. Business metrics and key performance indicators, which measure performance rather than data, are AB.MS.',
      explanation:
        'A dimension stays abstract until it has a measure. Pipino, Lee, and Wang give three common forms: a simple ratio (one minus the share of undesirable outcomes, so 1 is best), a minimum or maximum over several normalised indicators, and a weighted average. Measures of free-of-error, completeness, and consistency are usually simple ratios. ISO/IEC 25024 gives a basic set of measures for each ISO/IEC 25012 characteristic. The W3C Data Quality Vocabulary records which metric produced each measurement of a data set. A measure needs a threshold before it can say pass or fail, and the threshold depends on the use.',
      use: 'Write each measure so anyone can recompute it: the dimension, the target data, the formula, and the unit. Normalise to a scale from 0 to 1 so results compare over time. Then set a threshold for each use and track the measure over time rather than relying on a single score.',
      example:
        'For an emergency contact field, a completeness measure is one minus the share of blank values: 6 blanks in 300 records gives 0.98. With a threshold of 0.99 for that field, the data fail for this use, although most records are fine.',
      watchOut:
        'Fact: ISO/IEC 25024 deliberately sets no ranges or grades, because acceptable values depend on the system and its users; thresholds are always local. Fact: Pipino, Lee, and Wang find that objective measures can disagree with users’ subjective assessments, and recommend running both and investigating the gap. Inference: a measure that is easy to compute, such as a count of nulls, can stand in for a dimension it only partly covers. Fact: ISO/IEC 25024 speaks of measures where many authors, such as Ehrlinger and Wöß, speak of metrics. Opinion: the difference is one of wording, so this entry treats the two as one concept.',
      authority: 'emerging',
      roles: [
        { role: 'data-steward', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-11-25',
      sources: [
        ['w3c-dqv-2016', 'A metric gives a procedure for measuring a dimension; a measurement evaluates a data set against a metric', '§3 (Metric)', 'defines'],
        ['ehrlinger-woss-2022', 'A metric maps a dimension to a numerical value', '§2.2', 'after:ieee-1061-1998'],
        ['pipino-2002', 'Simple ratio, min or max, and weighted average; subjective and objective assessments', 'Functional forms; Assessments in practice'],
        ['iso-iec-25024-2015', 'A basic set of measures for each characteristic; no ranges or grades defined', 'cl. 1'],
        ['dama-uk-dqd-2013', 'Dimension thresholds and weights chosen by business context', 'p. 5'],
      ],
    },
    {
      id: 'disguised-missing-value',
      title: 'disguised missing value',
      type: 'concept',
      aliases: [{ term: 'disguised missing data', type: 'synonym' }],
      definition: 'A missing value that is recorded as an apparently valid data value, such as a default or placeholder, instead of being marked as missing.',
      scopeNote: 'A disguised missing value hides the absence that a null would show. A null is the explicit marker for a missing value.',
      explanation:
        'Missing values do not always look missing. Pearson, who named the problem, describes disguised missing data as unknown, inapplicable, or otherwise unspecified responses encoded as valid data values. Hua and Pei define it formally: an entry is disguised missing when its true value is missing but the recorded table holds a legal value from the attribute’s domain, the disguise value. Disguises arise when a form pre-selects a default, such as the first state in a list or a default gender, or when people enter a placeholder, such as 99999 for a zip code or 1 January to get past a required date of birth. Because each disguise is a legal value, format and range checks pass and the record counts as complete. Disguised values tend to gather on a few frequent values, which is how detection heuristics find them.',
      use: 'Suspect a disguise when one value is far more frequent than it should be, especially the first option in a list, a default, a round date, or a run of nines. Compare the records that carry it with the rest: if they look like an unbiased sample of the whole table, the value is probably a disguise. Then fix the source: remove pre-filled defaults and allow an explicit unknown.',
      example:
        'A sign-up form pre-fills the date of birth with 1 January. Months later, 9% of customers appear to share that birthday, far above the 0.3% expected, and an age analysis that treats those dates as real is skewed.',
      watchOut:
        'Fact: Pearson names the lack of standard codes for missing data as one of the leading causes. Fact: Hua and Pei note that disguised missing data can bias statistics, hypothesis tests, correlation analyses, and regressions, and that a data set widely used in machine learning studies was presumed complete though it contains them. Fact: some records that carry the disguise value are true: some people are born on 1 January. Inference: detection gives candidates, not proof, so confirm with the data’s owners before cleaning. The statistical treatment of the missing values afterwards is ST.SD.',
      authority: 'established',
      roles: [
        { role: 'data-analyst', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'transform'],
      reviewed: '2026-11-25',
      sources: [
        ['pearson-2006', 'Names disguised missing data: unknown, inapplicable, or unspecified responses encoded as valid data values; lack of standard missing-data codes as a leading cause', 'Abstract', 'defines'],
        ['hua-pei-2007', 'Missing values that appear as potentially valid data values; formal definition of a disguised missing entry and disguise value; defaults and January 1 examples; effects on analysis; frequent disguise values', 'Abstract; §1; §2', 'defines'],
        ['abedjan-2015', 'Disguised missing values from pre-populated form fields and placeholders such as 99999; detection by unbiased-sample heuristic', '§3.4'],
      ],
    },

    // DQ.PA Profiling and assessment
    {
      id: 'data-profiling',
      title: 'data profiling',
      type: 'technique',
      aliases: [],
      definition:
        'A data analysis that examines an existing data set to derive metadata about it, such as data types, value ranges and frequencies, null counts, and dependencies between columns.',
      scopeNote:
        'Profiling describes what the data contain; judging that against the requirements of a use is data quality assessment. Exploring data to answer a business question is exploratory data analysis (AB.ED). Profiling of people, in the data protection sense, is a different concept (GV.ET).',
      explanation:
        'Profiling answers the question of what is actually in a data set before anyone relies on it. Abedjan, Golab, and Naumann describe it as determining metadata about a given data set, from simple statistics per column (the number of null and distinct values, the data type, the most frequent patterns) to metadata over several columns that is harder to compute, such as correlations, unique column combinations, and functional and inclusion dependencies. Rahm and Do describe it as the instance analysis of individual attributes, deriving data type, length, value range, discrete values and their frequency, uniqueness, null occurrence, and typical string patterns, and they place it in the data analysis that starts data cleaning. Ehrlinger and Wöß, following Abedjan and colleagues, call it an essential task before any measurement or monitoring of quality.',
      use: 'Profile a data set when you first receive it, before you design checks or transformations, and again when a source changes. Look at each column’s type, range, null share, distinct count, and most frequent values and patterns. Then look across columns for keys and dependencies. Treat surprises, such as one value far more frequent than expected, as questions for the data’s owners.',
      example:
        'A team receives a supplier file of 50,000 products. Profiling shows that the weight column holds text, not numbers, that 12% of weights are blank, that the value 0 appears 4,000 times, and that the product code is unique in every row. The team now knows which column can serve as a key and which needs work before use.',
      watchOut:
        'Fact: Rahm and Do limit profiling to single attributes and leave relationships among attributes to data mining, while Abedjan and colleagues include dependencies across columns. Fact: Ehrlinger and Wöß report that Abedjan and colleagues see no clearly defined, widely accepted line between profiling and data mining. Fact: a profile is metadata, not a verdict; Ehrlinger and Wöß keep profiling apart from quality measurement. Inference: a profile of a sample can miss rare defects, so profile the full data set where you can. Opinion: keep each profile, so that later profiles show what changed.',
      authority: 'established',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'database-administrator', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'transform'],
      reviewed: '2026-11-25',
      sources: [
        ['abedjan-2015', 'Profiling as determining metadata about a given data set; single-column statistics and multi-column dependencies', 'Abstract; §1', 'defines'],
        ['rahm-do-2000', 'Data profiling as the instance analysis of individual attributes, within the data analysis step of data cleaning', '§3; §3.1', 'defines'],
        ['ehrlinger-woss-2022', 'Profiling as collecting metadata about a data set, essential before measurement or monitoring; no sharp line with data mining', '§2.1.1; §4.1', 'after:abedjan-2015'],
      ],
    },
    {
      id: 'data-quality-assessment',
      title: 'data quality assessment',
      type: 'technique',
      aliases: [{ term: 'DQ assessment', type: 'abbreviation' }],
      definition:
        'A process that measures data along chosen quality dimensions and evaluates the results against the requirements of a use, to conclude how fit the data are at that point.',
      scopeNote:
        'Assessment judges one data set against the requirements of a use; data quality is the property being judged. Data profiling only describes what the data contain; assessment draws a conclusion from measures against requirements.',
      explanation:
        'Assessment turns measurement into a judgement. Ehrlinger and Wöß, after Sebastian-Coleman, note that assessment extends measurement by evaluating the results and drawing a conclusion about the object assessed. Cichy and Raß, after Maydanchik, define its goal as identifying erroneous data elements and measuring their impact on business processes. Pipino, Lee, and Wang combine subjective assessments, such as questionnaires of the people who collect, hold, and use the data, with objective measures computed from the data, and investigate where the two disagree. The UK Government guidance gives a practical sequence: identify the critical data, set data quality rules for it, measure a baseline, document the findings, prioritise and set goals for improvement, and find the root cause of each failure. A chosen set of data quality dimensions, each with its measures, is the frame an assessment uses.',
      use: 'Assess before a data set is put to a new use, when a problem is reported, or as a baseline before improvement work. Start from the use: name the critical fields, choose the dimensions that matter, and set rules and thresholds with the users. Measure, compare with the thresholds, and record the result with its date, so later assessments can be compared with it.',
      example:
        'Before a council uses its property register to bill a new charge, it assesses the address, owner, and floor-area fields. Address completeness is 99.6% against a target of 99.5%, but a sample checked on site shows floor area wrong in 7% of records against a 2% limit. The register is judged fit for sending letters but not yet for billing.',
      watchOut:
        'Fact: Ehrlinger and Wöß note that assessment and measurement are often used as synonyms, although the data quality literature distinguishes them. Fact: Pipino, Lee, and Wang find that objective measures and users’ perceptions can disagree, and treat the gap as something to investigate. Fact: the UK Government guidance notes that assessing the same data for different uses gives different results. Inference: an assessment is a snapshot; it says nothing about next month unless it is repeated. Opinion: report the result per use and per critical field, not as one score for the data set.',
      authority: 'emerging',
      roles: [
        { role: 'data-steward', level: 'core' },
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-11-25',
      sources: [
        ['ehrlinger-woss-2022', 'Assessment extends measurement by evaluating the results and drawing a conclusion, after Sebastian-Coleman; often confused with measurement', '§2.1.2'],
        ['cichy-rass-2019', 'The goal of data quality assessment as identifying erroneous data elements and measuring their impact, after Maydanchik', '§IV'],
        ['pipino-2002', 'Subjective and objective assessments, and investigating where they disagree', 'Introduction; Assessments in practice'],
        ['gov-uk-dqf-guidance-2020', 'Steps from critical data and data quality rules to a baseline measurement, findings, improvement goals, and root causes; different uses give different results', 'Data quality action planning, steps 1 to 7'],
        ['woodall-2013-hybrid', 'Defines a DQ assessment as a process for obtaining measurements of DQ to determine its current state, with measurements compared to reference values such as DQ requirements for fitness for purpose', '§2, first paragraph', 'after:caballero-2008-mmpro'],
        ['foorthuis-2026', 'Defines a data quality assessment as an evaluation of data quality on the quality dimensions, with data quality as fitness for use', '§II.B Definitions and Concepts', 'defines'],
      ],
    },
    {
      id: 'root-cause-analysis',
      title: 'root cause analysis',
      type: 'technique',
      aliases: [{ term: 'RCA', type: 'abbreviation' }],
      definition:
        'A systems approach that traces a problem back to the underlying causes that produced it, so that it can be corrected where it arises rather than where it shows.',
      scopeNote:
        'Covers the general method as data quality work uses it. The written record of an operational incident and the practice around it, the postmortem, is IP.DO.',
      explanation:
        'A defect found in data is usually a symptom. The same wrong value can come from a form that pre-selects a default, a faulty transformation, or a bug in a source system, and each needs a different fix. NIST SP 800-30 defines root cause analysis as a principle-based, systems approach for the identification of underlying causes associated with a particular set of risks. The UK Government guidance applies it to data: log quality problems, understand the data’s journey through systems, estimate the cost of fixing and of not fixing, fix as close to the source as possible, check that the data still suit their original purpose, and keep watching for degradation. It also asks whether a cause is systemic or a one-off event, such as an incorrect migration, and notes that there may be more than one cause.',
      use: 'Run it when a data quality rule fails repeatedly, when the same correction is applied again and again, or when a defect has caused harm. Follow the data back along their path, stage by stage, until you find the step where the defect first appears, then fix that step. Record the cause with the issue, so that a recurrence can be recognised.',
      example:
        'A retailer corrects negative stock levels in its warehouse report every Monday. Tracing the records back shows that returns entered at weekends are posted twice by a batch job that reruns after a timeout. Fixing the job’s rerun logic ends the weekly correction.',
      watchOut:
        'Fact: NIST frames root cause analysis around risks, while the UK Government guidance applies it to data quality problems; the method is the same, the object differs. Fact: a maturity model quoted in the guidance, from the Environment Agency, places cleansing data rather than focusing on root causes at its second of five levels. Inference: a cause found in another team’s system is fixed only when that team agrees to change it, so the analysis often ends in a question of accountability (GV.OA). Opinion: stop at a cause you can act on; tracing further rarely changes the fix.',
      authority: 'standard',
      roles: [
        { role: 'data-steward', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-governance-lead', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-sp-800-30r1-2012', 'Root cause analysis as a principle-based, systems approach for the identification of underlying causes associated with a particular set of risks', 'Appendix B, Glossary', 'defines'],
        ['gov-uk-dqf-guidance-2020', 'Root cause analysis applied to data quality: its steps, systemic versus one-off causes, fixing at source; maturity level 2 cleanses rather than fixing root causes', 'Data quality action planning, step 7; Data quality root cause analysis; Data maturity models and quality'],
      ],
    },

    // DQ.VM Validation and monitoring
    {
      id: 'data-validation',
      title: 'data validation',
      type: 'technique',
      aliases: [],
      definition:
        'A process that checks whether data, or the process that collects them, are acceptable according to a predefined set of tests, so that data that fail can be rejected, flagged, or corrected before use.',
      scopeNote:
        'Validation applies tests at a point in the data’s flow and gives a pass or fail. Measuring quality repeatedly over time is data quality monitoring. Checking input to software to resist attack, in the security sense, is not covered here. Validity, the quality dimension validation often measures, is validity (data quality). Comparing data with their own source after a load or migration is data reconciliation.',
      explanation:
        'Validation applies tests to data and decides whether they are acceptable. NIST SP 800-55 defines it as determining that data, or a process for collecting data, is acceptable according to a predefined set of tests and their results. The operational definition of the European Statistical System, quoted by van der Loo and de Jonge, says the same in other words: it verifies whether a combination of values is a member of a set of acceptable value combinations. Tests range from one field (type, format, range, allowed values) to rules across fields, records, and data sets, and to statistical tests on a whole batch. Schelter and colleagues build validation from declarative checks, such as completeness, uniqueness, and value ranges, that act as unit tests for data and raise errors or warnings. Breck and colleagues validate the data fed to machine learning against a schema that codifies the expectations for correct data.',
      use: 'Validate where data enter a system and before they are published or used, so defects stop early. Write each test as a rule with a clear pass condition and a severity: block the load, set the record aside, or warn. Keep the rules under version control with the pipeline, and review them when the data or their use changes.',
      example:
        'An insurer validates each daily claims file before loading it. Claim date must be a real date no later than today, amount must be positive, and policy number must exist in the policy table. A file with 3% of rows failing the policy check is held back, and the supplier is asked to correct it.',
      watchOut:
        'Fact: Breck and colleagues report a bug that pinned one feature to -1, an acceptable value, so the data passed their checks and still harmed the model. Fact: they report that on-call engineers ignore alerts that are spammy or not actionable, and that standard statistical tests were too sensitive for their scale. Inference: validation finds only the defects its rules describe, so a clean result shows conformance to the rules, not accuracy. Opinion: tune severities so that every failure leads to an action. Inference: data validation is often confused with data reconciliation. Validation tests data against rules about which values are acceptable; reconciliation tests them against their own source to show nothing was lost or changed in moving them.',
      authority: 'standard',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'transform'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-sp-800-55v1-2024', 'Data validation as the process of determining that data or a process for collecting data is acceptable according to a predefined set of tests and their results', 'Appendix A, Glossary', 'after:nist-sp-800-152-2015'],
        ['van-der-loo-de-jonge-2021', 'The European Statistical System’s operational definition: verifying whether a combination of values is a member of a set of acceptable value combinations', '§2', 'after:di-zio-2015'],
        ['schelter-2018', 'Declarative quality checks as unit tests for data, raising errors or warnings', 'Abstract; §1; §3.1'],
        ['breck-2019', 'Validation against a schema of expectations; the -1 example; ignored alerts; statistical tests too sensitive', '§1'],
      ],
    },
    {
      id: 'data-quality-monitoring',
      title: 'data quality monitoring',
      type: 'technique',
      aliases: [{ term: 'DQ monitoring', type: 'abbreviation' }],
      definition:
        'A process that measures the quality of data repeatedly over time and compares each result with thresholds and with earlier results, so that a deterioration is noticed as it happens.',
      scopeNote:
        'Monitoring measures quality on and on; data validation tests data at one point in their flow and passes or fails them. Watching pipeline jobs run is job monitoring (IP.DO), and watching a deployed model’s performance is model monitoring (ML.OP).',
      explanation:
        'Data that were fit last month may not be fit today, because sources, systems, and the world change. Ehrlinger and Wöß define data quality monitoring as the ongoing measurement of data quality, and separate it from data monitoring, the continuous checking of rules. Taleb and colleagues describe quality monitoring as a continuous quality control process that closes the loop of their quality management framework. In practice the same data quality measures are computed on each new batch or at fixed intervals, stored as a time series, and compared with thresholds or with their own history. Schelter and colleagues detect anomalies in the time series of quality metrics, for example warning when the size of a new batch is more than three standard deviations from the previous mean.',
      use: 'Monitor data that change and that something important depends on. Choose a few measures for each critical data set, such as row count, the null share of key fields, distinct counts, and age, and record them on every load. Alert on breaches of fixed thresholds and on sudden changes from history, and send each alert to a named owner.',
      example:
        'An online shop records, for every hourly orders load, the row count and the share of orders without a delivery postcode. One evening the postcode share jumps from 0.2% to 31%. The alert reaches the team within the hour, and a faulty checkout form release is rolled back before the next day’s dispatch.',
      watchOut:
        'Fact: Ehrlinger and Wöß note that the term is mostly used without an established definition, so tools that claim monitoring differ in what they do. Fact: they also note that fully automated monitoring is limited to syntactic and semantic aspects of quality, since judging fitness for a purpose needs the users. Inference: a monitored measure shows that something changed, not why, so an alert starts a diagnosis rather than ending one. Opinion: start with a few measures that have owners; hundreds of unowned measures protect nothing. Often confused with data observability: monitoring tracks defined quality measures against thresholds; observability correlates broader signals about data and pipelines, such as freshness, volume, schema, and lineage, to find problems no rule anticipated. Often confused with model monitoring: data quality monitoring checks data against quality measures, while model monitoring checks a deployed model\'s inputs, predictions, and accuracy; either can fail without the other.',
      authority: 'established',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
      ],
      lifecycle: ['store', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['ehrlinger-woss-2022', 'Data quality monitoring as the ongoing measurement of data quality, separate from data monitoring; no established definition; automation limited to syntactic and semantic aspects', '§2.1.4'],
        ['taleb-2021', 'Quality monitoring as a continuous quality control process that closes the quality management loop', 'Quality monitoring', 'defines'],
        ['schelter-2018', 'Anomaly detection on the time series of data quality metrics; the three standard deviations example', 'Abstract; §3.1'],
        ['gov-uk-dqf-2020', 'Data subject to change should be regularly monitored to ensure it stays fit for purpose', 'The data lifecycle'],
        ['ehrlinger-2021-dqmeerkat', 'Automated DQ monitoring is the calculation and storage of data quality measurements over time to ensure that the qualitative condition of the data remains stable', '§2 Related Work, first paragraph', 'after:ehrlinger-woss-2017'],
      ],
    },
    {
      id: 'data-drift',
      title: 'data drift',
      type: 'concept',
      aliases: [
        { term: 'covariate drift', type: 'synonym' },
        { term: 'distribution drift', type: 'synonym' },
      ],
      definition: 'A change over time in the statistical distribution of the values of a data set’s attributes, such as the inputs to a model.',
      scopeNote:
        'Covers change in the distribution of the data themselves. A change in the relation between the inputs and the target a model predicts is concept drift (ML.OP). A difference between the data a model was trained on and the data it is served is training-serving skew (ML.FR).',
      explanation:
        'Data that arrive over time rarely keep the same distribution: customers, sensors, and upstream systems change. Webb and colleagues define covariate drift as a change over time in the distribution of the non-class attributes, P(X), and note that the literature commonly calls it virtual concept drift. Lu and colleagues treat a change in P(X) with an unchanged relation P(y|X) as one of three sources of concept drift, also called virtual drift. Breck and colleagues check for drift between consecutive batches of the same data by computing a distance between their feature distributions and alerting when it exceeds a limit. Drift can be a real change in the world or the effect of a defect, such as a broken upstream feed, and the data alone often cannot tell which.',
      use: 'Watch for drift in any data set that is refreshed regularly and feeds models, reports, or decisions calibrated on past data. Choose a reference window, compare each new batch with it on the key attributes using a distance or a test, and investigate changes above a limit. Decide with the data’s users whether a confirmed drift needs a fix upstream or a retrained model.',
      example:
        'A bank’s loan model was trained when 20% of applications came through a mobile app. After a new app launch the share rises to 70% in a month, and applicants are younger on average. The inputs have drifted although nothing in the pipeline is broken, so the model is checked before it is trusted again.',
      watchOut:
        'Fact: terms differ. Webb and colleagues say covariate drift and Lu and colleagues virtual drift, and Lu and colleagues define concept drift broadly as any change in the joint distribution of inputs and target, which includes this case; this reference keeps data drift and concept drift apart. Fact: Breck and colleagues expect some drift between any two days of data, and found a chi-squared test flagged trivial changes at their scale. Inference: drift is a signal to investigate, not a defect in itself. Opinion: set limits per attribute from its own past variation, not one limit for all.',
      authority: 'emerging',
      roles: [
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['webb-2016', 'Covariate drift, commonly called virtual concept drift, as a change over time in the distribution of the non-class attributes P(X)', '§4.2.2 Covariate Drift', 'defines'],
        ['lu-2020', 'A change in P(X) with P(y|X) unchanged as one source of concept drift (virtual drift); concept drift as any change in the joint distribution', '§2.1'],
        ['breck-2019', 'Drift between consecutive batches checked with distribution distances; some drift always expected; chi-squared test too sensitive', '§4; App. B'],
        ['gama-2014', 'Defines virtual drift, as used in the survey, as a change in the distribution of the incoming data p(X), and notes other readings of the term in the literature', '§2.1, item 3', 'defines'],
      ],
    },

    // DQ.CR Cleansing and remediation
    {
      id: 'data-cleansing',
      title: 'data cleansing',
      type: 'technique',
      aliases: [
        { term: 'data cleaning', type: 'synonym' },
        { term: 'data scrubbing', type: 'synonym' },
      ],
      definition: 'A process that detects and removes or corrects errors and inconsistencies in data in order to improve their quality.',
      scopeNote:
        'Covers correcting defects in data. Reshaping data for a use is transformation (IP.TR), and the statistical treatment of missing values, such as imputation, is ST.SD.',
      explanation:
        'Rahm and Do define data cleaning, also called cleansing or scrubbing, as detecting and removing errors and inconsistencies from data to improve their quality. Ehrlinger and Wöß, after Dasu and Johnson, describe it as correcting erroneous data or data glitches. Rahm and Do classify the problems by source (one source or several) and level (schema or instance), and set out the phases: analyse the data to find the problems, define the transformation workflow and mapping rules, verify them on a sample or copy, run them, and feed the cleaned data back to the sources. Typical steps are splitting free-form fields, correcting entry errors against dictionaries, standardising values into uniform formats, and removing duplicates once matching records have been found.',
      use: 'Cleanse when data must be used before their source can be fixed, or when combining sources that represent the same things differently. Profile the data first, so that the rules address real problems. Keep the original values, log every change with the rule that made it, and push recurring corrections back to the source so that the same fix is not applied for ever.',
      example:
        'Before moving to a new customer system, a utility cleanses 2 million customer records. It splits full names into parts, corrects postcodes against the national address file, writes phone numbers in one format, and merges 40,000 duplicate customers, keeping a log that maps every old record to its new one.',
      watchOut:
        'Fact: Ehrlinger and Wöß, citing Maydanchik, warn that automated cleansing can insert new errors that are rarely well understood. Fact: a maturity model quoted in the UK Government guidance treats cleansing data rather than focusing on root causes as a low level of maturity. Fact: Christen and Winkler note that record linkage is also called data cleaning or cleansing; here the two are separate entries. Inference: cleansing downstream treats the symptom, so the same defects return with each new load. Opinion: fix at the source where you can, and cleanse what you cannot yet fix there.',
      authority: 'established',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
        { role: 'database-administrator', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-11-25',
      sources: [
        ['rahm-do-2000', 'Data cleaning, cleansing, or scrubbing as detecting and removing errors and inconsistencies to improve quality; problem classes; phases; cleaning transformations', '§1; §2; §3; §3.3', 'defines'],
        ['ehrlinger-woss-2022', 'Cleansing as correcting erroneous data or data glitches, after Dasu and Johnson; automated cleansing can insert new errors', '§2.1.3', 'after:dasu-johnson-2003'],
        ['gov-uk-dqf-guidance-2020', 'Cleansing rather than fixing root causes at maturity level 2 of a quoted model', 'Data maturity models and quality'],
        ['christen-2012-tkde', 'Data cleaning and data cleansing listed as names used for record linkage', '§1'],
        ['winkler-2006', 'Record linkage also referred to as data cleaning', '§1; §2'],
        ['hellerstein-2008', 'Data cleaning as computational procedures that automatically or semi-automatically identify and, when possible, correct errors in large data sets', '§1 Introduction', 'defines'],
      ],
    },
    {
      id: 'data-standardisation',
      title: 'data standardisation',
      type: 'technique',
      aliases: [{ term: 'data standardization', type: 'variant' }],
      definition:
        'A data cleansing technique that converts the values of a field into one uniform format, so that the same information is always represented in the same way.',
      scopeNote:
        'Covers making representations uniform. Normalisation in the relational model, which removes redundancy from a schema, is a different concept (DM.RD), although NIST SP 800-55 uses normalization for this idea. Agreeing the code lists themselves is reference data management (MS.MR).',
      explanation:
        'The same fact can be written in many ways: “44 West Fourth Street” and “44 W. 4th St.”, or dates day first and month first. Elmagarmid, Ipeirotis, and Verykios define data standardisation as standardising the information in certain fields to a specific content format, and place it, with parsing and data transformation, in the data preparation that comes before duplicate detection. Parsing first locates, identifies, and isolates the individual elements of a field, such as the house number and street of an address, so that each can be standardised. Rahm and Do list standardisation among cleaning transformations: converting values to a consistent and uniform format, such as one date format or one letter case. Winkler describes name and address standardisation as replacing the various spellings of a word with a single spelling.',
      use: 'Standardise before matching records, before comparing values across sources, and before counting categories. Parse compound fields into parts, map variants to one form with a maintained table of synonyms and abbreviations, and use reference data such as postal address files where they exist. Keep the original value next to the converted one.',
      example:
        'A charity holds donor addresses typed by hand. Standardisation parses each address into number, street, town, and postcode, expands “Rd” and “Rd.” to “Road”, and writes postcodes in upper case with one space. Two records for the same donor now agree exactly and can be matched.',
      watchOut:
        'Fact: Elmagarmid and colleagues note that without standardisation many duplicates are missed, because common identifying information cannot be compared. Fact: Rahm and Do note that standardisation may also condense text, by stemming and by removing prefixes, suffixes, and stop words. Inference: aggressive rules can merge values that really differ, such as two street names that abbreviate alike. Opinion: convert to an external reference format where one exists, not to a private convention. a data standard is often confused with it; the standard is the agreed rule, standardization the conversion of values to meet a format.',
      authority: 'established',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-11-25',
      sources: [
        ['elmagarmid-2007', 'Data standardisation as standardising field values to a specific content format; parsing; part of data preparation before duplicate detection', '§2', 'defines'],
        ['rahm-do-2000', 'Standardisation as converting attribute values to a consistent and uniform format, among cleaning transformations', '§3.3 (Standardization bullet)', 'defines'],
        ['winkler-2006', 'Name and address standardisation as replacing various spellings with a single spelling', '§3.2'],
        ['nist-sp-800-55v1-2024', 'The conversion of information into consistent representations and categorisations, there called normalization', '§3.1.5, Table 3; Appendix A', 'after:nist-ir-8286-2020'],
      ],
    },
    {
      id: 'entity-resolution',
      title: 'entity resolution',
      type: 'technique',
      aliases: [
        { term: 'record linkage', type: 'synonym' },
        { term: 'record matching', type: 'synonym' },
        { term: 'data matching', type: 'synonym' },
        { term: 'duplicate record detection', type: 'synonym' },
        { term: 'merge-purge', type: 'synonym' },
      ],
      definition:
        'A process that determines which records, within one data set or across several, refer to the same real-world entity, even when the records are not identical.',
      scopeNote:
        'Covers deciding which records refer to the same entity. Merging those records into one agreed version, with survivorship rules, is master data management (MS.MR). Matching the columns of two schemas is schema matching (IP.TR). An entity as a type in a conceptual model is entity (DM.CL). Deterministic record linkage and probabilistic record linkage are its two main kinds. The quality dimension that duplicate records violate is uniqueness (data quality).',
      explanation:
        'The same customer, patient, or product is often recorded several times, with typing errors, abbreviations, and missing fields, and without a shared key. Elmagarmid, Ipeirotis, and Verykios describe the task as identifying different records that refer to one real-world entity, and list its names by community: record linkage and record matching in statistics, merge-purge and data deduplication in databases, and others. Getoor and Machanavajjhala call it entity resolution and add co-reference resolution and reference reconciliation. Christen gives the usual process: clean and standardise the fields, generate candidate pairs by blocking or other indexing, compare the fields of each pair with similarity functions, classify the pairs as matches, non-matches, or possible matches for clerical review, and evaluate the result. Classification can use rules, the probabilistic Fellegi-Sunter model, or machine learning.',
      use: 'Use it whenever records about the same things come from several sources, or one source lacks a reliable key: customer lists, patient registers, supplier files. Standardise the fields first, choose comparison functions that suit each field, and measure precision and recall on a hand-labelled sample before trusting the result. Send uncertain pairs to people who know the data.',
      example:
        'A hospital group combines the patient indexes of three hospitals. Exact agreement on name and date of birth finds 61,000 shared patients. Comparing names and addresses by similarity, with agreement on date of birth, finds 9,000 more, such as “Jon Smyth, 4 Hill Rd” and “John Smith, 4 Hill Road”, and sends 1,200 uncertain pairs to records staff.',
      watchOut:
        'Fact: Christen treats record linkage across databases and deduplication within one database as two forms of the task, while Elmagarmid and colleagues use the names for one problem. Fact: Christen and Winkler note that the task is also called data cleaning or cleansing, which is a broader idea in this reference. Inference: errors run both ways; a false match merges two people’s records, which in health or finance can do more harm than a missed match. Opinion: keep the decision for every pair with its evidence, so that a wrong merge can be undone.',
      authority: 'established',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-11-25',
      sources: [
        ['elmagarmid-2007', 'Identifying different records that refer to one real-world entity; its names across communities; preparation before matching', '§1; §2', 'defines'],
        ['getoor-2012', 'Entity resolution as extracting, matching, and resolving entity mentions; its other names', 'Abstract; §1', 'defines'],
        ['christen-2012-tkde', 'The record linkage process from cleaning and standardisation to indexing, comparison, classification, clerical review, and evaluation; linkage versus deduplication; names including data cleansing', 'Abstract; §1', 'defines'],
        ['winkler-2006', 'Record linkage to identify duplicates without unique identifiers; also called data cleaning and entity resolution', '§1; §2'],
      ],
    },
    {
      id: 'blocking-record-linkage',
      title: 'blocking (record linkage)',
      type: 'technique',
      aliases: [],
      definition:
        'A method that divides the records to be compared in entity resolution into groups that share the value of a key, so that only records within the same group are compared.',
      scopeNote:
        'Covers the record linkage technique. Blocking in the design of experiments, grouping similar experimental units, is a different concept (ST.EC). Blocking is the traditional form of indexing for record linkage; other indexing methods, such as the sorted neighbourhood method, form candidate pairs differently.',
      explanation:
        'Comparing every record with every other grows with the square of the number of records: two files of one million records each give a trillion pairs, almost all of them non-matches. Blocking cuts this down. Christen describes it as the traditional indexing technique of record linkage, which splits the databases into non-overlapping blocks so that only records within each block are compared. The criterion, the blocking key, is one field or a combination of fields, often encoded, for example with a phonetic code, so that similar values fall into the same block. Elmagarmid and colleagues describe it the same way, as subdividing files into mutually exclusive subsets under the assumption that no matches occur across blocks.',
      use: 'Use it whenever there are too many record pairs to compare them all. Choose blocking keys from fields that are rarely wrong and that spread records evenly, such as postcode or year of birth. Run several passes with different keys, and check on a labelled sample how many true matches the blocking loses.',
      example:
        'A statistics office links a survey of 300,000 people to a census of 60 million. Blocking on postcode district and the first letter of the surname cuts the comparisons from 18 trillion to about 40 million, which can run overnight.',
      watchOut:
        'Fact: Elmagarmid and colleagues note that blocking can increase false mismatches, because records that disagree on the blocking field are never compared. Fact: Christen uses indexing as the general term and blocking as its traditional form. Inference: an error in a key field hides that record’s match completely, so several passes on independent keys reduce the risk. Opinion: report both how far blocking reduced the comparisons and how many known matches it kept.',
      authority: 'established',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-11-25',
      sources: [
        ['christen-2012-tkde', 'Blocking as the traditional indexing technique that splits databases into non-overlapping blocks; blocking keys; quadratic number of pairs', '§2; §3.1', 'defines'],
        ['elmagarmid-2007', 'Blocking as subdividing files into mutually exclusive blocks under the assumption that no matches cross blocks; increased false mismatches', '§5.1.1 / blocking passage', 'defines'],
        ['sadinle-fienberg-2013', 'Partitioning data files into a common set of blocks so that records in different blocks need not be compared', '§2.1'],
      ],
    },
    {
      id: 'probabilistic-record-linkage',
      title: 'probabilistic record linkage',
      type: 'technique',
      aliases: [{ term: 'probabilistic matching', type: 'synonym' }],
      definition:
        'An entity resolution technique that classifies each pair of records as a match, a non-match, or a possible match for clerical review, from how much more likely their pattern of field agreements is among true matches than among non-matches.',
      explanation:
        'Newcombe and colleagues first treated record linkage as a problem of inference, and Fellegi and Sunter gave it a formal model in 1969, as Elmagarmid and colleagues and Winkler recount. Each pair of records gets a comparison vector saying which fields agree. The model compares two probabilities: of that agreement pattern among true matches (M) and among true non-matches (U). Their ratio, or its logarithm, is the matching weight. Pairs above an upper threshold are matches, pairs below a lower threshold are non-matches, and pairs in between go to clerical review, where people decide. Agreement on a rare value, such as an unusual surname, can be given more weight than agreement on a common one. The probabilities are often estimated from the data themselves with the EM algorithm.',
      use: 'Use it when records share no reliable key and several fields each give partial evidence, such as names, dates of birth, and addresses. Set the two thresholds from the cost of each kind of error and from the staff time available for review. Check the error rates on a hand-checked sample before relying on the links.',
      example:
        'A health registry links cancer records to death records. A pair that agrees on surname, date of birth, and postcode scores a weight of 18; a pair that agrees only on surname and year of birth scores 4. With thresholds of 12 and 6, the first is accepted, the second rejected, and pairs scoring between 6 and 12 go to a registrar.',
      watchOut:
        'Fact: Elmagarmid and colleagues note that the Fellegi-Sunter approach dominated the field for more than two decades before supervised and other learning methods spread. Fact: they also describe the common assumption that field agreements are conditionally independent, and Winkler’s use of the EM algorithm when it does not hold. Fact: the model decides each pair on its own; Sadinle and Fienberg generalise it to link several files at once while keeping the links consistent across them. Inference: correlated fields, such as town and postcode, count twice under the independence assumption and inflate weights. Opinion: review a sample of automatic matches, not only the possible matches. Fact: Doidge and Harron argue that deterministic and probabilistic linkage are fundamentally equivalent, since every decision rule corresponds to a match-weight threshold; they differ in how rules are chosen.',
      authority: 'emerging',
      history: 'published on maintainer ruling F-516 (2026-12-12); open: source unread: Fellegi and Sunter 1969 (registered)',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-11-25',
      sources: [
        ['elmagarmid-2007', 'Probabilistic matching models after Newcombe and Fellegi-Sunter; the reject region and clerical review; conditional independence; dominance for two decades', '§4.2; §4.2.1; §4.2.3; §4.3', 'after:fellegi-sunter-1969'],
        ['sadinle-fienberg-2013', 'Fellegi-Sunter likelihood ratios as weights to assign record pairs as matched or unmatched; generalisation to several files; EM estimation', 'Abstract; §1; §6'],
        ['winkler-2006', 'The Fellegi-Sunter model: M and U, the likelihood ratio as matching weight, the decision rule with clerical review, frequency-based weights', '§3.1 Fellegi-Sunter model', 'after:fellegi-sunter-1969'],
      ],
    },

    // Top-up (2026-11-25, data/pipeline/topup-brief.md): DQ.VM data quality rule; DQ.PA data quality issue, data smell.
    // DQ.VM Validation and monitoring
    {
      id: 'data-quality-rule',
      title: 'data quality rule',
      type: 'concept',
      aliases: [{ term: 'validation rule', type: 'synonym' }],
      definition:
        'A condition that data must satisfy to be fit for an intended use, stated so that values, records, or whole data sets can be tested against it.',
      scopeNote:
        'Covers the testable condition on data. The alias validation rule is used in van der Loo and de Jonge’s sense; a rule that checks software input to resist attack is a different concept. A statement of business policy or meaning is a business rule (MS.VO), and a rule declared in a schema and enforced by the database is an integrity constraint (DM.RD). A rule can serve as a control in the risk sense (GV.RC), but is not defined as one.',
      explanation:
        'A requirement such as “contact details must be usable” cannot be checked until it is written as a condition the data either meet or fail. Fürber and Hepp define a data quality rule as an externally given directive or a consensual agreement that defines the content or structure of high-quality data instances and values, and describe such rules as executable definitions that identify and measure data quality problems. Their classes include legal value and legal value range rules, functional dependency rules, uniqueness rules, syntax rules, completeness rules, and update rules that set how often an instance must be refreshed. Van der Loo and de Jonge, writing for official statistics, call them validation rules: logical restrictions on variables, records, or data sets that should be satisfied before the data are used, from “age is at least 0” to “the unemployed share is at most 30%”. The UK Government framework ties each rule to one dimension of quality and a target, the share of the data that must pass for the purpose to be served. Data validation applies rules at a point in the data’s flow; the share of data passing a rule, measured repeatedly, is what data quality monitoring tracks.',
      use: 'Write a rule for each requirement that matters to a use, starting with the critical fields. Give every rule a name, the dimension it measures, the purpose it protects, an owner, and a target. Keep rules as versioned objects outside application code, so the same rule can check each new version of a data set and be reviewed by the people who own the requirement.',
      example:
        'A hospital writes three rules for its admissions table: the discharge date is not before the admission date, the ward code is in the list of current wards, and the NHS number is present for 99.5% of admissions. The first two must hold for every record; the third has a target, because emergency admissions sometimes arrive before identity is confirmed.',
      watchOut:
        'Fact: sources differ on whether every value must pass. The UK Government guidance says its data quality rules are not rules every value must meet but describe typical good quality with a target, and contrasts them with business rules applied as validation or standardisation routines in processing; van der Loo and de Jonge treat validation rules as restrictions the data should satisfy before use, and some of their rules apply to a whole data set. Fact: Fürber and Hepp give each rule a confidence level and a validity period, because rule creators may be unsure of a rule and rules change. Fact: Chiang and Miller note that data quality rules are contextual and discover them from the data as conditional functional dependencies, searching also for rules that almost hold, since the data may be dirty. Inference: a rule discovered from data describes what the data are, not what they should be, so an owner must confirm it. Data quality rules are often confused with business rules and integrity constraints: a business rule states policy or meaning, and an integrity constraint is enforced by the database on every change, while a data quality rule is tested on data against a target. Opinion: keep one condition per rule, so that a failure points to one cause.',
      authority: 'established',
      roles: [
        { role: 'data-steward', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'transform'],
      reviewed: '2026-11-25',
      sources: [
        ['fuerber-hepp-2011', 'Defines a data quality rule as an externally given directive or consensual agreement that defines the content and structure of high-quality data instances and values; executable definitions that identify and measure data quality problems; rule classes; confidence and validity period', 'Abstract; §4.1; §4.2.1', 'defines'],
        ['van-der-loo-de-jonge-2021', 'Validation rules as logical restrictions on variables, records, or data sets that should be satisfied before data are used; the age, employment, and unemployed-share rule set; rules as reusable objects with metadata', 'Abstract (validation rules)', 'defines'],
        ['gov-uk-dq-issues-framework-2026', 'Glossary: a data quality rule as one of the specific conditions a data asset must meet to be fit for an intended purpose, defined in one dimension; target as the share that must pass', 'What data quality rules and issues are; Glossary', 'defines'],
        ['gov-uk-dqf-guidance-2020', 'Rules set out the quality requirements; they differ from business rules applied as validation or standardisation routines; they describe typical good quality with a target', 'Data quality action planning, step 2'],
        ['chiang-miller-2008', 'Data quality rules are contextual; discovering conditional functional dependencies, including those that almost hold, with non-conformant records as potentially dirty', 'Abstract'],
      ],
    },

    // DQ.PA Profiling and assessment
    {
      id: 'data-quality-issue',
      title: 'data quality issue',
      type: 'concept',
      aliases: [{ term: 'data quality problem', type: 'synonym' }],
      definition:
        'A problem with the fitness of data for a use that is identified by their failure to meet a stated quality requirement, such as a rule or its target.',
      scopeNote:
        'Covers shortfalls found in the data against stated requirements. A failed or late pipeline run is an operational incident; it often causes an issue in the data but is not one itself.',
      explanation:
        'An issue is what an assessment finds when data fall short. Fürber and Hepp define a data quality problem as occurring when a data value or a data instance does not meet the quality requirements, and classify problems by the rule that finds them: syntax violations, functional dependency violations, illegal and out-of-range values, missing elements, outdated instances, duplicate instances, and uniqueness violations. They record each problem with the affected instance, class, and property, and the time it was identified. The UK Government issues framework works at the level of a data asset: each rule has a target, set from the importance of the purpose the data serve and the impact of non-conforming data on it, and performance below the target is a data quality issue. The issue is then graded by how far performance falls short, given a priority, and given a timescale, counted in measurement cycles, for investigation and remediation. Taleb and colleagues, following Fürber and Hepp, add that issues arise at the data source, at generation, and in processes such as collection and transmission.',
      use: 'Log every issue with the rule it fails, the data affected, the date found, the measured performance against the target, and a priority. Prioritise by the importance of the purpose and the impact of the shortfall rather than by the number of failing records. Then find the cause with root cause analysis, and close the issue only when a later measurement meets the target.',
      example:
        'A housing register has a rule that every tenancy has a start date, with a target of 99%, because rents are calculated from it. This month 97.1% of tenancies pass. The purpose and the impact are both rated high, the shortfall is large, and the issue is given high priority, to be investigated before the next monthly measurement.',
      watchOut:
        'Fact: sources draw the line at different levels. Fürber and Hepp call a single value or instance that misses a requirement a data quality problem; the UK Government framework calls such data non-conforming and keeps issue for a data asset that misses a rule’s target, so a few failing values within the target are not an issue. Fact: in that framework a rule with a 100% target has no performance bands, and any failure is graded critical. Inference: an issue exists only relative to a rule, so a data set with few logged issues may simply have few rules. A data quality issue is often confused with a data smell: an issue is an established failure to meet a stated requirement, while a smell is only a suspicion that a latent problem may cause trouble later.',
      authority: 'emerging',
      roles: [
        { role: 'data-steward', level: 'core' },
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['transform', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['fuerber-hepp-2011', 'Defines a data quality problem as occurring when a data value or data instance does not meet the quality requirements; problem classes; affected instance, class, property, and time of identification', '§4.3; §4.4', 'defines'],
        ['gov-uk-dq-issues-framework-2026', 'Glossary: a data quality issue as a problem with the fitness for purpose of a data asset, identified by its failure to hit a rule target; non-conforming data; targets from importance and impact; performance bands; priority; timescales in measurement cycles', 'What data quality rules and issues are; Set a data quality target; performance bands; issue priority; Glossary', 'defines'],
        ['taleb-2021', 'Data quality issues appear when quality requirements are not met on data values, after Fürber and Hepp; source, generation, and process levels', 'Data quality issues', 'after:fuerber-hepp-2011'],
        ['gov-uk-dqf-guidance-2020', 'For checks that do not meet the data quality rules, a root cause analysis identifies how the errors arose', 'Data quality action planning, step 7'],
      ],
    },
    {
      id: 'data-smell',
      title: 'data smell',
      type: 'concept',
      aliases: [],
      definition:
        'An indication in a data set, such as an ambiguous value or a number stored as text, that a latent quality problem may cause trouble later, although no error has been confirmed.',
      scopeNote:
        'Covers suspicious patterns in data, by analogy with code smells in software. A smell becomes an error only once the context of use rules the value out.',
      explanation:
        'Some defects are not wrong yet, only suspicious. Foidl, Felderer, and Ramler define data smells as context-independent, data value-based indications of latent data quality issues, caused by poor practices, that may lead to problems in the future. A value such as “New York” is smelly because it may mean the city or the state; “999” in an age column is a dummy value that probably stands for a missing entry, a suspected disguised missing value. Their catalogue has 36 smells within one column, grouped as believability smells (implausible values), understandability smells (unusual or ambiguous characters, formats, or data types, such as an integer stored as a string), and consistency smells (the same thing written in different ways). Shome, Cruz, and van Deursen define data smells as anti-patterns in data sets that indicate early signs of problems or technical debt, and found 14 in 25 public data sets, from correlated features and unique identifiers used as features to numbers stored as strings and special missing values.',
      use: 'Look for smells when you profile a data set you have not used before, and before training a model on it. Treat each smell as a question for the people who produce the data, not as a defect to correct at once. Where a smell recurs, change the practice that causes it, such as a form that allows free text for a coded field.',
      example:
        'A team preparing a churn model scans a customer table. The age column holds 999 for 2% of customers, the region column holds both “NY” and “New York”, and contract value is text with a currency sign. None breaks a rule the table has, but each is checked with the sales system’s owners before the data are used.',
      watchOut:
        'Fact: the two catalogues differ in scope. Foidl and colleagues count missing and duplicate values as obvious issues rather than smells, and limit smells to single columns; Shome and colleagues include missing values and data set-level smells such as correlated features and imbalanced examples. Fact: Foidl and colleagues propose detecting smells offline, apart from data validation, because smell detection raises many alerts that need human judgement, while validation aims at precise, actionable alerts about real errors. Inference: many smells will prove harmless in context, so a smell count is not a quality score. A data smell is often confused with a data quality issue: a smell is only a suspicion that a latent problem may cause trouble later, while an issue is an established failure to meet a stated requirement.',
      authority: 'emerging',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'transform'],
      reviewed: '2026-11-25',
      sources: [
        ['foidl-2022', 'Defines data smells as context-independent, data value-based indications of latent data quality issues caused by poor practices that may lead to future problems; New York and 999 examples; 36 smells in three categories; offline detection apart from validation', 'Abstract; §3.1; §3.2; §4.2.1; §6.1', 'defines'],
        ['shome-2022', 'Defines data smells as anti-patterns in data sets that indicate early signs of problems or technical debt; 14 smells found in 25 public data sets, in five groups', '§1', 'defines'],
      ],
    },
    // DQ.DM Quality dimensions
    {
      id: 'validity-data-quality',
      title: 'validity (data quality)',
      type: 'concept',
      aliases: [{ term: 'data validity', type: 'synonym' }],
      definition:
        'A data quality dimension that describes the degree to which data values conform to the rules defined for them, such as their format, type, and allowed range.',
      scopeNote:
        'Covers conformance of values to their defined rules. Whether a valid value is also correct is accuracy (data quality). The process of checking data against rules is data validation (DQ.VM). Validity of a study or a measurement in research methods is a different concept.',
      explanation:
        'Validity asks whether a value is allowed, not whether it is true. Black and van Nederpelt, comparing definitions for DAMA NL, propose the degree to which data values comply with rules, and note that the rules can be a set of valid values in a reference table, a range, or a pattern, with the data type, format, and precision of expected values taken into account. The UK Government Data Quality Framework describes validity as the degree to which the data is in the range and format expected: a date of birth that is stored as a date and does not lie in the future. Validity is usually the cheapest dimension to measure, because it needs only the rule and the data, not the real world.',
      use: 'Write the rules for each critical field, such as format, type, allowed codes, and range, measure the share of values that pass, and reject or flag failures at entry. Check validity before accuracy: an invalid value cannot be accurate.',
      example:
        'A primary school application form records each child’s age, and the system accepts only ages from 4 to 11. An age entered as 41 fails the range rule and is rejected as invalid before it reaches the pupil database.',
      watchOut:
        'Fact: Black and van Nederpelt, citing DAMA, note that data may be valid and still not be accurate or correctly associated with a record. Fact: authorities draw the boundary differently: as accuracy (data quality) records, ISO/IEC 25012 includes syntactic accuracy within accuracy, while DAMA UK treats conformance to syntax as validity. Inference: a validity rate near 100% says nothing about whether the values are right; a plausible wrong date passes.',
      authority: 'emerging',
      roles: [
        { role: 'data-steward', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-12-10',
      sources: [
        ['black-van-nederpelt-2020-ddq', 'Validity as the degree to which data values comply with rules; domains of values; valid but not accurate', '§62.1 Definitions (definition 5, the authors’ own); §62.2 Notes', 'defines'],
        ['gov-uk-dqf-2020', 'Validity describes the degree to which the data is in the range and format expected; date of birth and school age examples', 'Data quality dimensions: Validity', 'defines'],
      ],
    },
    {
      id: 'uniqueness-data-quality',
      title: 'uniqueness (data quality)',
      type: 'concept',
      aliases: [{ term: 'data uniqueness', type: 'synonym' }],
      definition:
        'A data quality dimension that describes the degree to which each real-world entity is recorded only once in a data set, with no duplicate records.',
      scopeNote:
        'Covers duplication of records about the same thing. Finding the duplicates is entity resolution (DQ.CR); a key constraint that forbids repeated key values (DM.RD) enforces only part of it.',
      explanation:
        'Uniqueness asks whether each thing appears once. The UK Government Data Quality Framework describes it as the degree to which there is no duplication in records: the data contain one record for each entity they represent. Black and van Nederpelt define it as the degree to which objects of the real world occur only once as a record in a data set, and separate three problems: the same key value recorded twice, the same record held under two key values, and one object recorded as two different-looking records. The last is the hardest, because the duplicates are not identical and must first be matched.',
      use: 'Measure it on master and reference data, customer and supplier lists, and any data set used for counting. Count the records, count the distinct entities after matching, and compare. Prevent new duplicates at entry by searching for an existing record before creating one.',
      example:
        'A school has 500 current and former students, but its database holds 501 student records, because Fred Smith and Freddy Smith were entered separately for the same pupil. Uniqueness is 500 of 501.',
      watchOut:
        'Fact: the UK Government framework notes that some fields, such as a National Insurance number, should be unique while others, such as town of birth, are not expected to be. Inference: a unique key does not guarantee uniqueness of entities; two records with different keys can describe the same person. Inference: measuring uniqueness needs an entity resolution step, so the result depends on how well that step matches records.',
      authority: 'emerging',
      roles: [
        { role: 'data-steward', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-12-10',
      sources: [
        ['gov-uk-dqf-2020', 'Uniqueness describes the degree to which there is no duplication in records; one record per entity; unique fields; school example', 'Data quality dimensions: Uniqueness', 'defines'],
        ['black-van-nederpelt-2020-ddq', 'Uniqueness as the degree to which objects of the real world occur only once as a record in a dataset; three kinds of duplication', '§60.1 Definitions (definition 5, the authors’ own); §60.2 Notes', 'defines'],
      ],
    },

    // DQ.PA Profiling
    {
      id: 'data-quality-management',
      title: 'data quality management',
      type: 'practice',
      aliases: [{ term: 'DQM', type: 'abbreviation' }],
      definition:
        'A set of coordinated activities that directs and controls an organization with regard to the quality of its data, from collecting and storing data to processing and presenting them.',
      scopeNote:
        'Covers the organization-wide practice of keeping data fit for use. Its single activities, such as assessment, monitoring, and cleansing, have their own entries. Who decides and who is accountable for data is data governance (GV); sources differ on which contains the other.',
      explanation:
        'Data quality management is the work that makes data fit for use and keeps them so. ISO 8000-2, as reproduced in NATO’s architecture vocabulary, defines it as coordinated activities to direct and control an organization with regard to data quality. Weber, Cheong, Otto, and Chang define it as quality-oriented data management: data management focusing on collecting, organizing, storing, processing, and presenting high-quality data. They stress the organizational side: it spans departments and business units, so it needs sponsorship, clear accountabilities, and a mandate, which they find are the main obstacles in practice. Its activities typically include setting quality requirements, assessing and monitoring data, finding root causes, and correcting defects.',
      use: 'Set it up when poor data quality has a recurring cost that no single team owns. Name accountable owners for critical data, agree measurable requirements, monitor them, and route issues to the people who can fix them at the source.',
      example:
        'A manufacturer finds that duplicate and incomplete supplier records cause late payments. It appoints data owners in purchasing and finance, defines rules for supplier data, reports compliance monthly, and fixes the entry process that created the duplicates.',
      watchOut:
        'Fact: the sources differ (S2): ISO 8000-2 frames it as coordinated activities to direct and control, while Weber and colleagues frame it as a kind of data management, and treat data governance as part of it. Inference: many organizations instead run quality management as one area of a data governance program, so the two are nested both ways in practice. Fact: Weber and colleagues found that a lack of clear roles and of a mandate hampered data quality efforts more than technical issues. Inference: a program that only cleanses data, without owners or prevention, fixes the same defects repeatedly.',
      authority: 'emerging',
      roles: [
        { role: 'data-steward', level: 'core' },
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-12-10',
      sources: [
        ['nato-dcra-iso-8000-2', 'Data quality management: coordinated activities to direct and control an organization with regard to data quality (ISO 8000-2:2022 3.8.2 as reproduced)', 'Data quality management (term page)', 'after:iso-8000-2-2022'],
        ['weber-2008-dqm', 'DQM as quality-oriented data management; organizational issues; accountabilities; data governance as part of DQM', '§2.1 Data Quality Management and Data Governance', 'defines'],
      ],
    },
    {
      id: 'pareto-chart',
      title: 'Pareto chart',
      type: 'design',
      aliases: [{ term: 'Pareto diagram', type: 'synonym' }],
      definition:
        'A bar chart that shows the factors or categories contributing to an overall effect in decreasing order of their size, often with a line of cumulative percentage, so that the few that account for most of the effect stand out.',
      scopeNote: 'Covers the chart as a tool for ranking causes or problems. Bar charts and visual encoding in general are AB.VC.',
      explanation:
        'A Pareto chart puts the biggest problems first. The Institute for Healthcare Improvement defines it as a type of bar chart in which the factors that contribute to an overall effect are arranged in order of the magnitude of their effect, so that an improvement team can identify the vital few that deserve most attention; it rests on the Pareto principle that a few contributors account for most of an effect. The AHRQ toolkit describes it as a bar graph whose bars decrease in length from left to right, with bar length showing time, frequency, or amount, and adds a line of cumulative percentages. In data quality work it ranks error types, sources, or fields by how many defects they cause.',
      use: 'Use it after an assessment or a period of monitoring to decide which data quality issues to fix first. Tally defects by category over a fixed period with one measure, such as count or cost, sort the categories, draw the bars and the cumulative line, and start with the categories on the left.',
      example:
        'A month of failed customer records is tallied by rule: missing postcode 410, invalid email 220, duplicate customer 90, and seven other rules under 30 each. The chart shows that the first two rules cause about 70% of failures, so the team fixes the address and email capture first.',
      watchOut:
        'Fact: AHRQ notes a disadvantage: there may be no standard measure for each item, such as cost or time. Inference: ranking by count can hide a rare defect that is very costly, so the measure must reflect impact. Inference: the categories chosen shape the result; splitting one cause into several small categories pushes it down the chart.',
      authority: 'emerging',
      roles: [
        { role: 'data-steward', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-12-10',
      sources: [
        ['ihi-pareto-chart', 'Pareto chart as a bar chart ordering contributing factors by the magnitude of their effect; vital few; Pareto principle', 'Pareto Chart (tool overview)', 'defines'],
        ['ahrq-pareto-chart', 'Pareto chart, also known as Pareto diagram, as a bar graph with bars decreasing left to right; cumulative line; uses; disadvantages', 'Pareto Chart: Description; How do I use this tool', 'defines'],
      ],
    },

    // DQ.VM Validation

    // DQ.CR Cleansing
    {
      id: 'deterministic-record-linkage',
      title: 'deterministic record linkage',
      type: 'technique',
      aliases: [
        { term: 'deterministic linkage', type: 'synonym' },
        { term: 'deterministic matching', type: 'synonym' },
      ],
      definition:
        'An entity resolution technique that classifies each pair of records as a match or a non-match by fixed decision rules about which matching variables must agree.',
      scopeNote: 'One kind of entity resolution. Scoring agreement patterns by how likely they are among true matches is probabilistic record linkage.',
      explanation:
        'Deterministic linkage decides matches by rules written in advance. Doidge and Harron define it as classifying record pairs according to decision rules relating to agreement over a set of matching variables. The UK Office for National Statistics glossary describes deterministic matching as using a set of rules to decide whether a pair of records should be matched: with a reliable unique identifier, such as a National Insurance number, the rule can simply be that the identifiers match; otherwise a series of match-keys, combinations of fields, is applied from strict to looser. Rules are easy to explain and audit, but the number of possible agreement patterns grows fast with the number of variables.',
      use: 'Use it when good identifiers exist, when results must be explainable rule by rule, or as the first pass before a probabilistic step. Standardize fields first, order the match-keys from strictest to loosest, and measure false matches and missed matches on a clerically reviewed sample.',
      example:
        'Linking hospital and death records, an analyst first matches on national health number. Records without it are matched if surname, date of birth, sex, and postcode all agree, and then, more loosely, if surname soundex, date of birth, and postcode district agree.',
      watchOut:
        'Fact: Doidge and Harron argue that the distinction from probabilistic linkage is overstated: every deterministic decision rule corresponds to a match-weight threshold, and the two are fundamentally equivalent, differing in how they are implemented. Fact: they note that the number of agreement patterns grows quickly, 1,024 for ten binary comparisons, so choosing rules becomes harder as variables are added. Inference: strict exact-agreement rules miss records with typos or changed details, and such missed links are often concentrated in particular groups, which biases linked analyses.',
      authority: 'emerging',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-scientist', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-12-10',
      sources: [
        ['doidge-harron-2018', 'Deterministic linkage classifies record pairs by decision rules on agreement of matching variables; equivalence with probabilistic linkage; agreement patterns', 'Myths and misconceptions: deterministic and probabilistic linkage', 'defines'],
        ['ons-2021-linking-glossary', 'Deterministic matching uses a set of rules to decide whether a pair of records should be matched; unique identifiers; match-keys', 'Glossary: Deterministic matching', 'defines'],
      ],
    },
    // DQ.VM Validation
    {
      id: 'data-observability',
      title: 'data observability',
      type: 'practice',
      aliases: [],
      definition:
        'A set of practices that continuously collects and correlates signals about data and the pipelines that carry it, such as freshness, volume, distribution, schema, and lineage, so that data teams understand the overall health of their data and can find and fix problems.',
      explanation:
        'Pratt defines data observability as a process and set of practices that help data teams understand the overall health of the data in their organization’s systems, and lists five pillars: freshness (is the data current), distribution (do values fall in accepted ranges, including nulls), volume (are the expected rows and columns present), schema (how table structures change), and lineage (upstream sources, downstream systems, and users). It applies to data the idea of observability from software operations: exposing enough signals to understand a system’s internal state. Reis and Housley describe a related method, Data Observability Driven Development, which observes data all along its lineage, during development, testing, and production, so that everyone in the data value chain can see changes to the data and data applications at every step.',
      use: 'Adopt it when a data platform has many pipelines and consumers, and problems are found by users before the data team. Collect freshness, volume, schema, and distribution signals for important tables automatically, link them through lineage, alert the owner of the failing step, and use the lineage to tell affected consumers.',
      example:
        'A daily orders table arrives on time but with 40 percent fewer rows than usual. The observability checks flag the volume drop within minutes, lineage traces it to a source extract that silently skipped one region, and the data team pauses the revenue dashboard that depends on the table before executives see a false decline.',
      watchOut:
        'Fact: Pratt notes that observability supports data quality but cannot guarantee it: fixing and preventing defects is separate work. Fact: Pratt contrasts it with standard data quality monitoring tools, which recognize only specific predefined issues. Fact: the term was popularized largely by vendors; no peer-reviewed definition was found for this entry. Inference: the signals show that something changed, not whether the change is wrong; thresholds and owners are still needed, or alerts are ignored.',
      authority: 'emerging',
      history: 'published on maintainer ruling F-516 (2026-12-12); open: source unread: second independent definer (Petrella 2023 and Moses et al. 2022 books not accessible; Reis and Housley 2022 describe but do not define)',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-12-10',
      sources: [
        ['pratt-2022', 'Data observability as a process and set of practices to understand the overall health of data; five pillars; contrast with predefined data quality monitoring; supports but does not guarantee quality', 'opening definition; sections on the pillars and on data observability versus data quality', 'defines'],
        ['reis-housley-2022', 'Data Observability Driven Development: observing data along its lineage in development, testing, and production; visibility of changes at every step', 'ch. 2, Data lineage, p. 58; Observability and monitoring, pp. 62-63'],
      ],
    },
    // DQ.VM Validation
    {
      id: 'statistical-process-control',
      title: 'statistical process control',
      type: 'technique',
      aliases: [{ term: 'SPC', type: 'abbreviation' }],
      definition:
        'A method of managing a process by measuring the variation in its inputs, outputs, or steps over time, so that variation inherent in the process can be told apart from variation with a special cause.',
      scopeNote:
        'Covers SPC applied to the processes that create and move data, and its main tool, the control chart. Tracking quality measures over time in general is data quality monitoring (DQ.VM); finding why a special cause occurred is root cause analysis.',
      explanation:
        'DAMA-DMBOK2 defines statistical process control as a method to manage processes by analyzing measurements of variation in process inputs, outputs, or steps. Developed in manufacturing in the 1920s and used in Six Sigma, it rests on the assumption that a process with consistent inputs, executed consistently, produces consistent outputs. Measures of central tendency, such as the mean, and of variability, such as the standard deviation, set the tolerances for normal variation. The main tool is the control chart: a time series of a measurement with a central line at the average and calculated upper and lower control limits. Variation has two kinds of cause. Common causes are inherent in the process; special causes are unpredictable or intermittent. When only common causes are present, the process is in statistical control, which gives a baseline against which change can be detected. Applied to data, the working assumption is that data are the product of a process, so a measure such as the share of defaulted values per load can be charted, and a point outside the limits flags a special cause to investigate.',
      use: 'Pick a quality measure that a process produces on every run, such as the share of rows failing a rule per load. Chart it, remove the special causes found in the first runs, and compute control limits from the stable history. Then alert when a new point falls outside the limits, and investigate before the data are used.',
      example:
        'A claims feed is charted on the percentage of records with a defaulted diagnosis code per daily load. The average is 0.19% and the upper control limit is 0.21%. One morning the load shows 0.6%; the team traces it to a changed code list at one hospital before the claims reach the actuarial models.',
      watchOut:
        'Fact: DMBOK2 says SPC is used for control, detection, and improvement: first to remove special causes and establish the control state, then to detect unexpected variation early, then to reduce the effects of common causes. Fact: it notes that if the inputs or the execution of a process change, so will its outputs. Inference: control limits computed from a process’s own history describe what the process does, not what users require, so a process can be in control and still miss its quality target. Opinion: recompute the limits only after a deliberate change to the process, never to silence alerts.',
      authority: 'standard',
      roles: [
        { role: 'data-steward', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['transform', 'use'],
      reviewed: '2026-12-12',
      sources: [
        ['dama-dmbok2-2017', 'SPC as a method to manage processes by analyzing measurements of variation in process inputs, outputs, or steps; control chart with central line and control limits; common and special causes; statistical control; SPC applied to data quality for control, detection, and improvement', 'ch. 13, §4.5 Statistical Process Control, pp. 488-490', 'defines'],
      ],
    },
    {
      id: 'data-reconciliation',
      title: 'data reconciliation',
      type: 'technique',
      aliases: [],
      definition:
        'A verification technique that compares data after they have been moved or transformed with the data in their source, by counts, totals, or individual values, to show that none were lost, duplicated, or wrongly changed on the way.',
      scopeNote:
        'Covers checking data against their own source after a load, migration, or replication. Testing data against rules about which values are acceptable is data validation. Resolving the conflicting values of matched records into one record, which master data management also calls reconciling, is data fusion (integration).',
      explanation:
        'Jos and Bragadishwaran describe an automated approach that reconciles the source data with the data stored in a data warehouse, so that the warehouse stays consistent with its sources and everyone can see the quality of each load. Their test cases run with every load, not only at release: for example, the sum of an amount for an account in the staging area must equal the sum in the fact table, and row counts for a period must agree. Homayouni calls the same checks balancing tests: they make sure that data obtained from the source databases are not lost or incorrectly changed by the ETL process, by analyzing the data in source and target and reporting the differences. Manual sampling compares only a few records, so she derives aggregate properties, such as counts, averages, and extreme values, from the source-to-target mappings and tests those.',
      use: 'Reconcile after every load, migration run, or replication that others depend on, before the data are published. Start with row counts, then control totals of key amounts, then field-level comparison on a sample or on hashes of each record. Compare the same scope on both sides, such as one business date, and decide in advance which differences stop publication and which only warn.',
      example:
        'A bank loads each day’s card transactions from its processing system into a warehouse. After the load, a job compares the number of transactions and the total amount per account and day in the source extract with those in the fact table. One morning 312 transactions are missing for one region; the job holds back the day’s reports and alerts the data engineer, who finds that one source file arrived late.',
      watchOut:
        'Fact: Homayouni notes that matching aggregate properties is a necessary but not a sufficient condition for correct transformations, so faults can remain when every balancing check passes. Fact: Jos and Bragadishwaran note that inserted rows can be checked by counts, but updates are harder to verify. Inference: reconciliation shows that the target agrees with the source, not that the source is right; pair it with data validation. Inference: it is often confused with data validation; validation tests data against rules about acceptable values, reconciliation tests them against another copy of the same data.',
      authority: 'emerging',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-12-10',
      history: 'published on maintainer ruling F-516 (2026-12-12); open: source unread: two independent definers (read sources describe reconciling source and target data, or define balancing tests, but do not define the term; only vendor definitions found)',
      sources: [
        ['jos-bragadishwaran-2010', 'Automated reconciliation of source data with data in the warehouse after each ETL load; sum and row-count test cases; updates harder to check than inserts', 'Abstract; §III Proposed work; §IV.A General Checks, pp. 35-39'],
        ['homayouni-2018', 'Balancing tests ensure that data from source databases are not lost or incorrectly modified by ETL; source and target compared and differences reported; aggregate properties necessary but not sufficient', '§2.4.1 Functional Testing of ETL Process, Balancing Tests, p. 34; §4.4 Completeness of the Properties, p. 56'],
        ['dama-dmbok2-2017', 'Match-merge rules that reconcile data from matched records into one unified record (a different sense of reconciling)', 'ch. 10, 1.3.3.4.4.3 Matching Workflows / Reconciliation Types, p. 365'],
      ],
    },
  ],
  relations: [
    ['statistical-process-control', 'implements', 'data-quality-monitoring', 'SPC is one way to monitor quality: it tracks a measure over time and flags points outside control limits as special causes.'],
    // DQ.DM
    ['data-quality-dimension', 'part_of', 'data-quality', 'Each dimension is one aspect of data quality, which is judged dimension by dimension.'],
    ['accuracy-data-quality', 'kind_of', 'data-quality-dimension', 'Accuracy is the dimension that compares data with the reality they describe.'],
    ['completeness', 'kind_of', 'data-quality-dimension', 'Completeness is the dimension that asks whether expected data are present.'],
    ['consistency-data-quality', 'kind_of', 'data-quality-dimension', 'Consistency is the dimension that compares data with other data for contradictions.'],
    ['timeliness', 'kind_of', 'data-quality-dimension', 'Timeliness is the dimension that judges the age of data against the task.'],
    ['data-quality-measure', 'requires', 'data-quality-dimension', 'A measure quantifies one dimension, so the dimension must be defined first.'],
    [
      'completeness',
      'confused_with',
      'accuracy-data-quality',
      'Completeness asks whether expected values are present; accuracy asks whether the values present are correct, so a field can be complete and wrong.',
    ],
    [
      'consistency-data-quality',
      'confused_with',
      'accuracy-data-quality',
      'Consistency compares data with other data and accuracy compares data with reality, so values can agree with each other and still be wrong.',
    ],
    [
      'null',
      'confused_with',
      'completeness',
      'A null marks one missing value; completeness is the degree to which expected values are present, so a null in a field that does not apply is not a gap.',
    ],
    ['disguised-missing-value', 'related_to', 'null', 'Both record a missing value: a null shows it explicitly, a disguised missing value hides it in a valid-looking value, so only nulls can be counted directly.'],
    ['disguised-missing-value', 'related_to', 'completeness', 'Disguised values make records look complete, so a completeness measure that counts blanks overstates completeness.'],
    ['timeliness', 'related_to', 'accuracy-data-quality', 'Accuracy decays as data age, so a timeliness limit also protects accuracy.'],
    // DQ.PA
    [
      'data-profiling',
      'confused_with',
      'data-quality-assessment',
      'Profiling derives metadata that describe what the data contain; assessment evaluates measures against the requirements of a use and draws a conclusion.',
    ],
    ['data-quality-assessment', 'requires', 'data-quality', 'An assessment judges data against the requirements of a use, which is what data quality means.'],
    ['data-quality-assessment', 'requires', 'data-quality-dimension', 'An assessment is built on a chosen set of dimensions, the aspects it judges.'],
    ['data-quality-assessment', 'requires', 'data-quality-measure', 'An assessment needs a measure for each dimension before it can compare results with thresholds.'],
    [
      'root-cause-analysis',
      'contrasts_with',
      'data-cleansing',
      'Two answers to a recurring defect: root cause analysis fixes the step that produces it, cleansing corrects the data after the fact.',
    ],
    // DQ.VM
    [
      'data-validation',
      'confused_with',
      'data-quality-monitoring',
      'Validation tests data against rules at one point and passes or fails them; monitoring measures quality repeatedly over time to notice deterioration.',
    ],
    ['data-quality-monitoring', 'requires', 'data-quality-measure', 'Monitoring computes the same measures on every load, so the measures must be defined first.'],
    ['data-drift', 'related_to', 'data-quality-monitoring', 'Drift is found by monitoring the distribution of attributes over time and comparing each batch with a reference.'],
    // DQ.CR
    ['data-cleansing', 'requires', 'data-profiling', 'Cleansing starts from an analysis of the data, so that its rules address the problems actually present.'],
    ['data-standardisation', 'kind_of', 'data-cleansing', 'Standardisation is the cleansing step that makes representations of the same information uniform.'],
    [
      'entity-resolution',
      'confused_with',
      'data-cleansing',
      'Some authors call record linkage data cleaning, but entity resolution decides which records describe the same entity, while cleansing corrects erroneous values.',
    ],
    ['entity-resolution', 'requires', 'data-standardisation', 'Fields must be in uniform formats before records can be compared reliably.'],
    ['blocking-record-linkage', 'part_of', 'entity-resolution', 'Blocking is the indexing step that forms the candidate pairs entity resolution compares.'],
    ['probabilistic-record-linkage', 'kind_of', 'entity-resolution', 'Probabilistic record linkage decides matches from likelihood ratios of field agreement patterns.'],
    // Cross-domain links (scripts/link-batch.ts)
    ['data-validation', 'related_to', 'integrity-constraint', 'An integrity constraint is a rule declared in the schema and enforced by the database; validation applies such rules, and others, as tests on data in flow.'],
    ['data-cleansing', 'related_to', 'imputation', 'Imputation, the statistical replacement of missing values, is often run alongside cleansing but is a statistical method, not a defect correction.'],
    // Cross-domain links (scripts/link-batch.ts)
    ['data-profiling', 'confused_with', 'exploratory-data-analysis', 'Profiling derives metadata about a data set\'s content and structure; exploratory analysis explores the content to answer a question.'],
    // Cross-domain links (scripts/link-batch.ts)
    ['data-quality-monitoring', 'related_to', 'anomaly-detection', 'Anomaly detection is the method monitoring often applies to the time series of quality measures.'],
    ['data-drift', 'confused_with', 'concept-drift', 'Data drift is a change in the distribution of the inputs alone; concept drift is a change in the joint distribution of inputs and target, including the relation between them, which is what degrades a model directly.'],
    // Top-up (2026-11-25)
    ['data-quality-rule', 'requires', 'data-quality-dimension', 'Each rule is defined in one dimension of quality, so the dimension it measures must be chosen first.'],
    ['data-validation', 'requires', 'data-quality-rule', 'Validation tests data against rules, so the rules must be written before data can pass or fail.'],
    ['data-quality-assessment', 'requires', 'data-quality-rule', 'An assessment measures the critical data against rules and their targets to set a baseline.'],
    ['data-quality-issue', 'requires', 'data-quality-rule', 'An issue is identified when data fail a rule or its target, so the rule comes first.'],
    ['data-quality-issue', 'related_to', 'root-cause-analysis', 'Root cause analysis starts from a logged issue and traces it back to the step that produced it.'],
    [
      'data-smell',
      'confused_with',
      'data-quality-issue',
      'A smell is a suspicion that a latent problem may cause trouble later; an issue is an established failure to meet a stated requirement.',
    ],
    ['data-smell', 'related_to', 'disguised-missing-value', 'A dummy value such as 999 in an age column is a smell that suggests a disguised missing value, to be confirmed before it is treated as one.'],
    ['data-smell', 'contrasts_with', 'data-validation', 'Two answers to finding problems in data: smell detection flags latent, context-independent suspicions offline, while validation gives precise, immediate pass or fail results against stated tests (Foidl et al. §6.1).'],
    ['data-quality-rule', 'confused_with', 'business-rule', 'A data quality rule is a testable condition that data must satisfy to be fit for a use; a business rule states business policy or meaning, which may or may not be tested on data.'],
    ['data-quality-rule', 'confused_with', 'integrity-constraint', 'A data quality rule is a condition tested on data, often with a target share that must pass; an integrity constraint is declared in a schema and enforced by the database on every change.'],
  // DQ.DM
  ['validity-data-quality', 'kind_of', 'data-quality-dimension', 'Validity is the dimension that tests values against the rules defined for them.'],
  ['validity-data-quality', 'requires', 'data-quality-rule', 'Validity is measured against rules, so the rules must be written first.'],
  [
    'validity-data-quality',
    'confused_with',
    'accuracy-data-quality',
    'Validity asks whether a value is allowed by its rules; accuracy asks whether it is true, so a value can be valid and wrong.',
  ],
  ['uniqueness-data-quality', 'kind_of', 'data-quality-dimension', 'Uniqueness is the dimension that asks whether each entity is recorded once.'],
  ['uniqueness-data-quality', 'requires', 'entity-resolution', 'Duplicates that are not identical can be counted only after records about the same entity are matched.'],
  // DQ.PA
  ['data-quality-management', 'requires', 'data-quality', 'Data quality management directs an organization toward data quality, so the concept must be defined first.'],
  ['data-quality-assessment', 'part_of', 'data-quality-management', 'Assessing data against requirements is one of the activities of data quality management.'],
  ['pareto-chart', 'requires', 'data-quality-issue', 'In data quality work the chart ranks logged issues or defects by category, so the issues must be recorded first.'],
  // DQ.VM
  // DQ.CR
  ['deterministic-record-linkage', 'kind_of', 'entity-resolution', 'Deterministic record linkage is the entity resolution technique that decides matches by fixed agreement rules.'],
  [
    'deterministic-record-linkage',
    'contrasts_with',
    'probabilistic-record-linkage',
    'Two answers to deciding matches: fixed agreement rules, or weights from how likely each agreement pattern is among true matches.',
  ],
    // Cross-domain links (scripts/link-batch.ts)
    ['uniqueness-data-quality', 'confused_with', 'primary-key', 'A primary key forbids repeated key values in a table; uniqueness asks whether each real-world entity appears once, which a key cannot ensure when one entity has two keys.'],
    ['data-quality-management', 'confused_with', 'data-governance', 'Data quality management is the work of keeping data fit for use; data governance decides who has authority and accountability over data, and sources nest them both ways.'],
    ['pareto-chart', 'related_to', 'data-visualisation', 'A Pareto chart is a bar chart used as a quality tool to rank causes.'],
  // DQ.VM
  ['data-observability', 'confused_with', 'data-quality-monitoring', 'Data quality monitoring tracks defined quality measures against thresholds; data observability correlates broader signals about data and pipelines (freshness, volume, schema, lineage) to find problems no rule anticipated.'],
  // DQ.VM
  ['data-reconciliation', 'confused_with', 'data-validation', 'Validation tests data against rules about which values are acceptable; reconciliation tests them against their own source to show nothing was lost or changed in moving them.'],
  ['data-reconciliation', 'implements', 'consistency-data-quality', 'Comparing a target with its source is a way of making sure that two copies of the same data do not contradict each other.'],
    // Cross-domain links (scripts/link-batch.ts)
    ['data-observability', 'implements', 'observability', 'Data observability applies the operations idea of observability, exposing enough signals to understand a system\'s internal state, to data and the pipelines that carry it.'],
    ['data-observability', 'requires', 'data-lineage', 'Lineage is one of its pillars: it ties a failing signal to its upstream cause and to the downstream consumers affected.'],
    ['data-reconciliation', 'requires', 'schema-mapping', 'Source and target can be compared only when it is known which target field and table come from which source field and table.'],
  ],
};
