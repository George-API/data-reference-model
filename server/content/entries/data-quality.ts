import type { DomainContent } from '../types.ts';

// DQ Data quality. Batch 1: DQ.DM Quality dimensions and measurement (prompts/ENTITIES.md, 2026-11-25).
// Placement and why-lines: shared/framework.ts PLACEMENTS. Sources: server/content/sources.ts.
export const content: DomainContent = {
  domainId: 'data-quality',
  entries: [
    {
      id: 'data-quality',
      title: 'data quality',
      type: 'concept',
      aliases: [{ term: 'DQ', type: 'abbreviation' }],
      definition: 'The degree to which the characteristics of data meet the requirements of the use they are put to.',
      scopeNote:
        'Covers the quality of data as a whole. Each separate aspect of it is a data quality dimension. Judging one data set against its requirements is assessment (DQ.PA). Some authors use information quality as a synonym; it is not an alias here, because the sources read do not settle whether it means the same thing.',
      explanation:
        'Quality is not an absolute property of data. ISO 8000-2 follows ISO 9000 in treating quality as the conformance of characteristics to requirements, so the same data can be good enough for one purpose and not for another. Wang and Strong reach the same view from the consumer side: data are of high quality when they are fit for use by the people who use them. Because requirements differ by use, quality is judged along several dimensions, such as accuracy, completeness, consistency, and timeliness, each against what the use needs.',
      use: 'Start any quality discussion by naming the use and its requirements. Ask which decision or process the data serve, which dimensions matter for it, and what level is good enough. Then choose measures and thresholds for those dimensions, rather than aiming for perfect data everywhere.',
      example:
        'A customer address list can be fit for a regional sales report that counts customers by city, yet unfit for posting parcels. Posting needs every house number and postcode to be correct; the report needs only the city.',
      watchOut:
        'Fact: the standards and the research define quality relative to requirements, not as a fixed score. Fact: Pipino, Lee, and Wang warn that a single aggregate quality index rests on subjective weights and mixes scale types. Fact: the UK Government framework notes that dimensions trade off against each other, so perfect quality may not be reachable. Inference: an organisation-wide quality score hides which use is failing. Opinion: treat a claim that data are simply good or bad as incomplete until the use is stated.',
      authority: 'standard',
      roles: [],
      foundation: true,
      lifecycle: ['cross-cutting'],
      reviewed: '2026-11-25',
      sources: [
        ['iso-8000-2-2022', 'Quality as the conformance of characteristics to requirements; data can be of high quality for one purpose and not another', 'Introduction 0.1'],
        ['wang-strong-1996', 'Defines data quality as data that are fit for use by data consumers', 'Related research'],
        ['gov-uk-dqf-2020', 'Data quality as fitness for purpose; dimensions can trade off', 'Why do we need a data quality framework?; User needs and trade-offs'],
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
        'A dimension is one aspect of data quality; data quality is the whole. Each dimension is quantified by one or more data quality measures. The quality sense is unrelated to a dimension in a dimensional model (a dimension table) or in a data cube.',
      explanation:
        'Data quality has many aspects, so it is judged one aspect at a time. Wang and Strong define a dimension as a set of quality attributes that represent a single aspect of data quality, and group dimensions as intrinsic, contextual, representational, and accessibility. ISO/IEC 25012 calls them data quality characteristics and sorts its fifteen by point of view. ISO/IEC 5259-2, which builds on it, lists them as inherent to the data (accuracy, completeness, consistency, credibility, currentness), dependent on the system that holds them (availability, portability, recoverability), or both (accessibility, compliance, efficiency, precision, traceability, understandability), and adds characteristics for analytics and machine learning, such as balance, diversity, relevance, and representativeness. DAMA UK names six core dimensions: completeness, uniqueness, timeliness, validity, accuracy, and consistency. A chosen set of characteristics is a data quality model, the frame an assessment is built on. Characteristics without their own entry, such as credibility (believability) and precision, are covered here.',
      use: 'Pick the dimensions that matter for a use before measuring anything. For each one, agree what counts as good, choose a measure, and set a threshold. DAMA UK advises weighting the dimensions, since each contributes differently to fitness for a given purpose, and assessing the data items critical to the business first.',
      example:
        'A school records an emergency contact number for each student. Completeness asks whether every student has one. Validity asks whether each is a well-formed phone number. Accuracy asks whether it reaches the right parent. Timeliness asks whether a change is recorded within the agreed two days.',
      watchOut:
        'Fact: there is no single agreed list. DAMA UK notes that even quality professionals do not agree on the key dimensions, and ISO/IEC 25012, ISO/IEC 5259-2, and DAMA UK each list different ones (validity and uniqueness are DAMA UK dimensions, not ISO/IEC 25012 characteristics). Fact: ISO/IEC 25012 conformance requires each of its characteristics to be addressed, or a mapping from your own categories to them. Inference: map whatever list you use to one reference model, so results stay comparable. DAMA UK also warns not to confuse the quality sense with a data warehouse dimension.',
      authority: 'established',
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
      lifecycle: ['cross-cutting'],
      reviewed: '2026-11-25',
      sources: [
        ['wang-strong-1996', 'Defines a dimension as a set of attributes that represent a single aspect of data quality; four categories', 'Related research; Toward a hierarchical framework'],
        ['ehrlinger-woss-2022', 'Each dimension refers to a specific aspect of the quality of data', '§2.2'],
        ['dama-uk-dqd-2013', 'A dimension as a feature of data measured or assessed against defined standards; six core dimensions; weighting; homonym warning', 'pp. 3, 5, 7'],
        ['iso-iec-25012-2008', 'Names them data quality characteristics; conformance needs each addressed or mapped', 'cl. 1, 2'],
        ['iso-iec-5259-2-2024', 'Characteristics grouped by point of view, and additional characteristics for analytics and ML', 'Contents, §6.2 to §6.5'],
        ['iso25000-25012', 'Inherent and system-dependent points of view, quoting ISO/IEC 25012', 'Inherent and system dependent data quality'],
        ['w3c-dqv-2016', 'A dimension as a quality-related characteristic of a dataset relevant to the consumer, with one or more metrics', '§3, §4.3'],
      ],
    },
    {
      id: 'accuracy-data-quality',
      title: 'accuracy (data quality)',
      type: 'concept',
      aliases: [{ term: 'free-of-error', type: 'synonym' }],
      definition: 'A data quality dimension that describes the degree to which data values correctly represent the true value of the real-world object or event they describe.',
      scopeNote:
        'Covers the quality of data only. Accuracy as the share of correct predictions of a classification model is a different concept. Conformance to format, type, and range is validity in DAMA UK terms, although ISO/IEC 25012 counts it as syntactic accuracy.',
      explanation:
        'Accuracy compares data with the reality they stand for. ISO/IEC 25012 separates syntactic accuracy, the closeness of a value to the set of values defined as syntactically correct in its domain, from semantic accuracy, its closeness to the values that are semantically correct. A misspelt city name is syntactically inaccurate; a well-formed name of the wrong city is semantically inaccurate. DAMA UK notes that most dimensions can be assessed from the data alone, but accuracy only against the real thing or an authoritative reference data set.',
      use: 'Measure accuracy where wrong values cause harm even when they look valid: addresses, dates of birth, prices, measurements. Sample records, check them against the real object or a trusted reference, and report the share that pass.',
      example:
        'A European school admits children who are five by 31 August. A parent writes a date of birth month first, the school reads it day first, and a child who is too young is admitted. The value was a valid date, but it was not accurate.',
      watchOut:
        'Fact: authorities draw the line with validity differently. ISO/IEC 25012 includes syntactic accuracy within accuracy; DAMA UK treats conformance to syntax as validity, and says values must be valid to be accurate. State which reading a measure uses. Fact: the UK Government framework warns not to confuse accuracy with completeness: a field can be filled and wrong. Fact: DAMA UK notes that data can be consistent without being accurate: two systems can agree on the same wrong value. Inference: checks that run only inside the data, such as format or cross-field rules, show validity or consistency, not accuracy. Accuracy also decays as the world changes, which links it to timeliness.',
      authority: 'standard',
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
        ['iso25000-25012', 'Quotes the ISO/IEC 25012 definitions of accuracy, syntactic accuracy, and semantic accuracy', 'Accuracy (ISO/IEC 25012 §5.3.1, quoted)'],
        ['dama-uk-dqd-2013', 'Definition; assessed against the real world or trusted reference data; validity as a related dimension; date of birth example', 'pp. 5, 12, 13'],
        ['wang-strong-1996', 'Accuracy as the extent to which data are correct, reliable, and certified free of error', 'Appendix D1'],
        ['pipino-2002', 'The free-of-error dimension represents data correctness; simple-ratio metric', 'Functional forms: simple ratio'],
        ['gov-uk-dqf-2020', 'Accuracy as the degree to which data match reality; completeness not to be confused with accuracy', 'Core data quality dimensions'],
        ['ehrlinger-woss-2022', 'Accuracy as the closeness between an information system and the part of the real world it models, after Batini and Scannapieco', '§2.2.1'],
      ],
    },
    {
      id: 'completeness',
      title: 'completeness',
      type: 'concept',
      aliases: [{ term: 'data completeness', type: 'synonym' }],
      definition: 'A data quality dimension that describes the degree to which the records, attributes, and values that a use expects are present.',
      explanation:
        'Completeness asks whether what should be there is there. Pipino, Lee, and Wang separate three levels: schema completeness (entities and attributes missing from the design), column completeness (missing values in a column), and population completeness (missing members of the population, such as a column that should hold all 50 states but holds 43). ISO/IEC 25012 frames it per entity: values for all expected attributes and related entity instances. Wang and Strong class it as contextual, since what is expected depends on the task.',
      use: 'Define what complete means before measuring; DAMA UK calls this the business rule for 100% complete. Then measure the share of expected items that are present, critical data first. Compare record counts with an independent count of the real population, not only blank fields within the records you hold.',
      example:
        'A school with 300 students holds a first emergency contact number for 294 of them, so that field is 98% complete. If 20 enrolled students were missing from the table altogether, counting blank fields would not show it; only population completeness would.',
      watchOut:
        'Fact: completeness is not accuracy. The UK Government framework warns not to confuse them, and DAMA UK notes that a mandatory field can be 100% complete and still wrong. Fact: DAMA UK measures completeness as the absence of blank (null or empty string) values, yet a null in a field that does not apply to a record is not a gap. Inference: a count of nulls understates gaps when missing values are disguised as defaults, and overstates them when nulls mean not applicable. Statistical treatment of missing values, such as imputation, belongs to sampling and study design (ST.SD).',
      authority: 'standard',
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
        ['iso25000-25012', 'Quotes the ISO/IEC 25012 definition of completeness', 'Completeness (ISO/IEC 25012 §5.3.1, quoted)'],
        ['dama-uk-dqd-2013', 'Proportion of stored data against 100% complete; absence of blank values; related to validity and accuracy; school example', 'p. 8'],
        ['pipino-2002', 'Schema, column, and population completeness, each as a simple ratio', 'Functional forms: simple ratio'],
        ['wang-strong-1996', 'Completeness as sufficient breadth, depth, and scope for the task at hand; a contextual dimension', 'Appendix D1; Summary and conclusions'],
        ['gov-uk-dqf-2020', 'Completeness as the degree to which records are present; not to be confused with accuracy', 'Core data quality dimensions'],
        ['abedjan-2015', 'Explicit missing data as null or default values; disguised missing values', '§3.4'],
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
        'Consistency checks data against other data, not against the world. ISO/IEC 25012 applies it among the data about one entity, such as an order that cannot be delivered before it is placed, and across similar data for comparable entities. DAMA UK applies it across representations of the same thing, such as one student’s date of birth held in two systems. Batini and Scannapieco, as cited by Ehrlinger and Wöß, frame it as the violation of semantic rules defined over data items. Pipino, Lee, and Wang measure it as the share of consistency checks passed, and give referential integrity as one instance.',
      use: 'Check consistency wherever the same fact is held in more than one place, after data are integrated, and where fields constrain each other. Write each rule as a testable condition, count the violations, and report the share of checks passed.',
      example:
        'A student’s date of birth is 4 March 2014 in the school register and 3 April 2014 in the student database. The two values contradict each other, so at least one is wrong, but the check alone cannot say which.',
      watchOut:
        'Fact: DAMA UK notes that data can be consistent without being valid or accurate: two systems can agree on the same wrong value. Fact: the word is a homonym; transaction and replica consistency in databases mean something else, so qualify it. Inference: a consistency failure shows that something is wrong but not what; resolving it needs a rule for which source is authoritative, which is a master data question (MS.MR).',
      authority: 'standard',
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
        ['iso25000-25012', 'Quotes the ISO/IEC 25012 definition of consistency, within one entity and across comparable entities', 'Consistency (ISO/IEC 25012 §5.3.1, quoted)'],
        ['dama-uk-dqd-2013', 'Absence of difference between representations of a thing; consistency possible without validity or accuracy; school example', 'p. 13'],
        ['ehrlinger-woss-2022', 'Consistency as the violation of semantic rules over data items, after Batini and Scannapieco', '§2.2.3'],
        ['pipino-2002', 'Consistency as a simple ratio of violations to checks; referential integrity as an instance', 'Functional forms: simple ratio'],
        ['gov-uk-dqf-2020', 'Consistency as values that do not contradict other values for the same entity', 'Core data quality dimensions'],
        ['wang-strong-1996', 'Representational consistency as a separate representational dimension', 'Appendix D1'],
      ],
    },
    {
      id: 'timeliness',
      title: 'timeliness',
      type: 'concept',
      aliases: [],
      definition: 'A data quality dimension that describes the degree to which the age of data suits the task that uses them.',
      scopeNote:
        'Timeliness is relative to a task. How recently a value was updated, whatever the use, is currency (currentness in ISO/IEC 25012), which is one input to timeliness.',
      explanation:
        'Data age from the moment the event they record happens. Timeliness asks whether that age is acceptable for the job: yesterday’s stock levels may suit a monthly report and fail a same-day delivery promise. Pipino, Lee, and Wang give the measure of Ballou and colleagues: the larger of zero and one minus the ratio of currency to volatility, where currency is the age of the data when received plus the time until delivery, and volatility is how long data stay valid. An exponent tunes how fast data lose value for a task. DAMA UK measures it simply as the time between the real-world event and its recording.',
      use: 'Set a timeliness requirement for each use, as a maximum acceptable delay or age, and measure the lag from event to availability against it. Judge volatile data more strictly than static data, since time acts differently on each.',
      example:
        'A parent gives a new emergency contact number on 1 June, and the school enters it on 4 June. The agreed limit for changes is two days, so the three-day delay breaches the timeliness requirement.',
      watchOut:
        'Fact: authorities differ. Wang and Strong, and Batini and Scannapieco as cited by Ehrlinger and Wöß, make timeliness relative to the task; DAMA UK frames it against a required point in time and measures delay. ISO/IEC 25012 lists currentness as an inherent characteristic, and ISO/IEC 5259-2 adds timeliness as a separate one. Inference: keep the two apart, since data can be fully up to date and still arrive too late for a decision. Fact: DAMA UK relates timeliness to accuracy, because accuracy decays with time.',
      authority: 'established',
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
        ['pipino-2002', 'Timeliness relative to the task; the currency and volatility measure of Ballou and colleagues', 'Functional forms: min or max operation'],
        ['dama-uk-dqd-2013', 'Data representing reality from the required point in time; measured as a time difference; related to accuracy', 'p. 10'],
        ['gov-uk-dqf-2020', 'Timeliness as an accurate reflection of the period represented; lag suited to the use', 'Core data quality dimensions'],
        ['iso-iec-5259-2-2024', 'Currentness and timeliness listed as separate characteristics', 'Contents, §6.2.5, §6.5.9'],
      ],
    },
    {
      id: 'null',
      title: 'null',
      type: 'concept',
      aliases: [{ term: 'null value', type: 'synonym' }],
      definition: 'A marker that stands in place of a data value to show that no value is present, whether the value is unknown, does not apply, or it is not known which.',
      scopeNote:
        'A null is how a missing value is represented explicitly. An empty string, a zero, or a default such as 1 January is a value, not a null; when one stands in for a missing value, it is a disguised missing value. The statistical treatment of missing data, such as missingness mechanisms and imputation, is ST.SD.',
      explanation:
        'A database needs a way to record that a value is missing. SQL marks the absence of a value with a single null that belongs to every data type. Abiteboul, Hull, and Vianu describe several kinds: an unknown null, where a value exists but is not recorded (a phone number nobody collected); a nonexisting null, where no value can exist (the direct manager of a chief executive); and a no-information null, where it is not known which applies. SQL uses one marker for all of them, so the reason a value is missing is lost unless it is recorded elsewhere. Under SQL’s three-valued logic, a comparison with a null is unknown, neither true nor false.',
      use: 'Decide for each field what a null means and whether it is allowed, and declare mandatory fields as not null. Where the reason for a missing value matters, record it in a separate field rather than overloading the value. When querying, test for nulls explicitly and check how each operation treats them.',
      example:
        'An employee table has a column for the date someone left. For current staff it does not apply, and for a few leavers the date was never captured. Both show as null, so a query for staff with no leaving date counts those leavers as current staff.',
      watchOut:
        'Fact: SQL treats nulls differently in different places. Libkin and Peterfreund show that WHERE keeps only rows whose condition is true, constraints such as UNIQUE hold unless they evaluate to false, and grouping and set operations treat two nulls as equal; queries that look equivalent, such as NOT IN and NOT EXISTS, can then return different rows. Fact: a null is not a zero, an empty string, or a default. Inference: counting nulls is a weak completeness measure, since a null may be correct and a missing value may hide behind a default. Opinion: an explicit reason code for missing values is worth its cost wherever missingness drives decisions.',
      authority: 'emerging',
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
        ['iso-iec-9075-1992', 'Null value as a special value, or mark, that indicates the absence of any data value; one null in every data type', '§3.1.3 r); §4.1'],
        ['abiteboul-hull-vianu-1995', 'Null values for unknown values; nonexisting and no-information nulls', 'ch. 19, §19.1 and §19.5 (Other nulls in brief)'],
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
        'Fact: ISO/IEC 25024 deliberately sets no ranges or grades, because acceptable values depend on the system and its users; thresholds are always local. Fact: Pipino, Lee, and Wang find that objective measures can disagree with users’ subjective assessments, and recommend running both and investigating the gap. Inference: a measure that is easy to compute, such as a count of nulls, can stand in for a dimension it only partly covers. ISO/IEC standards say measure where many authors say metric; here the two mean the same.',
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
      lifecycle: ['cross-cutting'],
      reviewed: '2026-11-25',
      sources: [
        ['w3c-dqv-2016', 'A metric gives a procedure for measuring a dimension; a measurement evaluates a data set against a metric', '§3, §4.1, §4.2'],
        ['ehrlinger-woss-2022', 'A metric maps a dimension to a numerical value', '§1, §2.2'],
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
        'Missing values do not always look missing. Hua and Pei describe them as missing values that appear as potentially valid data values. They arise when a form pre-selects a default, such as the first state in a list or a default gender, or when people enter a placeholder, such as 99999 for a zip code or 1 January to get past a required date of birth. Because each disguise is a legal value, format and range checks pass and the record counts as complete. Disguised values tend to gather on a few frequent values, which is how detection heuristics find them.',
      use: 'Suspect a disguise when one value is far more frequent than it should be, especially the first option in a list, a default, a round date, or a run of nines. Compare the records that carry it with the rest: if they look like an unbiased sample of the whole table, the value is probably a disguise. Then fix the source: remove pre-filled defaults and allow an explicit unknown.',
      example:
        'A sign-up form pre-fills the date of birth with 1 January. Months later, 9% of customers appear to share that birthday, far above the 0.3% expected, and an age analysis that treats those dates as real is skewed.',
      watchOut:
        'Fact: Hua and Pei note that disguised missing data can bias statistics, hypothesis tests, correlation analyses, and regressions, and that a data set widely used in machine learning studies was presumed complete though it contains them. Fact: some records that carry the disguise value are true: some people are born on 1 January. Inference: detection gives candidates, not proof, so confirm with the data’s owners before cleaning. The statistical treatment of the missing values afterwards is ST.SD.',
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
        ['hua-pei-2007', 'Missing values that appear as potentially valid data values; defaults and January 1 examples; effects on analysis; frequent disguise values', 'Abstract; §1'],
        ['abedjan-2015', 'Disguised missing values from pre-populated form fields and placeholders such as 99999; detection by unbiased-sample heuristic', '§3.4'],
      ],
    },
  ],
  relations: [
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
    [
      'disguised-missing-value',
      'contrasts_with',
      'null',
      'Both record a missing value: a null marks it explicitly, a disguised missing value hides it in a valid-looking value, so only nulls can be counted directly.',
    ],
  ],
};
