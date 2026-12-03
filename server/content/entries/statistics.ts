import type { DomainContent } from '../types.ts';

// ST Statistics. Wave 1: ST.PD, ST.SD, ST.EH, ST.MR, ST.EC (prompts/ENTITIES.md, 2026-11-25).
// Placement and why-lines: data/pipeline/batch/statistics.json (merged into shared/framework.ts PLACEMENTS by the lead).
// Sources: data/pipeline/batch/statistics.json (merged into server/content/sources.ts by the lead).
export const content: DomainContent = {
  domainId: 'statistics',
  entries: [
    // ST.PD Probability and distributions
    {
      id: 'probability-distribution',
      title: 'probability distribution',
      type: 'concept',
      aliases: [{ term: 'distribution (probability)', type: 'synonym' }],
      definition:
        'A mathematical function that assigns probabilities to the possible values, or to intervals of values, of a random quantity, with values that are never negative and that sum or integrate to one.',
      scopeNote:
        'Covers distributions as probability models. A histogram or frequency table of observed values is a descriptive summary (AB.ED) that can estimate a distribution but is not one. Named families such as the binomial, Poisson, and exponential are covered here; the normal distribution has its own entry.',
      explanation:
        'A distribution says how likely each outcome of a random quantity is. The NIST/SEMATECH e-Handbook gives the two forms. For a discrete quantity, a probability mass function p(x) gives the probability of each value; it is never negative and sums to one over all values. For a continuous quantity, a probability density function f(x) gives the probability of falling between two points as the area under the curve between them; it is never negative and integrates to one. Because a continuous quantity has infinitely many possible values, the probability of any single point is zero, probabilities are measured over intervals, and the height of a density can exceed one. Most statistical methods start by assuming a distribution for the data or for the errors of a model.',
      use: 'Reach for a distribution whenever a quantity varies and the variation matters: to state an assumption behind a test or a model, to simulate outcomes, or to say how likely an extreme value is. Choose a discrete form for counts and a continuous form for measurements, then check the choice against the observed data before relying on it.',
      example:
        'The number of support tickets that arrive in an hour is discrete: it can be 0, 1, 2, and so on, and each count has its own probability. The time taken to resolve a ticket is continuous: the probability that it takes exactly 30 minutes is zero, but the probability that it takes between 25 and 35 minutes is not.',
      watchOut:
        'Fact: the NIST handbook notes that a density can exceed one, because only areas under it are probabilities; reading the height of a density curve as a probability is a common error. Inference: every method that assumes a distribution inherits the error when the assumption is wrong, so a test built for one family can mislead on data from another. Opinion: plot the data against the assumed distribution before trusting any result that depends on it.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-ehandbook', 'Discrete and continuous probability functions (mass and density functions) and their properties', '§1.3.6.1 What is a Probability Distribution'],
        ['grinstead-snell-2003', 'A distribution function assigns nonnegative numbers summing to 1 to the outcomes of a random variable; density functions in the continuous case', '§1.2 Definition 1.2; §2.2', 'defines'],
        ['illowsky-dean-2023', 'Probability distribution function: a mathematical description of a discrete random variable listing outcomes and their probabilities', 'Ch. 4 Key Terms', 'defines'],
      ],
    },
    {
      id: 'normal-distribution',
      title: 'normal distribution',
      type: 'concept',
      aliases: [{ term: 'Gaussian distribution', type: 'synonym' }],
      definition:
        'A probability distribution for a continuous quantity whose density is a symmetric bell-shaped curve fully determined by two parameters, a location that is its mean and a scale that is its standard deviation.',
      scopeNote: 'One named family of probability distribution. The standard form, with location 0 and scale 1, is a section of this entry.',
      explanation:
        'The NIST/SEMATECH e-Handbook gives its density in terms of a location parameter (μ) and a scale parameter (σ), and calls the case μ = 0 and σ = 1 the standard normal distribution. The sample mean and sample standard deviation estimate the two parameters. The handbook calls it probably the most important distribution in statistics, for three reasons: the central limit theorem makes the mean of a large sample approximately normal whatever the distribution of the data; many classical tests assume normal data; and regression models commonly assume normally distributed errors. It is also mathematically tractable, which made it the default in classical methods.',
      use: 'Use it to model a quantity that is the sum of many small independent effects, to approximate the sampling distribution of a mean in a large sample, and as the assumption behind classical tests and intervals. Before relying on it for raw data, check the fit with a plot or a test of normality.',
      example:
        'The fill weight of cereal boxes from a well-run line varies a little around its target because of many small causes. Modelled as normal with a mean of 500 g and a standard deviation of 4 g, about 95% of boxes fall within roughly 8 g of the target, so a box at 485 g signals a problem.',
      watchOut:
        'Fact: the NIST handbook says the normality assumption behind classical tests should be tested before the tests are applied. Inference: much operational data, such as revenue per customer or response times, is skewed or has heavy tails, so treating it as normal understates how often extreme values occur. Fact: the central limit theorem is about means of samples, not individual values, so it does not make the raw data normal.',
      authority: 'standard',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-ehandbook', 'Density with location and scale parameters; standard normal; importance; link to the central limit theorem; normality to be tested', '§1.3.6.6.1 Normal Distribution', 'defines'],
      ],
    },
    {
      id: 'conditional-probability',
      title: 'conditional probability',
      type: 'concept',
      aliases: [],
      definition:
        'The probability of an event calculated on the condition that another event, whose own probability is not zero, has occurred, equal to the probability that both occur divided by the probability of the condition.',
      explanation:
        'Information changes probabilities. Pishro-Nik defines the probability of A given B as P(A|B) = P(A ∩ B) / P(B), for P(B) > 0. Illowsky and Dean describe it as the probability that A will occur given that B has already occurred, and Joyce gives the same ratio in the Stanford Encyclopedia of Philosophy. Conditioning restricts attention to the cases where the condition holds, and asks how often the event occurs among them. It is the building block of Bayes’ theorem, of statistical independence, and of every model that predicts an outcome from what is already known.',
      use: 'Use it whenever a question contains “given”, “among”, or “for those who”: the churn rate among customers who contacted support, the chance of fraud given a flagged transaction. Write the condition explicitly, and compute the share of the condition’s cases in which the event occurs.',
      example:
        'Of 1,000 trial users, 200 used a new feature and 50 of those converted to paid plans. The probability of converting given use of the feature is 50 / 200 = 25%, while the probability of using the feature given conversion depends on how many converters there were in total.',
      watchOut:
        'Fact: P(A|B) and P(B|A) are different quantities; in the disease-test example of Pishro-Nik, a test that is 99% sensitive gives a positive patient only about a 0.49% chance of having a disease that affects 1 in 10,000 people. Inference: swapping the two is one of the most common reasoning errors with data, especially with rare events. Inference: a conditional probability describes association among cases; it does not say that the condition causes the event.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['pishro-nik-2014', 'Definition P(A|B) = P(A ∩ B) / P(B) for P(B) > 0; disease-test example of the gap between P(D|T) and P(T|D)', '§1.4.0 Conditional Probability; §1.4.3 Bayes’ Rule', 'defines'],
        ['illowsky-dean-2023', 'P(A|B) as the probability that A occurs given that B has occurred', '§3.1 Terminology', 'defines'],
        ['joyce-2003-sep-bayes', 'Conditional probability as the ratio of the probability of the conjunction to the probability of the condition', '§1.1', 'defines'],
      ],
    },
    {
      id: 'bayes-theorem',
      title: 'Bayes’ theorem',
      type: 'concept',
      aliases: [
        { term: 'Bayes’ rule', type: 'synonym' },
        { term: 'Bayes’ formula', type: 'synonym' },
      ],
      definition:
        'A formula of probability theory that gives the probability of a hypothesis given some evidence from the probability of that evidence given the hypothesis and the unconditional probabilities of the hypothesis and of the evidence.',
      explanation:
        'Pishro-Nik states it for two events as P(B|A) = P(A|B) P(B) / P(A), with P(A) not zero. When the hypotheses B1, B2, and so on partition the possibilities, the denominator is expanded by the law of total probability, so each hypothesis’s probability is its prior weight times how well it predicts the evidence, normalised over all hypotheses. Joyce calls it a simple mathematical formula for calculating conditional probabilities. The NIST/SEMATECH e-Handbook describes it as the tool that combines prior knowledge with current data, written for densities as well as events, which makes it the basis of Bayesian inference.',
      use: 'Use it to reverse a conditional probability you know into the one you need: from a test’s error rates to the chance that a flagged case is real, or from a model’s likelihood to the probability of a hypothesis. Always include the base rate of the hypothesis; without it the reversal cannot be done.',
      example:
        'A disease affects 1 person in 10,000. A test detects 99% of cases and falsely flags 2% of healthy people. Among a million people, about 99 true positives and 19,998 false positives occur, so a positive result means only about a 0.49% chance of disease, as Pishro-Nik works out.',
      watchOut:
        'Fact: the theorem itself is not disputed. Fact: what is disputed is how to set prior probabilities when it is used for inference; the NIST handbook notes that prior information may be inaccurate and that different ways of setting it can give different results. Inference: ignoring the base rate is the usual failure, and it makes rare events look far more likely after a positive signal than they are, as in fraud and anomaly alerts.',
      authority: 'standard',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['pishro-nik-2014', 'Statement for two events and for a partition; disease-test example', '§1.4.3 Bayes’ Rule', 'defines'],
        ['joyce-2003-sep-bayes', 'A formula for calculating conditional probabilities; simple form of the theorem', 'opening; §1.2', 'defines'],
        ['nist-ehandbook', 'Bayes formula combines prior knowledge with current data; disadvantages of priors', '§8.1.10', 'defines'],
      ],
    },
    {
      id: 'expected-value',
      title: 'expected value',
      type: 'concept',
      aliases: [
        { term: 'expectation', type: 'synonym' },
        { term: 'E(X)', type: 'abbreviation' },
      ],
      definition:
        'A property of a probability distribution that gives its probability-weighted average value, which is the long-run average of a random quantity over many independent repetitions.',
      scopeNote:
        'The expected value belongs to a distribution. The arithmetic mean of observed values is a sample summary (AB.ED) that estimates it. Variance and standard deviation, which describe spread around the expected value, are sections of this entry.',
      explanation:
        'Pishro-Nik defines the expected value of a discrete random variable as the sum of each possible value times its probability, written EX, E[X], or μ, and notes that the average of many independent repetitions gets closer to it as their number grows. Illowsky and Dean call the mean of a discrete probability distribution its expected value, or long-term average. Expectation is linear: E[aX + b] = aE[X] + b, and the expected value of a sum is the sum of the expected values, for any random variables. Spread around it is measured by the variance, the probability-weighted average of squared deviations from the expected value, and its square root, the standard deviation, as Illowsky and Dean describe.',
      use: 'Use it to summarise what a random quantity yields on average: expected revenue per visitor, expected loss from a risk, expected number of failures. Use linearity to add expectations of parts without knowing how they depend on each other. Report the standard deviation alongside, since the average alone hides risk.',
      example:
        'A promotion gives a 10 euro voucher to 5% of customers and nothing to the rest. The expected cost per customer is 0.05 × 10 = 0.50 euros. No customer costs 0.50 euros; the figure is what the promotion costs per customer on average over many customers.',
      watchOut:
        'Fact: Pishro-Nik shows linearity holds for any set of random variables, dependent or not. Inference: an expected value need not be a value the quantity can take. Inference: two options with the same expected value can carry very different risk, so decisions under uncertainty need the spread or the tail as well. Inference: the long-run reading assumes many independent repetitions, which a one-off decision does not have.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['pishro-nik-2014', 'Definition as a probability-weighted sum; notation; long-run average; linearity', '§3.2.2 Expectation', 'defines'],
        ['illowsky-dean-2023', 'The mean of a discrete probability function is the expected value, the long-term average; standard deviation as the square root of the variance', '§4.2', 'defines'],
      ],
    },
    {
      id: 'central-limit-theorem',
      title: 'central limit theorem',
      type: 'concept',
      aliases: [{ term: 'CLT', type: 'abbreviation' }],
      definition:
        'A theorem of probability stating that the standardised mean of many independent random quantities with the same distribution and a finite variance has a distribution that approaches the standard normal as their number grows.',
      explanation:
        'Pishro-Nik states it for independent, identically distributed random variables with finite mean and finite non-zero variance: their standardised sum or mean converges in distribution to the standard normal, whatever the distribution of each variable. The NIST/SEMATECH e-Handbook puts it in practical terms: as the sample size becomes large, the sampling distribution of the mean becomes approximately normal, centred at the population mean. Illowsky and Dean add that the spread of that sampling distribution, the standard error of the mean, is the population standard deviation divided by the square root of the sample size. This is why confidence intervals and tests for means and proportions can use normal methods on data that are not normal.',
      use: 'Rely on it when you build an interval or test for a mean, a proportion, or a total from a large sample, such as the conversion rate of an experiment arm. Check that the observations are roughly independent and that no few extreme values dominate the total before trusting the normal approximation.',
      example:
        'Revenue per order is strongly skewed: most orders are small and a few are very large. The average of 5,000 orders drawn independently, however, varies from sample to sample in a nearly normal way, so a normal-based confidence interval for average revenue per order is reasonable.',
      watchOut:
        'Fact: Pishro-Nik gives 30 as a common threshold for a very good approximation but says the answer depends on the distribution of the variables. Fact: the theorem requires finite variance and independent, identically distributed variables. Inference: heavy tails, as with revenue, and dependence, as with repeated sessions from the same user, slow or break the convergence, so a fixed threshold such as 30 can be far too small. Fact: it concerns means and sums, not the individual values, which keep their own distribution.',
      authority: 'standard',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['pishro-nik-2014', 'Statement for i.i.d. variables with finite variance; how large n must be; importance', '§7.1.2 Central Limit Theorem', 'defines'],
        ['illowsky-dean-2023', 'Sample means tend to a normal distribution as n grows; standard error of the mean', '§7.1', 'defines'],
        ['nist-ehandbook', 'Sampling distribution of the mean becomes approximately normal, centred at the population mean', '§1.3.6.6.1 Normal Distribution', 'defines'],
      ],
    },

    // ST.SD Sampling and study design
    {
      id: 'probability-sampling',
      title: 'probability sampling',
      type: 'technique',
      aliases: [{ term: 'probability sample', type: 'variant' }],
      definition:
        'A method of selecting a sample in which every unit of the population has a known, non-zero chance of selection that can be calculated.',
      scopeNote:
        'Covers random selection of units from a population. Random assignment of units to treatments is randomisation in an experiment (ST.EC). Methods that fail its conditions, such as quota, judgemental, and convenience sampling, are non-probability sampling, covered here as the contrast. Stratified sampling is one kind and has its own entry.',
      explanation:
        'The UN handbook Designing Household Survey Samples sets three conditions: each unit has a known chance of selection, the chance is greater than zero, and it can be calculated. The chances need not be equal. The conditions must hold at every stage of selection: choosing 10 of 100 villages at random and then 1 in 5 households in each gives every household a 1 in 50 chance. The handbook says this mathematical basis is what allows scientifically grounded estimates and the inference that they represent the population, and what allows sampling errors to be estimated from the sample itself. Each unit’s weight is the inverse of its probability of selection. Simple random, systematic, stratified, and cluster sampling are common probability methods.',
      use: 'Use it when an estimate must speak for a whole population: a customer survey, an audit of records, a quality check on a large table. Start from a list that covers the population, give every unit a known chance, record the chances, and weight the results by them.',
      example:
        'To estimate how many of 2 million customer records have a valid email address, an analyst draws 2,000 records at random from the full table, giving each record the same known chance of 1 in 1,000. The share of valid addresses in the sample, with its margin of error, estimates the share in the table.',
      watchOut:
        'Fact: the UN handbook says non-probability samples can be assessed only subjectively and give biased estimates whose size and often direction are unknown. Fact: it warns that leaving out hard-to-reach groups gives them a zero chance and breaks the conditions, so the target population must then be redefined and the exclusion reported. Fact: authorities differ on equal chances: Illowsky and Dean describe random sampling as giving each member an equal chance, while the UN handbook allows unequal chances as long as they are known. Inference: a very large non-probability data set, such as web analytics, does not become representative because of its size.',
      authority: 'emerging',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'acquire'],
      reviewed: '2026-11-25',
      sources: [
        ['un-f98-2008', 'Probability sampling: known, non-zero, calculable chance; stages; why it matters; non-probability methods; weights', 'Table 3.1 glossary', 'defines'],
        ['illowsky-dean-2023', 'Random sampling with an equal chance for each member; simple random, stratified, cluster, and systematic samples', '§1.2 Data, Sampling, and Variation in Data and Sampling'],
        ['hade-lemeshow-2011', 'In probability samples, each member of the population has a known nonzero probability of (selection); opening clause read only', 'Entry: Probability Sample, opening', 'defines'],
      ],
    },
    {
      id: 'stratified-sampling',
      title: 'stratified sampling',
      type: 'technique',
      aliases: [{ term: 'stratified random sampling', type: 'synonym' }],
      definition:
        'A probability sampling method that divides the population into subgroups, called strata, that are internally similar, and selects units independently from each of them.',
      scopeNote:
        'One kind of probability sampling: covers stratification of a sample before selection. Stratifying on a variable to adjust for confounding (ST.EC) and stratified splits of data for model validation (ML.EV) are different uses of the word.',
      explanation:
        'The UN handbook describes it as organising the frame into subgroups that are internally homogeneous and externally heterogeneous, using information known for the whole population, then selecting independently within each. The sample size in each stratum is then set by the designer rather than left to chance: with strata of 60% rural and 40% urban households, a sample of 5,000 gives exactly 3,000 rural and 2,000 urban households. This removes the risk of an unlucky sample that over- or under-represents an important group, and usually makes estimates more precise. Allocation can be proportionate, as Illowsky and Dean describe, or disproportionate, for example to give small groups enough cases for their own estimates.',
      use: 'Use it when the population has groups that differ on what you measure, or groups that need their own estimates: regions, customer tiers, product lines. Define strata from data known for every unit, choose an allocation, sample within each, and weight the results if the allocation is not proportionate.',
      example:
        'A bank checks loan files for documentation errors. Small, medium, and large loans are processed differently, so it samples 200 files from each size band instead of 600 at random overall, and weights each band by its share of all files when estimating the overall error rate.',
      watchOut:
        'Fact: the UN handbook notes that proper representation does not require proportionate allocation, and that both proportionate and disproportionate designs are legitimate. Inference: with disproportionate allocation, an unweighted overall estimate over-represents the oversampled strata. Fact: Pearl uses stratifying on a set of variables to remove confounding bias, which is adjustment in analysis, not sample selection, so qualify the word.',
      authority: 'emerging',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'acquire'],
      reviewed: '2026-11-25',
      sources: [
        ['un-f98-2008', 'Stratified sampling as internally homogeneous subgroups; independent selection; controlled stratum sizes; allocation', 'Table 3.1; §3.4', 'defines'],
        ['illowsky-dean-2023', 'Divide the population into strata and take a proportionate number from each', '§1.2', 'defines'],
        ['pearl-2009-overview', 'Stratifying on an admissible set removes confounding bias (the analysis sense)', '§3.3.1'],
      ],
    },
    {
      id: 'sampling-error',
      title: 'sampling error',
      type: 'concept',
      aliases: [],
      definition: 'The random error in an estimate that arises because it is computed from a sample rather than from the whole population.',
      scopeNote:
        'Sampling error is the error itself; the standard error is its usual measure for one statistic (ST.EH). Errors from design and fieldwork, such as an incomplete list, nonresponse, or wrong answers, are non-sampling errors, covered here as the contrast.',
      explanation:
        'Any sample differs from its population by chance, so an estimate from it differs from the true value. The UN handbook defines sampling error as the random error in a survey estimate due to surveying a sample rather than the entire population, and says its size depends on how much the variable varies, the sample size, and the sample design. Illowsky and Dean put it simply: the process of sampling causes sampling errors, and as a rule the larger the sample, the smaller the sampling error. Non-sampling error, by contrast, comes from factors not related to the sampling process; the UN handbook defines it as bias from errors in design and implementation.',
      use: 'Quantify sampling error whenever you report an estimate from a sample, so readers know how far it could be from the true value. Reduce it with a larger sample or a better design, such as stratification. Treat non-sampling error separately: it needs better lists, follow-up of nonresponse, and clearer questions, not more cases.',
      example:
        'Two random samples of 1,000 customers each give satisfaction rates of 71% and 74%. The difference between them is sampling error: neither sample is wrong, and the true rate is probably near both.',
      watchOut:
        'Fact: the UN handbook glossary treats sampling error and standard error as one entry, defining it also as the square root of the sampling variance; here they are separated, since one is an error and the other its measure. Inference: enlarging a sample shrinks sampling error but not non-sampling error, so a huge biased sample can be precisely wrong. Inference: a margin of error reported with a survey covers sampling error only.',
      authority: 'established',
      status: 'draft',
      history: 'held: withdrawal proposed, maintainer decision',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['un-f98-2008', 'Sampling error (standard error) as random error from surveying a sample; non-sampling error; factors in its size; estimable under probability sampling', 'Table 3.1; §3.1, §3.2.1'],
        ['illowsky-dean-2023', 'Sampling causes sampling errors; larger samples give smaller sampling error; nonsampling errors', 'Ch. 1 Key Terms: Sampling Error', 'defines'],
      ],
    },
    {
      id: 'sample-size-determination',
      title: 'sample size determination',
      type: 'technique',
      aliases: [{ term: 'sample size calculation', type: 'synonym' }],
      definition:
        'A planning procedure that calculates how many units a study must observe to estimate a quantity within a stated error, or to detect a stated difference with stated risks of false and missed detection.',
      scopeNote:
        'Power analysis, which derives the sample size from the power a test must reach, is a method covered here. Statistical power itself is a property of a test and has its own entry (ST.EH).',
      explanation:
        'The NIST/SEMATECH e-Handbook says the computation depends on things that must be assumed in advance, and has no correct answer without them. For a test of a mean, the inputs are the significance level α (the risk of rejecting a true hypothesis), β (the risk of missing a stated true difference), the population standard deviation, and the difference to detect, usually stated in standard deviations. For estimation, the input is the error δ that must not be exceeded with a stated probability. When the standard deviation is unknown, the t distribution is used and the calculation iterates. In surveys, the UN handbook adds the precision wanted, the groups that need their own estimates, the clustering effect, the expected nonresponse, and the budget.',
      use: 'Do it before collecting data, for every experiment or survey whose result will drive a decision. Agree the smallest difference worth detecting, the acceptable risks, and a variance estimate from past data, then compute the size, and add an allowance for nonresponse or drop-out.',
      example:
        'The NIST handbook computes a one-sided test with α = 0.05 and β = 0.10 that must detect a shift of one standard deviation: about 9 observations when the standard deviation is known, and about 11 when it must be estimated from the sample.',
      watchOut:
        'Fact: the NIST method needs the standard deviation in advance, and the handbook suggests the best estimate from a previous experiment. Fact: the UN handbook increases the size by the expected nonresponse rate and counts the clustering effect, which raises the size a clustered design needs. Inference: a size computed for an overall estimate is usually too small for estimates about subgroups. Inference: halving the difference to detect roughly quadruples the size needed, since size scales with the inverse square of the difference in these formulas.',
      authority: 'standard',
      status: 'draft',
      history: 'held: withdrawal proposed, maintainer decision',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-ehandbook', 'Sample size depends on α, β, and the standard deviation, assumed in advance; known and unknown σ; worked example', '§7.2.2.2 Sample sizes required'],
        ['un-f98-2008', 'Factors in survey sample size; adjustment for anticipated nonresponse', '§3.3'],
      ],
    },
    {
      id: 'missing-data-mechanism',
      title: 'missing-data mechanism',
      type: 'concept',
      aliases: [
        { term: 'response mechanism', type: 'synonym' },
        { term: 'missingness mechanism', type: 'synonym' },
      ],
      definition:
        'The process that governs the probability that each value in a data set is missing, classified by whether that probability depends on nothing in the data, only on observed values, or on values that were not observed.',
      scopeNote:
        'Covers why values are missing and what that means for analysis. How a missing value is recorded, as a null or as a disguised value, is DQ.DM. Filling in missing values is imputation, which has its own entry. Missing completely at random (MCAR), missing at random (MAR), and missing not at random (MNAR) are sections of this entry.',
      explanation:
        'Van Buuren calls the process that governs the probabilities of being missing the missing data mechanism, or response mechanism, and uses three classes, illustrated with a weighing scale. Missing completely at random (MCAR): the causes are unrelated to the data, as when the scale’s batteries run out. Missing at random (MAR): the probability of being missing is the same only within groups defined by observed data, as when the scale fails more on soft surfaces and the surface is recorded. Missing not at random (MNAR, also NMAR): the probability varies for reasons unknown to us, as when the scale wears out over time. Gelman and Hill use four classes, splitting the last into missingness that depends on unobserved predictors and missingness that depends on the missing value itself, such as people with high earnings declining to state them.',
      use: 'Before analysing incomplete data, ask why values are missing and which class is plausible, using what you know about how the data were collected. Record the variables that predict missingness, since including them in the analysis or the imputation model makes the MAR assumption more reasonable.',
      example:
        'A survey asks for income. Nonresponse is higher in some age groups, which are recorded, so within each age group it may be MAR. If people with the highest incomes are the least likely to answer regardless of age, the data are MNAR, and averages of the answers understate income.',
      watchOut:
        'Fact: van Buuren notes that most simple fixes work only under MCAR, which is often unrealistic, and can give biased estimates otherwise; modern methods generally start from MAR. Fact: Gelman and Hill say we generally cannot be sure from the data whether values are MAR or depend on unobserved information, because the lurking variables are unobserved; the choice is an assumption. Fact: authorities count the classes differently, three for van Buuren and four for Gelman and Hill. Inference: deleting incomplete records is safe only when MCAR is credible.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['vanbuuren-fimd-2018', 'Missing data mechanism or response mechanism; MCAR, MAR, MNAR (NMAR) with examples; simple fixes need MCAR', '§1.2', 'defines'],
        ['gelman-hill-2007', 'Four missingness mechanisms; impossibility of proving MAR', 'ch. 25, §25.1'],
        ['enders-2022', 'Defines a missing data mechanism as describing the possible relationships between the data and the propensity for missing values, and Rubin\'s three mechanisms as processes in which the probability of missing values relates to nothing, to observed data only, or to unseen values', '§1.2; §1.3', 'defines'],
      ],
    },
    {
      id: 'imputation',
      title: 'imputation',
      type: 'technique',
      aliases: [{ term: 'missing-data imputation', type: 'synonym' }],
      definition:
        'A method for handling missing data that replaces each missing value with a substitute derived from the observed data, so that analysis can use every record.',
      scopeNote:
        'Covers filling in values for analysis. Why values are missing is the missing-data mechanism, which decides whether a method gives valid results. Correcting wrong values at their source is cleansing (DQ.CR). Multiple imputation is a section of this entry.',
      explanation:
        'Gelman and Hill describe imputation as filling in missing values rather than discarding variables or records, which keeps the full sample. Simple methods replace each missing value with the mean of the observed values, a value from a regression on other variables, or a value set by a logical rule. Random imputation adds noise drawn from a model, so the imputed values vary as real ones would. Multiple imputation goes further: van Buuren describes it as creating several completed data sets, analysing each with standard methods, and pooling the results by fixed rules into one estimate and standard error. The spread across the completed data sets expresses the uncertainty about what to impute, which a single filled-in value hides.',
      use: 'Impute when deleting incomplete records would lose too much data or bias the result. Choose a method that matches the plausible mechanism, include the variables that predict missingness in the imputation model, flag imputed values, and use multiple imputation when the uncertainty of the estimates matters.',
      example:
        'In a customer survey, 15% of respondents skipped the income question. Instead of dropping them, an analyst creates five completed data sets, each with income predicted from age, region, and spending plus random noise, fits the same model to each, and pools the five results.',
      watchOut:
        'Fact: both van Buuren and Gelman and Hill warn that mean imputation understates the variance and distorts the relations between variables, pulling correlations toward zero; van Buuren adds that regression imputation artificially strengthens them. Fact: Gelman and Hill note that any single imputation makes standard errors too small, because it treats guessed values as known. Inference: imputed values are estimates, not observations, so they should never flow back into source systems as if they were real.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-11-25',
      sources: [
        ['gelman-hill-2007', 'Imputation keeps the full sample; mean imputation distorts; single imputation understates standard errors; random and multiple imputation', 'ch. 25, §25.3, §25.4, §25.7', 'defines'],
        ['vanbuuren-fimd-2018', 'Multiple imputation creates m completed data sets, analysed and pooled; ad hoc methods and their biases', '§1.4', 'defines'],
      ],
    },

    // ST.EH Estimation and hypothesis testing
    {
      id: 'statistical-hypothesis-test',
      title: 'statistical hypothesis test',
      type: 'technique',
      aliases: [
        { term: 'hypothesis test', type: 'synonym' },
        { term: 'significance test', type: 'synonym' },
        { term: 'statistical test', type: 'synonym' },
      ],
      definition:
        'A statistical procedure that decides whether data give enough evidence to reject a stated conjecture about a population in favour of an alternative, while keeping the risk of rejecting a true conjecture small.',
      explanation:
        'The NIST/SEMATECH e-Handbook describes a statistical test as a mechanism for making quantitative decisions about a process. It needs a pair of hypotheses: the conjecture, called the null hypothesis, and the alternative, which may be what we believe to be true. A test statistic is computed from the data and compared with critical values that mark the region where it is unlikely to lie if the null hypothesis holds; if it falls there, the null hypothesis is rejected. The procedure is built so that the risk of rejecting a true null hypothesis, α, the significance level, is small. The other risk, β, of failing to reject a false null hypothesis, is the error of the second kind. Illowsky and Dean call the two errors Type I and Type II.',
      use: 'Use a test when a decision depends on whether an observed difference or pattern is larger than chance would produce: whether a new process changed defect rates, or whether an experiment’s variants differ. State the hypotheses and the significance level before looking at the data, pick a test whose assumptions the data meet, and report the effect size with the decision.',
      example:
        'A warehouse changes its picking route and wants to know whether the mean time per order fell from 6.0 minutes. The null hypothesis is that the mean is still 6.0. A sample of 50 orders gives a test statistic beyond the critical value at α = 0.05, so the team rejects the null hypothesis and concludes the time fell.',
      watchOut:
        'Fact: the NIST handbook frames not rejecting as a decision to continue acting as if the null hypothesis were true, not as proof that it is. Inference: a non-significant result from a small sample says little, since the test may have had little power. Inference: a significant result says the difference is unlikely to be chance alone, not that it is large or important. Fact: running many tests inflates the chance of false rejections (multiple comparisons problem).',
      authority: 'standard',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-ehandbook', 'A statistical test as a mechanism for quantitative decisions; null and alternative hypotheses; test statistic; α and β risks', '§7.1.3 What are statistical tests?; §7.1.3.1', 'defines'],
        ['illowsky-dean-2023', 'Type I and Type II errors', '§9.2 Outcomes and the Type I and Type II Errors'],
      ],
    },
    {
      id: 'p-value',
      title: 'p-value',
      type: 'concept',
      aliases: [],
      definition:
        'A probability, calculated on the assumption that the null hypothesis is true, of obtaining a test statistic at least as extreme as the one actually observed.',
      scopeNote:
        'A p-value is calculated from the data; the significance level is a threshold fixed before the test, and comparing the two gives the decision. Both have their own entries.',
      explanation:
        'The NIST/SEMATECH e-Handbook defines it as the probability of the test statistic being at least as extreme as the one observed, given that the null hypothesis is true, and says a small p-value indicates that the null hypothesis is false. It measures how surprising the data would be if nothing but chance were at work. It complements the critical-value form of a test, in which the null hypothesis is rejected when the test statistic falls in the region beyond the critical values.',
      use: 'Report the p-value of each pre-planned test together with the effect estimate and its confidence interval. Compare it with the significance level fixed in advance, and read it as the strength of evidence against the null hypothesis, not as the probability that the hypothesis is true.',
      example:
        'In an experiment comparing two checkout pages, the new page converts 5.4% of users and the old one 5.0%. The p-value of 0.03 means that, if the two variants truly converted equally, a difference at least this large would appear in about 3% of repeated experiments of this size.',
      watchOut:
        'Fact: the p-value is calculated assuming the null hypothesis is true, so it is not the probability that the null hypothesis is true; that would need a prior probability and Bayes’ theorem. Inference: a p-value says nothing about the size or importance of an effect, and a tiny, useless difference reaches a small p-value in a large enough sample. Fact: Johari, Pekelis, and Walsh show that p-values become unreliable when an experiment is monitored continuously and stopped once the p-value looks good. Inference: computing many p-values and reporting the smallest is a form of the multiple comparisons problem.',
      authority: 'standard',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-ehandbook', 'Definition of the p-value; critical values and regions', '§7.1.3.1 Critical values and p values', 'defines'],
        ['johari-2015', 'Standard p-values become unreliable under continuous monitoring of A/B tests', 'abstract'],
      ],
    },
    {
      id: 'significance-level',
      title: 'significance level',
      type: 'concept',
      aliases: [
        { term: 'alpha risk', type: 'synonym' },
        { term: 'type I error rate', type: 'synonym' },
      ],
      definition:
        'The probability, fixed before a test is run, of rejecting the null hypothesis when it is in fact true, used as the threshold below which a result is declared statistically significant.',
      scopeNote:
        'The significance level is fixed in advance; the p-value is calculated from the data. A result is statistically significant when its p-value falls below the significance level.',
      explanation:
        'The NIST/SEMATECH e-Handbook builds every test so that the risk of rejecting a true null hypothesis is small, and calls that risk, α, the significance level of the test. A level of α = 0.05 means the null hypothesis is rejected 5% of the time when it is in fact true. Illowsky and Dean define α as the probability of a Type I error, and β as the probability of a Type II error.',
      use: 'Choose the level before collecting data, in proportion to the cost of a false alarm: stricter for decisions that are costly to reverse, looser for cheap exploratory checks. Use the same level to size the study, and keep it fixed once the data arrive.',
      example:
        'A team running 40 independent A/B tests a year at α = 0.05 should expect about two of them to show a significant difference even if no variant changes anything, since 40 × 0.05 = 2.',
      watchOut:
        'Fact: the NIST handbook calls the choice of α somewhat arbitrary, with 0.1, 0.05, and 0.01 common in practice. Inference: 0.05 is a convention, not a law, and a result just below it is not meaningfully stronger than one just above it. Inference: the level bounds the error of one test; across many tests the chance of at least one false positive grows (multiple comparisons problem). Inference: at a fixed sample size, lowering α raises β, the risk of missing a real effect.',
      authority: 'standard',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-ehandbook', 'The risk α of rejecting a true null hypothesis is the significance level; α = 0.05 meaning; choice somewhat arbitrary', '§7.1.3; §7.1.3.1', 'defines'],
        ['illowsky-dean-2023', 'α as the probability of a Type I error', '§9.2', 'defines'],
      ],
    },
    {
      id: 'confidence-interval',
      title: 'confidence interval',
      type: 'concept',
      aliases: [{ term: 'CI (statistics)', type: 'abbreviation' }],
      definition:
        'A range of values computed from sample data by a procedure that, over repeated samples, would contain the true value of a population parameter in a stated proportion of cases, the confidence level.',
      explanation:
        'The NIST/SEMATECH e-Handbook describes a confidence interval as a range of values likely to contain the population parameter of interest, constructed at a confidence level such as 95% chosen by the user. Its meaning is about the procedure: if the same population were sampled many times and an interval made each time, about 95% of the intervals would bracket the true parameter. A two-sided interval bounds the parameter from above and below; a one-sided interval bounds it from one side only, just as tests can be one- or two-sided. NIST describes a 1 − α confidence level as the inverse of a significance level α.',
      use: 'Report an interval with every estimate that informs a decision: a conversion rate, an average delivery time, the effect of a change. Its width shows how precise the estimate is; if the whole interval lies within what would not change the decision, more data are not needed.',
      example:
        'A sample of orders gives an average delivery time of 2.8 days with a 95% confidence interval of 2.6 to 3.0 days. The promise of delivery within 3 days is supported for the average order, but the interval says nothing about how many single orders take longer.',
      watchOut:
        'Fact: in the classical approach the parameter is fixed, so, as the NIST handbook notes, one cannot strictly make probability statements about it; the 95% describes the procedure, not a single computed interval. Fact: NIST contrasts this with Bayesian credibility intervals, which are probability statements about the parameter. Inference: an interval for a mean does not cover individual new observations, which need a wider prediction interval. Inference: its width rests on the standard error, so it is too narrow when observations are not independent.',
      authority: 'standard',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-ehandbook', 'Definition; confidence level as long-run coverage; one- and two-sided intervals; link to significance level; no probability statements about a fixed parameter in the classical approach; Bayesian credibility intervals', '§7.1.4 What are confidence intervals?; §8.1.10', 'defines'],
      ],
    },
    {
      id: 'standard-error',
      title: 'standard error',
      type: 'concept',
      aliases: [{ term: 'SE', type: 'abbreviation' }],
      definition:
        'The standard deviation of the sampling distribution of an estimate, which measures how much the estimate would vary from one sample to another.',
      scopeNote:
        'The standard error measures the sampling error of one statistic; sampling error is the error itself (ST.SD). The standard deviation of the data describes how much units differ from each other, not how uncertain an estimate is.',
      explanation:
        'If the same study were repeated many times, each estimate would differ a little. The standard error is the spread of those estimates. Illowsky and Dean define the standard error of the mean as the standard deviation of the sample means, equal to the population standard deviation divided by the square root of the sample size, so quadrupling the sample halves it. The UN handbook defines it as the square root of the sampling variance, and the relative standard error as the standard error divided by the estimate. Standard errors can be estimated from the sample when probability sampling is used, and they are what confidence intervals and tests are built from.',
      use: 'Report a standard error, or an interval built from it, with every estimate from a sample. Compute it in a way that matches the design: clustered samples, repeated measures of the same unit, and weighted data all need methods that account for them.',
      example:
        'The time to resolve support tickets has a standard deviation of 40 minutes. The mean of a random sample of 100 tickets has a standard error of 40 / √100 = 4 minutes, so the sample mean is usually within about 8 minutes of the true mean.',
      watchOut:
        'Fact: the UN handbook glossary uses standard error and sampling error as one term; here they are kept apart, since one is the error and the other its measure. Fact: the UN handbook’s design effect, the ratio of the variance under a complex design to that under a simple random sample of the same size, shows that clustered designs inflate the variance. Inference: the simple formula σ / √n understates the standard error when observations are clustered, such as several sessions per user. Inference: reporting the standard deviation where the standard error is meant, or the reverse, misstates precision by a factor of √n.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['illowsky-dean-2023', 'Standard error of the mean as the standard deviation of the sample means, σ / √n', '§7.1', 'defines'],
        ['un-f98-2008', 'Standard error as the square root of sampling variance; relative standard error; design effect; standard errors under probability sampling', 'Table 3.1; §3.2.2'],
        ['dunn-2021', 'A standard error is the standard deviation of the sampling distribution of a statistic', '§18.4, Definition 18.3', 'defines'],
      ],
    },
    {
      id: 'statistical-power',
      title: 'statistical power',
      type: 'concept',
      aliases: [{ term: 'power of a test', type: 'synonym' }],
      definition:
        'The probability that a test rejects the null hypothesis when a specified alternative is true, equal to one minus the probability of failing to detect that alternative.',
      scopeNote:
        'Power is a property of a test for a given effect, sample size, and significance level. Choosing a sample size so that a test reaches a target power is sample size determination (ST.SD).',
      explanation:
        'Illowsky and Dean define β as the probability of not rejecting the null hypothesis when it is false, and the power of the test as 1 − β, the probability of that correct decision; ideally it is close to one, and a larger sample increases it. The NIST/SEMATECH e-Handbook defines β at a particular value of the alternative, which shows that power is always power to detect a stated effect. The OSAC Lexicon published by NIST, quoting an ASB standard, gives the same definition. The NIST sample size calculation ties together α, β, the standard deviation, and the difference to detect, so for a fixed test, power depends on all of them.',
      use: 'Compute power when planning an experiment or study, for the smallest effect that would change a decision, and size the study to reach a target such as 80% or 90%. After a non-significant result, ask whether the study had the power to detect an effect that matters before concluding that there is none.',
      example:
        'An A/B test is planned to detect a lift in conversion from 5.0% to 5.5%. With 2,000 users per variant its power is low, so a real lift of that size would usually be missed; the team enlarges the test until the power for that lift reaches 80%.',
      watchOut:
        'Fact: β, and so power, is defined at a particular value of the alternative (NIST). Inference: a statement such as “the test has 80% power” is incomplete without the effect size it refers to. Inference: a non-significant result from a low-power study is weak evidence of no effect. Inference: power computed after the fact from the observed effect adds nothing beyond the p-value.',
      authority: 'standard',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['illowsky-dean-2023', 'β and the power of the test, 1 − β; larger samples increase power', '§9.2', 'defines'],
        ['nist-osac-lexicon', 'Statistical power as the probability that a test leads to rejection of the null hypothesis (quoting ASB Standard 216)', 'term “statistical power”', 'defines'],
        ['nist-ehandbook', 'β as the risk of accepting a false null hypothesis when a particular alternative is true', '§7.2.2.2'],
      ],
    },
    {
      id: 'multiple-comparisons-problem',
      title: 'multiple comparisons problem',
      type: 'concept',
      aliases: [{ term: 'multiple testing problem', type: 'synonym' }],
      definition:
        'A problem of statistical inference in which carrying out many tests or intervals together, each at the level meant for a single comparison, makes the overall chance of at least one false finding larger than that level.',
      explanation:
        'The NIST/SEMATECH e-Handbook explains that doing pairwise comparisons over and over for all possible pairs does not work, because the overall significance level is no longer the one specified for a single comparison, and the overall confidence level of several intervals changes too. Multiple comparison procedures examine several comparisons at once while keeping the overall level: Tukey’s method for all pairwise differences of means, Scheffé’s method for all contrasts, and the Bonferroni method for a pre-selected group of contrasts, with simultaneous confidence intervals. With 20 independent tests at α = 0.05 and no real effects, the chance of at least one significant result is 1 − 0.95²⁰, about 64%.',
      use: 'Expect it whenever one analysis produces many tests: many metrics in one experiment, many segments, many variants, or repeated looks at accumulating data. Decide in advance which comparisons matter, and apply a multiple comparison procedure or a stricter level to the rest.',
      example:
        'An experiment report shows 30 metrics for one treatment, and 2 of them are significant at 0.05. With no real effect at all, about 1.5 significant metrics would be expected by chance, so the two results are weak evidence unless they were the metrics chosen in advance.',
      watchOut:
        'Fact: the NIST handbook advises that the number of contrasts should not exceed the degrees of freedom between treatments and that orthogonal contrasts be chosen. Fact: Johari, Pekelis, and Walsh show that monitoring an A/B test continuously and stopping when it looks significant makes standard inferences unreliable, which is the same problem spread over time. Inference: corrections that keep the overall error rate low also lower the power of each test. Inference: reporting only the comparisons that came out significant hides the problem rather than solving it.',
      authority: 'emerging',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-ehandbook', 'Repeated pairwise comparisons change the overall significance and confidence levels; Tukey, Scheffé, Bonferroni', '§7.4.7 How can we make multiple comparisons?'],
        ['johari-2015', 'Continuous monitoring of A/B tests makes standard p-values and intervals unreliable', 'abstract'],
        ['abdi-2007-bonferroni', 'The more tests performed on a set of data, the more likely a Type I error; this problem is called the inflation of the alpha level', '§1 Overview', 'defines'],
        ['rosenblatt-2013-mt', 'Naively performing many hypothesis tests will probably yield many false findings; error rates such as FWER and FDR', '§2 Introduction', 'defines'],
      ],
    },
    {
      id: 'bayesian-inference',
      title: 'Bayesian inference',
      type: 'technique',
      aliases: [
        { term: 'Bayesian analysis', type: 'synonym' },
        { term: 'Bayesian statistics', type: 'synonym' },
      ],
      definition:
        'A method of statistical inference that treats unknown parameters as random quantities and combines a prior distribution expressing existing knowledge with observed data, through Bayes’ theorem, into a posterior distribution.',
      scopeNote:
        'The prior distribution, the posterior distribution, and the credible interval are sections of this entry. Classical (frequentist) inference, which treats parameters as fixed, is the contrast.',
      explanation:
        'The NIST/SEMATECH e-Handbook sets it against the classical approach, which treats population parameters as fixed but unknown constants, so that no probability statement can be made about them. Bayesian analysis treats the parameters as random. Old information, or subjective judgement, sets a prior distribution, which expresses the starting assessment of how likely each value is. The current data then revise it, through Bayes’ formula, into a posterior distribution, from which estimates and credibility intervals are calculated; these intervals are legitimate probability statements about the unknown parameters.',
      use: 'Use it when prior information is real and worth using, such as earlier experiments or engineering knowledge, when you need a direct probability that a parameter lies in a range, or when data are sparse. State the prior, justify it, and show how much the conclusions change under other reasonable priors.',
      example:
        'A team has run many pricing tests whose lifts clustered between 0% and 2%. It uses that history as a prior for a new test, so a noisy early result of +15% from a few hundred users is pulled toward the plausible range instead of being reported at face value.',
      watchOut:
        'Fact: the NIST handbook lists the disadvantages: prior information may be inaccurate and mislead, the way it is put in may be wrong, users may not accept it, there is no single correct way to set it, different approaches give different results, and results are not objective on their own. Fact: it lists as an advantage that encouraging prior information can reduce the new testing needed. Inference: with a lot of data the prior matters less, and with little data it can dominate, so the prior deserves as much scrutiny as the model.',
      authority: 'standard',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-ehandbook', 'Parameters as random; prior from old information or judgement; posterior via Bayes formula; credibility intervals; advantages and disadvantages', '§8.1.10 How can Bayesian methodology be used for reliability evaluation?', 'defines'],
      ],
    },

    // ST.MR Modelling relationships and time
    {
      id: 'regression-analysis',
      title: 'regression analysis',
      type: 'technique',
      aliases: [
        { term: 'regression (statistics)', type: 'synonym' },
        { term: 'process modelling', type: 'synonym' },
      ],
      definition:
        'A statistical modelling technique that describes how a response variable depends on one or more explanatory variables, by splitting its variation into a deterministic function of those variables and a random component that follows a probability distribution.',
      scopeNote:
        'Covers regression as a probability model whose parameters are estimated and interpreted. Regression as a supervised learning task judged on held-out error is ML.LP. Reading a fitted coefficient as the effect of an intervention needs causal assumptions (causal effect, ST.EC). Linear regression has its own entry.',
      explanation:
        'The NIST/SEMATECH e-Handbook calls it process modelling: the concise description of the total variation in one quantity by partitioning it into a deterministic component, a mathematical function of other quantities, and a random component that follows a probability distribution. The quantity described is the response variable, also called the dependent variable. The quantities that explain it are the predictor variables, also called explanatory or independent variables, predictors, or regressors. The function, sometimes called the regression function or regression equation, contains parameters estimated from the data. The random errors are the differences between the data and the function, with a mean of zero.',
      use: 'Use it to estimate how much an outcome changes with each explanatory variable, to predict the outcome with a measure of uncertainty, or to adjust a comparison for other variables. Choose the form of the function from knowledge of the process, fit it, then check the residuals before trusting the estimates.',
      example:
        'An energy company models a building’s daily gas use as a function of outdoor temperature. The fitted function shows that use rises by about 12 units for each degree colder, and the random component describes how much single days scatter around that line.',
      watchOut:
        'Fact: the NIST handbook notes that there are no completely standardised names for the parts of a model. Fact: Pearl classes regression as an associational concept: it is defined from the joint distribution of observed variables and says nothing on its own about what would happen under an intervention. Inference: a coefficient from observational data is an adjusted association, and reads as a causal effect only when confounding is ruled out. Inference: independent variable here is unrelated to statistical independence.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-ehandbook', 'Process modelling as deterministic plus random components; response and predictor variables; regression function; random errors', '§4.1.1 What is process modeling?; §4.1.2 What terminology do statisticians use to describe process models?'],
        ['pearl-2009-overview', 'Regression as an associational concept, distinct from causal concepts', '§2.2'],
        ['dodge-2008-concise', 'Regression analysis as a technique to study and measure the relation between two or more variables, seeking an estimate of a mathematical relation', 'Entry: Regression Analysis', 'defines'],
        ['quadrianto-2017-regression', 'Regression as inferring a function giving the mean of a response variable conditioned on one or more input variables', 'Entry: Regression, Definition', 'defines'],
      ],
    },
    {
      id: 'linear-regression',
      title: 'linear regression',
      type: 'technique',
      aliases: [{ term: 'linear least squares regression', type: 'synonym' }],
      scopeNote: 'One method of regression analysis. Models that are not linear in their parameters, and generalised linear models, are other kinds.',
      definition:
        'A regression analysis method whose model is linear in its unknown parameters, with the parameters estimated by minimising the sum of squared deviations between the data and the model.',
      explanation:
        'The NIST/SEMATECH e-Handbook defines the model as one in which each explanatory variable in the function is multiplied by an unknown parameter. Linear refers to the parameters, not the shape: a quadratic curve or a model in the logarithm of a variable is still linear in its parameters. The parameters are estimated by least squares. NIST calls it the primary tool for process modelling: it uses data efficiently, gives good results with fairly small data sets, gives estimates that are optimal within a broad class, and has a theory that supports easily interpreted intervals for predictions, calibrations, and optimisations.',
      use: 'Use it as the first model when a response depends roughly additively on a few explanatory variables, and wherever interpretable coefficients and intervals matter. Add transformed terms, such as squares or logarithms, for curved relationships, and inspect residuals and unusual points before reporting.',
      example:
        'A retailer fits weekly sales of a product as a constant plus a parameter times its price plus a parameter times its advertising spend. The fitted price parameter says how much weekly sales change, on average, for each euro of price, holding advertising fixed.',
      watchOut:
        'Fact: the NIST handbook lists its disadvantages: the shapes linear models can take over long ranges are limited, they may extrapolate poorly outside the range of the data, and least squares is very sensitive to unusual data points, one or two of which can seriously skew the results. Inference: holding other variables fixed is a statement about the model, not about what happens if one variable is changed in the real process.',
      authority: 'standard',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-ehandbook', 'Linear in the parameters; least squares estimation; advantages and disadvantages', '§4.1.4.1 Linear Least Squares Regression', 'defines'],
      ],
    },
    {
      id: 'time-series',
      title: 'time series',
      type: 'concept',
      aliases: [{ term: 'time-series data', type: 'synonym' }],
      definition: 'An ordered sequence of values of a variable observed at equally spaced intervals of time.',
      scopeNote:
        'Covers the statistical object and its analysis. A database built to store time-stamped data is a system category (AS.DT). Stationarity and seasonality, properties of a series, have their own entries.',
      explanation:
        'The NIST/SEMATECH e-Handbook gives the definition and two uses of time series models: to understand the forces and structure that produced the data, and to fit a model for forecasting, monitoring, or control. Applications include economic and sales forecasting and process and quality control. Methods include averaging and exponential smoothing, Box-Jenkins ARIMA models, and Holt-Winters exponential smoothing. Hyndman and Athanasopoulos describe the patterns a series can show: a trend, a long-term increase or decrease; a seasonal pattern, of fixed and known period; and cycles, rises and falls of no fixed frequency. Many methods assume the series is stationary.',
      use: 'Treat data as a time series whenever the order of observations matters: daily orders, hourly sensor readings, monthly churn. Aggregate to a regular interval, plot the series, look for trend, seasonality, and breaks, and choose a method that models them before forecasting or testing.',
      example:
        'A delivery company records the number of parcels handled each day. Plotted over two years, the series shows a slow upward trend, a weekly pattern with low Sundays, and a peak every December, which a forecast for next month must reproduce.',
      watchOut:
        'Fact: the NIST handbook notes that a common assumption of time series techniques is stationarity. Inference: consecutive values are usually correlated, so methods that assume independent observations, such as a naive standard error or a random train and test split, give misleading results. Inference: aggregating irregular events to a fixed interval is a modelling choice that can hide or create patterns.',
      authority: 'standard',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-ehandbook', 'Definition; uses; methods', '§6.4.1 Definitions, Applications and Techniques', 'defines'],
        ['hyndman-fpp3', 'Trend, seasonal, and cyclic patterns', '§2.3'],
      ],
    },
    {
      id: 'stationarity',
      title: 'stationarity',
      type: 'concept',
      aliases: [{ term: 'stationary process', type: 'synonym' }],
      scopeNote: 'A property of a time series. Differencing, the usual way to reach it, is a section of this entry.',
      definition:
        'A property of a time series whose statistical behaviour, including its mean, variance, and autocorrelation structure, does not change with the time at which it is observed.',
      explanation:
        'The NIST/SEMATECH e-Handbook defines a stationary process as one whose mean, variance, and autocorrelation structure do not change over time, and in practice means a flat-looking series without trend, with constant variance and autocorrelation, and without periodic fluctuations. Hyndman and Athanasopoulos define a stationary series as one whose statistical properties do not depend on the time at which it is observed, so series with trends or seasonality are not stationary. A non-stationary series can often be made stationary by differencing, taking the differences between consecutive observations (one difference is usually enough, NIST notes), or by fitting a trend and modelling the residuals.',
      use: 'Check for stationarity before fitting models that assume it, such as ARIMA models, and before trusting a relationship between two trending series. Plot the series, remove trend and seasonality by differencing or fitting, and confirm that the result looks stable.',
      example:
        'Monthly active users of an app grow steadily, so the series is not stationary. The month-to-month changes in active users fluctuate around a stable level, so the differenced series is close to stationary and can be modelled.',
      watchOut:
        'Fact: authorities differ on cycles: the NIST working definition excludes periodic fluctuations, while Hyndman and Athanasopoulos count a series with aperiodic cycles but no trend or seasonality as stationary. Fact: NIST notes that stationarity can be defined in precise mathematical terms, and that its own working sense is informal. Inference: a series that was stationary in the past can change regime, so a model fitted on stable history fails when the process shifts.',
      authority: 'standard',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-ehandbook', 'Constant mean, variance, and autocorrelation structure; working sense; differencing and trend fitting', '§6.4.4.2 Stationarity', 'defines'],
        ['hyndman-fpp3', 'Properties independent of observation time; trend and seasonality make a series non-stationary; cycles; differencing', '§9.1', 'defines'],
      ],
    },
    {
      id: 'seasonality',
      title: 'seasonality',
      type: 'concept',
      aliases: [{ term: 'seasonal pattern', type: 'synonym' }],
      scopeNote: 'A pattern within a time series. Rises and falls without a fixed period are cycles, a section of this entry.',
      definition:
        'A pattern in a time series of fluctuations that repeat with a fixed and known period linked to the calendar, such as the hour of the day, the day of the week, or the month of the year.',
      explanation:
        'The NIST/SEMATECH e-Handbook defines seasonality as periodic fluctuations. Hyndman and Athanasopoulos add that a seasonal pattern occurs when a series is affected by seasonal factors and is always of a fixed and known period; fluctuations of no fixed frequency are cycles instead. NIST lists ways to detect it: a run sequence plot, a seasonal subseries plot, multiple box plots, and an autocorrelation plot, which shows spikes at lags equal to the period. If seasonality is present, NIST says it must be built into the model.',
      use: 'Look for it in any business or operational series before comparing periods or forecasting. Compare like with like, such as this December with last December, model the seasonal component explicitly, or remove it to see the underlying trend.',
      example:
        'A food delivery service sees orders peak every Friday and Saturday evening and drop on Monday. Comparing a Monday with the previous Saturday would suggest a collapse in demand; comparing it with the previous Monday shows normal behaviour.',
      watchOut:
        'Fact: Hyndman and Athanasopoulos distinguish seasonality, of fixed and known period, from cycles, which have no fixed frequency. Inference: moving holidays, such as Easter, shift seasonal peaks between years and defeat a simple fixed-period model. Inference: a short history can show apparent seasonality that is chance, so confirm it over several periods.',
      authority: 'standard',
      roles: [
        { role: 'data-analyst', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-ehandbook', 'Seasonality as periodic fluctuations; detection plots; must be incorporated into the model', '§6.4.4.3 Seasonality', 'defines'],
        ['hyndman-fpp3', 'Seasonal pattern of fixed and known period; cycles distinguished', '§2.3', 'defines'],
      ],
    },

    // ST.EC Experiments and causal inference
    {
      id: 'design-of-experiments',
      title: 'design of experiments',
      type: 'technique',
      aliases: [
        { term: 'DOE', type: 'abbreviation' },
        { term: 'experimental design', type: 'synonym' },
      ],
      definition:
        'A planning technique that lays out in advance which factors an experiment will deliberately vary, at which levels, and how, so that the data obtained can be analysed to give valid and objective conclusions.',
      explanation:
        'The NIST/SEMATECH e-Handbook describes the statistical design of experiments as an efficient procedure for planning experiments so that the data can be analysed to yield valid and objective conclusions, and an experimental design as a detailed plan laid out before the experiment. In an experiment one deliberately changes one or more process variables, the factors, to observe the effect on one or more response variables. The design starts from the objectives and the choice of factors, and must account for uncontrolled factors, such as different machines or operators, or the ambient temperature. Well-chosen designs get the most information for a given experimental effort. Kohavi and colleagues call controlled experiments the best scientific design for establishing a causal relationship.',
      use: 'Use it whenever you can intervene rather than only observe: testing process settings, product changes, prices, or messages. Fix the objective and response, choose the factors and levels, decide how units are assigned, size the experiment, and write the analysis plan before collecting data.',
      example:
        'A bakery wants to know how oven temperature and proofing time affect loaf volume. Instead of changing one setting at a time, it plans two batches of each of the four combinations of two temperatures and two proofing times, eight in all, run in random order, so both effects and their combination can be estimated.',
      watchOut:
        'Fact: the NIST handbook says experiments often have to account for uncontrolled factors. Inference: when the assignment of units to conditions is not random, an uncontrolled factor that follows the assignment confounds the effect. Inference: a design fixed after seeing the data loses the validity it was meant to give.',
      authority: 'standard',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'acquire'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-ehandbook', 'DOE as an efficient procedure for planning experiments; experiment, factors, responses, uncontrolled factors', '§5.1.1 What is experimental design?', 'defines'],
        ['kohavi-2009', 'Controlled experiments as the best scientific design for establishing a causal relationship', 'abstract'],
      ],
    },
    {
      id: 'a-b-test',
      title: 'A/B test',
      type: 'design',
      aliases: [
        { term: 'online controlled experiment', type: 'synonym' },
        { term: 'OCE', type: 'abbreviation' },
        { term: 'split test', type: 'synonym' },
      ],
      definition:
        'A randomised controlled experiment run on a live digital product or service, in which users or other units are randomly assigned to a control variant or to one or more treatment variants and their behaviour is compared.',
      scopeNote: 'Covers the online form of a controlled experiment. How the metrics it compares are defined and computed is AB.MS.',
      explanation:
        'Fabijan and colleagues describe the simplest online controlled experiment: users are randomly assigned to one of two variants, control (A), usually the existing system, and treatment (B), the system with a new feature. Interactions are recorded and metrics computed. If the experiment is designed and run correctly, the only thing consistently different between the variants is the feature; external factors such as seasonality, other launches, and competitors’ moves are spread evenly across them. That is why Kohavi and colleagues call controlled experiments the best scientific design for establishing a causal relationship. Results are usually analysed with p-values and confidence intervals, as Johari and colleagues note.',
      use: 'Use it to decide whether to ship a change to a product, price, or message when enough users are available. Fix the primary metric and the guardrail metrics, size the test for the smallest effect that matters, run it for the planned duration, check that the split of users matches the design, and only then read the result.',
      example:
        'An online shop shows half of its visitors, assigned at random, a one-page checkout and the other half the existing three-page checkout. After two planned weeks, the share of visitors who complete a purchase is compared between the groups with a test and a confidence interval.',
      watchOut:
        'Fact: Fabijan and colleagues call a sample ratio mismatch, an observed split of users that differs significantly from the configured one, one of the most useful indicators of data quality problems, whose root cause must be found before the result is trusted. Fact: Johari and colleagues show that standard p-values become unreliable when the test is monitored continuously and stopped when it looks good. Fact: Kohavi and colleagues note that randomisation and hashing are not as simple in practice as often assumed. Fact: authorities differ on scope: Kohavi and colleagues list A/B tests with randomised experiments and split tests as names for controlled experiments in general; here the term means the online form.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-product-manager', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['fabijan-2019', 'Online controlled experiments, aka A/B tests; random assignment to control and treatment; sample ratio mismatch', '§2.1', 'defines'],
        ['kohavi-2009', 'Controlled experiments also called randomized experiments, A/B tests, split tests; best design for causality; randomisation and hashing', '§1 and §3: simplest controlled experiment, often called an A/B test', 'defines'],
        ['johari-2015', 'A/B tests analysed with p-values and confidence intervals; unreliable under continuous monitoring', 'abstract'],
      ],
    },
    {
      id: 'causal-effect',
      title: 'causal effect',
      type: 'concept',
      aliases: [{ term: 'treatment effect', type: 'synonym' }],
      definition:
        'A change in an outcome that would result from intervening to set a treatment to one value rather than another, as distinct from a difference observed between units that happened to have different values.',
      scopeNote:
        'A causal effect is defined by intervention. A regression coefficient or a correlation describes association in observed data, which equals a causal effect only under causal assumptions (regression analysis, ST.MR). Potential outcomes and the average causal effect are sections of this entry.',
      explanation:
        'Pearl draws the line between associational concepts, which can be defined from the joint distribution of observed variables (correlation, regression, conditional independence), and causal ones, which cannot. He calls the distribution of an outcome when a treatment X is set to x by intervention, P(y | do(x)), the causal effect; the do operator models the intervention by replacing the mechanism that sets X with the constant x. The potential-outcome framework expresses the same idea: VanderWeele and Shpitser write Y_a for the outcome that would occur if the exposure were set, possibly contrary to fact, to a, and for a binary exposure the average causal effect is E(Y_1) − E(Y_0). Pearl shows the two notations are equivalent, and that a controlled experiment with the treatment randomised estimates the causal effect directly.',
      use: 'Ask for a causal effect whenever a decision will change something: launching a feature, changing a price, treating patients. Name the intervention and the comparison, then choose a design that identifies it: a randomised experiment where possible, or explicit causal assumptions with adjustment for confounders where not.',
      example:
        'Customers who use a loyalty app spend 30% more than those who do not. That is an association. The causal effect is how much more a customer would spend if given the app than if not; a randomised rollout of the app to some customers estimates it, and it may be far smaller than 30%.',
      watchOut:
        'Fact: Pearl stresses that causal conclusions always rest on causal assumptions, which are untested by data in observational studies; no amount of data alone turns association into causation. Inference: for each unit only one potential outcome is ever observed, so individual effects are not seen directly and are estimated as averages. Fact: there are two main frameworks, structural models with the do operator and potential outcomes, which Pearl maps onto each other; texts differ in notation, not in the concept.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['pearl-2009-overview', 'Associational versus causal concepts; P(y | do(x)) called the causal effect; equivalence with potential outcomes; randomised experiments', '§3.2.2 and footnote 4', 'defines'],
        ['vanderweele-shpitser-2013', 'Potential outcome Y_a; average causal effect E(Y_1) − E(Y_0)', '§2', 'defines'],
      ],
    },
    {
      id: 'confounding',
      title: 'confounding',
      type: 'concept',
      aliases: [{ term: 'confounding bias', type: 'synonym' }],
      definition:
        'A bias in which the observed association between a treatment and an outcome differs from the causal effect of the treatment, because of other variables, typically common causes of both, that are not adjusted for.',
      explanation:
        'VanderWeele and Shpitser give the formal definition in potential-outcome terms: there is no confounding given a set of covariates S when the potential outcomes are independent of the treatment within levels of S. Pearl gives the graphical test, the back-door criterion: a set S of variables, none of them affected by the treatment, that blocks every path from treatment to outcome that starts with an arrow into the treatment. Adjusting for, or stratifying on, such a set removes confounding bias. A confounder, in VanderWeele and Shpitser’s proposed definition, is a pre-treatment variable that belongs to some minimal set of this kind. Random assignment of the treatment removes confounding by design, since nothing can then cause both treatment and outcome.',
      use: 'Suspect confounding whenever a treatment was chosen rather than assigned at random: customers who opted into a feature, patients whose doctors chose a drug. Draw the causes of treatment and outcome, identify a set that blocks the back-door paths, measure and adjust for it, and state the assumptions that remain.',
      example:
        'Users who turn on two-factor authentication have fewer account takeovers. But careful users are more likely both to turn it on and to avoid phishing links, so carefulness is a common cause. Part of the observed gap is confounding, not the effect of the setting itself.',
      watchOut:
        'Fact: Pearl argues that confounding is a causal concept that cannot be defined from associations, so it cannot be detected or corrected by statistical methods alone; judgemental causal assumptions are needed. Fact: both Pearl and VanderWeele and Shpitser reject the traditional definition of a confounder as any variable associated with both treatment and outcome: Pearl notes that a variable on the causal path from treatment to outcome meets it without being a confounder. Inference: adjusting for such a variable removes part of the effect being measured. Fact: VanderWeele and Shpitser note that the literature has a formal definition of confounding but no agreed definition of a confounder.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['vanderweele-shpitser-2013', 'No confounding given S as independence of potential outcomes and exposure; proposed definition of a confounder; critique of the associational definition', '§2', 'defines'],
        ['pearl-2009-overview', 'Confounding as a causal concept; back-door criterion; stratifying on an admissible set removes confounding bias; associational definition fails', '§3.3'],
        ['hernan-robins-2026', 'Defines confounding structurally as the bias due to common causes of treatment and outcome, an open backdoor path; notes the alternative definition as any systematic bias that random assignment would remove', 'ch. 7, §7.1 and margin note', 'defines'],
      ],
    },
  ],
  relations: [
    ['normal-distribution', 'kind_of', 'probability-distribution', 'The normal distribution is one family of probability distribution, the one most classical methods assume.'],
    ['expected-value', 'requires', 'probability-distribution', 'An expected value is a property of a distribution, so the distribution must be understood first.'],
    ['central-limit-theorem', 'requires', 'normal-distribution', 'The theorem says sample means approach the normal distribution, so that distribution must be known first.'],
    ['bayes-theorem', 'requires', 'conditional-probability', 'Bayes’ theorem reverses a conditional probability, so conditioning must be understood first.'],
    ['bayesian-inference', 'requires', 'bayes-theorem', 'Bayesian inference turns a prior into a posterior by applying Bayes’ theorem to parameters.'],
    ['stratified-sampling', 'kind_of', 'probability-sampling', 'Stratified sampling is a probability sampling method that selects independently within strata.'],
    [
      'sampling-error',
      'confused_with',
      'standard-error',
      'Sampling error is the random error an estimate has because it comes from a sample; the standard error is the measure of that error for one statistic, and some glossaries use the two as one term.',
    ],
    ['sample-size-determination', 'requires', 'statistical-power', 'Sizing a test means choosing the number of units that gives the power required for the smallest effect that matters.'],
    ['sample-size-determination', 'requires', 'significance-level', 'The required size depends on the significance level chosen for the test.'],
    ['imputation', 'requires', 'missing-data-mechanism', 'Whether an imputation method gives valid results depends on why the values are missing.'],
    ['significance-level', 'part_of', 'statistical-hypothesis-test', 'Every test is constructed at a significance level, which fixes its risk of rejecting a true null hypothesis.'],
    ['p-value', 'requires', 'statistical-hypothesis-test', 'A p-value is computed from a test statistic under a test’s null hypothesis.'],
    [
      'p-value',
      'confused_with',
      'significance-level',
      'The p-value is calculated from the data after the test; the significance level is a threshold fixed before it, and a result is significant when the first falls below the second.',
    ],
    ['statistical-power', 'requires', 'statistical-hypothesis-test', 'Power is the probability that a given test rejects a false null hypothesis, so it is defined only for a test.'],
    ['confidence-interval', 'requires', 'standard-error', 'A confidence interval for an estimate is built from its standard error.'],
    ['multiple-comparisons-problem', 'requires', 'significance-level', 'The problem is that the significance level of each test no longer bounds the overall error rate.'],
    ['linear-regression', 'kind_of', 'regression-analysis', 'Linear regression is the regression analysis method whose model is linear in its parameters.'],
    ['regression-analysis', 'requires', 'probability-distribution', 'A regression model’s random component follows a probability distribution, which underlies its intervals and tests.'],
    [
      'regression-analysis',
      'confused_with',
      'causal-effect',
      'A regression coefficient describes association among observed variables; a causal effect describes what an intervention would change, so a coefficient is causal only under causal assumptions.',
    ],
    ['stationarity', 'requires', 'time-series', 'Stationarity is a property of a time series, so the series must be understood first.'],
    ['seasonality', 'requires', 'time-series', 'Seasonality is a pattern within a time series.'],
    ['a-b-test', 'requires', 'design-of-experiments', 'An A/B test is a designed experiment with variants as factor levels, so its planning follows design of experiments.'],
    ['a-b-test', 'requires', 'statistical-hypothesis-test', 'An A/B test decides between variants with a statistical test on the metrics it compares.'],
    ['confounding', 'requires', 'causal-effect', 'Confounding is the gap between an observed association and the causal effect, so the causal effect must be defined first.'],
    // Cross-domain links (scripts/link-batch.ts)
    ['missing-data-mechanism', 'related_to', 'null', 'A null is how a missing value is recorded; the missing-data mechanism is why it is missing and what that does to analysis.'],
    ['missing-data-mechanism', 'related_to', 'disguised-missing-value', 'Disguised missing values hide missingness, so its mechanism can only be studied once they are found.'],
    ['imputation', 'related_to', 'completeness', 'Imputation fills gaps for analysis; it does not make the source data more complete, which is a quality dimension.'],
    ['stationarity', 'related_to', 'data-drift', 'A non-stationary input process is one cause of drift between training and serving data.'],
    // Cross-domain links (scripts/link-batch.ts)
    ['statistical-hypothesis-test', 'related_to', 'exploratory-data-analysis', 'Exploratory analysis finds patterns (AB.ED); a test judges whether a pattern is larger than chance would produce.'],
    ['confounding', 'related_to', 'cognitive-bias-analysis', 'Confounding is a bias in the data-generating structure; cognitive bias is an error in the analyst\'s judgement (C-AB2).'],
  ],
};
