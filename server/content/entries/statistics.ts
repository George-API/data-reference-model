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
        'Covers distributions as probability models. A histogram or frequency table of observed values is a descriptive summary (AB.ED) that can estimate a distribution but is not one. Named families such as the binomial, Poisson, and exponential are covered here; the normal distribution has its own entry. One representation of a data set, such as a file in a given format, is a distribution (dataset), MS.CD.',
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
        'The expected value belongs to a distribution. The arithmetic mean of observed values is a sample summary (AB.ED) that estimates it. Variance, which describes spread around the expected value, has its own entry; the standard deviation is a section of that entry.',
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
        'Covers random selection of units from a population. Random assignment of units to treatments is randomisation in an experiment (ST.EC). Methods that fail its conditions, such as quota, judgemental, and convenience sampling, are non-probability sampling, covered here as the contrast. Stratified sampling and simple random sampling are kinds with their own entries; cluster sampling is a section. Random assignment of units to treatments is a randomized experiment (ST.EC).',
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
      history: 'published on maintainer ruling F-516 (2026-12-12); open: withdrawal proposed, maintainer decision',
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
      history: 'published on maintainer ruling F-516 (2026-12-12); open: withdrawal proposed, maintainer decision',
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
        'Covers filling in values for analysis. Why values are missing is the missing-data mechanism, which decides whether a method gives valid results. Correcting wrong values at their source is cleansing (DQ.CR). Multiple imputation is a section of this entry. An explicit marker for a missing value in a database is a null (DQ.DM).',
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
      history: 'published on maintainer ruling F-516 (2026-12-12); open: source unread: second independent definer (verify 2026-12-10)',
      sources: [
        ['illowsky-dean-2023', 'β and the power of the test, 1 − β; larger samples increase power', '§9.2', 'defines'],
        ['nist-osac-lexicon', 'Statistical power as the probability that a test leads to rejection of the null hypothesis (quoting ASB Standard 216)', 'term “statistical power”', 'after:asb-216'],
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
      history: 'published on maintainer ruling F-516 (2026-12-12); open: source unread: defining source to read (verify 2026-12-10)',
      sources: [
        ['nist-ehandbook', 'Repeated pairwise comparisons change the overall significance and confidence levels; Tukey, Scheffé, Bonferroni', '§7.4.7 How can we make multiple comparisons?'],
        ['johari-2015', 'Continuous monitoring of A/B tests makes standard p-values and intervals unreliable', 'abstract'],
        ['abdi-2007-bonferroni', 'The more tests performed on a set of data, the more likely a Type I error; this problem is called the inflation of the alpha level', '§1 Overview', 'defines'],
        ['rosenblatt-2013-mt', 'Naively performing many hypothesis tests will probably yield many false findings; error rates such as FWER and FDR', '§2 Introduction'],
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
        'The prior distribution has its own entry; the posterior distribution and the credible interval are sections of this entry. Classical (frequentist) inference, which treats parameters as fixed, is the contrast.',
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
      history: 'published on maintainer ruling F-516 (2026-12-12); open: source unread: defining source to read (verify 2026-12-10)',
      sources: [
        ['nist-ehandbook', 'Parameters as random; prior from old information or judgement; posterior via Bayes formula; credibility intervals; advantages and disadvantages', '§8.1.10 How can Bayesian methodology be used for reliability evaluation?'],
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
      history: 'published on maintainer ruling F-516 (2026-12-12); open: source unread: defining source to read (verify 2026-12-10)',
      sources: [
        ['fabijan-2019', 'Online controlled experiments, aka A/B tests; random assignment to control and treatment; sample ratio mismatch', '§2.1', 'defines'],
        ['kohavi-2009', 'Controlled experiments also called randomized experiments, A/B tests, split tests; best design for causality; randomisation and hashing', 'abstract'],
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
        'A causal effect is defined by intervention. A regression coefficient or a correlation describes association in observed data, which equals a causal effect only under causal assumptions (regression analysis, ST.MR). The average causal effect is a section of this entry; the potential outcome, of which an effect is a contrast, is a section.',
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
        'Fact: Pearl argues that confounding is a causal concept that cannot be defined from associations, so it cannot be detected or corrected by statistical methods alone; judgemental causal assumptions are needed. Fact: both Pearl and VanderWeele and Shpitser reject the traditional definition of a confounder as any variable associated with both treatment and outcome: Pearl notes that a variable on the causal path from treatment to outcome meets it without being a confounder. Inference: adjusting for such a variable removes part of the effect being measured. Fact: VanderWeele and Shpitser note that the literature has a formal definition of confounding but no agreed definition of a confounder. Fact: Hernán and Robins distinguish confounding, bias from common causes of treatment and outcome, from selection bias, bias from how units are selected into the analysis, which can occur even in a randomized experiment. Inference: confounding by a third variable is one cause of Simpson\'s paradox, but a reversal under aggregation can also arise from other causal structures.',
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
    // ST.PD Probability
    {
      id: 'probability',
      title: 'probability',
      type: 'concept',
      aliases: [],
      definition: 'A number between zero and one, inclusive, that measures how likely an event is to occur.',
      scopeNote:
        'Covers the measure of how likely an event is. Conditional probability, the probability given that another event has occurred, has its own entry, as do probability distributions, which assign probabilities to all the values of a random variable.',
      explanation:
        'Probability puts uncertainty on a scale. Illowsky and Dean define it as a number between zero and one, inclusive, that gives the likelihood that a specific event will occur, and state Kolmogorov’s axioms: every probability lies between 0 and 1, the whole sample space has probability 1, and the probabilities of mutually exclusive events add. Ault, Liao, and Musolino call it a numerical measure of the likelihood of occurrence of an event. A probability of 0 means the event cannot happen, 1 means it is certain, and values between say how often it would occur in many repetitions, or how strongly the evidence supports it. Every other idea in statistics, from distributions to p-values, is built on it.',
      use: 'Use it whenever a statement about data involves chance: the chance that a customer churns, that a sample mean falls far from the truth, or that a test gives a false alarm. Define the event and the sample space first, check that the probabilities of all possible outcomes add to one, and say whether a figure is a long-run frequency or a degree of belief.',
      example:
        'A fair six-sided die has six equally likely outcomes, so the probability of rolling a 5 is 1/6, about 0.17, and the probability of rolling an even number is 3/6, or 0.5.',
      watchOut:
        'Fact: both sources define probability for a specified event; a probability is meaningless until the event and the set of possible outcomes are stated. Inference: frequency and belief readings of probability lead to different methods (classical and Bayesian inference), though both obey the same axioms. Opinion: report probabilities with their reference class, because “a 2% chance” means little without saying of what, among whom, and over what period.',
      authority: 'established',
      roles: [],
      foundation: true,
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['illowsky-dean-2023', 'Probability as a number between zero and one, inclusive, that gives the likelihood that an event will occur; Kolmogorov’s axioms', 'Ch. 3 Key Terms: Probability', 'defines'],
        ['ault-2025-pds', 'Probability as a numerical measure that assesses the likelihood of occurrence of an event', 'Ch. 3 Key Terms: Probability', 'defines'],
      ],
    },
    {
      id: 'random-variable',
      title: 'random variable',
      type: 'concept',
      aliases: [{ term: 'RV', type: 'abbreviation' }],
      definition: 'A function that assigns a single real number to each possible outcome of a random experiment.',
      scopeNote:
        'Covers the mathematical object. A random experiment here is any process with uncertain outcome; it is unrelated to a randomized experiment (ST.EC), which assigns treatments at random.',
      explanation:
        'A random variable turns outcomes into numbers so that probability can be calculated with them. Pishro-Nik defines it as a function from the sample space to the real numbers: tossing a coin five times has 32 outcomes, and the number of heads is a random variable whose values are the integers 0 to 5. Ault, Liao, and Musolino describe it as a variable where a single numerical value is assigned to a specific outcome from an experiment. A discrete random variable takes countable values, such as counts; a continuous one takes values in an interval, such as times or weights. Its probability distribution says how likely each value or interval is, and its expected value and variance summarize that distribution.',
      use: 'Define a random variable whenever you want to model a quantity that varies by chance: the number of orders in an hour, the time to resolve a ticket, the result of a test. State what outcome it is measured on and whether it is discrete or continuous, then choose a distribution for it.',
      example:
        'For each visitor to a web shop, let X be 1 if the visitor buys and 0 if not. X is a random variable; its distribution is fixed by the probability of a purchase, and the sum of X over 1,000 visitors is another random variable, the number of buyers.',
      watchOut:
        'Fact: Pishro-Nik stresses that a random variable is a function, so it has a range, the set of values it can take. Inference: the name misleads; it is neither random nor a variable in the programming sense, but a fixed rule applied to a random outcome. Inference: confusing a random variable with one observed value of it leads to treating a sample statistic as if it had no variability.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['pishro-nik-2014', 'A random variable as a function from the sample space to the real numbers; coin-tossing example; range', '§3.1.1 Random Variables', 'defines'],
        ['ault-2025-pds', 'Random variable as a variable where a single numerical value is assigned to a specific outcome from an experiment', 'Ch. 3 Key Terms: Random variable', 'defines'],
        ['illowsky-dean-2023', 'Abbreviation RV for random variable; discrete and continuous random variables', 'Ch. 1 Key Terms: Continuous random variable'],
      ],
    },
    {
      id: 'variance',
      title: 'variance',
      type: 'concept',
      aliases: [],
      definition:
        'A property of a probability distribution that gives the expected squared deviation of a random variable from its mean, measuring how widely its values are spread.',
      scopeNote:
        'Covers the variance of a distribution and, as its sample counterpart, the variance of a data set, which estimates it. Spread summaries in general, such as the range and the interquartile range, are measures of scale (AB.ED). The standard deviation, the square root of the variance, is a section of this entry.',
      explanation:
        'Variance says how far a quantity typically strays from its expected value. Pishro-Nik defines the variance of a random variable X with mean μX as Var(X) = E[(X − μX)²], the average value of the squared deviation, which is never negative. Illowsky and Dean define the variance of data as the mean of the squared deviations from the mean, or the square of the standard deviation, and compute the sample variance by dividing the sum of squared deviations by one less than the number of values. Squaring makes every deviation count positively and weights large deviations heavily. The standard deviation, its square root, returns to the units of the data.',
      use: 'Use variance to compare the spread of distributions, to add up uncertainty, since the variances of independent quantities add, and as the input to standard errors, intervals, tests, and sample-size calculations. Report the standard deviation when people need a figure in the units of the data.',
      example:
        'Two delivery services both average 3 days. One delivers in 2, 3, or 4 days; the other in 1 to 5 days. The second has the larger variance, so a customer who needs the parcel by day 4 faces a greater risk of a late delivery with it.',
      watchOut:
        'Fact: the two sources define different things under one name: Pishro-Nik the variance of a distribution, Illowsky and Dean the variance of a set of data; the sample variance estimates the first from the second. Fact: Illowsky and Dean divide by n − 1 for a sample, not by n. Inference: variance is in squared units, so its size is hard to read directly. Inference: because deviations are squared, a few extreme values can dominate it.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['pishro-nik-2014', 'Variance of a random variable as E[(X − μX)²]; always non-negative; spread of the distribution', '§3.2.4 Variance', 'defines'],
        ['illowsky-dean-2023', 'Variance as the mean of the squared deviations from the mean, or the square of the standard deviation; sample variance with n − 1', 'Ch. 2 Key Terms: Variance', 'defines'],
      ],
    },
    {
      id: 'statistical-independence',
      title: 'statistical independence',
      type: 'concept',
      aliases: [
        { term: 'independence (probability)', type: 'synonym' },
        { term: 'independent events', type: 'synonym' },
      ],
      definition:
        'A relation between two events in which the occurrence of one does not change the probability of the other, so that the probability of both occurring equals the product of their separate probabilities.',
      scopeNote:
        'Covers independence of events, as both sources define it; independence of random variables applies the same condition to every pair of events they define and is a section of this entry. Mutually exclusive events, which cannot occur together, are a different idea. Data independence in database design (DM.RD) is unrelated.',
      explanation:
        'Two events are independent when knowing that one happened tells you nothing about the other. Pishro-Nik gives the formal definition: A and B are independent if and only if P(A ∩ B) = P(A)P(B). Illowsky and Dean state it as the occurrence of one event having no effect on the probability of the other, and give the equivalent tests P(A|B) = P(A) and P(B|A) = P(B). Independence is the assumption behind multiplying probabilities, and behind most textbook methods, which treat observations as independent draws.',
      use: 'Check for independence before multiplying probabilities or before using a method that assumes independent observations. Compare the conditional probability with the unconditional one in the data, and think about the process: repeated measurements on the same customer, store, or day are rarely independent.',
      example:
        'In a store, 40% of shoppers buy coffee and 20% buy milk. If 8% buy both, then P(both) = 0.4 × 0.2, and buying coffee and buying milk are independent. If 15% buy both, they are not: a coffee buyer is more likely than average to buy milk.',
      watchOut:
        'Fact: Illowsky and Dean define mutually exclusive events separately: events that cannot occur together. Inference: two mutually exclusive events with non-zero probabilities are never independent, since one rules the other out; the two ideas are often confused. Inference: clustered data, such as several orders from one customer, violate independence and make standard errors too small if it is assumed.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['pishro-nik-2014', 'Two events A and B are independent if and only if P(A ∩ B) = P(A)P(B); informal meaning', '§1.4.1 Independence', 'defines'],
        ['illowsky-dean-2023', 'Independent events: the occurrence of one event has no effect on the probability of the other; equivalent tests; mutually exclusive events', 'Ch. 3 Key Terms: Independent Events', 'defines'],
      ],
    },
    {
      id: 'law-of-large-numbers',
      title: 'law of large numbers',
      type: 'concept',
      aliases: [{ term: 'LLN', type: 'abbreviation' }],
      definition:
        'A theorem of probability stating that the mean of a sample drawn from a population tends to get closer to the population mean as the sample grows larger.',
      scopeNote: 'Covers the convergence of the sample mean to the population mean. How the sample mean is distributed around it is the central limit theorem.',
      explanation:
        'The law says that averages settle down. Illowsky and Dean state that if you take samples of larger and larger size from any population, the sample mean tends to get closer and closer to the population mean μ. The SAGE Encyclopedia of Research Design states it as larger samples providing better estimates of a population’s parameters than smaller ones, and traces it to Jakob Bernoulli, who proposed it in 1713. It is why a long-run relative frequency can be read as a probability, and why estimates from large samples are trusted more than estimates from small ones.',
      use: 'Rely on it when you estimate a rate or an average from data: more independent observations give an estimate closer to the truth. Use it to explain why early results of an experiment or a new metric swing widely and then stabilize.',
      example:
        'In the first 10 visits to a new web page, 4 visitors sign up, a 40% rate. After 10,000 visits the rate has settled near 12%, the long-run rate for that page.',
      watchOut:
        'Fact: the SAGE entry notes that it is sometimes stated loosely as “bigger samples are better”. Inference: the law is about averages over many trials; it does not make a short run balance out, so believing that a coin “is due” to land heads after several tails, the gambler’s fallacy, is a misuse. Inference: a large sample drawn with a selection bias converges to the wrong value; the law assumes the sample represents the population.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['illowsky-dean-2023', 'Law of large numbers: as samples grow, the sample mean tends to get closer to μ; relation to the central limit theorem', '§7.3 Using the Central Limit Theorem: Law of Large Numbers', 'defines'],
        ['salkind-2010-lln', 'Larger samples provide better estimates of a population’s parameters than smaller samples; Bernoulli 1713; loose statement', 'Law of Large Numbers, opening', 'defines'],
      ],
    },

    // ST.SD Sampling
    {
      id: 'population-statistics',
      title: 'population (statistics)',
      type: 'concept',
      aliases: [{ term: 'statistical population', type: 'synonym' }],
      definition: 'The complete set of individuals, objects, or measurements whose properties a study seeks to describe or draw conclusions about.',
      scopeNote: 'Covers the statistical sense. The part of it actually observed is a sample (statistics).',
      explanation:
        'Every statistical question is about some population. Illowsky and Dean define it as all individuals, objects, or measurements whose properties are being studied. Lane’s glossary calls it the complete set of observations a researcher is interested in, and notes that a population can be defined in whatever manner is convenient for the researcher, such as all fourth-grade girls in one country. Numbers that describe a population, such as its mean, are parameters; usually they cannot be measured directly, so they are estimated from a sample.',
      use: 'Write down the population before collecting or analyzing data: who or what, where, and when. Check that the sampling frame and the data actually cover it, and limit conclusions to the population the data represent.',
      example:
        'A bank wants to know how satisfied its current personal-account holders are. The population is every holder of an open personal account on 1 March; the 2,000 customers it surveys are a sample from it.',
      watchOut:
        'Fact: Lane notes that the population is defined by the researcher, so it is a choice, not a given. Inference: analyses often slide from the population sampled, such as app users, to a wider one, such as all customers, without evidence that the two are alike. Inference: data that cover every record in a system are a census of that system, not necessarily of the population of interest.',
      authority: 'established',
      roles: [
        { role: 'data-analyst', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'information-analyst', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-12-10',
      sources: [
        ['illowsky-dean-2023', 'Population as all individuals, objects, or measurements whose properties are being studied; parameters', 'Ch. 1 Key Terms: Population', 'defines'],
        ['lane-onlinestatbook', 'A population is the complete set of observations a researcher is interested in; defined as convenient for the researcher', 'Glossary: Population', 'defines'],
      ],
    },
    {
      id: 'sample-statistics',
      title: 'sample (statistics)',
      type: 'concept',
      aliases: [],
      definition: 'A subset of a population that is selected and observed in order to draw conclusions about the whole population.',
      scopeNote:
        'Covers the set of units observed. How it is selected is a sampling method, such as probability sampling; a sample in machine learning, one example in a data set, is a different use of the word.',
      explanation:
        'A sample is the part of a population that is actually measured. Illowsky and Dean define it as a subset of the population studied. Lane’s glossary adds the purpose: a subset of a population, often taken for statistical inference, and generally a random one. Numbers computed from a sample, such as its mean, are statistics; they estimate the corresponding population parameters and vary from one sample to another. How well they do depends on how the sample was selected and on its size.',
      use: 'Take a sample when measuring the whole population is too costly, too slow, or destructive. Decide the population first, select units by a probability method where you can, size the sample for the precision you need, and record how it was drawn so that others can judge it.',
      example:
        'To estimate how many of 80,000 invoices contain an error, an auditor checks 400 selected at random. The share of errors in the 400 is the sample estimate of the error rate in all 80,000.',
      watchOut:
        'Fact: Lane notes that a sample is generally random, which is what makes inference from it valid. Inference: a large sample does not fix a biased one; how units are chosen matters more than how many. Inference: a convenient extract, such as the latest month’s data, is a sample of the population only if that month represents it.',
      authority: 'established',
      roles: [
        { role: 'data-analyst', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'information-analyst', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['acquire'],
      reviewed: '2026-12-10',
      sources: [
        ['illowsky-dean-2023', 'A sample as a subset of the population studied; statistics computed from samples', 'Ch. 1 Key Terms: Sample', 'defines'],
        ['lane-onlinestatbook', 'A sample is a subset of a population, often taken for the purpose of statistical inference; generally random', 'Glossary: Sample', 'defines'],
      ],
    },
    {
      id: 'simple-random-sampling',
      title: 'simple random sampling',
      type: 'technique',
      aliases: [
        { term: 'SRS', type: 'abbreviation' },
        { term: 'simple random sample', type: 'variant' },
      ],
      definition:
        'A probability sampling method in which every unit of the population has the same probability of selection, so that every possible group of the chosen size is equally likely to form the sample.',
      scopeNote: 'One kind of probability sampling. Stratified sampling and cluster sampling, which select within or by groups, have their own entries.',
      explanation:
        'Simple random sampling is the basic probability sample. Singh defines it as selecting a sample of n units from a population of size N by giving equal probability of selection to all units, unit by unit, so that all possible combinations of n units have the same chance. Holmes, Illowsky, and Dean state it as any group of n individuals being equally likely to be chosen as any other group of n. It needs a complete list of the population, the sampling frame, and a random mechanism, such as random numbers, to pick from it. Most textbook formulas for standard errors assume it.',
      use: 'Use it when a complete list of the population exists and the population is not split into groups that need their own estimates. Number the list, draw the required number of units with a random number generator, and keep the seed so the draw can be repeated.',
      example:
        'A hospital has 12,400 discharge records for the year. To audit coding quality it numbers them and uses a random number generator to pick 300, so every set of 300 records had the same chance of being chosen.',
      watchOut:
        'Fact: the defining property in both sources is equal chance for every unit and every possible group of n. Inference: a sample that happens to look random, such as the first 300 records or every record from one clerk, is not a simple random sample. Inference: when the population has distinct groups, stratified sampling usually gives more precise estimates for the same size; and when units are spread out, cluster sampling is often cheaper.',
      authority: 'established',
      roles: [
        { role: 'data-analyst', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['acquire'],
      reviewed: '2026-12-10',
      sources: [
        ['singh-2003', 'Simple random sampling as selecting n units from N with equal probability of selection for all units; all combinations of n equally likely', 'ch. 2 Simple Random Sampling, abstract', 'defines'],
        ['holmes-2023-ibs', 'Any group of n individuals is equally likely to be chosen as any other group of n under simple random sampling', '§1.2 Data, Sampling, and Variation in Data and Sampling', 'defines'],
      ],
    },
    {
      id: 'observational-study',
      title: 'observational study',
      type: 'design',
      aliases: [],
      definition:
        'A study that records the explanatory and response variables of its units without the researchers assigning, or withholding, any treatment.',
      scopeNote:
        'Covers studies in which the researcher does not control who receives a treatment. Studies in which the researcher assigns treatments at random are randomized experiments (ST.EC).',
      explanation:
        'In an observational study the researcher watches rather than intervenes. Çetinkaya-Rundel and Hardin define observational studies as studies where no treatment has been explicitly applied or explicitly withheld, and note that they rest on observational data. Weisstein’s MathWorld defines one as a study that records explanatory and response variables without assigning treatments to the subjects, and notes that it can reveal an association but, because confounding variables may be present, an association alone does not establish causation. Most business and administrative data come from observational settings: customers choose what to buy, and patients receive the treatments their doctors choose.',
      use: 'Use one when an experiment is impossible, unethical, too slow, or too costly, or to generate hypotheses for a later experiment. Before drawing causal conclusions, identify likely confounders, measure them, adjust for them, and state the assumptions that remain.',
      example:
        'A retailer compares the annual spend of customers who joined its loyalty scheme with those who did not. Nobody was assigned to join, so the comparison is an observational study, and the gap in spending may reflect who chose to join as much as the scheme itself.',
      watchOut:
        'Fact: MathWorld states that confounding variables may be present, so an association alone does not establish causation. Fact: Athey and Imbens contrast observational studies with randomized experiments by who controls the assignment mechanism. Inference: a large observational data set reduces random error but not confounding or selection bias. Opinion: describe results as associations unless a causal design and its assumptions are set out.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'use'],
      reviewed: '2026-12-10',
      sources: [
        ['cetinkaya-rundel-hardin-2024', 'Observational studies as studies where no treatment has been explicitly applied or withheld; reliance on observational data', '§2.3 Observational studies', 'defines'],
        ['weisstein-mathworld', 'Observational study: records explanatory and response variables without assigning treatments; association does not establish causation', 'entry Observational Study', 'defines'],
        ['athey-imbens-2016', 'In observational studies the researcher does not control the assignment mechanism', '§2 Randomized Experiments and Validity'],
      ],
    },
    {
      id: 'selection-bias',
      title: 'selection bias',
      type: 'concept',
      aliases: [],
      definition:
        'A bias that arises when the process by which units are selected into a study or an analysis makes those included differ systematically from the population of interest, so that the association or outcome estimated is distorted.',
      scopeNote:
        'Covers bias from who or what is included. Bias from common causes of treatment and outcome is confounding (ST.EC). Unfair outcomes of AI systems are algorithmic bias (GV.ET), and errors in an analyst’s judgment are cognitive bias (AB.AF).',
      explanation:
        'Selection bias comes from which units end up in the data. The Catalogue of Bias defines it as individuals or groups in a study differing systematically from the population of interest, leading to a systematic error in an association or outcome; trial volunteers who are young and healthy, for example, may not represent the older patients who will receive the treatment. Hernán and Robins give a structural definition: an association created by the process by which individuals are selected into the analysis. In their terms it arises from conditioning on a common effect of treatment and outcome, such as restricting an analysis to those who consented to the use of their data, or to those who survived, and, unlike confounding, it can arise in randomized experiments as well as in observational studies.',
      use: 'Ask how every record came to be in the data: who responded, who was eligible, who dropped out, which transactions were logged. Compare those included with the population on known characteristics, follow up non-responders where possible, and adjust with weights only when the selection process is understood.',
      example:
        'A survey of customer satisfaction emailed after each support call reaches only customers whose issues were closed. Customers who gave up without a resolution are never asked, so the satisfaction rate is biased upward.',
      watchOut:
        'Fact: the two sources frame it differently (S2): the Catalogue of Bias as a systematic difference between study participants and the population, Hernán and Robins as an association induced by selection, distinct from confounding. Fact: Hernán and Robins state that selection bias can arise in randomized experiments, as when only participants who consent to the use of their data are analyzed. Inference: a larger sample does not reduce it; more data selected the same way repeats the same error. Fact: the Catalogue of Bias notes that a sample unlike the target population limits how far results apply to real-world people.',
      authority: 'emerging',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'use'],
      reviewed: '2026-12-10',
      sources: [
        ['nunan-2017-selection-bias', 'Selection bias: systematic difference of study groups from the population of interest causing systematic error; examples; generalizability', 'Selection bias, definition and Background', 'defines'],
        ['hernan-robins-2026', 'Selection bias as an association created by the process of selecting individuals into the analysis; conditioning on a common effect; differs from confounding; occurs in randomized experiments', 'ch. 8 opening, p. 109; §8.1', 'defines'],
      ],
    },

    // ST.EH Inference
    {
      id: 'estimator',
      title: 'estimator',
      type: 'concept',
      aliases: [],
      definition:
        'A rule, expressed as a function of the sample data, for calculating an approximate value of an unknown parameter of a population.',
      scopeNote:
        'Covers the rule. The value it gives for one sample is an estimate. Properties of estimators, such as bias, variance, and mean squared error, are sections of this entry; maximum likelihood estimation has its own entry.',
      explanation:
        'An estimator is the recipe; an estimate is the number the recipe gives for the data at hand. Weisstein’s MathWorld defines an estimator as a measurable function of the sample used to estimate a parameter, notes that because the sample is random the estimator is a random variable, and calls its value for the observed sample the estimate. Eurostat’s glossary defines it as a rule or method for estimating a parameter of a population and distinguishes point estimators, which give one value, from interval estimators, which give a range. Estimators are judged by their sampling behavior: bias is the gap between the estimator’s expected value and the parameter, and mean squared error combines bias and variance.',
      use: 'Choose an estimator whenever a population quantity must be inferred from data: a mean, a rate, a regression slope. Prefer one that is unbiased or nearly so with small variance for your sample size, and report its standard error with the estimate.',
      example:
        'To estimate the average basket value of all orders, an analyst uses the sample mean of 500 orders drawn at random. The sample mean is the estimator; the €42.10 it gives for these 500 orders is the estimate.',
      watchOut:
        'Fact: MathWorld shows that mean squared error equals the variance plus the square of the bias, so an unbiased estimator is not always the most accurate. Inference: “bias” of an estimator is a statistical property, unrelated to unfairness toward groups of people (algorithmic bias, GV.ET). Inference: an estimator that is good under its assumptions, such as the mean for symmetric data, can be poor when they fail, such as with heavy-tailed data.',
      authority: 'emerging',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['weisstein-mathworld', 'Estimator as a measurable function of the sample used to estimate a parameter; estimator is a random variable; estimate; bias; mean squared error', 'entry Estimator', 'defines'],
        ['eurostat-glossary-estimator', 'Estimator as a rule or a method for estimating a parameter of a population; point and interval estimators', 'Glossary: Estimator', 'defines'],
      ],
    },
    {
      id: 'maximum-likelihood-estimation',
      title: 'maximum likelihood estimation',
      type: 'technique',
      aliases: [{ term: 'MLE', type: 'abbreviation' }],
      definition:
        'An estimator that takes as the estimate of each unknown parameter of a probability model the value that maximizes the likelihood, the probability of the observed sample under the model.',
      scopeNote: 'Covers the general method. Least squares, used in linear regression, is another estimation method.',
      explanation:
        'Maximum likelihood asks which parameter values make the observed data most probable. The NIST/SEMATECH e-Handbook defines the likelihood of a set of data as the probability of obtaining that data given the chosen probability model, and the maximum likelihood estimates as the parameter values that maximize it. Pishro-Nik defines a maximum likelihood estimate of θ as a value of θ that maximizes the likelihood function L(x1, …, xn; θ), and the maximum likelihood estimator as the corresponding function of the random sample. In practice the logarithm of the likelihood is maximized, by calculus for simple models and numerically for complex ones.',
      use: 'Use it to fit the parameters of a probability model to data: the rate of a Poisson process, the coefficients of a logistic regression, the parameters of a survival model. Write the likelihood of the data under the model, maximize it, and use its curvature to get standard errors and intervals.',
      example:
        'Of 200 users shown a new feature, 46 use it. Modeling each user as using it with probability p, the likelihood of the data is greatest at p = 46/200 = 0.23, which is the maximum likelihood estimate.',
      watchOut:
        'Fact: the NIST handbook lists advantages: a consistent approach to many estimation problems, estimates that become minimum variance unbiased as the sample grows, and approximate normal distributions for intervals and tests. Fact: it lists disadvantages: the likelihood equations must be worked out for each distribution, the numerical estimation is usually non-trivial, the estimates can be heavily biased in small samples, and results can depend on starting values. Inference: every result is conditional on the model; maximizing the likelihood of a wrong model gives precise wrong answers.',
      authority: 'standard',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-ehandbook', 'Likelihood as the probability of the data given the model; maximum likelihood estimates maximize it; advantages and disadvantages', '§1.3.6.5.2 Maximum Likelihood', 'defines'],
        ['pishro-nik-2014', 'Maximum likelihood estimate as a value of θ that maximizes the likelihood function; maximum likelihood estimator', '§8.2.3 Maximum Likelihood Estimation', 'defines'],
      ],
    },
    {
      id: 'prior-distribution',
      title: 'prior distribution',
      type: 'concept',
      aliases: [{ term: 'prior', type: 'synonym' }],
      definition:
        'A probability distribution that expresses what is believed about an unknown parameter before the data at hand are observed.',
      scopeNote:
        'Covers the distribution placed on a parameter before the data. Bayesian inference, which combines it with the data into a posterior distribution, has its own entry; the posterior distribution and the credible interval are sections of that entry.',
      explanation:
        'The prior is the starting point of a Bayesian analysis. The SAGE Encyclopedia of Social Science Research Methods defines a prior distribution p(θ) as a probability distribution describing one’s subjective belief about an unknown quantity θ before observing a data set x, and describes Bayesian inference as combining it with the likelihood of the data to form the posterior distribution. Pishro-Nik describes the same step: we assume an initial guess about the distribution of the unknown Θ, called the prior distribution, and update it using Bayes’ rule after observing data. A prior can encode earlier studies, expert judgment, or deliberately little information.',
      use: 'Set a prior whenever you use Bayesian methods: from previous data where it exists, from expert elicitation, or as a weakly informative default. Check how much the conclusions change under reasonable alternative priors, and report the prior so that others can judge it.',
      example:
        'Past campaigns had click-through rates between 1% and 4%, most near 2%. A team testing a new email therefore uses a prior centered on 2% with most of its weight between 1% and 4%, then updates it with the clicks from the first 5,000 sends.',
      watchOut:
        'Fact: the SAGE entry describes four views of the prior: subjective probability, objective Bayes, penalized likelihood, and hierarchical models. Inference: with little data the prior can dominate the result, so a strong prior can hide what the data say. Opinion: the choice of prior is a modeling assumption and should be stated and tested like any other.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['sage-ssrm-2004-prior', 'Prior distribution as a distribution describing belief about an unknown quantity before observing data; combined with the likelihood into the posterior; four views', 'Entry Prior Distribution, opening', 'defines'],
        ['pishro-nik-2014', 'The initial guess about the distribution of Θ is called the prior distribution; updated with Bayes’ rule', '§9.1.0 Bayesian Inference', 'defines'],
      ],
    },
    {
      id: 'false-discovery-rate',
      title: 'false discovery rate',
      type: 'concept',
      aliases: [{ term: 'FDR', type: 'abbreviation' }],
      definition:
        'An error rate for a set of statistical tests equal to the expected proportion, among the rejected null hypotheses, of those that are in fact true, taken as zero when none are rejected.',
      scopeNote:
        'Covers the error rate and its control. The false discovery proportion in one data set, which cannot be known, is a section of this entry; the family-wise error rate, the chance of at least one false rejection, is the main alternative and is covered in multiple comparisons problem.',
      explanation:
        'When many hypotheses are tested, some rejections will be false. Benjamini and Hochberg let V be the number of true null hypotheses rejected and R the number rejected, define Q = V/R, the proportion of rejections that are errors, with Q = 0 when nothing is rejected, and define the FDR as its expectation, E(V/R). James and colleagues explain the choice: the proportion itself cannot be controlled, because the analyst cannot know which hypotheses are true, but its expectation can. Benjamini and Hochberg give a simple procedure that controls it. James and colleagues set it out: sort the m p-values, find the largest rank j whose p-value is below qj/m, and reject the hypotheses with the j smallest p-values.',
      use: 'Control the false discovery rate when you test many hypotheses and can accept a known share of false leads among the findings: screening thousands of genes, metrics, product segments, or features. Choose the level q in advance, apply the Benjamini-Hochberg procedure to the p-values, and report q with the list of discoveries.',
      example:
        'A team checks 200 customer segments for a change in churn. Controlling the FDR at 10% flags 20 segments; on average no more than about 2 of them are expected to be false alarms, which is acceptable for deciding where to look further.',
      watchOut:
        'Fact: Benjamini and Hochberg show that when all null hypotheses are true the FDR equals the family-wise error rate, and that otherwise it is smaller, so procedures that control it have more power. Fact: James and colleagues note there is no standard accepted threshold for the FDR, unlike the 0.05 convention for p-values. Inference: FDR control is an average over repetitions; any one list of discoveries may contain more false ones than q suggests.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['benjamini-hochberg-1995', 'Defines the FDR as the expectation of Q = V/(V+S), with Q = 0 when nothing is rejected; relation to the FWER; power', '§2.1 Definition of False Discovery Rate, p. 291', 'defines'],
        ['james-isl-2023', 'FDR = E(FDP) = E(V/R); FDP cannot be controlled; no standard threshold; Benjamini-Hochberg procedure', '§13.4.1 Intuition for the False Discovery Rate, eq. 13.9; §13.4.2', 'defines'],
      ],
    },

    // ST.MR Statistical models
    {
      id: 'statistical-model',
      title: 'statistical model',
      type: 'concept',
      aliases: [],
      definition:
        'A set of probability distributions on the sample space of an observation, usually indexed by parameters, that is assumed to contain the distribution that generated the data.',
      scopeNote:
        'Covers the formal object behind estimation and testing. A data model, which structures data for storage and use (DM), and a trained machine learning model (ML) are different concepts that share the word.',
      explanation:
        'A statistical model states what data could look like before they are seen. McCullagh, after Cox and Hinkley, writes that according to currently accepted theories a statistical model is a set of probability distributions on the sample space, and that a parameterized model is a parameter set with a function assigning a distribution to each parameter point. Rigollet’s lecture notes give the same formal definition: a pair of a sample space and a family of probability measures on it, indexed by a parameter set. Estimation picks the member of the family that best fits the data; a hypothesis test asks whether a smaller family is enough. Regression, time series, and survival models are all statistical models.',
      use: 'Write the model down before analyzing: which distributions are allowed, which parameters are unknown, and which assumptions, such as independence, it makes. Then check those assumptions against the data, because every estimate and p-value depends on them.',
      example:
        'For daily counts of website errors, an analyst assumes each day’s count follows a Poisson distribution with an unknown rate λ. The model is the set of all Poisson distributions, one for each positive λ; the data then estimate which λ fits.',
      watchOut:
        'Fact: McCullagh argues that the standard definition leaves out what applied work takes for granted, that a model must make sense and a parameter have a well-defined meaning, and redefines both in algebraic terms; he argues that inference needs a model that extends naturally to the units it is about, such as future units for prediction. Inference: a model is an assumption, not a discovery; a good fit does not prove it is the process that generated the data. Opinion: prefer the simplest model whose assumptions the data do not contradict.',
      authority: 'emerging',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['mccullagh-2002', 'A statistical model as a set of probability distributions on the sample space; parameterized model; critique of the standard definition', '§1 Introduction', 'defines'],
        ['rigollet-2016', 'Statistical model as a pair of a sample space and a family of probability measures indexed by a parameter set', 'Parametric Inference slides, Statistical model (1), formal definition, slide 3', 'defines'],
      ],
    },
    {
      id: 'logistic-regression',
      title: 'logistic regression',
      type: 'technique',
      aliases: [],
      definition:
        'A regression analysis method for a response with two categories that models the probability of one category as a function of explanatory variables, through a linear model on the log-odds scale.',
      scopeNote:
        'Covers the model and its use for estimation and prediction. Extensions to more than two categories are sections of this entry. Classification as a machine learning task (ML.LP) often uses it but is a different concept.',
      explanation:
        'Logistic regression models a probability rather than the outcome itself. James and colleagues explain that, rather than modeling a response Y with two categories directly, it models the probability that Y belongs to a particular category, using the logistic function so that predictions stay between 0 and 1; equivalently, the log-odds is linear in the predictors. Çetinkaya-Rundel and Hardin define it as a generalized linear model where the outcome is a two-level categorical variable, with the outcome 1 occurring with probability p and 0 with probability 1 − p. The coefficients are estimated by maximum likelihood, and each one gives the change in log-odds for a one-unit change in its predictor.',
      use: 'Use it when the outcome is yes or no: churn, default, conversion, a positive test. It gives interpretable effects and calibrated probabilities that can be turned into decisions by choosing a threshold that reflects the costs of each kind of error.',
      example:
        'A lender models whether each borrower defaults within a year from income and current balance. The fitted model gives each applicant a probability of default, and the lender declines applications above 10% rather than the default threshold of 50%, because a missed default costs more than a lost customer.',
      watchOut:
        'Fact: James and colleagues note that a lower threshold than 0.5 may be used when the costs of the two errors differ. Inference: a coefficient is a change in log-odds, not in probability, so the effect on the probability depends on where an individual starts. Inference: it assumes the log-odds is linear in the predictors, so curved effects and interactions must be added explicitly. Fact: its name says regression, but it is widely used for classification (ISL ch. 4).',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['james-isl-2023', 'Logistic regression models the probability that Y belongs to a category; logistic function; log-odds; maximum likelihood; thresholds', '§4.3 Logistic Regression; §4.3.1 to §4.3.2', 'defines'],
        ['cetinkaya-rundel-hardin-2024', 'Logistic regression as a generalized linear model for a two-level categorical outcome', '§9.2 Modelling the probability of an event', 'defines'],
      ],
    },
    {
      id: 'autocorrelation',
      title: 'autocorrelation',
      type: 'concept',
      aliases: [],
      definition:
        'A correlation coefficient between values of the same time series at times separated by a fixed interval, the lag.',
      scopeNote:
        'Covers correlation of a series with its own past. The autocorrelation function, the set of autocorrelations at all lags, is a section of this entry. Correlation between two different variables is the correlation coefficient (AB.ED).',
      explanation:
        'Autocorrelation measures how much a series resembles a delayed copy of itself. The NIST/SEMATECH e-Handbook defines it as a correlation coefficient, but between two values of the same variable at times x_i and x_(i+k) rather than between two different variables, and assumes equally spaced observations. Hyndman and Athanasopoulos define it as measuring the linear relationship between lagged values of a time series: r1 relates each value to the one before, r2 to the one two steps back, and so on. Plotted against the lag, they reveal patterns: a trended series has positive autocorrelations that slowly decrease, and a seasonal one has larger autocorrelations at multiples of the seasonal period.',
      use: 'Compute it to check whether a series, or the residuals of a model, is random: the NIST handbook uses the lag-1 value to detect non-randomness. Use the pattern across lags to identify seasonality and to choose time series models such as ARIMA models.',
      example:
        'Hourly electricity demand is strongly correlated with demand 24 hours earlier and 168 hours earlier. The autocorrelations at lags 24 and 168 are high, revealing the daily and weekly cycles.',
      watchOut:
        'Fact: the NIST handbook notes the formula assumes equally spaced observations. Inference: most methods for independent data, including standard confidence intervals, understate uncertainty when residuals are autocorrelated. Inference: autocorrelation measures linear dependence only, so a series can be predictable in a non-linear way and still show little autocorrelation.',
      authority: 'standard',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-ehandbook', 'Autocorrelation as a correlation coefficient between two values of the same variable at different times; equal spacing; lag-1 use for randomness', '§1.3.5.12 Autocorrelation', 'defines'],
        ['hyndman-fpp3', 'Autocorrelation measures the linear relationship between lagged values of a time series; autocorrelation coefficients by lag; trend and seasonality in the ACF', '§2.8 Autocorrelation', 'defines'],
      ],
    },
    {
      id: 'forecasting',
      title: 'forecasting',
      type: 'technique',
      aliases: [{ term: 'statistical forecasting', type: 'synonym' }],
      definition:
        'The prediction of future values of a quantity, usually of a time series, as accurately as possible from the information available, including historical data and knowledge of future events.',
      scopeNote:
        'Covers predicting future values from data. Goals and plans, which say what an organization wants to happen and how, are different activities. Predictions of a current but unknown value by a trained model are ML.',
      explanation:
        'A forecast is a statement about what will happen, made with the evidence at hand. Hyndman and Athanasopoulos define forecasting as predicting the future as accurately as possible, given all of the information available, including historical data and knowledge of any future events that might impact the forecasts. Ault, Liao, and Musolino describe it as the goal of time series analysis: making predictions, or extrapolations, about future values of a series. Methods range from simple rules, such as repeating the last value, to exponential smoothing, ARIMA, and regression models; good practice gives each forecast with a prediction interval.',
      use: 'Forecast when a decision depends on a future quantity: stock to order, staff to roster, capacity to buy. Start with simple benchmark methods, compare candidates on data held back from fitting, and give the forecast as a range as well as a single number.',
      example:
        'A call center forecasts calls for each half hour of next week from two years of history, adjusted for a known public holiday. The forecast and its 80% interval set how many agents are scheduled.',
      watchOut:
        'Fact: Hyndman and Athanasopoulos warn that forecasting is often confused with goals and planning, which are three different things. Fact: Ault, Liao, and Musolino note that accuracy decreases the further ahead the forecast. Fact: the sources differ in scope (S2): Hyndman and Athanasopoulos cover any information available, Ault and colleagues frame it within time series analysis. Inference: a forecast that is used to set targets stops being a neutral prediction.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['hyndman-fpp3', 'Forecasting as predicting the future as accurately as possible given all information available; distinct from goals and planning', '§1.2 Forecasting, goals and planning', 'defines'],
        ['ault-2025-pds', 'Forecasting as making predictions or extrapolations about future values of a time series; accuracy falls with horizon', '§5.1 Introduction to Time Series Analysis', 'defines'],
      ],
    },
    {
      id: 'exponential-smoothing',
      title: 'exponential smoothing',
      type: 'technique',
      aliases: [],
      definition:
        'A time series method that computes each smoothed value or forecast as a weighted average of past observations, with weights that decrease exponentially as the observations get older.',
      scopeNote: 'Covers the family of methods. Simple, trend, and seasonal (Holt-Winters) forms are sections of this entry.',
      explanation:
        'Exponential smoothing trusts recent data more than old data. The NIST/SEMATECH e-Handbook describes it as weighting past observations with exponentially decreasing weights, unlike a moving average, which weights them equally, with one or more smoothing parameters to be estimated that set how quickly the weights fall. Hyndman and Athanasopoulos state that forecasts from exponential smoothing methods are weighted averages of past observations, with weights decaying exponentially as the observations get older, and trace the methods to Brown, Holt, and Winters in the late 1950s. Extensions add a trend and a seasonal component, each with its own smoothing parameter.',
      use: 'Use it for quick, reliable forecasts of many series, such as demand for thousands of products, where each series needs little attention. Choose the form that matches the data, with or without trend and seasonality, estimate the smoothing parameters from the history, and check forecasts on held-back data.',
      example:
        'A bakery forecasts tomorrow’s bread sales as 0.3 times today’s sales plus 0.7 times today’s forecast. Each day’s sales thus count for 30%, yesterday’s for 21%, and the weights keep shrinking further back.',
      watchOut:
        'Fact: the NIST handbook notes that the smoothing parameters must be chosen or estimated, and they determine the weights. Fact: Hyndman and Athanasopoulos say the framework generates reliable forecasts quickly for a wide range of series. Inference: simple exponential smoothing has no trend term, so on a growing series its forecasts lag behind.',
      authority: 'standard',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-ehandbook', 'Exponential smoothing weights past observations with exponentially decreasing weights; contrast with moving averages; smoothing parameters', '§6.4.3 What is Exponential Smoothing?', 'defines'],
        ['hyndman-fpp3', 'Forecasts from exponential smoothing are weighted averages of past observations with exponentially decaying weights; origins; reliability', 'Ch. 8 Exponential smoothing, introduction', 'defines'],
      ],
    },
    {
      id: 'prediction-interval',
      title: 'prediction interval',
      type: 'concept',
      aliases: [],
      definition:
        'An interval computed from observed data within which a future observation is expected to lie with a specified probability.',
      scopeNote:
        'Covers intervals for a future value. An interval for a population parameter is a confidence interval; a tolerance interval, which covers a stated share of the population, is a third kind.',
      explanation:
        'A forecast is more useful with a range around it. Hyndman and Athanasopoulos define a prediction interval as an interval within which we expect the future value to lie with a specified probability; for a normal forecast distribution the 95% interval is the forecast plus or minus 1.96 times the forecast standard deviation. Weisstein’s MathWorld defines it as a statistical interval constructed from observed data to contain a future observation with a specified coverage probability, and notes that it accounts both for uncertainty in the estimated parameters and for the random variation of the future observation itself, which is why it is wider than a confidence interval for the mean.',
      use: 'Give a prediction interval with every forecast or individual prediction that drives a decision: stock levels, capacity, staffing. Choose the coverage to match the cost of being wrong, such as 95% for safety stock, and check on past data that about that share of actual values fell inside.',
      example:
        'A forecast says a store will sell 120 umbrellas next week, with a 95% prediction interval from 85 to 155. Stocking 155 covers demand in about 19 weeks out of 20.',
      watchOut:
        'Fact: MathWorld distinguishes it from a confidence interval for a parameter and from a tolerance interval. Fact: Hyndman and Athanasopoulos note that intervals widen as the forecast horizon grows. Inference: intervals computed from a model ignore uncertainty about whether the model is right, so in practice they are often too narrow.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['hyndman-fpp3', 'A prediction interval gives an interval within which the future value is expected to lie with a specified probability; multipliers; widening with horizon', '§5.5 Distributional forecasts and prediction intervals', 'defines'],
        ['weisstein-mathworld', 'Prediction interval as a statistical interval from observed data containing a future observation with specified coverage; differs from confidence and tolerance intervals', 'entry Prediction Interval', 'defines'],
      ],
    },
    {
      id: 'survival-analysis',
      title: 'survival analysis',
      type: 'technique',
      aliases: [
        { term: 'failure time analysis', type: 'synonym' },
      ],
      definition:
        'A statistical analysis of the time until an event of interest occurs, using methods that allow for times that are censored, that is, not fully observed because the event had not happened when observation ended.',
      scopeNote: 'Covers time-to-event analysis in general; the event need not be death. Hazard functions, survival curves, and the Cox proportional hazards model are sections of this entry.',
      explanation:
        'Survival analysis answers how long until something happens. Hernán and Robins state that the term, or the equivalent failure time analysis, applies to any analyses about time to an event, such as death, marriage, or infection, and that it needs special techniques because for many individuals the event occurs after the study has ended and is therefore unknown. James and colleagues describe it as a regression approach specialized to the setting in which the output variable is censored, that is, not fully observed. Censored individuals still count: they show that the event had not happened by the time they were last seen.',
      use: 'Use it when the outcome is a duration and some durations are not yet complete: time to customer churn, to equipment failure, to loan default, to a patient’s recovery. Record the start time, the time of the event or of the last observation, and whether the event occurred, then estimate survival curves or fit a survival model.',
      example:
        'A subscription service studies time to cancellation for customers who joined over the past two years. Customers still subscribed today are censored: their full duration is unknown, but survival analysis uses the fact that they lasted at least this long.',
      watchOut:
        'Fact: the sources frame it differently (S2): Hernán and Robins as any analysis of time to an event, James and colleagues as a regression approach for censored outcomes; both make censoring the defining difficulty. Fact: Hernán and Robins note that administrative censoring at the end of follow-up is not the only kind. Inference: dropping censored records, or treating them as events, biases the results.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['hernan-robins-2026', 'Survival analysis, or failure time analysis, as any analysis of time to an event; special techniques because of censoring; administrative censoring', 'ch. 17 Causal survival analysis, opening; §17.1', 'defines'],
        ['james-isl-2023', 'Survival analysis as a regression approach specialized to censored outputs; time until an event', 'ch. 1, Organization of This Book; ch. 11 opening', 'defines'],
      ],
    },

    // ST.EC Experiments
    {
      id: 'randomized-experiment',
      title: 'randomized experiment',
      type: 'design',
      aliases: [
        { term: 'randomised experiment', type: 'synonym' },
        { term: 'randomized controlled experiment', type: 'synonym' },
      ],
      definition:
        'An experiment in which the researcher controls the assignment of units to treatments and makes it by a random mechanism, so that assignment does not depend on any characteristic of the units.',
      scopeNote:
        'Covers the study design. Planning which factors and levels to test is design of experiments; the online form run on digital products is the A/B test. Random selection of units from a population is probability sampling (ST.SD).',
      explanation:
        'Randomization makes treatment groups comparable. Athey and Imbens, following Cochran, define randomized experiments as settings where the assignment mechanism does not depend on characteristics of the units, observed or unobserved, and the researcher controls the assignments; in observational studies the researcher does not. Diez, Barr, and Çetinkaya-Rundel define an experiment as a study in which researchers assign treatments to cases, and call it a randomized experiment when the assignment includes randomization, such as a coin flip. Because chance alone decides who gets which treatment, other causes of the outcome are balanced on average, and a difference in outcomes can be attributed to the treatment.',
      use: 'Run one when you can choose who receives a treatment and need to know its effect: a new drug, a price, a process change. Define the units, the treatments, and the outcome, assign at random, keep the assignment fixed whatever happens next, and analyze units in the groups they were assigned to.',
      example:
        'A city wants to know whether text reminders reduce missed medical appointments. It randomly assigns 5,000 booked patients to receive a reminder or not, and compares the share of missed appointments in the two groups.',
      watchOut:
        'Fact: Athey and Imbens note a long tradition of viewing randomized experiments as the most credible design for causal inference, but also report critics who argue they deserve no special priority. Fact: Hernán and Robins note that randomized experiments are still exposed to selection bias, for instance from which participants end up in the analysis. Inference: randomization protects the comparison within the study, not the step from the study population to another one.',
      authority: 'emerging',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'acquire'],
      reviewed: '2026-12-10',
      sources: [
        ['athey-imbens-2016', 'Randomized experiments as settings where assignment does not depend on unit characteristics and the researcher controls it; credibility debate; contrast with observational studies', '§2 Randomized Experiments and Validity; §2.1', 'defines'],
        ['diez-openintro-stats', 'Experiments assign treatments to cases; with randomization they are called randomized experiments; principles of experimental design', '§1.6 Experiments', 'defines'],
        ['hernan-robins-2026', 'Selection bias can arise in randomized experiments', 'ch. 8 opening'],
      ],
    },
    {
      id: 'causal-inference',
      title: 'causal inference',
      type: 'technique',
      aliases: [],
      definition:
        'A process of drawing conclusions from data about cause and effect, by estimating how an outcome would change if an event, choice, or treatment were different.',
      scopeNote:
        'Covers the field and its methods as a whole. The quantity it estimates is the causal effect; the main tools, such as randomized experiments, causal diagrams, propensity scores, and instrumental variables, have their own entries.',
      explanation:
        'Causal inference asks what would happen if something were changed, not only what goes with what. Cunningham defines it as the leveraging of theory and deep knowledge of institutional details to estimate the impact of events and choices on a given outcome of interest. Yao and colleagues define it as the process of drawing a conclusion about a causal connection based on the conditions of the occurrence of an effect, and contrast it with inference of correlation: it analyzes how the effect responds when the cause is changed. Two main frameworks express its assumptions, potential outcomes and causal diagrams, and its methods range from randomized experiments to adjustment, matching, and instrumental variables for observational data.',
      use: 'Reach for it whenever a decision depends on the effect of an action: launching a feature, changing a policy, treating a patient. State the causal question and the comparison, draw the assumed causal structure, then choose a design that can identify the effect from the data available.',
      example:
        'A charity sees that donors who receive a thank-you call give more the next year. Causal inference asks how much more a donor would give because of the call, and the charity answers it by randomly choosing which new donors are called.',
      watchOut:
        'Fact: Yao and colleagues stress that correlation does not imply causation, the reason the field exists. Fact: Cunningham’s definition makes theory and institutional knowledge part of the method; the data alone are not enough. Inference: every causal conclusion from observational data rests on assumptions that the data cannot fully test, such as no unmeasured confounding.',
      authority: 'emerging',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['cunningham-2021-mixtape', 'Causal inference as leveraging theory and institutional knowledge to estimate the impact of events and choices on an outcome', '§1.1 What Is Causal Inference?', 'defines'],
        ['yao-2020-survey', 'Causal inference as drawing a conclusion about a causal connection from the conditions of occurrence of an effect; contrast with correlation', '§1 Introduction', 'defines'],
      ],
    },
    {
      id: 'simpsons-paradox',
      title: 'Simpson’s paradox',
      type: 'concept',
      aliases: [],
      definition:
        'A statistical phenomenon in which an association between two variables in a population disappears or reverses when the population is divided into subpopulations according to a third variable.',
      scopeNote: 'Covers reversals and disappearances of association under aggregation. Confounding, one common cause of such reversals, has its own entry.',
      explanation:
        'The same data can show opposite associations depending on how they are grouped. Sprenger and Weinberger define the paradox as an association between two variables in a population that emerges, disappears, or reverses when the population is divided into subpopulations, and trace it to Pearson (1899), Yule (1903), and Simpson (1951). Pearl defines it as the association between two variables reversing sign upon conditioning on a third variable, whatever its value. A classic case: Berkeley admitted men at a higher rate overall, yet no department favored men, because women applied more often to departments that admitted few applicants. Pearl argues that the paradox is resolved by causal reasoning: whether the aggregated or the separated figures answer the question depends on the causal role of the third variable.',
      use: 'Suspect it whenever a comparison of rates mixes groups of very different sizes or compositions: hospitals with different case mixes, sales channels with different customers, A/B tests whose traffic shifted between segments. Compare the figures within groups as well as overall, and decide which to report from the causal structure, not from which looks better.',
      example:
        'Support team A resolves 80% of tickets and team B 75%. Within easy tickets and within hard tickets, B resolves a higher share than A; A looks better overall only because it receives mostly easy tickets.',
      watchOut:
        'Fact: the sources differ in scope (S2): Pearl restricts the term to a reversal of sign, while Sprenger and Weinberger include associations that emerge or disappear. Fact: Pearl reports that early writers observed associations that disappear rather than reverse. Fact: Sprenger and Weinberger stress that the cases are mathematically unproblematic; the surprise is psychological. Inference: neither the pooled nor the split figures are always right; statistics alone cannot choose between them.',
      authority: 'emerging',
      roles: [
        { role: 'data-analyst', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'information-analyst', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['sprenger-weinberger-2021-sep-simpson', 'Simpson’s paradox as an association that emerges, disappears, or reverses when a population is divided; history; Berkeley case; not mathematically problematic', 'opening paragraph; §1; §5.5', 'defines'],
        ['pearl-2014-simpson', 'Simpson’s paradox as a sign reversal of association upon conditioning on a third variable; history; causal resolution', '§1 The History', 'defines'],
      ],
    },
    // ST.PD Probability
    {
      id: 'level-of-measurement',
      title: 'level of measurement',
      type: 'concept',
      aliases: [
        { term: 'scale of measurement', type: 'synonym' },
        { term: 'measurement scale', type: 'synonym' },
        { term: 'levels of measurement', type: 'variant' },
      ],
      definition:
        'A property of how a variable is measured that classifies its scale as nominal, ordinal, interval, or ratio, according to which transformations leave the meaning of its values unchanged, and so which comparisons and statistics are meaningful.',
      explanation:
        'Illowsky and Dean define the level of measurement as the way a set of data is measured, and give four levels. Nominal data are categories with no order, such as colors. Ordinal data have an order, but the differences between values cannot be measured, such as a ranking of national parks. Interval data are numeric with meaningful differences but no true zero, such as temperature in degrees Celsius, so ratios mean nothing. Ratio data have a true zero, so ratios can be calculated, such as exam scores out of 100. Velleman and Wilkinson explain that Stevens built this hierarchy in 1946 from the transformations under which each scale keeps its meaning: order-preserving changes for ordinal, linear changes for interval, and changes that preserve ratios for ratio scales. Stevens classified statistics as permissible or not for each level.',
      use: 'Check the level of each variable before summarizing or testing it. Use counts and the mode for nominal data, medians and rank-based methods for ordinal data, and means and differences for interval data; reserve statements such as "twice as large" for ratio data.',
      example:
        'A survey records region (nominal), satisfaction from 1 to 5 (ordinal), temperature on the day of the visit in degrees Celsius (interval), and amount spent (ratio). The analyst reports the most common region, the median satisfaction, the mean temperature, and that one segment spends twice as much as another, but not that 20 degrees is twice as warm as 10.',
      watchOut:
        'Fact: Velleman and Wilkinson argue that the typology is misleading when used to choose statistical methods: it does not describe the attributes of real data that matter for analysis, and some data fit none of the four levels. Fact: they note that statisticians criticized it from the start, although textbooks adopted it widely. Inference: averaging ordinal ratings is common and sometimes useful, but its result depends on treating the gaps between ratings as equal. Inference: a numeric storage type does not make a variable interval or ratio; codes such as postal codes are nominal.',
      authority: 'established',
      roles: [
        { role: 'data-analyst', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['illowsky-dean-2023', 'Level of measurement as the way a set of data is measured; nominal, ordinal, interval, and ratio levels with examples', '§1.3 Frequency, Frequency Tables, and Levels of Measurement, Levels of Measurement', 'defines'],
        ['velleman-wilkinson-1993', 'Stevens’s hierarchy of data scales by invariance under classes of transformations; permissible statistics; criticisms and failures of the typology', '§1 Stevens’s typology of data; introduction and later sections, pp. 65-72', 'after:stevens-1946'],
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
  // ST.PD
  ['random-variable', 'requires', 'probability', 'A random variable is defined so that probabilities can be attached to its values.'],
  ['variance', 'requires', 'expected-value', 'Variance is the expected squared deviation from the expected value, so the expected value comes first.'],
  ['variance', 'requires', 'random-variable', 'The variance of a distribution is defined for a random variable.'],
  ['statistical-independence', 'requires', 'conditional-probability', 'Independence means the conditional probability of an event equals its unconditional probability.'],
  [
    'law-of-large-numbers',
    'confused_with',
    'central-limit-theorem',
    'The law of large numbers says the sample mean gets close to the population mean; the central limit theorem describes the normal shape of its variation around it.',
  ],
  // ST.SD
  ['sample-statistics', 'requires', 'population-statistics', 'A sample is a subset of a population, so the population must be defined first.'],
  ['simple-random-sampling', 'kind_of', 'probability-sampling', 'Simple random sampling is the probability sampling method that gives every unit and every group of n the same chance.'],
  [
    'observational-study',
    'contrasts_with',
    'randomized-experiment',
    'Two designs for the same question: an observational study records treatments as they occur, a randomized experiment assigns them by chance.',
  ],
  [
    'selection-bias',
    'confused_with',
    'confounding',
    'Confounding comes from common causes of treatment and outcome; selection bias comes from how units entered the analysis, and can occur even in a randomized experiment.',
  ],
  ['selection-bias', 'requires', 'population-statistics', 'Selection bias is a systematic difference between the units included and the population of interest, so the population must be defined first.'],
  // ST.EH
  ['estimator', 'requires', 'sample-statistics', 'An estimator is a function of sample data, so the sample comes first.'],
  ['estimator', 'requires', 'random-variable', 'Because the sample is random, an estimator is a random variable with its own distribution.'],
  ['maximum-likelihood-estimation', 'kind_of', 'estimator', 'Maximum likelihood is the estimator that chooses the parameter values making the observed data most probable.'],
  ['maximum-likelihood-estimation', 'requires', 'statistical-model', 'The likelihood is defined only by an assumed probability model for the data.'],
  ['prior-distribution', 'kind_of', 'probability-distribution', 'A prior is a probability distribution placed on an unknown parameter before the data are seen.'],
  ['prior-distribution', 'part_of', 'bayesian-inference', 'Every Bayesian analysis starts from a prior, which it updates with the data.'],
  ['false-discovery-rate', 'requires', 'multiple-comparisons-problem', 'The false discovery rate is an error rate designed for the multiple comparisons problem.'],
  ['false-discovery-rate', 'requires', 'p-value', 'The Benjamini-Hochberg procedure controls the rate by comparing ranked p-values with thresholds.'],
  // ST.MR
  ['statistical-model', 'requires', 'probability-distribution', 'A statistical model is a set of probability distributions, so the distribution comes first.'],
  ['logistic-regression', 'kind_of', 'regression-analysis', 'Logistic regression is the regression analysis method for a response with two categories.'],
  ['logistic-regression', 'requires', 'maximum-likelihood-estimation', 'Logistic regression coefficients are estimated by maximum likelihood.'],
  ['autocorrelation', 'requires', 'time-series', 'Autocorrelation is computed between values of one time series at different lags.'],
  ['forecasting', 'requires', 'time-series', 'Statistical forecasting extrapolates the history of a time series.'],
  ['exponential-smoothing', 'requires', 'time-series', 'Exponential smoothing weights the past observations of a time series.'],
  [
    'prediction-interval',
    'confused_with',
    'confidence-interval',
    'A prediction interval is for a single future observation; a confidence interval is for a population parameter, and is narrower because it omits the observation’s own variation.',
  ],
  ['survival-analysis', 'requires', 'probability-distribution', 'A survival analysis estimates the distribution of the time to an event, so probability distributions come first.'],
  // ST.EC
  ['randomized-experiment', 'requires', 'design-of-experiments', 'A randomized experiment is planned with the methods of design of experiments.'],
  ['causal-inference', 'requires', 'causal-effect', 'Causal inference estimates causal effects, so the target quantity must be defined first.'],
  [
    'simpsons-paradox',
    'confused_with',
    'confounding',
    'Simpson’s paradox is the observed reversal of an association under aggregation; confounding is one causal structure that can produce it, and not every reversal comes from confounding.',
  ],
  ['simpsons-paradox', 'requires', 'conditional-probability', 'The paradox compares associations computed within subpopulations, that is, conditional on a third variable, with the pooled association.'],
  // E15: existing entries whose genus is a new entry (side A is existing; the lead splices them as needed)
  ['conditional-probability', 'kind_of', 'probability', 'A conditional probability is a probability computed given that another event has occurred.'],
  ['p-value', 'kind_of', 'probability', 'A p-value is a probability computed under the null hypothesis.'],
  ['significance-level', 'kind_of', 'probability', 'The significance level is a probability of false rejection fixed before the test.'],
  ['statistical-power', 'kind_of', 'probability', 'Power is the probability that a test rejects a false null hypothesis.'],
  ['a-b-test', 'kind_of', 'randomized-experiment', 'An A/B test is a randomized experiment run on a live digital product.'],
    // Cross-domain links (scripts/link-batch.ts)
    ['autocorrelation', 'kind_of', 'correlation-coefficient', 'Autocorrelation is a correlation coefficient computed between a time series and its own lagged values (genus of the definition; E15 once that entry is admitted).'],
    ['statistical-model', 'confused_with', 'data-model', 'A statistical model is a set of probability distributions assumed to generate the data; a data model structures how data are stored and related.'],
    ['variance', 'related_to', 'measure-of-scale', 'The variance of a data set is one measure of scale; the variance of a distribution is the quantity it estimates.'],
    ['selection-bias', 'confused_with', 'algorithmic-bias', 'Selection bias is a distortion from how units enter a study; algorithmic bias is unfairness in an AI system\'s outcomes, which unrepresentative training data can cause.'],
    ['forecasting', 'related_to', 'exploratory-data-analysis', 'Plotting a series to see trend, seasonality, and breaks comes before choosing a forecasting method.'],
    ['logistic-regression', 'related_to', 'classification-machine-learning', 'Logistic regression is a probability model often used as a classifier once a threshold is chosen.'],
  // ST.PD
  ['level-of-measurement', 'related_to', 'statistical-hypothesis-test', 'Stevens tied each level to the statistics permissible on it, and the choice between parametric and rank-based tests still starts from the level of the variable.'],
    // Cross-domain links (scripts/link-batch.ts)
    ['level-of-measurement', 'confused_with', 'data-type', 'A data type says how values are stored and which operations the system allows; a level of measurement says what the values mean, so an integer column can hold nominal codes.'],
  ],
};
