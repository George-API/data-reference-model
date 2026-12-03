import type { DomainContent } from '../types.ts';

// AB Analytics. Wave 1: AB.AF, AB.ED, AB.MS, AB.RB, AB.VC (prompts/ENTITIES.md, 2026-11-25).
// Placement and why-lines: data/pipeline/batch/analytics-bi.json (merged into shared/framework.ts PLACEMENTS by the lead).
// Sources: data/pipeline/batch/analytics-bi.json (merged into server/content/sources.ts by the lead).
export const content: DomainContent = {
  domainId: 'analytics-bi',
  entries: [
    // AB.AF Analytical framing
    {
      id: 'problem-framing',
      title: 'problem framing',
      type: 'technique',
      aliases: [],
      definition:
        'A procedure at the start of an analysis that states what the decision-maker wants to achieve and restates it as an analytical question, with its objectives, assumptions, constraints, and criteria for success.',
      scopeNote:
        'Covers deciding what question an analysis must answer and what would count as success. Designing an experiment to test a causal claim is ST.EC; checking the assumptions once listed is a key assumptions check.',
      explanation:
        'CRISP-DM makes framing its first phase, business understanding. The analyst first works out, from a business perspective, what the client really wants to accomplish, then assesses the situation (resources, requirements, assumptions, constraints, risks, and terminology), and then translates the business goal into an analytical goal stated in technical terms. It separates business success criteria, judged from the business point of view, from technical success criteria, such as a level of predictive accuracy. The INFORMS analytics framework treats the same work as two steps: business problem framing (state the problem, identify stakeholders, decide whether analytics can address it, and agree the statement) and analytics problem framing (reformulate it as an analytics problem, state drivers and assumptions, define measures of success, and record the baseline).',
      use: 'Frame before touching the data. Write down the decision the analysis serves, who owns it, and the business objective in their words. Restate it as a question the data could answer, list the assumptions and constraints, and agree in advance what result would count as success, both in business terms and in technical terms. Get the sponsor to confirm the framing before analysis starts.',
      example:
        'A retailer asks for a model of customer churn. Framing shows that the real objective is to keep high-value customers, so the analytical question becomes which of them are likely to leave in the next quarter. The business success criterion is a fall in their churn rate; the technical one is the share of actual leavers the model flags.',
      watchOut:
        'Fact: CRISP-DM warns that neglecting this step can mean producing the right answers to the wrong questions. Fact: CRISP-DM notes that the technical success criteria differ from the business ones, and that where a criterion is subjective, the person who judges it should be named. Fact: the INFORMS framework asks, before any analysis, whether the problem is amenable to an analytics solution at all. Inference: a technical target that does not trace back to a business objective can be met while the decision it was meant to support still fails. Opinion: reframing the problem is often worth more than refining the model; CRISP-DM itself suggests that redefining the problem may be wise.',
      authority: 'emerging',
      roles: [
        { role: 'data-analyst', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'information-analyst', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-11-25',
      sources: [
        ['crisp-dm-2000', 'Business understanding: determine business objectives, assess situation, determine data mining goals; business and technical success criteria; right answers to the wrong questions', 'Part II 1.1-1.3'],
        ['informs-cap-blueprint', 'Business problem framing and analytics problem framing as two domains, with their tasks', 'Domain I tasks 1.1 to 1.6; Domain II tasks 2.1 to 2.7'],
      ],
    },
    {
      id: 'key-assumptions-check',
      title: 'key assumptions check',
      type: 'technique',
      aliases: [{ term: 'assumptions check', type: 'synonym' }],
      definition:
        'A structured analytic technique that lists the working assumptions on which an analysis’s judgements rest and tests how valid each one is and what would follow if it were wrong.',
      scopeNote: 'Covers the analyst’s own working assumptions. The statistical assumptions of a model or test, such as normality, are checked within ST.',
      explanation:
        'Every analysis rests on premises that are taken as true and seldom examined. The US Tradecraft Primer defines a key assumption as any hypothesis that analysts have accepted to be true and which forms the basis of the assessment, and the technique as listing and reviewing the key working assumptions on which fundamental judgements rest. The UK Ministry of Defence Red Teaming Handbook gives the steps: write out the situation or plan, mark the explicit assumptions, mark the implicit ones (phrases such as typically, generally, and experience has shown give them away), and ask of each how valid it is and what the impact would be if it were invalid. CRISP-DM asks for the same list at the start of a data mining project, separating assumptions about the data that can be checked from assumptions about the business that cannot.',
      use: 'Run it at the start of an analysis, and again before finalising conclusions. Write the argument out, list every assumption it needs, and for each one record the evidence for it, how confident you are, and what development would make you drop it. Pay most attention to assumptions that cannot be checked from the data but on which the conclusion depends.',
      example:
        'A forecast of next year’s sales assumes that prices stay flat, that the main competitor does not cut prices, and that last year’s data are complete. The check shows the second assumption carries the most weight and has no evidence behind it, so the team adds a scenario in which the competitor cuts prices by 10%.',
      watchOut:
        'Fact: the Tradecraft Primer says the goal is not to abandon key assumptions but to make them explicit and identify what would demand rethinking them. Fact: it notes that hidden assumptions are among the hardest things for an analyst to identify, because they are held unconsciously. Fact: CRISP-DM says non-checkable assumptions matter most when they form conditions on the validity of the results. Inference: a list written by the person who made the assumptions will miss some; ask someone outside the analysis to review it.',
      authority: 'emerging',
      roles: [
        { role: 'data-analyst', level: 'core' },
        { role: 'information-analyst', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-11-25',
      sources: [
        ['tradecraft-2009', 'Definition of a key assumption and of the technique; when to use it; value added', 'Diagnostic techniques: Key Assumptions Check (pp. 7 to 8)', 'defines'],
        ['mod-red-teaming-2021', 'Assumptions check: steps for finding explicit and implicit assumptions and testing their validity and impact', 'ch. 5, paras 5.23 to 5.24', 'defines'],
        ['crisp-dm-2000', 'List checkable assumptions about the data and non-checkable assumptions about the business', 'Part III 1.2'],
      ],
    },
    {
      id: 'analysis-of-competing-hypotheses',
      title: 'analysis of competing hypotheses',
      type: 'technique',
      aliases: [{ term: 'ACH', type: 'abbreviation' }],
      definition:
        'A structured analytic technique that weighs several alternative explanations against the same evidence in a matrix and favours the one with the least evidence against it, instead of seeking support for a favoured explanation.',
      scopeNote:
        'Covers the weighing of alternative explanations by an analyst. Testing a statistical hypothesis against data with a probability model is a hypothesis test (ST.EH).',
      explanation:
        'Heuer developed ACH to counter the habit of picking the most likely answer first and then reading the evidence in its favour. His eight steps are: identify the possible hypotheses; list the significant evidence and arguments; build a matrix with hypotheses across the top and evidence down the side, and judge the diagnosticity of each item (how far it helps tell the hypotheses apart); refine the matrix and drop evidence with no diagnostic value; draw tentative conclusions by trying to disprove hypotheses rather than prove them; test how sensitive the conclusion is to a few critical items; report the relative likelihood of all hypotheses; and name milestones that would show events taking a different course. The UK Red Teaming Handbook describes the same process for problems with several possible explanations.',
      use: 'Use it when several explanations fit the evidence and the stakes justify a documented judgement. Build the matrix with a small group that holds different views, mark each item as consistent or inconsistent with each hypothesis, and concentrate on the items that discriminate. Keep the matrix as an audit trail of what was considered.',
      example:
        'Sales in one region fell 15% in a month. Three explanations compete: a competitor’s promotion, a stock shortage, and a reporting error. A complaint log full of out-of-stock messages is consistent with the shortage and inconsistent with the other two, so it is the most diagnostic item, while a general fall in footfall fits all three and is dropped.',
      watchOut:
        'Fact: in an experiment with 50 analysts, Dhami, Belton, and Mandel found that analysts trained in ACH did not follow all of its steps, that the evidence for reduced confirmation bias was mixed, and that ACH may increase inconsistency and error. Fact: they note that ACH gives no guidance on prior beliefs, so it may neglect base rates and diverge from Bayes’ theorem when priors are far from equal. Fact: Heuer says the full procedure may be unnecessary except on highly controversial issues, once its concepts are practised. Inference: where base rates are known, combine the matrix with a probabilistic estimate rather than counting inconsistent items alone.',
      authority: 'emerging',
      roles: [
        { role: 'information-analyst', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['heuer-1999', 'Definition as a tool to aid judgement among alternative explanations; the eight-step procedure; when the full procedure is needed', 'ch. 8', 'defines'],
        ['mod-red-teaming-2021', 'Analysis of competing hypotheses: process of testing each hypothesis against consistent and inconsistent information', 'ch. 9, paras 9.5 to 9.7', 'defines'],
        ['tradecraft-2009', 'ACH as a matrix of hypotheses against evidence, most effective with a small team', 'Diagnostic techniques: Analysis of Competing Hypotheses', 'defines'],
        ['dhami-2019', 'Features ACH requires; experimental evidence on its use and effects; base-rate neglect', '§1; §5; §6'],
      ],
    },
    {
      id: 'cognitive-bias-analysis',
      title: 'cognitive bias (analysis)',
      type: 'concept',
      aliases: [],
      definition:
        'A systematic and predictable error of judgement that arises from the mental shortcuts people use to process information, rather than from motivation or self-interest.',
      scopeNote:
        'Covers errors in an analyst’s own judgement. A flaw in how a sample was drawn, such as selection bias, is ST.SD; the bias of an estimator is ST.EH; unfair outcomes of data or models for groups of people are GV.ET and ML.EV.',
      explanation:
        'People judge under uncertainty with a few rules of thumb. Tversky and Kahneman describe three, representativeness, availability, and adjustment from an anchor, and show that they are highly economical and usually effective but lead to systematic and predictable errors, such as ignoring base rates or being swayed by an arbitrary starting number. Heuer defines cognitive biases as mental errors caused by simplified information processing strategies, and separates them from cultural bias, organisational bias, and bias from self-interest. He compares them to optical illusions: the error stays compelling even when you know it is there. Confirmation bias, the tendency to seek and weigh evidence that supports what one already believes, is the one most often cited in analysis.',
      use: 'Assume your own judgement is affected, and build safeguards into the method rather than relying on effort. Write down base rates before looking at the case, generate alternative explanations explicitly, look for evidence that would disconfirm your view, and have someone outside the analysis challenge the conclusion.',
      example:
        'An analyst sees that a new feature launched in the same week that sign-ups rose, and starts collecting evidence that the feature caused it. A colleague asks what else happened that week and finds a large marketing campaign. The first reading was not dishonest; it was confirmation bias.',
      watchOut:
        'Fact: Heuer states that awareness of a bias does not by itself produce a more accurate perception, so biases are very hard to overcome. Fact: Tversky and Kahneman report that experienced researchers, including people trained in statistics, are prone to the same biases when they think intuitively. Fact: they note the biases are not attributable to motivational effects such as wishful thinking. Fact: Dhami, Belton, and Mandel found mixed evidence that a structured technique (ACH) reduces confirmation bias. Inference: debiasing comes from procedures and review, not from resolving to be objective. The word bias is a homonym; qualify it.',
      authority: 'established',
      roles: [
        { role: 'data-analyst', level: 'core' },
        { role: 'information-analyst', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['heuer-1999', 'Definition of cognitive biases as mental errors from simplified information processing; distinct from other biases; awareness does not remove them', 'ch. 9', 'defines'],
        ['tversky-kahneman-1974', 'Heuristics are economical and usually effective but lead to systematic and predictable errors; not motivational; experts prone too', 'Summary; Discussion'],
        ['dhami-2019', 'Confirmation bias in intelligence analysis and mixed evidence for its reduction', 'read in Strathclyde copy; uses confirmation bias, does not define cognitive bias'],
        ['korteling-2018', 'Defines cognitive biases as the suboptimal decisions that result from heuristic decision making, and notes they are systematic and persistent', 'Introduction (paragraph on heuristics)', 'defines'],
      ],
    },

    // AB.ED Exploratory and descriptive analysis
    {
      id: 'exploratory-data-analysis',
      title: 'exploratory data analysis',
      type: 'technique',
      aliases: [{ term: 'EDA', type: 'abbreviation' }],
      definition:
        'An approach to data analysis that uses mainly graphical techniques to reveal the structure of a data set, its important variables, outliers, and departures from assumptions, before any model is imposed on the data.',
      scopeNote:
        'Covers exploring the content of data to answer a question. Describing a data set’s structure and quality for its own sake is data profiling (DQ.PA); testing whether a pattern found is real is ST. Exploratory visualisation is its graphical part.',
      explanation:
        'The NIST/SEMATECH e-Handbook calls EDA an approach or philosophy for data analysis that employs a variety of techniques, mostly graphical, to maximise insight into a data set, uncover underlying structure, extract important variables, detect outliers and anomalies, test underlying assumptions, develop parsimonious models, and determine optimal factor settings. What sets it apart is the order of work. Classical analysis runs problem, data, model, analysis, conclusions: a model is imposed first and its parameters studied. EDA runs problem, data, analysis, model, conclusions: the data are examined first and suggest which model fits. Its usual tools are plots such as histograms and box plots, supported by summary statistics.',
      use: 'Explore before modelling or reporting any new data set. Plot each variable on its own, then in pairs, look for shape, gaps, outliers, and unexpected groups, and check the assumptions the later analysis will rely on, such as a stable distribution or independence. Record what you looked at, so that patterns found later can be tested on fresh data.',
      example:
        'Before forecasting call volumes, an analyst plots a year of hourly calls. The plots show a weekly cycle, a step change after a phone system migration, and a few days of near-zero calls that turn out to be outages. Each finding changes the model that is then fitted.',
      watchOut:
        'Fact: the e-Handbook presents EDA as an approach rather than a fixed set of techniques. Fact: NIST’s Big Data framework notes that browsing data for something interesting has been described pejoratively as data dredging, which does not give definitive answers to a hypothesis. Inference: a pattern found by exploring a data set cannot be confirmed with the same data; test it on new data or with methods that allow for many comparisons (ST.EH). Inference: exploration is iterative and partly subjective, so two analysts may find different things; keep a record.',
      authority: 'standard',
      roles: [
        { role: 'data-analyst', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-ehandbook', 'Definition of EDA and its purposes; how it differs from classical analysis in the order of model and analysis', '§1.1.1', 'defines'],
        ['nist-sp-1500-1r2-2019', 'Exploring data without a preconceived hypothesis; browsing data described pejoratively as data dredging', '§5; §5.1'],
      ],
    },
    {
      id: 'summary-statistic',
      title: 'summary statistic',
      type: 'concept',
      aliases: [
        { term: 'descriptive statistic', type: 'synonym' },
        { term: 'summary statistics', type: 'variant' },
      ],
      definition: 'A single value computed from the observed values of a data set that describes one of their features, such as their centre, spread, or shape.',
      scopeNote:
        'Covers values that describe the data in hand. Estimating a population quantity from a sample, with its uncertainty, is ST.EH; the parameters of a probability distribution, such as its expected value and variance, are ST.PD.',
      explanation:
        'Summary statistics reduce many values to a manageable few. The NIST forensic statistics primer defines a sample statistic as a summary measure of the observed values of a sample, and descriptive statistics, after ISO 3534-1, as a graphical, numerical, or other summary depiction of observed values. Unlike inferential statistics, they make no claim beyond the data they are computed from. The NIST/SEMATECH e-Handbook groups the quantitative ones by what they describe: location, scale (spread), skewness and kurtosis (shape), randomness, distributional measures, and outliers. Measures of location and of scale are the most used.',
      use: 'Report summaries in pairs at least: one for the centre and one for the spread, with the count of values. Choose robust statistics, such as the median and interquartile range, when the data are skewed or contain extreme values. Always look at a plot of the same data before relying on the numbers.',
      example:
        'A team reports that support tickets take 6 hours on average to close. Adding the median (2 hours), the interquartile range (1 to 5 hours), and the count (1,200 tickets) shows that most tickets close quickly and a few very slow ones pull the mean up.',
      watchOut:
        'Fact: the NIST primer warns that two data sets can have the same mean or the same standard deviation, so a description should give both a measure of central tendency and one of dispersion. Fact: it notes that the range is sensitive to extreme values. Inference: no small set of numbers captures the shape of a distribution; gaps, clusters, and outliers show only in a plot. Inference: a summary of a sample says nothing by itself about how well it represents a population; that is ST.',
      authority: 'standard',
      roles: [
        { role: 'data-analyst', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-sp-1500-28-2025', 'Descriptive and sample statistics defined; summaries need centre and dispersion; range sensitive to extremes', 'Descriptive and Inferential Statistics; Measure of Central Tendency; Measure of Dispersion', 'defines'],
        ['nist-ehandbook', 'Quantitative techniques grouped as location, scale, skewness and kurtosis, randomness, distributional measures, and outliers', '§1.3.5'],
      ],
    },
    {
      id: 'measure-of-location',
      title: 'measure of location',
      type: 'concept',
      aliases: [{ term: 'measure of central tendency', type: 'synonym' }],
      definition: 'A summary statistic that gives a typical or central value of a data set, such as the mean, the median, or the mode.',
      explanation:
        'The NIST/SEMATECH e-Handbook describes the task as finding a typical or central value that best describes the data. The mean is the sum of the values divided by their number; the median is the value with half the data below it; the mode is the most frequent value. Other measures balance robustness and efficiency: the midrange (halfway between the smallest and largest values) and the trimmed mean, which drops a share of each tail before averaging. For symmetric data the mean and median agree; for skewed data they part.',
      use: 'Use the mean when values are roughly symmetric and every value should count, as in totals and averages that will be multiplied back. Use the median when the data are skewed or contain extreme values, as with incomes, durations, and prices. Report the mode for categories and for data with distinct peaks. Say which one you used.',
      example:
        'Nine staff earn £30,000 and one earns £300,000. The mean salary is £57,000, which no one earns; the median is £30,000, which describes nine of the ten.',
      watchOut:
        'Fact: the e-Handbook says that for skewed distributions it is not at all obvious whether the mean, median, or mode is the better measure of a typical value, and that the median estimates location better than the mean when there are extreme values in the tails. Fact: the NIST primer notes that a data set may have no mode, or several. Inference: the word average usually means the mean, so a reported average may hide skew. The location of a probability distribution, such as its expected value, is ST.PD.',
      authority: 'standard',
      roles: [
        { role: 'data-analyst', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-ehandbook', 'A typical or central value; mean, median, mode, midrange, trimmed mean; robustness; skewed data', '§1.3.5.1'],
        ['nist-sp-1500-28-2025', 'Measure of central tendency as a single point at the centre of the data; mean, median, midrange, mode; multimodal data', 'Measure of Central Tendency', 'defines'],
      ],
    },
    {
      id: 'measure-of-scale',
      title: 'measure of scale',
      type: 'concept',
      aliases: [
        { term: 'measure of dispersion', type: 'synonym' },
        { term: 'measure of spread', type: 'synonym' },
        { term: 'measure of variability', type: 'synonym' },
      ],
      definition: 'A summary statistic that describes how spread out the values of a data set are, such as the range, the variance, the standard deviation, or the interquartile range.',
      explanation:
        'The e-Handbook describes the task as characterising the spread, or variability, of a data set. The variance is roughly the average squared distance from the mean, and the standard deviation, its square root, restores the original units. The range is the largest value minus the smallest. The interquartile range is the 75th percentile minus the 25th, covering the middle half of the data. The median absolute deviation is a variant of the average absolute deviation that is even less affected by extreme values. The sample standard deviation divides the sum of squared deviations by the number of values minus one.',
      use: 'Report spread whenever you report a centre. Pair the standard deviation with the mean for roughly symmetric data, and the interquartile range with the median for skewed data or data with outliers. Compare spreads, not only averages, when judging whether two groups or two periods behave alike.',
      example:
        'Two delivery routes both average 30 minutes. On one the interquartile range is 4 minutes; on the other it is 25 minutes. Customers on the second route cannot rely on the estimate, though the averages are the same.',
      watchOut:
        'Fact: the e-Handbook warns that extreme values in the tails can distort the standard deviation, that the range depends on the two most extreme points, and that the median absolute deviation and interquartile range are robust. Fact: the NIST primer says the standard deviation is appropriate as a measure of dispersion when the mean is used for central tendency. Inference: a standard deviation alone suggests a symmetric spread that skewed data do not have. The variance of a probability distribution is ST.PD.',
      authority: 'standard',
      roles: [
        { role: 'data-analyst', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-ehandbook', 'Spread or variability; variance, standard deviation, range, median absolute deviation, interquartile range; robustness', '§1.3.5.6', 'defines'],
        ['nist-sp-1500-28-2025', 'Measure of dispersion; standard deviation with the mean; interquartile range of the middle 50%; sample standard deviation', 'Measure of Dispersion', 'defines'],
      ],
    },
    {
      id: 'outlier',
      title: 'outlier',
      type: 'concept',
      aliases: [{ term: 'outlying observation', type: 'synonym' }],
      definition: 'An observation that appears to deviate markedly from the other observations in the sample it belongs to.',
      scopeNote:
        'Covers the observation, as seen when describing data. Methods that learn to flag unusual records automatically are anomaly detection (ML.PD); an outlier caused by a recording error is also a data quality defect (DQ).',
      explanation:
        'An outlier stands apart from the rest of the data. The e-Handbook gives three possible causes: bad data, such as a miscoded value or a badly run measurement; random variation; or something genuinely interesting. Graphs show outliers best: a histogram shows isolated bars, and a box plot can flag points beyond fences set at 1.5 and 3 times the interquartile range from the quartiles, separating mild from extreme cases. Because the definition is relative to the other observations, whether a value is an outlier depends on the sample and on what spread is expected.',
      use: 'Look for outliers during exploration, then investigate each one before acting. If it is an error, correct or remove it and record why. If it is genuine, keep it, and use robust statistics, such as the median and interquartile range, or report results with and without it.',
      example:
        'In a month of card payments averaging £40, one shows £40,000. Checking finds a misplaced decimal point, so it is corrected. Another, £4,000, is a genuine bulk order and stays in, with the median reported alongside the mean.',
      watchOut:
        'Fact: the e-Handbook says an outlier should be deleted (or corrected) only if it is confirmed to be erroneous; otherwise it should not simply be deleted, and robust techniques may be needed. Fact: it notes outliers may indicate something scientifically interesting. Inference: a fence rule only nominates candidates, and its multiplier is a convention. Inference: removing outliers until the data look tidy biases results and hides real events, such as fraud.',
      authority: 'standard',
      roles: [
        { role: 'data-analyst', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['transform', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-ehandbook', 'Definition; causes; when to delete; robust techniques; box plot fences at 1.5 and 3 times the interquartile range', '§1.3.5.17', 'defines'],
      ],
    },
    {
      id: 'box-plot',
      title: 'box plot',
      type: 'design',
      aliases: [
        { term: 'box-and-whisker plot', type: 'synonym' },
        { term: 'boxplot', type: 'variant' },
      ],
      definition:
        'A graph that summarises a distribution by drawing a box from the lower to the upper quartile with a line at the median, and whiskers out to the extreme values or to fences that mark possible outliers.',
      explanation:
        'The e-Handbook, citing Chambers and colleagues, describes the construction: the box spans the lower quartile (25th percentile) to the upper quartile (75th percentile), so it holds the middle 50% of the data, and a line marks the median; whiskers run from the quartiles to the minimum and maximum. A common variant identifies outliers more specifically: fences are set 1.5 and 3 times the interquartile range beyond the quartiles, and points between or beyond them are drawn as small or large circles. Its main use is comparing groups side by side: does location differ between groups, does variation differ, and are there outliers?',
      use: 'Use box plots to compare one numeric variable across several groups, such as response times by region or prices by product line. State which whisker convention you use. For small groups, or when the shape matters, show a histogram or the individual points as well.',
      example:
        'A logistics team draws one box plot of delivery times per depot. Two depots have similar medians, but one has a box three times taller and several points beyond the outer fence, which leads to an investigation of its late-evening routes.',
      watchOut:
        'Fact: the e-Handbook gives two conventions for the whiskers, to the minimum and maximum or to fences, so the same data can produce different plots. Inference: a box plot hides the shape inside the box, including two peaks, and does not show how many values each group holds. Inference: readers unfamiliar with the form may read the box as a range of all values; label it.',
      authority: 'standard',
      roles: [
        { role: 'data-analyst', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-ehandbook', 'Purpose, construction, questions answered, and the fence variant for outliers', '§1.3.3.7', 'defines'],
      ],
    },
    {
      id: 'histogram',
      title: 'histogram',
      type: 'design',
      aliases: [],
      definition:
        'A graph that summarises the distribution of one numeric variable by dividing its range into intervals and drawing a bar for each interval whose height shows how many values fall in it.',
      explanation:
        'The e-Handbook gives the purpose as graphically summarising the distribution of a univariate data set: its centre, spread, skewness, outliers, and any multiple modes. The range of the data is split into equal-sized bins, called classes, and the vertical axis shows the count in each. Variants normalise the counts: a relative histogram shows the share of observations in each class; dividing by the number of observations times the class width makes the total area one, so a probability density can be overlaid; a cumulative histogram adds the counts of all smaller classes.',
      use: 'Draw a histogram as the first look at any numeric variable, to see its shape before choosing summary statistics or a model. Try several bin widths, and use the relative form to compare groups of different sizes.',
      example:
        'A histogram of order values shows two peaks, one near £15 and one near £80. Investigation finds two customer types, single-item buyers and trade buyers, which a single average order value had hidden.',
      watchOut:
        'Fact: the e-Handbook notes that the classes can be defined arbitrarily or by a systematic rule, and cites rules proposed by Scott. Inference: the apparent shape, including the number of peaks, can change with the bin width and starting point, so do not conclude from a single setting. Inference: a bar chart of categories is not a histogram; its bars stand for categories, not intervals of one numeric scale.',
      authority: 'standard',
      roles: [
        { role: 'data-analyst', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [['nist-ehandbook', 'Purpose, construction, questions answered, class width, and relative, density, and cumulative variants', '§1.3.3.14', 'defines']],
    },

    // AB.MS Metrics and semantic models
    {
      id: 'metric-analytics',
      title: 'metric (analytics)',
      type: 'concept',
      aliases: [{ term: 'measure (analytics)', type: 'synonym' }],
      definition:
        'A numeric quantity that is the object of analysis, defined by a numerical property of business facts and a rule for aggregating it, and evaluated across a set of dimensions that give it context.',
      scopeNote:
        'Covers quantities defined over business data for analysis and decisions. The stored numbers in a fact table are facts (DM.AM); a measure of the quality of data is a data quality measure (DQ.DM); a measure of a model’s predictive performance is an evaluation metric (ML.EV). Business definitions of terms are MS.VO.',
      explanation:
        'Chaudhuri and Dayal describe the multidimensional view of data as a set of numeric measures that are the objects of analysis, such as sales, budget, revenue, or return on investment, each depending on dimensions that give it context, such as city, product, and date. Pedersen and Jensen define a measure by two parts: a numerical property of a fact, such as a sales price, and a formula, usually a simple aggregation such as sum, that combines several values into one. Because the formula is defined once in the metadata, every query aggregates it the same way. Measures also differ in how they may be combined: some can be summed along every dimension, some along only some, and some along none.',
      use: 'Define each metric once, in writing, before it appears in a report: the property it is computed from, the aggregation, the filters, the time basis, and the dimensions it may be broken down by. Give a ratio as its components, such as revenue and orders for average order value, so it can be recomputed correctly at any level.',
      example:
        'Average order value is defined as total revenue net of refunds divided by the number of orders. Computed for the whole year it is £52. Averaging the twelve monthly values instead gives £49, because months with few orders count as much as busy ones.',
      watchOut:
        'Fact: Pedersen and Jensen note that semi-additive and non-additive measures cannot be combined along some or all dimensions. Fact: the Kimball Group advises storing the additive components of a ratio and computing the ratio at the level needed. Inference: when two teams compute a metric with the same name but different filters or time bases, their numbers disagree and trust in both falls; a single shared definition prevents it. The terms metric and measure are used interchangeably in BI; both are homonyms in other fields, so qualify them.',
      authority: 'established',
      roles: [
        { role: 'data-analyst', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-product-manager', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['transform', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['chaudhuri-dayal-1997', 'Numeric measures as the objects of analysis, each depending on dimensions that provide context; aggregation as a key operation', '§4 Conceptual model and front end tools', 'defines'],
        ['pedersen-jensen-2001', 'A measure as a numerical property plus an aggregation formula defined in metadata; additive, semi-additive, and non-additive measures', 'Measures (a measure is a fact\'s numerical property plus an aggregation formula, valued per dimension combination)', 'defines'],
        ['kimball-group-techniques', 'Ratios are non-additive: store their additive components and compute the ratio afterwards', 'Additive, semi-additive, non-additive facts'],
      ],
    },
    {
      id: 'measure-additivity',
      title: 'measure additivity',
      type: 'concept',
      aliases: [],
      definition:
        'A property of a numeric business quantity that states along which dimensions its values can be meaningfully summed: all of them, only some, or none.',
      scopeNote: 'Covers how a quantity may be aggregated. How facts are stored in a fact table is DM.AM.',
      explanation:
        'Pedersen and Jensen and the Kimball Group name three classes. Additive measures, such as sales amounts, can be summed along any dimension. Semi-additive measures, such as inventory levels or account balances, can be summed along some dimensions but not others, usually not along time, because the same physical quantity would be counted several times. Non-additive measures, such as ratios and averages, cannot be summed along any dimension. A related distinction concerns aggregate functions: Gray and colleagues class sum, count, minimum, and maximum as distributive (totals can be computed from subtotals), average and standard deviation as algebraic (subtotals must carry a fixed set of components, such as sum and count), and median, mode, and rank as holistic (no fixed-size subtotal suffices).',
      use: 'Record the additivity of every metric in its definition, and set the default aggregation accordingly: sum for additive measures, a period-end or average value along time for semi-additive ones, and recomputation from components for ratios. Check every total that a report or tool produces by summing.',
      example:
        'A bank’s month-end balances for three accounts are £1,000, £2,000, and £3,000, and they can be added to give £6,000 across accounts. Adding the same account’s balances for January, February, and March gives a meaningless figure; the quarter’s balance is the March value, or an average.',
      watchOut:
        'Fact: Pedersen and Jensen explain that summing inventory across time counts the same physical phenomenon several times. Fact: the Kimball Group recommends computing ratios from summed components, often in the BI layer or an OLAP cube. Fact: Gray and colleagues note that holistic functions such as the median cannot be computed efficiently from subtotals. Inference: tools that sum by default produce plausible but wrong totals for semi-additive and non-additive measures, and the error is rarely visible on the screen.',
      authority: 'emerging',
      roles: [
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
      ],
      lifecycle: ['transform', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['pedersen-jensen-2001', 'Additive, semi-additive, and non-additive measures, with the inventory example', 'Measures', 'defines'],
        ['kimball-group-techniques', 'Additive, semi-additive (balances across time), and non-additive facts (ratios)', 'Additive, semi-additive, non-additive facts', 'defines'],
        ['gray-1997', 'Distributive, algebraic, and holistic aggregate functions', '§5 Computing cubes and roll-ups'],
      ],
    },
    {
      id: 'summarisability',
      title: 'summarisability',
      type: 'concept',
      aliases: [{ term: 'summarizability', type: 'variant' }],
      definition:
        'A property of a measure, its aggregation function, and the dimension hierarchies it is grouped by that allows totals at a coarser level to be computed correctly from precomputed totals at a finer level.',
      scopeNote:
        'Covers whether aggregates can be reused to compute higher-level aggregates. The design of dimension hierarchies is DM.AM; precomputed results inside a database, such as materialised views, are AS.QP.',
      explanation:
        'Analytical systems speed up queries by reusing totals already computed, for example country totals from city totals. Hurtado and Mendelzon define a category as summarisable from a set of other categories if, for every fact table and every distributive aggregate function, its totals can be computed from theirs. They show this holds when every base member that rolls up to the coarser level passes through exactly one of the finer categories. Pedersen and Jensen state the conditions informally: the aggregate function must be distributive, and the hierarchy must be strict (no value has two parents), onto (balanced), and covering (no level is skipped). When the conditions fail, totals must be computed from the base data.',
      use: 'Before building or reusing pre-aggregated totals, check the hierarchy: does every member belong to exactly one parent, and does every path pass through every level? Check the measure: is it additive, and is the aggregation distributive? Where a check fails, compute from base data, and test reused totals against base-data totals.',
      example:
        'Sales are stored per store and rolled up to city, then country. In one country some stores sit outside any city and are linked straight to a region. Country totals built from city totals silently miss those stores, while totals from the store level are right.',
      watchOut:
        'Fact: Hurtado and Mendelzon show that summarisability often cannot be inferred from the hierarchy schema alone when a dimension is heterogeneous, and propose constraints to express it. Fact: Pedersen and Jensen note that queries on lower-level results give wrong results when data are not summarisable, and that computing from base data raises costs. Inference: the failure produces a plausible total, not an error, so it is found only by reconciliation. Lenz and Shoshani’s original conditions were not read for this entry.',
      authority: 'established',
      roles: [
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'database-administrator', level: 'adjacent' },
      ],
      lifecycle: ['transform', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['hurtado-mendelzon-2002', 'Summarisability as whether an aggregate view can be correctly derived from precomputed views; formal definition and characterisation', '§3.3', 'defines'],
        ['pedersen-jensen-2001', 'Non-summarisable data give wrong results from lower-level aggregates; distributive functions and strict, onto, covering hierarchies', 'Complex multidimensional data', 'defines'],
      ],
    },

    // AB.RB Reporting and BI
    {
      id: 'dashboard',
      title: 'dashboard',
      type: 'design',
      aliases: [{ term: 'BI dashboard', type: 'synonym' }],
      definition:
        'A data visualisation that consolidates the most important information needed to achieve one or more objectives on a single screen, so that it can be monitored at a glance.',
      scopeNote: 'Covers the display as a way of delivering information for monitoring. How each chart on it encodes data is AB.VC.',
      explanation:
        'Few defines a dashboard by how it displays information and for what purpose, not by the kind of information or technology: it is a visual display of the most important information needed to achieve one or more objectives, consolidated on a single screen so it can be monitored at a glance. He adds supporting attributes: high-level summaries, including exceptions, that say what is happening but not why; concise and clear display mechanisms; and tailoring to a person, group, or function. Drill-down into detail is common but not required. Kitchin, Lauriault, and McArdle describe dashboards as collecting and displaying a number of indicators through a common graphic interface, traditionally with fixed graphics but now often interactive.',
      use: 'Build a dashboard when people need to monitor a known set of measures regularly and act on exceptions. Start from the objectives and the decisions it must support, choose the few measures that show whether they are on track, and give each a comparison, such as a target or last period. Send diagnosis to linked analysis, not to more panels.',
      example:
        'A hospital ward’s screen shows today’s bed occupancy, patients waiting over four hours, staff on shift against plan, and any infection alerts, each with yesterday’s value. Nurses check it at handover; a red waiting figure prompts a call to the bed manager.',
      watchOut:
        'Fact: Few wrote that the term was used for diverse things and that marketing had created confusion around it. Fact: Kitchin and colleagues argue that dashboards are not neutral mirrors of the world: they frame what users can see and ask. Fact: Bach and colleagues argue against a strict definition and distinguish curated dashboards, which fit a screen and serve a set purpose, from data collections that span several pages. Inference: a dashboard shows what is happening, not why; treating it as analysis leads to decisions on correlations.',
      authority: 'emerging',
      roles: [
        { role: 'data-analyst', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['few-2004', 'Definition; defined by display and purpose, not information type; supporting attributes; drill-down optional', 'A Working Definition', 'defines'],
        ['kitchin-2015', 'Dashboards collect and display indicators through a common graphic interface; they frame rather than mirror', '§ on dashboards; quotes Few\'s definition, so not independent'],
        ['bach-2022', 'Against a strict definition; curated dashboards and data collections', '§2.1; quotes Few\'s definition'],
      ],
    },
    {
      id: 'online-analytical-processing',
      title: 'online analytical processing',
      type: 'technique',
      aliases: [
        { term: 'OLAP', type: 'abbreviation' },
        { term: 'on-line analytical processing', type: 'variant' },
      ],
      definition:
        'An approach to interactive data analysis in which numeric measures are viewed as values in a space of dimensions and explored by aggregating, disaggregating, selecting, and re-orienting them along those dimensions and their hierarchies.',
      scopeNote:
        'Covers the analysis and its operations. Database systems built for this analytical workload, and their categories such as relational and multidimensional OLAP servers, are AS.DT; the warehouse that holds the data is AS.AA; the dimensional schemas are DM.AM.',
      explanation:
        'Codd, Codd, and Salley named OLAP in 1993 for dynamic, multidimensional analysis that transaction databases were not built for. Chaudhuri and Dayal set it against online transaction processing: decision support needs historical, summarised, and consolidated data and runs mostly ad hoc, complex queries that scan and aggregate millions of records. Data are modelled multidimensionally, with measures in a space of dimensions that often have hierarchies, such as day, month, quarter, and year. The typical operations are roll-up and drill-down along hierarchies, slice and dice, and pivot. Pedersen and Jensen describe the technology as supporting the interactive analysis of large amounts of data for decision-making, with data viewed as cubes.',
      use: 'Use it when people need to explore the same measures from many angles, quickly and repeatedly: sales by product, region, and period, or costs by department and account. Agree the measures, dimensions, and hierarchies first; the operations are only as useful as that model.',
      example:
        'A finance analyst opens monthly costs by department, rolls them up to the quarter, drills into the department that overspent, slices to one cost centre, and pivots to put suppliers on the rows, all in a few minutes and without writing a query.',
      watchOut:
        'Fact: Codd, Codd, and Salley’s paper ends by evaluating a commercial product against its own rules, so read it as a position paper. Fact: Chaudhuri and Dayal note that running complex OLAP queries against operational databases gives unacceptable performance, which is why warehouses are kept separate. Fact: Pedersen and Jensen note that standard multidimensional models do not handle irregular hierarchies well, and totals can then be wrong (summarisability). Inference: interactive exploration of many cuts finds patterns by chance; confirm them before acting (ST).',
      authority: 'established',
      roles: [
        { role: 'data-analyst', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['chaudhuri-dayal-1997', 'OLAP set against OLTP; multidimensional model; operations rollup, drill-down, slice and dice, pivot; separate warehouses', '§1; §4', 'defines'],
        ['pedersen-jensen-2001', 'Multidimensional databases for interactive analysis of large amounts of data; cubes; Codd coined OLAP in 1993; limits with irregular hierarchies', 'credits Codd with the term; describes multidimensional databases, no definition'],
        ['codd-1993', 'Defines the OLAP category as dynamic multidimensional enterprise analysis; evaluates a commercial product', 'Introduction', 'defines'],
        ['vassiliadis-sellis-1999', 'OLAP tools give multidimensional analysis over cubes; typical operations are aggregating and de-aggregating along a dimension, selecting parts of a cube and re-orienting the view', '§2.1 Terminology', 'defines'],
      ],
    },
    {
      id: 'data-cube',
      title: 'data cube',
      type: 'design',
      aliases: [
        { term: 'OLAP cube', type: 'synonym' },
        { term: 'hypercube', type: 'synonym' },
      ],
      definition:
        'A multidimensional structure that holds a numeric measure aggregated for every combination of values of a chosen set of dimensions, including the subtotals and grand total over each dimension.',
      scopeNote:
        'Covers the pre-aggregated structure used for interactive analysis. The star schema it is often built from is DM.AM; a materialised view inside a database is AS.QP.',
      explanation:
        'Gray and colleagues defined the data cube as the N-dimensional generalisation of the SQL group-by: it treats each of N grouping attributes as a dimension, computes the aggregate for every point in that space, and adds super-aggregates over each dimension, marked with an ALL value, which together generalise the histogram, cross-tabulation, roll-up, drill-down, and subtotal of report writers. Pedersen and Jensen describe cubes as generalising spreadsheets to any number of dimensions, with hierarchies in the dimensions; each non-empty cell is a fact holding one or more measures. Although the name suggests three dimensions, real cubes usually have four to twelve, and are viewed two or three at a time.',
      use: 'Build a cube when the same measures are explored interactively along a fixed set of dimensions and answers must come fast. Choose the dimensions and levels with the users, and precompute only the combinations that are queried often.',
      example:
        'A cube of sales by product, store, and month holds a value for every product, store, and month that had sales, plus totals for all products in each store and month, all stores for each product, and so on up to the grand total for the year.',
      watchOut:
        'Fact: Gray and colleagues show that adding an ALL value to each dimension makes a cube of N dimensions with Ci values each hold the product of (Ci + 1) cells. Fact: Pedersen and Jensen note that cubes grow sparser as dimensions are added, that tools struggle beyond 10 to 15 dimensions, and that full pre-aggregation is infeasible, so systems precompute selected combinations. Inference: a precomputed cube is a copy, and goes stale when the source changes.',
      authority: 'established',
      roles: [
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'database-administrator', level: 'adjacent' },
      ],
      lifecycle: ['store', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['gray-1997', 'Defines the data cube operator and structure; super-aggregates and the ALL value; size', 'Abstract; §3; §3.3; §5', 'defines'],
        ['pedersen-jensen-2001', 'Cubes generalise spreadsheets to many dimensions; cells, facts, and measures; sparsity; practical pre-aggregation', 'Cubes; Measures (cells defined by dimension-value combinations; no subtotal rule)', 'defines'],
        ['harinarayan-1996', 'Users view warehouse data as a multidimensional data cube whose cells hold a measure; an ALL value on a dimension gives the consolidated (subtotal) cell', '§1.1 The Data Cube', 'defines'],
      ],
    },
    {
      id: 'drill-down',
      title: 'drill-down',
      type: 'technique',
      aliases: [
        { term: 'drilling down', type: 'variant' },
      ],
      definition:
        'An operation in online analytical processing that decreases the level of aggregation, moving from a summary value to the more detailed values beneath it along a dimension hierarchy.',
      explanation:
        'Data in a multidimensional model are aggregated along hierarchies, such as year, quarter, month, and day. Gray and colleagues describe a report that aggregates data at several levels: going up the levels is rolling up, going down is drilling down. Chaudhuri and Dayal define drill-down as decreasing the level of aggregation or increasing detail, the converse of roll-up. Pedersen and Jensen describe drill-down and roll-up as inverse operations that use dimension hierarchies and measures to aggregate, and add drill-across, which combines cubes that share dimensions.',
      use: 'Drill down to find where a total comes from: which region, product, or week drives a change. Follow one hierarchy at a time, and keep the path visible so others can retrace it.',
      example:
        'Annual returns are up 4%. Drilling down by quarter shows the rise is all in the fourth quarter, and drilling down by product within it shows one new model accounts for most of it.',
      watchOut:
        'Fact: Few notes that a dashboard can let users drill down into detail, but that this is not required for something to be a dashboard. Inference: each level down holds fewer records, so differences at fine levels are noisier and more often due to chance. Inference: drilling down is not the same as opening the individual source records behind a value, which some tools offer separately.',
      authority: 'established',
      roles: [
        { role: 'data-analyst', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'information-analyst', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['chaudhuri-dayal-1997', 'Drill-down as decreasing the level of aggregation; the converse of rollup', '§1; §4', 'defines'],
        ['pedersen-jensen-2001', 'Drill-down and roll-up as inverse operations along hierarchies; drill-across', 'Querying', 'defines'],
        ['gray-1997', 'Going down the levels of a report is drilling down', '§2', 'defines'],
        ['few-2004', 'Drill-down from a dashboard is common but not required', 'Additional characteristics'],
      ],
    },
    {
      id: 'roll-up',
      title: 'roll-up',
      type: 'technique',
      aliases: [
        { term: 'rollup', type: 'variant' },
        { term: 'rolling up', type: 'variant' },
      ],
      definition:
        'An operation in online analytical processing that increases the level of aggregation, combining detailed values into a total at a coarser level of a dimension hierarchy or over a whole dimension.',
      explanation:
        'Chaudhuri and Dayal define roll-up as increasing the level of aggregation: taking the current data and doing a further group-by on one of the dimensions. Gray and colleagues describe going up the levels of an aggregated report as rolling up, with each level producing subtotals. Pedersen and Jensen add that rolling a dimension up to its top value is the same as omitting it: rolling from city to country aggregates the values for each city in a country into one.',
      use: 'Roll up to see the overall picture before looking at detail, or to compare at the level a decision is taken. Check that the measure can be summed along the dimension, and that the hierarchy is complete, before trusting the rolled-up value.',
      example:
        'Daily sales by store are rolled up to weekly sales by region for a regional managers’ meeting, and then to monthly national sales for the board.',
      watchOut:
        'Fact: Chaudhuri and Dayal note that rolling up from partially aggregated results relies on algebraic properties of the aggregate function: sum can be rolled up, but some other statistical functions cannot. Fact: Pedersen and Jensen show that rolling up gives wrong results when data are not summarisable. Inference: rolling up a semi-additive measure, such as stock levels across days, by summing gives a meaningless total.',
      authority: 'established',
      roles: [
        { role: 'data-analyst', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['chaudhuri-dayal-1997', 'Rollup as increasing the level of aggregation by a further group-by; roll-up from partial aggregates depends on the function', '§1; §4; §6 (materialised views)', 'defines'],
        ['pedersen-jensen-2001', 'Rolling up to the top value omits the dimension; city to country example; summarisability', 'Querying', 'defines'],
        ['gray-1997', 'Going up the levels of a report is rolling up; subtotals', '§2', 'defines'],
      ],
    },
    {
      id: 'slice-and-dice',
      title: 'slice and dice',
      type: 'technique',
      aliases: [{ term: 'slicing and dicing', type: 'variant' }],
      definition:
        'An operation in online analytical processing that selects part of a multidimensional view by fixing one or more dimensions to chosen values, so that analysis continues on the remaining cells and dimensions.',
      explanation:
        'Chaudhuri and Dayal describe slice and dice as selection and projection: reducing the dimensionality of the data by taking a projection on a subset of dimensions for selected values of the other dimensions, such as sales of one product shown by city and day. Pedersen and Jensen describe slice-and-dice queries as selections that reduce a cube: considering only the cells for bread, then only those for the year 2000. Selecting a single value of a dimension removes that dimension from view; more general selections keep a range of values.',
      use: 'Slice and dice to focus on the part of the data a question is about: one market, one product line, one period. Combine it with drill-down and roll-up. Keep the active selections visible on any chart or table that is shared.',
      example:
        'From a cube of sales by product, store, and month, an analyst fixes the product to winter coats and the year to 2025, leaving a table of coat sales by store and month.',
      watchOut:
        'Fact: the sources read treat slicing and dicing as one operation and do not fix a line between a slice and a dice. Inference: a hidden selection is the most common reason two people get different totals from the same cube; state every filter with the number it produced.',
      authority: 'established',
      roles: [
        { role: 'data-analyst', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'information-analyst', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['chaudhuri-dayal-1997', 'Slice and dice as selection and projection, reducing dimensionality for selected values of other dimensions', '§1; §4', 'defines'],
        ['pedersen-jensen-2001', 'Slice-and-dice queries make selections to reduce a cube', 'Querying', 'defines'],
      ],
    },
    {
      id: 'pivot-olap',
      title: 'pivot (OLAP)',
      type: 'technique',
      aliases: [
        { term: 'rotation (OLAP)', type: 'synonym' },
        { term: 'pivoting', type: 'variant' },
      ],
      definition:
        'An operation in online analytical processing that re-orients a multidimensional view by choosing which dimensions form the rows and columns of the displayed grid, so that their values become headers and each cell shows the aggregated measure for that combination.',
      scopeNote:
        'Covers re-orienting a view during analysis. Reshaping a table between long and wide form in a data pipeline, pivot and unpivot, is a transformation (IP.TR).',
      explanation:
        'Chaudhuri and Dayal describe pivoting as re-orienting the multidimensional view of data: it selects two dimensions and aggregates a measure by them in a grid, so what were values in the data become row and column headers. Gray and colleagues describe the pivot operator as transposing a spreadsheet, creating columns from values in the data rather than from column names. Pedersen and Jensen call it rotating a cube, which lets users see the data grouped by other dimensions. Spreadsheet pivot tables are a familiar implementation.',
      use: 'Pivot to compare along a different dimension without changing the data: swap regions and months between rows and columns, or nest product under region. Choose dimensions with few values for the columns.',
      example:
        'A table shows sales with months on the rows and regions on the columns. Pivoting puts regions on the rows and product lines on the columns, turning a trend view into a comparison of what each region sells.',
      watchOut:
        'Fact: Gray and colleagues note that pivoting on two columns with N and M values yields N times M columns. Fact: Pedersen and Jensen note that a cube can be viewed in only two or three dimensions at once, or up to four low-cardinality dimensions by nesting. Inference: a wide pivot soon becomes unreadable; filter first.',
      authority: 'established',
      roles: [
        { role: 'data-analyst', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'information-analyst', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['chaudhuri-dayal-1997', 'Pivot as re-orienting the multidimensional view; values become row and column headers', '§1; §4', 'defines'],
        ['gray-1997', 'The pivot operator transposes a spreadsheet; N times M columns', '§2', 'defines'],
        ['pedersen-jensen-2001', 'Rotating a cube to group by other dimensions; how many dimensions a view shows', 'pivot table and rotating a cube mentioned only'],
        ['vassiliadis-sellis-1999', 'Pivoting is the re-orientation of the multidimensional view of the data on the screen, one of the typical OLAP operations', '§2.1 Terminology', 'defines'],
      ],
    },

    // AB.VC Visualisation and communication
    {
      id: 'data-visualisation',
      title: 'data visualisation',
      type: 'technique',
      aliases: [
        { term: 'data visualization', type: 'variant' },
        { term: 'dataviz', type: 'abbreviation' },
      ],
      definition: 'A presentation of data or analytic results in visual form that communicates them to others or helps people understand them.',
      scopeNote: 'Covers how patterns are made visible and findings shown. Choosing what to measure is AB.MS; a dashboard, as a way of delivering measures for monitoring, is AB.RB.',
      explanation:
        'The NIST Big Data framework names visualisation as one of the five steps of the data analytics life cycle, after capture, preparation, and analysis and before action, and defines it as the presentation of data or analytic results in a way that communicates to others. It distinguishes three types by purpose: exploratory visualisation, for browsing data to understand distributions; evaluative visualisation, for judging the performance and accuracy of an analytic or machine learning method; and explanatory visualisation, for presenting complex data so that decision makers can understand them. Every type works by visual encoding: mapping data to visual properties that a viewer then decodes.',
      use: 'Visualise early, to understand data, and late, to communicate results. Start from the comparison the viewer must make, pick the encoding that makes it easiest, remove what does not serve it, and test the result on someone who has not seen the data.',
      example:
        'A team evaluating a demand forecast plots predicted against actual sales for each store. The plot shows the model overestimates for small stores, a pattern the single accuracy figure in their report had hidden.',
      watchOut:
        'Fact: NIST notes the limits of human vision on how much information can usefully be processed on one screen or sheet, and that a graph of 500 connected nodes is typically too much to comprehend. Fact: NIST says that communicating the probabilistic accuracy of results is a vital part of explanatory visualisation. Inference: every chart makes choices of scale, encoding, and selection that can mislead without any false number; treat a visualisation as a claim to be checked.',
      authority: 'standard',
      roles: [
        { role: 'data-analyst', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'information-analyst', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-sp-1500-1r2-2019', 'Visualisation as a life cycle step and its definition; exploratory, evaluative, and explanatory types; limits of human processing', '§5.3 life-cycle step 4 (Visualization); §5.4.4', 'defines'],
      ],
    },
    {
      id: 'visual-encoding',
      title: 'visual encoding',
      type: 'technique',
      aliases: [{ term: 'aesthetic mapping', type: 'synonym' }],
      definition:
        'A mapping from variables in the data to visual properties of marks, such as position, length, area, shape, or colour, so that a viewer can read the values back from the graphic.',
      explanation:
        'Cleveland and McGill describe a graph as information encoded by its maker and decoded by the viewer’s visual system, and call the decoding graphical perception. Their experiments rank the basic judgements by accuracy: position along a common scale and position on identical but non-aligned scales first, then length, then angle and slope, then area. Heer and Bostock replicated these results with crowdsourced subjects and note that visual variables interact: separable ones, such as position and shape, are decoded largely independently, while integral ones, such as hue and saturation, are not. In Wickham’s layered grammar of graphics, which builds on Wilkinson, aesthetics are the things we can perceive on a graphic, and a scale controls the mapping from data to each aesthetic, together with layers, geometric objects, statistical transformations, coordinate systems, and facets.',
      use: 'Map the comparison that matters most to position on a common scale, and use length, angle, area, and colour for less important or less precise comparisons. Use one scale per aesthetic across all panels, and add a redundant encoding, such as shape as well as colour, when the chart must work without colour.',
      example:
        'Market shares of five products are shown first as a pie chart, then as a bar chart sorted by size. Viewers rank the two closest products correctly from the bars but not from the slices, because the bars use length on a common baseline and the slices use angle.',
      watchOut:
        'Fact: Cleveland and McGill found area judgements the least accurate of the six they tested. Fact: Heer and Bostock warn that extrapolating from studies of single visual variables is unreliable, because variables interact and judgements also depend on chart size, contrast, and context. Fact: Wickham notes that when each facet is scaled locally, comparisons across facets are not meaningful. Inference: the most accurate encoding is not always the best one; a less precise one may suit an audience that needs only the overall pattern.',
      authority: 'established',
      roles: [
        { role: 'data-analyst', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['cleveland-mcgill-1986', 'Encoding by the graph maker and decoding by the viewer as graphical perception; ranking of six basic judgements', '§1; Table 1; Abstract'],
        ['heer-bostock-2010', 'Visual variables such as position, length, area, shape, and colour as visual encodings; replication; separable and integral dimensions', 'Graphical perception'],
        ['wickham-2010', 'Aesthetics and the mapping from data to aesthetics controlled by scales; components of the layered grammar; local scaling of facets', '§2; §3 scales', 'defines'],
        ['satyanarayan-2017', 'Defines an encoding as what determines how data attributes map to the properties of visual marks, formally a tuple of channel, field, data type, value, functions, scale, and guide; channels include position, colour, shape, size, and text', '§3.1 Unit Specification', 'defines'],
      ],
    },
    {
      id: 'exploratory-visualisation',
      title: 'exploratory visualisation',
      type: 'technique',
      aliases: [{ term: 'exploratory visualization', type: 'variant' }],
      definition:
        'A data visualisation that an analyst uses to browse a data set and understand the distributions and patterns in it, before the findings are known.',
      scopeNote:
        'Covers visualisation used to look for patterns. Exploratory data analysis is the wider approach, which also uses summary statistics and model checks; presenting what has been found is explanatory visualisation.',
      explanation:
        'NIST defines exploratory visualisation as the techniques needed to browse original data sets to gain an understanding of distributions in data element values, such as across cases or across geography, and notes that large data may first need summarising or aggregating to fit a display. Faster processing lets an analyst browse more of the data space interactively. Shneiderman’s visual information-seeking mantra gives the usual order of such work: overview first, zoom and filter, then details on demand.',
      use: 'Make many quick, plain charts: one variable at a time, then pairs, then breakdowns by group. Start with an overview of all the data, filter to what looks interesting, and inspect individual records last. Do not polish these charts; record the ones that lead somewhere.',
      example:
        'An analyst exploring hospital admissions first plots admissions per day for three years, sees winter peaks, filters to respiratory cases, and then opens the records for one unusual week, finding a coding change.',
      watchOut:
        'Fact: Shneiderman presents the mantra only as a starting point for understanding information visualisations. Inference: browsing many views will show some patterns by chance, so treat what you find as a hypothesis to test (ST). Inference: exploratory charts are made for the analyst and often mislead when shown unchanged to an audience.',
      authority: 'standard',
      roles: [
        { role: 'data-analyst', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-sp-1500-1r2-2019', 'Exploratory visualisation defined as browsing original data sets to understand distributions; summarising large data; interactive exploratory discovery', '§5.4.4', 'defines'],
        ['shneiderman-1996', 'Visual information-seeking mantra: overview first, zoom and filter, then details on demand; only a starting point', 'Abstract; §2'],
      ],
    },
    {
      id: 'explanatory-visualisation',
      title: 'explanatory visualisation',
      type: 'technique',
      aliases: [{ term: 'explanatory visualization', type: 'variant' }],
      definition:
        'A data visualisation designed to present findings or complex data to an audience, such as decision makers, in a way they can readily understand.',
      scopeNote: 'Covers visualisation that communicates what is already known. Browsing data to find patterns is exploratory visualisation.',
      explanation:
        'NIST defines explanatory visualisation as the presentation of complex data in a way easily understood by decision makers, and stresses that communicating the probabilistic accuracy of results, such as the chance that a forecast event will occur, is a vital part of it, so that people who were not involved in the analysis understand how far to rely on it. When the visualisation carries a sequence of points, it becomes narrative visualisation: Segel and Heer identify seven genres (magazine style, annotated chart, partitioned poster, flow chart, comic strip, slide show, and film or video) and describe designs as balancing the narrative order set by the author against free exploration by the reader.',
      use: 'Decide the one message for each chart, then design for it: choose the encoding that makes that comparison easy, label the finding on the chart itself, show the uncertainty, and cut everything else. For a sequence, choose how much the reader may explore, from a fixed slide order to an interactive piece with a guided start.',
      example:
        'For a board paper, an analyst redraws an exploratory scatter plot of 40 stores as a sorted bar chart of the five worst performers against target, with a one-line headline stating the finding and error bars showing the forecast range.',
      watchOut:
        'Fact: NIST says explanatory visualisation was previously described as information visualisation, but Shneiderman uses information visualisation for interfaces built to explore data, so the two terms do not line up. Fact: Segel and Heer note that author-driven designs give a clear message with little room to explore, and reader-driven ones the reverse. Inference: a chart polished to make one point can hide the evidence against it; show the comparison that would refute the message too.',
      authority: 'standard',
      roles: [
        { role: 'data-analyst', level: 'core' },
        { role: 'information-analyst', level: 'core' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-sp-1500-1r2-2019', 'Explanatory visualisation defined; communicating probabilistic accuracy; formerly called information visualisation', '§5.4.4', 'defines'],
        ['segel-heer-2010', 'Narrative visualisation; seven genres; author-driven and reader-driven balance', 'Abstract; §1; §4'],
        ['shneiderman-1996', 'Information visualisations as interfaces for information seeking', 'Abstract; §1'],
      ],
    },

    // Top-up (data/pipeline/topup-brief.md, 2026-11-25): AB.MS, AB.VC, AB.AF
    // AB.MS
    {
      id: 'key-performance-indicator',
      title: 'key performance indicator',
      type: 'concept',
      aliases: [{ term: 'KPI', type: 'abbreviation' }],
      definition: 'A metric that quantifies how far a critical objective is being achieved.',
      scopeNote:
        'Covers metrics chosen because an objective depends on them. A quantity tracked with no stated objective is a metric but not a KPI; the quality of data itself is measured by data quality measures (DQ.DM).',
      explanation:
        'ISO 22400-1 defines a KPI as the quantifiable level of achieving a critical objective, and notes that KPIs are derived directly from, or through an aggregation function of, measurements, data, or other KPIs. What sets a KPI apart from other metrics is the objective it is tied to: the standard says the monitoring of performance is specific to identified objectives, and that KPIs are most useful when their values show trends relative to those objectives. A KPI definition should state its name, identifier, description, scope, formula in terms of its elements, unit of measure, range, and trend (whether higher or lower is better), and its context: how often it is calculated (in real time, periodically, or on demand), its constraints, its usage, and its audience. ISO/IEC/IEEE 15939 gives the general measurement vocabulary: an indicator is a measure that evaluates attributes against defined information needs, and decision criteria are the thresholds, targets, or patterns that decide when action or further investigation is needed.',
      use: 'Start from the objective, not from the data: name the critical objective, then the one or two quantities that show progress towards it. Write each KPI down with its formula, unit, scope, direction of improvement, calculation frequency, and audience, and set the target or threshold that triggers action. Keep the set small, and check that the team that owns each KPI can act on it.',
      example:
        'A support team’s objective is to resolve customer problems quickly. Its KPI is the share of tickets resolved within 24 hours, computed daily from ticket open and close times, with higher being better and a target of 90%. When the value stays below 85% for three days, the team lead reviews staffing. The team also counts tickets closed, but that count is not a KPI, because no objective is judged by it.',
      watchOut:
        'Fact: ISO 22400-1 lists criteria for a good KPI, among them that it is aligned with higher-level KPIs, quantifiable, timely, actionable by the team responsible for it, understandable, and inexpensive to measure. Fact: it judges a KPI’s validity and correctness against a standard definition, and says that where no standard exists, validity is zero. Fact: ISO 22400 sets out its framework for manufacturing operations management; its definition of the term is general. Inference: a KPI that people are rewarded on can be moved without moving the objective, so pair it with a metric that would show gaming. Opinion: calling every reported number a KPI empties the term; if no objective is judged by it, it is a metric.',
      authority: 'standard',
      roles: [
        { role: 'data-analyst', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-product-manager', level: 'core' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['iso-22400-1-2014', 'KPI defined as the quantifiable level of achieving a critical objective, derived from measurements, data, or other KPIs; monitoring specific to identified objectives; criteria for KPIs; content and context of a KPI definition', '2.1.5; Introduction; 4.2; 4.3'],
        ['iso-iec-ieee-15939-2017', 'Indicator as a measure evaluated against information needs; decision criteria as thresholds, targets, or patterns that determine the need for action', '3.10 defines indicator generally; no critical-objective characteristic'],
        ['nist-sp-800-55v1-2024', 'Defines a key performance indicator as a metric of progress toward intended results, and treats KPIs and key risk indicators as kinds of metric', 'App. A Glossary; §2', 'defines'],
      ],
    },
    {
      id: 'derived-measure',
      title: 'derived measure',
      type: 'concept',
      aliases: [{ term: 'derived metric', type: 'synonym' }],
      definition:
        'A metric that is computed by a function from the values of two or more base measures, each of which quantifies a single attribute by a stated method.',
      scopeNote:
        'Covers quantities computed from other measured quantities, such as ratios, rates, and averages. ISO/IEC/IEEE 15939 defines the term for systems and software measurement; the definition is the same in analytics.',
      explanation:
        'ISO/IEC/IEEE 15939 separates two kinds of measure. A base measure is defined by an attribute and the method for quantifying it, and is functionally independent of other measures: a count of orders, or a sum of revenue. A derived measure is defined as a function of two or more values of base measures, such as revenue per order; the algorithm that combines them is the measurement function. Both definitions are adapted from the base and derived quantities of the International Vocabulary of Metrology. The standard then builds on them: a model combines base or derived measures with decision criteria, and an indicator is a measure derived from such a model to evaluate attributes against an information need. In analytics, most headline numbers, such as conversion rate, average order value, and margin, are derived measures, and they do not aggregate the way their base measures do.',
      use: 'Define a derived measure by naming its base measures and its function, and keep the base measures available, not only the result. To report it at another level of detail, aggregate the base measures first and apply the function last. The Kimball Group gives the same advice for ratios: store the additive components, sum them, and calculate the ratio at the end, often in the BI layer.',
      example:
        'Conversion rate is defined as orders divided by sessions. One store has 50 orders from 1,000 sessions (5%) and another has 10 orders from 100 sessions (10%). Together they have 60 orders from 1,100 sessions, a rate of about 5.5%, not the 7.5% that averaging the two rates gives.',
      watchOut:
        'Fact: ISO/IEC/IEEE 15939 notes that a base measure is functionally independent of other measures, which a derived measure by definition is not. Fact: the Kimball Group classes ratios as non-additive. Inference: a derived measure stored only as its result cannot be re-aggregated correctly; once the base measures are lost, so is the ability to recompute it at a new level. Inference: a change to the definition of a base measure silently changes every derived measure built on it, so record which base measures each one uses.',
      authority: 'standard',
      roles: [
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['transform', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['iso-iec-ieee-15939-2017', 'Base measure, derived measure, measurement function, model, and indicator defined; base and derived measures adapted from the International Vocabulary of Metrology', '3.8 derived measure; 3.3 base measure (read in iTeh free sample)', 'defines'],
        ['kimball-group-techniques', 'Ratios are non-additive: store the additive components, sum them, and calculate the ratio last, often in the BI layer', 'Additive, semi-additive, non-additive facts'],
      ],
    },
    // AB.VC
    {
      id: 'colour-map',
      title: 'colour map',
      type: 'design',
      aliases: [
        { term: 'colour scale', type: 'synonym' },
        { term: 'color map', type: 'variant' },
        { term: 'colormap', type: 'variant' },
        { term: 'color scale', type: 'variant' },
      ],
      definition:
        'A visual encoding that maps the values of a data variable to colours along a designed sequence, so that a viewer can read values or categories back from the colours.',
      scopeNote: 'Covers the mapping of data values to colour, its classes, and its design. Colour used only for decoration or branding is not a colour map.',
      explanation:
        'Zhou and Hansen define a colour map as a mapping from data values to colours that generates visual structures for the data, and Moreland calls the mapping of numbers to colours one of the most fundamental aspects of visualisation, because the viewer must perform the reverse mapping back to values. Colour maps fall into classes by the data they suit. Brewer’s widely used schemes, as Zhou and Hansen describe them, are qualitative, binary, sequential, and diverging; Crameri, Shephard, and Heron also name multi-sequential and cyclic classes. A sequential map runs from low to high values with lightness changing steadily; a diverging map has two colour components that meet at an unsaturated colour, for data with a meaningful value in the middle of the range, such as zero; a qualitative map gives unordered categories distinct colours. Good maps are perceptually uniform, so that equal steps in the data look like equal steps in colour, and perceptually ordered, so that the order can be read without the colour bar.',
      use: 'Choose the class from the data: sequential for ordered values, diverging when there is a meaningful midpoint, qualitative for categories, and cyclic for periodic values such as direction. Prefer a perceptually uniform map that stays readable in greyscale and for people with colour-vision deficiency, always show the colour bar or legend, and do not give colour the comparison that matters most when position could carry it.',
      example:
        'A heat map shows each region’s change in sales against last year, from minus 20% to plus 20%. A rainbow map makes the bright yellow band stand out and hides which changes are rises and which are falls. A diverging map, blue for falls, white at zero, and red for rises, shows at a glance which regions grew and which shrank.',
      watchOut:
        'Fact: Moreland reports Borland and Taylor’s finding that the rainbow colour map was the default in 8 of the 9 toolkits they examined, although its colours have no natural perceived order, change unevenly, and are hard to tell apart for viewers with colour-vision deficiency. Fact: Crameri, Shephard, and Heron give the estimate that 8% of men and 0.5% of women worldwide have a colour-vision deficiency, and say that maps pairing red and green of similar lightness cannot be read by a large share of readers. Fact: they compare a colour map shown without its colour bar to an axis without labels and tick marks. Fact: Zhou and Hansen report studies concluding that no single colour map is best for all data and tasks. Inference: a charting tool’s default colour map is a design choice made for you; check it against the data before publishing.',
      authority: 'established',
      roles: [
        { role: 'data-analyst', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'information-analyst', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['zhou-hansen-2016', 'Colour map defined as a mapping from data values to colours; Brewer’s qualitative, binary, sequential, and diverging schemes; order and uniformity criteria; no single best colour map', '§1 (read in OSTI accepted manuscript)', 'defines'],
        ['moreland-2009', 'The mapping of numbers to colours and the viewer’s reverse mapping; problems of the rainbow map; diverging maps with two colour components through an unsaturated midpoint', '§1 (mapping of numbers to colors; pseudocolor)', 'defines'],
        ['crameri-2020', 'Perceptual uniformity and order; classes of colour map; choosing a class from the data; colour-vision deficiency; the colour bar', 'pp. 1 to 2, 5 to 6'],
      ],
    },
    // AB.AF
    {
      id: 'structured-analytic-technique',
      title: 'structured analytic technique',
      type: 'technique',
      aliases: [{ term: 'SAT', type: 'abbreviation' }],
      definition:
        'A judgement-support method that an analyst applies in set steps to make assumptions, reasoning, and alternative explanations explicit, so that mind-sets and cognitive biases can be exposed and challenged.',
      scopeNote:
        'Covers the family of methods for structuring an analyst’s own reasoning. Drawing conclusions from data with a probability model is ST, and designing an experiment is ST.EC.',
      explanation:
        'The US Tradecraft Primer presents structured analytic techniques as ways to challenge judgements, identify mind-sets, stimulate creativity, and manage uncertainty, by making mental models explicit and exposing their key assumptions. It groups them by purpose. Diagnostic techniques make arguments, assumptions, or intelligence gaps more transparent: the key assumptions check, the quality of information check, indicators of change, and analysis of competing hypotheses. Contrarian techniques challenge current thinking: devil’s advocacy, team A and team B, high-impact and low-probability analysis, and what-if analysis. Imaginative thinking techniques develop new insights and alternative outcomes: brainstorming, outside-in thinking, red team analysis, and alternative futures. Mandel and Tetlock describe the techniques as simple judgement-support methods, first improvised by Heuer and others, that analysts apply themselves to remove bias from their judgements.',
      use: 'Pick the technique by the job: at the start of an analysis, brainstorm and check key assumptions; when several explanations fit the evidence, weigh them in a matrix; before finalising, challenge the favoured conclusion with a contrarian technique. Write the output down, so that a reviewer can see what was considered and why.',
      example:
        'A product team must explain why weekly active users fell. The analysts first check their key assumptions about tracking and seasonality, then brainstorm explanations, and then weigh a tracking change, a competitor’s launch, and a public holiday against the same evidence in a competing-hypotheses matrix. The written matrix shows the reviewer which explanations were considered and why one was preferred.',
      watchOut:
        'Fact: the Tradecraft Primer says that applying the techniques alone is no guarantee of analytic precision or accurate judgements. Fact: Mandel and Tetlock argue that the techniques spread through endorsement rather than evidence that they work, and that their loosely defined multistep processes leave many decisions to the analyst, which adds inconsistency. Fact: Dhami, Belton, and Mandel found that analysts trained in one technique, analysis of competing hypotheses, were less consistent than untrained analysts. Inference: treat a technique as a way to make reasoning reviewable, not as proof that the conclusion is right.',
      authority: 'emerging',
      roles: [
        { role: 'information-analyst', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['tradecraft-2009', 'Purposes of structured analytic techniques; diagnostic, contrarian, and imaginative thinking groups and their techniques; no guarantee of accuracy', 'Front matter; Introduction; How to use these techniques; Contents', 'defines'],
        ['mandel-tetlock-2018', 'The techniques as judgement-support methods analysts self-apply to debias judgements; spread by endorsement; loosely defined steps and inconsistency', 'Introduction, p. 1 to 2', 'defines'],
        ['dhami-2019', 'The techniques help analysts think critically and avoid cognitive bias; ACH-trained analysts less consistent than untrained ones', '§1; refers to the term without defining it'],
      ],
    },
  ],
  relations: [
    // AB.AF
    ['key-assumptions-check', 'requires', 'problem-framing', 'The check tests the working assumptions of an analysis, so the question and its framing must be stated first.'],
    ['analysis-of-competing-hypotheses', 'requires', 'cognitive-bias-analysis', 'ACH exists to counter confirmation bias, so its steps make sense only once that bias is understood.'],
    // AB.ED
    ['measure-of-location', 'kind_of', 'summary-statistic', 'A measure of location is the summary statistic that describes the centre of the data.'],
    ['measure-of-scale', 'kind_of', 'summary-statistic', 'A measure of scale is the summary statistic that describes the spread of the data.'],
    ['box-plot', 'requires', 'measure-of-location', 'A box plot draws the median, so reading it needs that measure of location.'],
    ['box-plot', 'requires', 'measure-of-scale', 'The box spans the interquartile range, a measure of scale, and its fences are multiples of it.'],
    ['box-plot', 'requires', 'outlier', 'A box plot flags points beyond its fences as possible outliers, so reading those marks needs the concept.'],
    ['histogram', 'contrasts_with', 'box-plot', 'Both show the distribution of a numeric variable: a histogram shows its full shape for one group, a box plot compares quartiles across many groups.'],
    [
      'exploratory-visualisation',
      'confused_with',
      'exploratory-data-analysis',
      'Exploratory visualisation is the graphical browsing of data; exploratory data analysis is the wider approach, which also uses summary statistics and model checks.',
    ],
    // AB.MS
    ['measure-additivity', 'requires', 'metric-analytics', 'Additivity is a property of a metric, stating along which dimensions its values may be summed.'],
    ['summarisability', 'requires', 'measure-additivity', 'Reusing subtotals is correct only for measures and functions that can be combined, which additivity describes.'],
    // AB.RB
    ['dashboard', 'kind_of', 'data-visualisation', 'A dashboard is the data visualisation that consolidates key information on one screen for monitoring.'],
    ['online-analytical-processing', 'requires', 'data-cube', 'OLAP operations act on data viewed as a cube of measures and dimensions.'],
    ['drill-down', 'part_of', 'online-analytical-processing', 'Drill-down is one of the core operations of online analytical processing.'],
    ['roll-up', 'part_of', 'online-analytical-processing', 'Roll-up is one of the core operations of online analytical processing.'],
    ['slice-and-dice', 'part_of', 'online-analytical-processing', 'Slice and dice is one of the core operations of online analytical processing.'],
    ['pivot-olap', 'part_of', 'online-analytical-processing', 'Pivot is one of the core operations of online analytical processing.'],
    ['roll-up', 'requires', 'summarisability', 'A roll-up from precomputed subtotals is correct only when the data are summarisable.'],
    // AB.VC
    ['visual-encoding', 'part_of', 'data-visualisation', 'Every data visualisation works by encoding data as visual properties that a viewer decodes.'],
    ['exploratory-visualisation', 'kind_of', 'data-visualisation', 'Exploratory visualisation is the kind of data visualisation used to browse data and find patterns.'],
    ['explanatory-visualisation', 'kind_of', 'data-visualisation', 'Explanatory visualisation is the kind of data visualisation used to present findings to an audience.'],
    [
      'explanatory-visualisation',
      'contrasts_with',
      'exploratory-visualisation',
      'A practitioner chooses between them by purpose: finding patterns for the analyst, or presenting known findings to an audience.',
    ],
    // Cross-domain links (scripts/link-batch.ts)
    ['measure-of-location', 'confused_with', 'expected-value', 'The mean of observed values is a sample summary; the expected value is a property of a probability distribution, which the mean estimates.'],
    ['measure-of-scale', 'confused_with', 'standard-error', 'The standard deviation describes the spread of the data; the standard error describes the spread of an estimate across samples.'],
    ['histogram', 'confused_with', 'probability-distribution', 'A histogram summarises observed values; a probability distribution is a model of how values arise, which a histogram can only estimate.'],
    ['analysis-of-competing-hypotheses', 'confused_with', 'statistical-hypothesis-test', 'ACH is an analyst\'s structured weighing of alternative explanations; a statistical hypothesis test assesses a claim with a probability model.'],
    ['cognitive-bias-analysis', 'confused_with', 'algorithmic-bias', 'Cognitive bias is an error in a person\'s judgement; algorithmic bias is unfairness in the outcomes of data or models for groups of people.'],
    ['metric-analytics', 'confused_with', 'data-quality-measure', 'A metric quantifies business performance for decisions; a data quality measure quantifies how well data meet one quality dimension.'],
    ['metric-analytics', 'confused_with', 'fact-table', 'A fact table stores the numeric facts of a process; a metric is the defined quantity, with its aggregation rule, computed from them.'],
    ['metric-analytics', 'related_to', 'business-glossary', 'A glossary gives the business meaning of a term; the metric gives its computed definition, per MS.VO\'s boundary.'],
    ['metric-analytics', 'related_to', 'a-b-test', 'An A/B test compares metrics whose definition and computation belong to AB.MS, per ST.EC\'s boundary.'],
    ['measure-additivity', 'related_to', 'fact-table', 'Additivity classes describe how the facts stored in a fact table may be summed.'],
    ['summarisability', 'related_to', 'dimension-table', 'Summarisability depends on the hierarchies held in dimension tables being strict and complete.'],
    ['summarisability', 'related_to', 'materialised-view', 'Reusing precomputed aggregates, as materialised views do, is correct only when the data are summarisable.'],
    ['data-cube', 'contrasts_with', 'star-schema', 'Both instantiate a dimensional model for analysis: a star schema as relational tables, a cube as a pre-aggregated multidimensional structure.'],
    ['online-analytical-processing', 'related_to', 'data-warehouse', 'Chaudhuri and Dayal describe the warehouse as the store that supports OLAP, kept separate from operational databases.'],
    ['problem-framing', 'related_to', 'design-of-experiments', 'Framing states the question and success criteria; designing an experiment to test a causal claim is ST.EC.'],
    ['exploratory-data-analysis', 'related_to', 'multiple-comparisons-problem', 'Patterns found by exploring many views must be tested with methods that allow for many comparisons.'],
    // Cross-domain links (scripts/link-batch.ts)
    ['outlier', 'confused_with', 'anomaly-detection', 'An outlier is an observation that deviates from the rest of a sample; anomaly detection (ML.PD) is a method that learns to flag such records.'],
    // Top-up (data/pipeline/topup-brief.md)
    ['key-performance-indicator', 'kind_of', 'metric-analytics', 'A KPI is a metric singled out because it shows how far a critical objective is being achieved.'],
    ['derived-measure', 'kind_of', 'metric-analytics', 'A derived measure is a metric computed by a function from other measured quantities, such as a ratio of two sums.'],
    ['derived-measure', 'requires', 'measure-additivity', 'Reporting a derived measure at another level means aggregating its base measures first, which needs their additivity.'],
    ['colour-map', 'kind_of', 'visual-encoding', 'A colour map is the visual encoding that uses colour as the visual property onto which data values are mapped.'],
    ['key-assumptions-check', 'kind_of', 'structured-analytic-technique', 'The key assumptions check is one of the diagnostic structured analytic techniques.'],
    ['analysis-of-competing-hypotheses', 'kind_of', 'structured-analytic-technique', 'Analysis of competing hypotheses is one of the diagnostic structured analytic techniques.'],
    ['structured-analytic-technique', 'requires', 'cognitive-bias-analysis', 'The techniques exist to expose and counter mind-sets and cognitive biases, so their purpose is clear only once those biases are understood.'],
  ],
};
