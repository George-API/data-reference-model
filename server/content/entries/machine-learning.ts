import type { DomainContent } from '../types.ts';

// ML Machine learning. Wave 1: ML.LP, ML.PD, ML.FR, ML.EV, ML.OP, ML.RS (prompts/ENTITIES.md, 2026-11-25).
// Placement and why-lines: data/pipeline/batch/machine-learning.json (merged into shared/framework.ts PLACEMENTS by the lead).
// Sources: server/content/sources.ts.
export const content: DomainContent = {
  domainId: 'machine-learning',
  entries: [
    // ML.LP Learning paradigms and methods
    {
      id: 'supervised-learning',
      title: 'supervised learning',
      type: 'technique',
      aliases: [{ term: 'supervised machine learning', type: 'synonym' }],
      definition:
        'A machine learning approach in which a model learns, from training examples that each carry a known target label or output value, to predict that target for new inputs.',
      scopeNote:
        'Covers learning from supplied targets. Learning from targets generated out of unlabelled data is self-supervised learning; learning structure with no targets at all is unsupervised learning (ML.PD). Statistical regression models, judged by inference about their parameters, are ST.MR.',
      explanation:
        'Each training example pairs an input, described by its features, with the output the model should produce. NIST AI 100-2 defines the approach as one in which a model learns to predict explicit, often human-generated, labels or output values for data. Goodfellow and colleagues describe it as observing examples of an input and an associated value, then learning to predict the value from the input, usually by estimating the conditional distribution of the output given the input. In the training stage the model is optimised to minimise a loss function on the labelled data, and it is validated and tested before it is deployed. When the predicted labels are discrete classes the task is classification; when they are continuous it is regression.',
      use: 'Choose supervised learning when the outcome you want to predict has been recorded for enough past cases, such as whether a loan defaulted or what a house sold for. Define the target precisely, check that it is known at the moment a prediction would be made, gather labelled examples that resemble the cases the model will meet, and hold some back to measure performance on new data.',
      example:
        'A hospital trains a model on 50,000 past admissions, each labelled with whether the patient was readmitted within 30 days. Given a new patient’s record at discharge, the model predicts the chance of readmission so that staff can plan follow-up calls.',
      watchOut:
        'Fact: Murphy, citing Pearl, calls supervised learning essentially "glorified curve fitting": the model learns only the mapping present in its labelled examples. Inference: labels are often the costliest and least checked part of the data, and a model reproduces their errors and biases. Inference: a target recorded after the moment of prediction, or derived from information that is not yet known then, leaks the answer into training. Opinion: agree how each label was produced, and by whom, before training on it.',
      authority: 'standard',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-ai-100-2e2025', 'Defines supervised learning as a model learning to predict explicit (often human-generated) labels or output values; training minimises a loss; classification versus regression', '§2.1.1', 'defines'],
        ['goodfellow-2016', 'Supervised learning observes x and an associated y and learns to predict y from x, usually by estimating p(y | x)', '§5.1.3', 'defines'],
        ['murphy-2022', 'Learning a mapping from inputs to outputs; "glorified curve fitting"', '§1.2', 'defines'],
        ['iso-iec-23053-2022', 'Supervised machine learning as a named approach (heading read in the preview contents)', 'Contents, §7.2'],
      ],
    },
    {
      id: 'self-supervised-learning',
      title: 'self-supervised learning',
      type: 'technique',
      aliases: [{ term: 'self-supervised machine learning', type: 'synonym' }],
      definition:
        'A machine learning approach in which a model is trained to predict targets that are generated automatically from unlabelled data, such as a hidden part of an input predicted from the rest.',
      scopeNote:
        'Covers the approach. Pre-training, the training phase that usually applies it to a large model, is explained here; adapting the pre-trained model to a task is fine-tuning. Learning structure with no targets at all is unsupervised learning (ML.PD).',
      explanation:
        'Labelled data are scarce and costly, but unlabelled data are plentiful. Self-supervised learning builds a prediction task out of the data themselves, so the true answers can be inferred automatically: hide words in a sentence and predict them from their context, or predict a colour image from a grayscale one. NIST AI 100-2 defines it as relying on implicit labels generated from unstructured data rather than explicit, human-created labels, which enables training on very large data sets, and notes that solving the task requires the model to capture essential features or relationships within the data. NIST describes pre-training as the phase in which a model learns general patterns from vast unlabelled data, such as through self-supervised learning, and notes that generative pre-trained transformers, the predominant architecture for large language models, are pre-trained this way.',
      use: 'Reach for it when you hold far more unlabelled than labelled data in a domain, such as text, images, logs, or sensor readings. Pre-train on the unlabelled data with a task that forces the model to learn their structure, then fine-tune or attach a small supervised model using the labelled examples you have. More often, start from a model that someone else pre-trained this way.',
      example:
        'A bank has ten million unlabelled customer service emails and 2,000 tagged by topic. It pre-trains a language model to predict masked words across all the emails, then fine-tunes it on the 2,000 tagged ones to classify new emails by topic.',
      watchOut:
        'Fact: authorities file it differently. NIST AI 100-2 defines self-supervised and unsupervised learning as separate types of machine learning, while Murphy presents self-supervised learning as an approach to unsupervised learning that creates proxy supervised tasks from unlabelled data. Fact: in NIST’s definitions the two differ in that self-supervised learning trains against targets inferred from the data, while unsupervised learning learns patterns with no targets. Inference: a model pre-trained on broad public data carries that data’s gaps and biases into every task built on it. Opinion: say which sense you mean when you call a method unsupervised.',
      authority: 'standard',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-ai-100-2e2025', 'Defines self-supervised learning (implicit labels generated from the data; true labels inferred automatically); pre-training; GPT pre-trained by it', 'Appendix A, "self-supervised learning", "pre-training", "generative pre-trained transformer"', 'defines'],
        ['murphy-2022', 'Self-supervised learning as an approach to unsupervised learning that creates proxy supervised tasks from unlabelled data', '§1.3.3', 'defines'],
        ['iso-iec-23053-2022', 'Self-supervised machine learning as a named approach (heading read in the preview contents)', 'Contents, §7.5'],
      ],
    },
    {
      id: 'reinforcement-learning',
      title: 'reinforcement learning',
      type: 'technique',
      aliases: [
        { term: 'RL', type: 'abbreviation' },
        { term: 'reinforcement machine learning', type: 'synonym' },
      ],
      definition:
        'A machine learning approach in which an agent learns which actions to take in an environment, by trying them and receiving feedback, so as to maximise a numerical reward over time.',
      explanation:
        'There are no labelled examples of the right action. Sutton and Barto define reinforcement learning as learning what to do, how to map situations to actions, so as to maximise a numerical reward signal: the learner is not told which actions to take and must discover which ones yield the most reward by trying them. Actions can affect not only the immediate reward but also the next situation and all later rewards, so trial-and-error search and delayed reward are its two most important distinguishing features. NIST AI 100-2 defines it as a model learning to optimise its behaviour according to a reward function by interacting with and receiving feedback from an environment, the agent learning a policy that maximises its reward. A challenge peculiar to it is the trade-off between exploration and exploitation.',
      use: 'Use it for sequential decisions where each choice changes what happens next and success is measured as reward over time: control, game play, resource allocation, or tuning how a system responds. It needs an environment the agent can act in safely and often, so most applications train in a simulator or on logged interactions before acting for real.',
      example:
        'A data centre trains an agent to set cooling fans. Each minute it observes temperatures and load, chooses fan speeds, and receives a reward that falls with energy use and drops sharply if any rack overheats. Over many simulated days it learns settings that save energy without breaching temperature limits.',
      watchOut:
        'Fact: Sutton and Barto note that the agent must exploit actions it already knows to be rewarding yet explore actions it has not tried, and that rewards may be delayed, so the effect of one action can show only much later. Inference: an agent maximises the reward as written, not the goal behind it, so a reward that omits part of the goal can be gamed. Inference: exploring in a live system costs real money or causes real harm, which is why simulators are used. Inference: the agent here is a learner in an environment, not an AI agent that uses tools on a user’s behalf.',
      authority: 'standard',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-ai-100-2e2025', 'Defines reinforcement learning as a model optimising its behaviour according to a reward function by interacting with an environment; an agent learning an optimal policy', 'Appendix A, "reinforcement learning"; §2.1.1', 'defines'],
        ['sutton-barto-2018', 'Learning how to map situations to actions to maximise a numerical reward signal; trial-and-error search and delayed reward; exploration versus exploitation', '§1', 'defines'],
        ['murphy-2022', 'An agent learning how to interact with its environment through a policy', '§1.4', 'defines'],
        ['iso-iec-23053-2022', 'Reinforcement machine learning as a named approach (heading read in the preview contents)', 'Contents, §7.6'],
      ],
    },
    {
      id: 'fine-tuning',
      title: 'fine-tuning',
      type: 'technique',
      aliases: [{ term: 'finetuning', type: 'variant' }],
      definition:
        'A training technique that adapts a pre-trained model to a specific task or domain by continuing to train it on a smaller, task-specific data set.',
      scopeNote:
        'Covers adapting a model by changing its parameters. The pre-training it starts from usually uses self-supervised learning. Supplying knowledge to a model at the moment of use, without retraining, is retrieval-augmented generation (ML.RS).',
      explanation:
        'Training a large model from scratch needs data and compute that few tasks have. Fine-tuning starts from a model already trained on a large source data set and trains it further on the target task. NIST AI 100-2 defines it as the process of adapting a pre-trained model to perform specific tasks or specialise in a particular domain, in a phase that follows pre-training, involves further training on task-specific data, and is often a supervised learning task. Murphy describes it as the second phase of transfer learning, in which information learned from a large source data set is carried to a small labelled target data set through shared parameters; Goodfellow and colleagues define transfer learning as exploiting what was learned in one setting to improve generalisation in another. In a typical set-up a new output layer is trained from scratch for the new labels, while the other layers start from their pre-trained values and are updated with a small learning rate.',
      use: 'Fine-tune when a pre-trained model is close to what you need but must follow your labels, vocabulary, format, or domain, and you have at least a modest set of good task examples. Hold back data that the fine-tuning never sees to check the result, and compare it with the untuned model and with simpler options, such as supplying reference material at query time.',
      example:
        'A legal team fine-tunes a general language model on 5,000 of its contracts, each paired with the clauses a lawyer flagged as unusual, so that it learns to flag unusual clauses in the team’s own terms. It then checks the tuned model on 500 contracts it never saw.',
      watchOut:
        'Fact: NIST AI 100-2 records fine-tuning circumvention, the use of fine-tuning to remove a model’s refusal behaviour or other safety interventions, so whoever can fine-tune a model can weaken its safeguards. Fact: NIST notes that retrieval-augmented generation lets a model’s knowledge be changed without retraining. Inference: examples used for fine-tuning must be kept apart from evaluation data, or the measured gain is inflated. Opinion: fine-tuning is better suited to teaching a format, style, or task than to keeping a model up to date with facts that change often.',
      authority: 'standard',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-ai-100-2e2025', 'Defines fine-tuning as adapting a pre-trained model to specific tasks or a domain by further training on task-specific data; fine-tuning circumvention; RAG changes knowledge without retraining', 'Appendix A, "fine-tuning", "fine-tuning circumvention", "retrieval-augmented generation"', 'defines'],
        ['murphy-2022', 'Pre-training then fine-tuning as the two phases of transfer learning; new output layer, other layers updated with a small learning rate', '§19.2.1'],
        ['goodfellow-2016', 'Transfer learning: what was learned in one setting is exploited to improve generalisation in another', '§15.2'],
      ],
    },
    {
      id: 'regularisation',
      title: 'regularisation',
      type: 'technique',
      aliases: [{ term: 'regularization', type: 'variant' }],
      definition:
        'A modification to a learning algorithm that is intended to reduce its error on new data but not its error on the training data, usually by penalising model complexity.',
      scopeNote:
        'Covers the technique as used in fitting models. Ridge and lasso regression are regularised forms of regression; the statistical regression models themselves are ST.MR.',
      explanation:
        'A flexible model can fit its training data, noise included, too closely. Goodfellow and colleagues define regularisation broadly as any modification made to a learning algorithm that is intended to reduce its generalisation error but not its training error. Bishop and Murphy describe its most common form: adding a penalty term to the error being minimised, so that the objective becomes the training loss plus a weight times a complexity penalty, which discourages coefficients from reaching large values. The weight of the penalty is a hyperparameter, chosen on validation data. Goodfellow and colleagues also treat other strategies as regularisation, among them parameter norm penalties, dataset augmentation, early stopping, and dropout.',
      use: 'Regularise whenever a model has many parameters relative to the examples available, or its training error is much lower than its validation error. Start with the standard penalty for the model family, try a range of strengths, and keep the one with the lowest validation error, not the lowest training error.',
      example:
        'A model predicting house prices from 300 features fits its 2,000 training sales almost perfectly but errs widely on new sales. With a penalty on the size of its coefficients, its training error rises slightly while its error on held-out sales falls by a third.',
      watchOut:
        'Fact: authorities frame it differently. Goodfellow and colleagues define regularisation by its aim, lower generalisation error, while Bishop and Murphy describe it by its usual mechanism, a penalty added to the training objective; under the first, early stopping and data augmentation count, under the second they do not. Inference: too strong a penalty underfits, so the strength must be tuned on held-out data. Inference: regularisation reduces overfitting but cannot repair training data that do not represent the cases the model will meet.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['goodfellow-2016', 'Defines regularisation as any modification to a learning algorithm intended to reduce its generalisation error but not its training error; strategies in ch. 7', '§5.2.2; ch. 7 introduction and contents (§7.1, §7.4, §7.8, §7.12)', 'defines'],
        ['bishop-2006', 'Regularisation as adding a penalty term to the error function to discourage large coefficients and control over-fitting', '§1.1', 'defines'],
        ['murphy-2022', 'Regularisation as adding a complexity penalty to the empirical risk, weighted by a regularisation parameter', '| describes regularisation as a penalty or prior; no matching definition'],
      ],
    },

    // ML.PD Pattern discovery
    {
      id: 'unsupervised-learning',
      title: 'unsupervised learning',
      type: 'technique',
      aliases: [{ term: 'unsupervised machine learning', type: 'synonym' }],
      definition:
        'A machine learning approach in which a model learns patterns or structure from data that carry no target labels, such as groups of similar records or the shape of their distribution.',
      scopeNote:
        'Covers learning with no targets at all. Self-supervised learning (ML.LP), which derives targets from unlabelled data, is a separate type for NIST but falls under unsupervised learning in some textbooks.',
      explanation:
        'With no outputs to predict, the aim is to make sense of the inputs. NIST AI 100-2 defines unsupervised learning as a model learning from patterns in unlabelled data, such as learning a function to cluster or group data points. Goodfellow and colleagues describe unsupervised algorithms as experiencing a data set with many features and learning useful properties of its structure, often the whole probability distribution that generated it, whether explicitly, as in density estimation, or implicitly. Murphy frames it as fitting an unconditional model of the inputs alone, where supervised learning fits a conditional model of outputs given inputs. Its methods include clustering, dimensionality reduction such as principal component analysis, and density estimation.',
      use: 'Use it to explore data before you know what to predict, to summarise many variables in a few, to find groups, or to flag unusual records that no one has labelled. Treat its output as a hypothesis: check that the groups or components make sense to people who know the domain, and that they hold when the data or settings change.',
      example:
        'An online shop has purchase histories but no customer categories. Clustering the histories finds five groups, one of which buys mostly at night and only on discount. The marketing team checks the groups against customer interviews before using them.',
      watchOut:
        'Fact: Murphy notes that the output of an unsupervised method is very hard to evaluate, because there is no ground truth to compare it with. Fact: NIST files self-supervised learning as a separate type of machine learning, while Murphy treats it as an approach within unsupervised learning; in NIST’s terms the difference is that self-supervised learning trains against targets inferred from the data. Inference: an algorithm will report structure in any data, even random noise, so a result is not evidence that the structure is real. Opinion: prefer methods whose output a domain expert can inspect.',
      authority: 'standard',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-ai-100-2e2025', 'Defines unsupervised learning as a model learning based on patterns in unlabelled data, such as learning to cluster or group data points', 'Appendix A, "unsupervised learning"; §2.1.1', 'defines'],
        ['goodfellow-2016', 'Unsupervised algorithms learn useful properties of the structure of a data set, often its probability distribution', '§5.1.3', 'defines'],
        ['murphy-2022', 'Fitting an unconditional model p(x); unsupervised output is very hard to evaluate without ground truth', '§1.3', 'defines'],
        ['iso-iec-23053-2022', 'Unsupervised machine learning as a named approach (heading read in the preview contents)', 'Contents, §7.3'],
      ],
    },
    {
      id: 'clustering-machine-learning',
      title: 'clustering (machine learning)',
      type: 'technique',
      aliases: [{ term: 'cluster analysis', type: 'synonym' }],
      definition:
        'An unsupervised learning technique that partitions a set of observations into groups so that observations in the same group are more similar to each other than to observations in other groups.',
      scopeNote:
        'Covers learning groups from data. Dividing a population by attributes chosen in advance, such as age bands, is segmentation (AB.ED). Cluster sampling (ST.SD) and clusters of computers (AS) are unrelated senses.',
      explanation:
        'James and colleagues describe clustering as a very broad set of techniques for finding subgroups, or clusters, in a data set, so that observations within each group are quite similar to each other and observations in different groups quite different. Murphy calls it a very common form of unsupervised learning, which works either from the data points themselves or from a matrix of pairwise dissimilarities, assigning similar points to the same cluster. Everything depends on what similar means, so the choice of features, their scaling, and the dissimilarity measure shape the result as much as the algorithm does. Partitioning methods such as k-means clustering need the number of clusters in advance; hierarchical clustering instead builds a tree, a dendrogram, that shows the clusterings for every number of clusters at once.',
      use: 'Use clustering to find natural groups of customers, documents, products, or events when no labels exist. Decide what similarity should mean for the purpose, choose and scale the features to match, run more than one method or setting, and keep only groups that are stable and that people who know the domain can recognise and act on.',
      example:
        'A utility clusters a year of half-hourly meter readings from 100,000 homes, scaled so that each home’s total use is the same. Four daily load shapes emerge, including a group with a large evening peak, which informs a trial of time-of-use tariffs.',
      watchOut:
        'Fact: James and colleagues warn that small decisions, such as whether to scale the variables, which dissimilarity measure and linkage to use, and how many clusters to seek, can have a large effect on the results; they recommend trying several choices, looking for patterns that consistently emerge, and clustering subsets of the data, since clustering can be non-robust. Inference: clusters are a lens on the data, not a fact about them. Inference: clustering is often confused with segmentation, but segmentation imposes groups chosen in advance, while clustering learns them from the data.',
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
        ['james-isl-2023', 'Clustering as a broad set of techniques for finding subgroups so that observations within a group are similar; dendrogram; practical issues', '§12.4 introduction; §12.4.3'],
        ['murphy-2022', 'Clustering as a very common form of unsupervised learning, from data points or pairwise dissimilarities', '§1.3.1', 'defines'],
        ['bishop-2006', 'The problem of identifying groups, or clusters, of data points in a multidimensional space', '§9.1', 'defines'],
        ['iso-iec-23053-2022', 'Clustering as a machine learning task (heading read in the preview contents)', 'Contents, §6.2.4'],
      ],
    },
    {
      id: 'k-means-clustering',
      title: 'k-means clustering',
      type: 'technique',
      aliases: [{ term: 'k-means', type: 'synonym' }],
      definition:
        'A clustering method that partitions observations into a chosen number k of non-overlapping groups, assigning each observation to the group with the nearest mean so as to minimise the total squared distance within groups.',
      explanation:
        'James and colleagues describe k-means clustering as a simple and elegant approach for partitioning a data set into K distinct, non-overlapping clusters, once K has been specified. Bishop states its objective, sometimes called a distortion measure: the sum of the squared distances from each data point to the centre of its assigned cluster. The usual algorithm alternates two steps until the assignments stop changing: compute each cluster’s centroid as the mean of its members, then reassign each observation to the nearest centroid. The name comes from those means. Each step can only lower the objective, so the algorithm settles, but on a local rather than a global optimum.',
      use: 'Use k-means for a fast first clustering of numeric data when you expect compact groups of similar size. Scale the variables, try several values of k, run each from many random starts and keep the solution with the lowest within-cluster variation, then check whether the groups mean something to the people who will use them.',
      example:
        'A retailer runs k-means with k from 2 to 8 on scaled spend, visit frequency, and basket size for 50,000 loyalty card holders, with ten random starts each. At k = 4 the groups are stable across starts and recognisable to store managers, so it keeps that solution.',
      watchOut:
        'Fact: James and colleagues note that because the algorithm finds a local optimum, its results depend on the random initial assignment, so it should be run several times from different starts. Fact: k must be chosen in advance. Inference: squared distance favours round clusters of similar spread and is pulled by outliers, so k-means suits elongated or very unequal groups poorly. Inference: it is easily confused with the k-nearest neighbours classifier, which James and colleagues describe as a supervised method that classifies a point by the classes of its nearest training points; the two share only the letter k and the use of distance.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['james-isl-2023', 'Partitioning a data set into K distinct, non-overlapping clusters; Algorithm 12.2; local optimum and multiple random starts; KNN classifier', '§12.4.1; §2.2.3'],
        ['bishop-2006', 'K-means objective as a distortion measure, the sum of squared distances of points to their assigned cluster centres', '§9.1', 'defines'],
        ['hastie-2009-esl', 'K-means: iterative descent clustering for quantitative variables with squared Euclidean distance; assign observations to the closest cluster mean to minimise within-cluster scatter', '§14.3.6; Algorithm 14.1', 'defines'],
      ],
    },
    {
      id: 'principal-component-analysis',
      title: 'principal component analysis',
      type: 'technique',
      aliases: [{ term: 'PCA', type: 'abbreviation' }],
      definition:
        'An unsupervised learning technique that replaces a set of correlated variables with a smaller number of uncorrelated linear combinations of them, chosen in turn to capture as much of the remaining variance as possible.',
      explanation:
        'James and colleagues describe PCA as a popular approach for deriving a low-dimensional set of features from a large set of variables. The first principal component is the normalised linear combination of the features that has the largest variance; the second has the largest variance among the combinations uncorrelated with the first, and so on. Bishop gives two equivalent definitions: the orthogonal projection of the data onto a lower-dimensional linear space that maximises the variance of the projected data, or the one that minimises the mean squared distance between the data points and their projections. The proportion of variance each component explains guides how many to keep. PCA is used for visualisation, compression, feature extraction, and as input to other models.',
      use: 'Use PCA to see high-dimensional data in two or three dimensions, to compress many correlated measurements into a few summary scores, or to reduce the inputs to another model. Centre the variables, and scale them to unit variance when they are measured in different units. Keep enough components to explain the variance you need, judged from a plot of the variance explained.',
      example:
        'A manufacturer records 120 correlated sensor readings for every batch. PCA on the scaled readings shows that three components explain 85% of the variance, and plotting batches on the first two reveals a group of batches that later failed inspection.',
      watchOut:
        'Fact: James and colleagues show that results depend on whether the variables are scaled, and scale them to standard deviation one when they are in different units. Fact: they note that, used before regression, the directions that best explain the predictors need not be the best directions for predicting the response, since PCA ignores the response. Inference: each component blends every input and can be hard to name, so its meaning is an interpretation, not a finding. Inference: PCA finds linear structure only.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['transform', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['james-isl-2023', 'PCA derives a low-dimensional set of features; principal components as normalised linear combinations of maximal variance, each uncorrelated with the earlier ones; scaling; PCR drawback', '§6.3.1; §12.2.1; §12.2.4'],
        ['bishop-2006', 'PCA as the orthogonal projection onto a lower-dimensional space maximising projected variance, or minimising projection error; uses', '§12.1', 'defines'],
        ['hastie-2009-esl', 'Principal components as the best linear approximations of every rank; the first linear combination has the highest variance, each later one the highest under orthogonality', '§14.5.1', 'defines'],
      ],
    },
    {
      id: 'anomaly-detection',
      title: 'anomaly detection',
      type: 'technique',
      aliases: [{ term: 'outlier detection', type: 'synonym' }],
      definition:
        'A data analysis task that identifies the observations or events that deviate markedly from the majority of the data, and flags them as unusual.',
      scopeNote:
        'Covers the method that flags unusual records. The observation it flags is an outlier (AB.ED). Applying it to time series of data quality measures is part of data quality monitoring (DQ.VM).',
      explanation:
        'Pang and colleagues define anomaly detection, also known as outlier detection or novelty detection, as the process of detecting data instances that significantly deviate from the majority of data instances. Goodfellow and colleagues describe the task as sifting through a set of events or objects and flagging some of them as unusual or atypical, as in credit card fraud detection, where a model of a customer’s purchasing habits shows up a thief’s purchases. Because anomalies are rare and varied, labelled examples are scarce, and Pang and colleagues note that most research has focused on unsupervised methods, which need no labels but rely on assumptions about what normal data look like. Many approaches score how poorly a model of normal data reconstructs or predicts each instance.',
      use: 'Use it when unusual cases matter more than typical ones and cannot all be listed in advance: fraud, intrusions, equipment faults, or errors in data. Learn normal behaviour from clean history, score new records against it, and route the highest scores to people who can investigate. Measure the detector by the alerts they confirm, not by how many alerts it raises.',
      example:
        'A card issuer models each customer’s normal spending by time, place, and amount. A purchase of electronics abroad at 3 a.m., minutes after a local grocery payment, scores far outside that pattern, and the card is paused until the customer confirms it.',
      watchOut:
        'Fact: Pang and colleagues stress rarity and class imbalance: anomalies are typically a tiny share of the data, and misclassifying one usually costs much more than misclassifying a normal instance. Fact: they note that unsupervised detectors have no prior knowledge of true anomalies and depend on their assumptions about the data. Fact: usage of novelty detection varies; Pang and colleagues treat it as a synonym, while Murphy uses it for recognising inputs from a class not seen in training, so it is not an alias here. Inference: a detector flags what is unusual, not what is wrong, so new but legitimate behaviour raises alarms while a common fraud pattern may not.',
      authority: 'emerging',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['pang-2021', 'Defines anomaly detection, a.k.a. outlier or novelty detection, as detecting instances that significantly deviate from the majority; rarity and class imbalance; unsupervised focus', '§1; §2.1; §2.2; §5.1', 'defines'],
        ['goodfellow-2016', 'Anomaly detection as a task that flags some events or objects as unusual or atypical; credit card fraud example', '§5.1.1', 'defines'],
        ['murphy-2022', 'Novelty detection used for recognising inputs from a class not seen in training', '| term not defined'],
        ['iso-iec-23053-2022', 'Anomaly detection as a machine learning task (heading read in the preview contents)', 'Contents, §6.2.5'],
      ],
    },

    // ML.FR Features and representations
    {
      id: 'embedding-machine-learning',
      title: 'embedding (machine learning)',
      type: 'concept',
      aliases: [{ term: 'dense representation', type: 'synonym' }],
      definition:
        'A learned representation of an item, such as a word, passage, or image, as a dense vector of real numbers, placed so that items with similar meaning or use lie close together in the vector space.',
      scopeNote:
        'Covers the representation. Searching by comparing embeddings is dense retrieval (ML.RS); systems that store and index vectors are vector databases (AS.DT). Nesting one record inside another in a document data model is an unrelated sense of embedding (DM).',
      explanation:
        'Symbols such as words carry no notion of similarity when each is just an index in a vocabulary. Goodfellow and colleagues explain that a one-hot representation puts every pair of words at the same distance, whereas learned word embeddings place words in a feature space of lower dimension in which semantically related words lie close to each other. Mikolov and colleagues proposed efficient architectures for computing such continuous vector representations of words from very large data sets, and measured their quality on word similarity tasks. The idea extends to sentences, passages, and images: Karpukhin and colleagues learn dense embeddings of questions and passages with a dual encoder, so that a passage can match a question that uses different words. An embedding is usually taken from a model trained on some other task.',
      use: 'Use embeddings to feed text, images, or categories with many values into a model, to find similar items, to cluster documents, or to search by meaning. Embed every item you will compare with the same model, record which model and version produced each vector, and re-embed the whole collection when you change the model.',
      example:
        'A help desk embeds its 20,000 past tickets with one sentence-embedding model. A new ticket saying "cannot sign in after changing phone" lands close to old tickets about resetting two-factor authentication, although they share few words, and their resolutions are suggested to the agent.',
      watchOut:
        'Fact: Karpukhin and colleagues note that synonyms or paraphrases made of completely different tokens can still be mapped to nearby vectors. Inference: the converse also holds, so embeddings can blur exact identifiers, codes, and rare names that word matching finds. Inference: embeddings absorb the associations, including social biases, present in the text they were trained on. Inference: vectors from different models, or from different versions of one model, lie in different spaces and cannot be compared. Opinion: store the source text with every vector so that the collection can be rebuilt.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-11-25',
      sources: [
        ['goodfellow-2016', 'Word embeddings place words in a lower-dimensional feature space where semantically related words are close; one-hot vectors are all equally distant', '§12.4.2; §15.1.1'],
        ['mikolov-2013', 'Architectures for computing continuous vector representations of words; quality measured on word similarity', 'Abstract; §1'],
        ['karpukhin-2020', 'Dense embeddings of questions and passages learned by a dual encoder; paraphrases mapped to nearby vectors', '| uses dense representations; no definition'],
        ['jurafsky-martin-2026', 'Embeddings are vector representations of words learned from distributions in text: short, dense vectors; similar meanings lie nearby in the space', '§5 intro; §5.2; §5.5', 'defines'],
        ['murphy-2022', 'Word embeddings map each sparse one-hot vector to a lower-dimensional dense vector learned so that semantically similar words are placed close by', '§1.5.4.3', 'defines'],
      ],
    },
    {
      id: 'data-leakage-machine-learning',
      title: 'data leakage (machine learning)',
      type: 'concept',
      aliases: [],
      definition:
        'A flaw in building or evaluating a predictive model in which the training inputs carry information about the target that would not legitimately be available when real predictions are made, so measured performance is inflated.',
      scopeNote:
        'Covers leakage in model building. Data leakage in the security sense, the unauthorised disclosure of data, is unrelated (SP).',
      explanation:
        'Kaufman and colleagues define leakage as the introduction of information about the data mining target which should not be legitimately available to mine from; a trivial case is a model that uses the target itself as an input. Kapoor and Narayanan define data leakage as a spurious relationship between the independent variables and the target that arises as an artefact of data collection, sampling, or pre-processing; because the relationship will not hold where the model is used, leakage usually inflates estimates of performance. Their taxonomy covers a missing clean separation of training and test data (no test set, pre-processing or feature selection on both sets, duplicates across them), features that are not legitimate for the task, and test sets not drawn from the distribution of interest, such as temporal leakage, where the test set contains data from before the training set.',
      use: 'Look for leakage whenever a model performs surprisingly well. For each feature, ask whether its value would be known at the moment of prediction. Split the data before any pre-processing, feature selection, or imputation; split by time for forecasting and by entity when one person or device appears many times; and test the final model on data collected later or elsewhere.',
      example:
        'A model predicting which patients have pneumonia scores 0.99 in testing. Its strongest feature is whether an antibiotic was prescribed, which is recorded after diagnosis. With that feature removed the score falls to 0.78, which is closer to what the hospital can expect in use.',
      watchOut:
        'Fact: Kaufman and colleagues note that leakage is usually unintentional, subtle, and indirect, facilitated by data collection, aggregation, and preparation, which makes it hard to detect. Fact: Kapoor and Narayanan found it in published research in 17 fields, affecting at least 294 papers. Inference: leakage is often confused with overfitting, but an overfit model does worse on properly held-out data, while a leaking model does well on held-out data that share the leaked information and fails only in real use. Inference: cross-validation does not expose a leaking feature, because every fold contains it.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['transform', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['kaufman-2011', 'Defines leakage as the introduction of information about the target that should not be legitimately available to mine from; usually unintentional and hard to detect', 'Abstract; §1', 'defines'],
        ['kapoor-narayanan-2023', 'Defines data leakage as a spurious relationship between features and target arising from collection, sampling, or pre-processing; taxonomy L1 to L3; prevalence', 'Introduction ("Leakage"); taxonomy of leakage, L1.1 to L3.1; Highlights', 'defines'],
      ],
    },
    {
      id: 'class-imbalance',
      title: 'class imbalance',
      type: 'concept',
      aliases: [{ term: 'imbalanced data', type: 'synonym' }],
      definition:
        'A property of a labelled data set in which the target classes are represented by very different numbers of examples, so that one or more minority classes are rare.',
      scopeNote:
        'Covers the imbalance of target classes in training data. Balance as a quality characteristic of data sets for analytics and machine learning (ISO/IEC 5259-2) is covered under data quality dimension (DQ.DM); whether a sample represents its population is ST.SD.',
      explanation:
        'Chawla and colleagues call a data set imbalanced if its classification categories are not approximately equally represented; real data are often mostly normal examples with a small share of abnormal or interesting ones, and misclassifying an abnormal example often costs much more than the reverse error. Krawczyk explains why it matters: standard learning algorithms assume that classes are of roughly similar size, so with a skewed distribution they become biased towards the majority, although the minority class is usually the more important one. Remedies are grouped into data-level methods, such as undersampling the majority class or oversampling the minority, including SMOTE, which creates synthetic minority examples; algorithm-level methods; and hybrids of the two.',
      use: 'Check class proportions before training any classifier. With a rare class, report precision and recall for that class rather than overall accuracy, keep the true proportions in the test data, and resample or reweight only the training data. Agree the cost of each type of error with the people who will use the predictions.',
      example:
        'In a year of 1,000,000 card payments, 1,000 are fraud. A model that labels every payment genuine is 99.9% accurate and catches no fraud. Its recall on the fraud class, 0%, shows the failure at once.',
      watchOut:
        'Fact: Chawla and colleagues evaluate their method by the area under the ROC curve rather than by accuracy. Fact: Krawczyk notes that the imbalance ratio is not the only source of difficulty: when both classes are well represented and do not overlap, standard classifiers can still do well, while overlapping classes and difficult minority examples degrade performance. Inference: resampling the test set hides the precision users will actually see. Inference: a model trained on rebalanced data overstates the probability of the rare class unless its scores are recalibrated.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['transform', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['chawla-2002', 'A data set is imbalanced if the classification categories are not approximately equally represented; undersampling and SMOTE oversampling; evaluation by ROC AUC', 'Abstract', 'defines'],
        ['krawczyk-2016', 'Skewed class distributions bias learners towards the majority; data-level, algorithm-level, and hybrid methods; imbalance ratio not the sole difficulty', '§1', 'defines'],
      ],
    },

    // ML.EV Evaluation and validation
    {
      id: 'generalisation-machine-learning',
      title: 'generalisation (machine learning)',
      type: 'concept',
      aliases: [{ term: 'generalization (machine learning)', type: 'variant' }],
      definition: 'The ability of a trained model to make correct predictions on input data that it has not seen before.',
      scopeNote:
        'Covers the property and its measurement as error on new data. Generalisation in data modelling, abstracting the shared features of entity types into a supertype, is an unrelated sense (DM).',
      explanation:
        'ISO/IEC 23053 defines generalisation as the ability of a trained model to make correct predictions on previously unseen input data, and notes that a model that generalises well has acceptable prediction accuracy on such data. Goodfellow and colleagues say that this is what separates machine learning from optimisation: training reduces the error on the training set, but the goal is a low generalisation error, the expected error on a new input, which is estimated by the error on a test set drawn from the same distribution as the training data but kept out of training. The gap between the training error and the test error shows how well a model generalises.',
      use: 'Judge every model on data it did not learn from, and ideally on data like those it will meet in use: later in time, from other sites, or from other users. Estimate the error with a held-out test set or cross-validation, compare it with the training error, and report it with its uncertainty.',
      example:
        'A model that reads handwritten postcodes scores 99% on the 60,000 images it trained on and 97% on 10,000 images from the same scanners that it never saw. On images from a new model of scanner it scores 88%, which is the figure that matters for the roll-out.',
      watchOut:
        'Fact: ISO/IEC 23053 notes that generalisation is closely related to overfitting: an overfit model does not generalise well because it fits the training data too precisely. Fact: Goodfellow and colleagues estimate generalisation error on test examples from the same distribution as the training set. Inference: good test performance therefore says little about data from a different distribution, such as after concept drift or in a new population. Inference: a test set reused many times to choose between models stops being unseen.',
      authority: 'standard',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['iso-iec-23053-2022', 'Defines generalization as the ability of a trained model to make correct predictions on previously unseen input data; notes 1 and 2', '3.1.3', 'defines'],
        ['goodfellow-2016', 'Generalization as performing well on previously unobserved inputs; generalization error as expected error on a new input, estimated on a test set', '§5.2', 'defines'],
      ],
    },
    {
      id: 'overfitting',
      title: 'overfitting',
      type: 'concept',
      aliases: [{ term: 'over-fitting', type: 'variant' }],
      definition:
        'A failure of a trained model in which it fits the noise and peculiarities of its training data so closely that its error on new data is much larger than its error on the training data.',
      scopeNote:
        'Its opposite, underfitting, in which a model cannot reach a low error even on its training data, is covered here.',
      explanation:
        'Goodfellow and colleagues say overfitting occurs when the gap between the training error and the test error is too large, and underfitting when the model cannot obtain a low enough error on the training set. Which happens depends on the model’s capacity, its ability to fit a wide variety of functions: models with high capacity can overfit by memorising properties of the training set that do not serve them on new data. James and colleagues describe overfitting as following the errors, or noise, too closely, and use the term for the case in which a less flexible model would have given a smaller test error. Bishop’s polynomial example shows a curve that passes exactly through every training point yet oscillates wildly between them, and shows the problem shrinking as the data set grows.',
      use: 'Suspect overfitting when training error is far below validation error, or when performance falls sharply on new data. Respond by collecting more data, simplifying the model, regularising it, or stopping training earlier, and confirm each change on held-out data. Plot training and validation error against model complexity and choose the point where validation error is lowest.',
      example:
        'A model forecasting weekly sales uses 40 features for 52 weeks of history and fits the past year almost exactly, yet its forecasts for the next quarter are worse than repeating last year’s figures. With five features and a penalty on coefficient size, its fit to the past loosens and its forecasts improve.',
      watchOut:
        'Fact: ISO/IEC 23053 notes that an overfit model will not generalise well because it fits the training data too precisely. Fact: Bishop shows over-fitting becoming less severe as the size of the data set increases. Inference: overfitting also happens at the level of model selection: trying many models against one validation set fits that set. Inference: overfitting is often confused with data leakage, but an overfit model does worse on properly held-out data, while a leaking model looks good on held-out data and fails only in real use.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['goodfellow-2016', 'Overfitting occurs when the gap between training and test error is too large; underfitting; capacity', '§5.2', 'defines'],
        ['james-isl-2023', 'Overfitting as following the errors, or noise, too closely; a less flexible model would have yielded a smaller test MSE', '§2.1.2; §2.2.1'],
        ['bishop-2006', 'Over-fitting in polynomial curve fitting; reduced by a larger data set', '§1.1'],
        ['iso-iec-23053-2022', 'An overfit model will not generalize well', '3.1.3, Note 2 to entry'],
        ['shalev-shwartz-2014', 'A predictor with excellent training performance but poor performance on the true distribution; the phenomenon is called overfitting, the hypothesis fits the training data too well', '§2.2.1', 'defines'],
      ],
    },
    {
      id: 'train-validation-test-split',
      title: 'train-validation-test split',
      type: 'technique',
      aliases: [],
      definition:
        'A validation scheme that divides the available examples into disjoint sets: a training set to fit the model’s parameters, a validation set to tune hyperparameters and compare models, and a test set held back to estimate performance on new data.',
      scopeNote:
        'Covers splitting the data once. Rotating the held-out part across the whole data set is cross-validation. Training data, the examples used to fit the model, are explained here.',
      explanation:
        'Goodfellow and colleagues explain that hyperparameters, settings not adapted by the learning algorithm itself, cannot be chosen on the training data, so a validation set, typically about 20% of the training data, is split off to guide their selection. A separate test set, from the same distribution but never used to make any choice about the model, estimates the generalisation error once training is finished; because the validation set is used to choose the hyperparameters, its error underestimates the generalisation error. James and colleagues describe the validation set approach, a random split into a training set and a validation or hold-out set, and note that its estimate of the test error can be highly variable, depending on which observations fall into each part. Bishop adds that repeated design against one validation set can over-fit it, so a third set should be kept aside for the final test.',
      use: 'Split before any other step, so that pre-processing, feature selection, and tuning see only the training part. Use the validation set, or cross-validation within the training set, for every choice, and open the test set once, at the end. Split by time when the model will forecast, and by customer, patient, or device when the same entity appears in many rows.',
      example:
        'A team with three years of loan applications trains on the first two years, tunes on the next six months, and tests once on the last six months. An earlier random split had scored higher, because applications from the same customers fell on both sides of it.',
      watchOut:
        'Fact: Goodfellow and colleagues stress that test examples must not be used in any way to make choices about the model, including its hyperparameters. Fact: James and colleagues note that a single split gives a variable estimate and fits the model on only part of the data, which tends to overestimate the test error. Fact: Kapoor and Narayanan list using no separate test set, and pre-processing training and test data together, as forms of data leakage. Inference: with little data, cross-validation gives a steadier estimate than a single split.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
      ],
      lifecycle: ['transform', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['goodfellow-2016', 'Training, validation, and test sets; validation set split from training data to choose hyperparameters; test set never used for choices', '§5.3', 'defines'],
        ['james-isl-2023', 'The validation set approach: a random split into training and validation (hold-out) sets; variable estimate', '§5.1.1'],
        ['bishop-2006', 'Validation (hold-out) set to optimise model complexity; a third test set kept aside', '§1.1; §1.3', 'defines'],
        ['kapoor-narayanan-2023', 'No test set, and pre-processing on training and test data together, as leakage types L1.1 and L1.2', 'Taxonomy of leakage, L1'],
      ],
    },
    {
      id: 'cross-validation',
      title: 'cross-validation',
      type: 'technique',
      aliases: [
        { term: 'k-fold cross-validation', type: 'synonym' },
        { term: 'CV', type: 'abbreviation' },
      ],
      definition:
        'A validation scheme that divides the data into k groups and fits a model k times, each time holding out a different group to measure its error, then averages the k results to estimate performance on new data.',
      scopeNote:
        'Covers k-fold cross-validation, including its special case, leave-one-out, in which k equals the number of observations. Splitting the data once is the train-validation-test split.',
      explanation:
        'James and colleagues describe k-fold cross-validation as randomly dividing the observations into k folds of about equal size; each fold in turn is treated as the validation set while the method is fitted on the other k minus 1 folds, giving k estimates of the test error that are averaged. Leave-one-out cross-validation is the case in which k equals the number of observations. In practice k is usually 5 or 10, which costs far less computation than leave-one-out. Bishop presents S-fold cross-validation as the answer to having too little data to set a separate validation set aside: in each run a proportion (S minus 1)/S of the data is used for training, while all of the data are used, in turn, to assess performance.',
      use: 'Use cross-validation to choose between models or hyperparameter settings when data are too few to spare a large validation set, and to see how much performance varies from fold to fold. Keep every data-dependent step, such as scaling, imputation, and feature selection, inside each fold. For time-ordered data, build folds that train on the past and validate on the future.',
      example:
        'A team has 800 labelled images. Five-fold cross-validation trains five models, each on 640 images, and tests each on the remaining 160. Error rates of 11%, 13%, 12%, 15%, and 12% give an estimate of 12.6%, and the spread shows how far a single split could have misled.',
      watchOut:
        'Fact: Bishop notes that the number of training runs grows by a factor of S, which can be a problem for models that are expensive to train. Fact: Kapoor and Narayanan list pre-processing and feature selection on training and test data together as leakage, which applies within every fold. Inference: cross-validation estimates performance on data like the sample; it says nothing about new time periods or populations unless the folds are built that way. Inference: the best cross-validated score among many candidates is optimistic for the chosen model, so report a final score on data not used in the choice.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['james-isl-2023', 'k-fold CV: k folds, each held out once, k estimates averaged; LOOCV; k = 5 or 10 in practice', '§5.1.2; §5.1.3'],
        ['bishop-2006', 'S-fold cross-validation; the number of training runs increased by a factor of S', '§1.3', 'defines'],
        ['kapoor-narayanan-2023', 'Pre-processing and feature selection on training and test data as leakage types L1.2 and L1.3', 'Taxonomy of leakage, L1'],
        ['hastie-2009-esl', 'K-fold cross-validation: split the data into K parts, fit on K-1 parts, predict the held-out part, combine the K error estimates; leave-one-out when K = N', '§7.10.1', 'defines'],
      ],
    },
    {
      id: 'precision-classification',
      title: 'precision (classification)',
      type: 'concept',
      aliases: [
        { term: 'positive predictive value', type: 'synonym' },
        { term: 'PPV', type: 'abbreviation' },
      ],
      definition:
        'A classification performance measure equal to the share of the cases that a model labels positive, or a search returns, that are truly positive or relevant.',
      scopeNote:
        'Covers the evaluation measure in its classification and retrieval forms, which share one formula. Precision as a quality characteristic of data (DQ.DM) and the precision of a statistical estimate (ST.EH) are different concepts.',
      explanation:
        'For a classifier, James and colleagues list precision as a synonym of the positive predictive value: the true positives divided by all cases predicted positive, which equals one minus the false discovery proportion. In retrieval, Croft and colleagues define precision as the proportion of retrieved documents that are relevant, and Manning and colleagues as the fraction of retrieved documents that are relevant, the probability of relevance given retrieval. Precision answers the question "when it says yes, how often is it right?" It usually rises as a model becomes more cautious, so it trades off against recall as the decision threshold moves, and the two are often combined, for example in the F measure.',
      use: 'Watch precision when false positives are costly: alerts that people must investigate, products shown to customers, or results put in front of a user. Report it with recall at the same threshold and with the share of positives in the data.',
      example:
        'A spam filter flags 1,000 emails, of which 950 are spam: its precision is 95%. Its recall is a separate question: if the inbox held 2,000 spam emails, it caught only 47.5% of them.',
      watchOut:
        'Fact: Croft and colleagues note that for ranked results precision is usually taken at a cut-off, most commonly precision at 10 or at 20, which changes the task to finding the most relevant documents at a given rank. Inference: precision depends on the share of positives in the data, so a value measured on a balanced test set overstates what users of an imbalanced stream will see. Inference: precision is often confused with recall, but precision is the share of flagged cases that are correct, while recall is the share of true cases that are flagged.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['james-isl-2023', 'Positive predictive value TP/P*, with synonyms precision and 1 minus false discovery proportion', '§4.4.2, Table 4.7'],
        ['croft-2015', 'Precision as the proportion of retrieved documents that are relevant; precision at 10 and 20', '§1.2', 'defines'],
        ['manning-2008', 'Precision as the fraction of retrieved documents that are relevant, P(relevant | retrieved); the F measure', '§8.3', 'defines'],
      ],
    },
    {
      id: 'recall',
      title: 'recall',
      type: 'concept',
      aliases: [
        { term: 'true positive rate', type: 'synonym' },
        { term: 'TPR', type: 'abbreviation' },
        { term: 'sensitivity (classification)', type: 'synonym' },
      ],
      definition:
        'A classification performance measure equal to the share of the truly positive or relevant cases that a model labels positive, or a search returns.',
      scopeNote:
        'Covers the evaluation measure in its classification and retrieval forms. Statistical power, which James and colleagues list as a synonym, is a property of a hypothesis test rather than of a classifier (ST.EH).',
      explanation:
        'James and colleagues define the true positive rate as the true positives divided by all actual positives, and list sensitivity, recall, power, and one minus the type II error as synonyms. In retrieval, Croft and colleagues define recall as the proportion of relevant documents that are retrieved, and Manning and colleagues as the fraction of relevant documents that are retrieved, the probability of retrieval given relevance. Recall answers the question "of all the cases that matter, how many did it find?" A model can reach full recall by labelling everything positive, which is why recall is always read together with precision.',
      use: 'Watch recall when missing a case is costly: fraud, disease, safety defects, or legal discovery, where every relevant document must be found. Set the decision threshold from the recall the use requires, then check whether the precision at that threshold is acceptable to the people who handle the alerts.',
      example:
        'A screening model reviews 10,000 scans, 100 of which show a tumour. It flags 400 scans, including 90 of the tumours: recall is 90% and precision is 22.5%. Raising recall to 98% would mean flagging many more healthy scans.',
      watchOut:
        'Fact: Croft and colleagues note that recall assumes all the relevant documents for a query are known, which is clearly problematic in web search, though workable with smaller test collections. Inference: in production, recall is hard to measure, because missed cases are by definition not flagged; it needs a sample of unflagged cases to be checked. Inference: recall is often confused with precision, but recall is the share of true cases that are flagged, while precision is the share of flagged cases that are correct.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['james-isl-2023', 'True positive rate TP/P, with synonyms power, sensitivity, recall', '§4.4.2, Table 4.7'],
        ['croft-2015', 'Recall as the proportion of relevant documents that are retrieved; assumes all relevant documents are known', '§1.2', 'defines'],
        ['manning-2008', 'Recall as the fraction of relevant documents that are retrieved, P(retrieved | relevant)', '§8.3', 'defines'],
      ],
    },

    // ML.OP Deployment and operations
    {
      id: 'mlops',
      title: 'MLOps',
      type: 'practice',
      aliases: [{ term: 'machine learning operations', type: 'synonym' }],
      definition:
        'A set of practices that combines machine learning, software engineering (especially DevOps), and data engineering to put machine learning models into production and keep them working there through automated, monitored, and repeatable workflows.',
      scopeNote: 'Covers operating machine learning models. Running data pipelines in general is DataOps (IP.DO).',
      explanation:
        'Kreuzberger and colleagues define MLOps as a paradigm, including best practices, sets of concepts, and a development culture, for the end-to-end conceptualisation, implementation, monitoring, deployment, and scalability of machine learning products; above all an engineering practice that draws on machine learning, software engineering (especially DevOps), and data engineering, and bridges development and operations. Symeonidis and colleagues describe it as the techniques and tools for deploying models in production, combining DevOps with machine learning and adding continuous training to continuous integration and delivery. Kreuzberger and colleagues name nine principles: CI/CD automation, workflow orchestration, reproducibility, versioning of data, code, and model, collaboration, continuous training and evaluation, metadata tracking, continuous monitoring, and feedback loops. They describe components such as a feature store, a model registry, a model serving component, and a monitoring component, and a multidisciplinary team of roles that includes the data scientist, data engineer, and ML engineer.',
      use: 'Adopt MLOps practices once a model must be retrained, redeployed, or relied on by others. Version the data, code, and model together, automate training and deployment as a pipeline, record the metadata of every run, monitor the deployed model’s inputs and performance, and agree what triggers retraining and who approves a release.',
      example:
        'A retailer’s demand model was retrained by hand each quarter from a data scientist’s notebook. Now a scheduled pipeline pulls versioned data, retrains, compares the new model with the current one, and deploys it only if it is better, while monitoring alerts the team when forecast error rises after a promotion.',
      watchOut:
        'Fact: Kreuzberger and colleagues report organisational challenges: a needed shift from model-driven to product-oriented work, a lack of highly skilled experts, and teams working in silos; they note that data scientists alone cannot achieve the goals of MLOps. Fact: Symeonidis and colleagues note that a model is not independent but part of a wider system of code and data, which is why continuous training is needed. Inference: buying tools does not create the practice; agreements on versioning, review, and ownership do.',
      authority: 'emerging',
      roles: [
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['kreuzberger-2022', 'Defines MLOps as a paradigm and engineering practice drawing on ML, software engineering, and data engineering; principles P1 to P9; components; roles; challenges', '§6 definition', 'defines'],
        ['symeonidis-2022', 'MLOps as the techniques and tools for deploying ML models in production, combining DevOps and ML; continuous training', '§III', 'after:alla-adari-2021'],
      ],
    },
    {
      id: 'concept-drift',
      title: 'concept drift',
      type: 'concept',
      aliases: [],
      definition:
        'A change over time in the joint distribution of the inputs and the target that a model learns, so that relationships learned from past data no longer hold for new data.',
      scopeNote:
        'Covers any change in the joint distribution, as the defining sources do. A change in the inputs alone, which can be seen without labels, is also data drift (DQ.VM); a change in the relation between inputs and target, which needs labels to see, is real concept drift, explained here.',
      explanation:
        'Lu and colleagues describe concept drift as unforeseeable changes in the underlying distribution of streaming data over time, and define it formally: drift occurs at time t + 1 if the joint distribution of features and label then differs from that at time t. They separate three sources: a change in the input distribution alone, sometimes called virtual drift, which does not move the decision boundary; a change in the distribution of the label given the inputs, called actual drift, which does and lowers accuracy; and a mixture of the two. Webb and colleagues define concept drift likewise as a change in the distribution between two times, call it the stream learning counterpart of dataset shift, and distinguish class drift, often called real concept drift, a change in P(Y | X), from covariate drift, a change in P(X). Lu and colleagues divide handling it into detection, understanding, and adaptation.',
      use: 'Plan for drift in any model whose world changes: prices, fraud, demand, language, or behaviour after a change of policy. Monitor input distributions continuously, which needs no labels, and model performance as labels arrive. Decide in advance which change triggers retraining on recent data, and keep the old model for comparison.',
      example:
        'A fraud model learned that large foreign purchases signal fraud. After a travel boom such purchases become common among genuine customers, so the same inputs now usually mean a legitimate payment. The relation between inputs and target has changed, and false alarms triple until the model is retrained on recent months.',
      watchOut:
        'Fact: terms differ. Lu and colleagues and Webb and colleagues count a change in the inputs alone as concept drift (virtual or covariate drift); this reference also gives that case its own entry, data drift (DQ.VM). Fact: Lu and colleagues report that machine learning in a drifting environment gives poor learning results unless the drift is handled. Inference: the term is often used for the relation-change case alone, so say which is meant. Inference: a model can fail from drift while every input looks normal, because only the relation to the target has changed, so input monitoring alone is not enough.',
      authority: 'emerging',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['lu-2020', 'Concept drift as unforeseeable change in the distribution of streaming data; formal definition on the joint distribution; virtual and actual drift; detection, understanding, adaptation', 'Abstract; §2.1', 'defines'],
        ['webb-2016', 'Concept drift as a change in distributions between times; counterpart of dataset shift; class drift (real concept drift) and covariate drift', '§2.2', 'after:gama-2014'],
        ['kreuzberger-2022', 'The monitoring component detects concept drift and triggers retraining', '§5'],
        ['zliobaite-2010', 'Defines a concept as the class priors and class-conditional densities that generate the data, and concept drift as a difference between the data sources at two time points; random noise is not drift', '§1.1; §1.2', 'defines'],
        ['gama-2014', 'Defines concept drift between two time points formally as a change in the joint distribution of inputs and target; separates real concept drift, a change in p(y|X), from virtual drift, a change in p(X)', '§2.1, eq. 2', 'defines'],
      ],
    },
    {
      id: 'adversarial-machine-learning',
      title: 'adversarial machine learning',
      type: 'concept',
      aliases: [{ term: 'AML (machine learning)', type: 'abbreviation' }],
      definition:
        'A class of attacks on machine learning systems that exploit the statistical, data-based way they learn and predict, by manipulating their training data, inputs, model, or the resources they draw on.',
      scopeNote:
        'Covers attacks specific to machine learning, and by extension the field that studies them and their defences. General security of the infrastructure a model runs on, such as access control to its servers, is SP.',
      explanation:
        'NIST AI 100-2 defines adversarial machine learning as attacks that exploit the statistical, data-based nature of machine learning systems, and sets out a taxonomy and common terminology for them. It classifies attacks by the stage of learning at which they are mounted (training or deployment), the attacker’s objective (availability breakdown, integrity violation, or privacy compromise), the attacker’s capabilities (such as control of training data, of the model, of queries, or of resources a generative system consumes), and the attacker’s knowledge. Training-time attacks include data poisoning and model poisoning; deployment-time attacks include evasion attacks and privacy attacks such as membership inference, model extraction, and data reconstruction. For generative AI it adds supply chain attacks, direct prompting attacks such as jailbreaks, and indirect prompt injection.',
      use: 'Use the taxonomy to threat-model any model you deploy: who could touch the training data, query the model, or plant content it will read; what they could gain; and which defences fit. Include the model, its data pipeline, and any retrieval sources in security reviews, and test the system with adversarial methods before release.',
      example:
        'Before launching an assistant that reads order emails and a help-centre knowledge base, a team lists the attacks that apply: poisoned help articles, emails with hidden instructions, and queries designed to extract other customers’ data. It adds input filtering, limits the tools the assistant can call, and tests each path with adversarial inputs.',
      watchOut:
        'Fact: NIST AI 100-2 notes that the field has a history of defences evaluated against weak attacks and then broken by stronger ones, and that defences must be evaluated against strong adaptive attacks. Fact: it notes that mitigations have costs, such as lower accuracy for adversarial training. Inference: no current defence makes a model robust to every attack, so systems should limit what a compromised model can do. Fact: NIST also uses the name for the research field that studies these attacks and their mitigations.',
      authority: 'standard',
      roles: [
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-ai-100-2e2025', 'Defines adversarial machine learning as attacks exploiting the statistical, data-based nature of ML systems; taxonomy by stage, goal, capability, knowledge; defences broken by stronger attacks', 'Appendix A, "adversarial machine learning"; §2.1; §2.2; §3.1', 'defines'],
      ],
    },
    {
      id: 'data-poisoning',
      title: 'data poisoning',
      type: 'technique',
      aliases: [],
      definition:
        'A poisoning attack in which the adversary controls part of a model’s training data, by inserting or modifying samples, so as to degrade the model or make it behave as the adversary chooses.',
      explanation:
        'NIST AI 100-2 defines data poisoning as a poisoning attack in which an adversary controls part of the training data, by inserting or modifying training samples; in model poisoning, by contrast, the adversary controls the model and its parameters. Poisoning can aim at availability, degrading the model on all samples, or at integrity: a targeted attack changes predictions on a few chosen samples, and a backdoor attack makes the model behave in an adversary-chosen way on inputs that carry a trigger pattern, such as a small square of white pixels in an image. Label flipping, in which the attacker can change only the labels, is a restricted form. NIST notes that data poisoning applies to all learning paradigms, and that an adversary with limited resources could control a fraction of the public data sets used for training.',
      use: 'Treat training data as an attack surface wherever they come from users, the web, partners, or crowd labelling. Record the provenance of every training source, restrict who can add or relabel data, look for clusters of suspicious or duplicated samples, and test models for unexpected behaviour on trigger-like inputs before release.',
      example:
        'A spam filter retrains weekly on messages that users mark as not spam. An attacker opens many accounts and marks thousands of spam messages containing one rare phrase as legitimate. After retraining, any spam that includes the phrase passes the filter.',
      watchOut:
        'Fact: NIST AI 100-2 describes a trojan, a term used interchangeably with backdoor pattern, as a malicious modification that is difficult to detect and may appear harmless until an attacker’s signal triggers it. Fact: it records poisoning in many domains, including computer security, computer vision, natural language processing, and tabular data in health and finance. Inference: models trained on public web data inherit whatever an attacker managed to plant there. Inference: data quality checks catch crude poisoning but not samples designed to look valid.',
      authority: 'standard',
      roles: [
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-ai-100-2e2025', 'Defines data poisoning as a poisoning attack in which an adversary controls part of the training data; model poisoning; availability, targeted, and backdoor poisoning; label flipping; trojan', 'Appendix A, "data poisoning", "label flipping", "trojan"; §2.1.1; §2.1.2; §2.3', 'defines'],
      ],
    },
    {
      id: 'evasion-attack',
      title: 'evasion attack',
      type: 'technique',
      aliases: [],
      definition:
        'An adversarial machine learning attack that, at deployment time, slightly modifies an input to create an adversarial example that the trained model misclassifies, or treats as the adversary chooses.',
      scopeNote: 'The modified input, an adversarial example, is explained here.',
      explanation:
        'NIST AI 100-2 explains that in an evasion attack the adversary’s goal is to generate adversarial examples: samples whose classification can be changed to a class of the attacker’s choice, often with only minimal perturbation. In image classification the change can be too small for a person to notice, so people still see the original class. White-box attacks use full knowledge of the model, typically by gradient optimisation of an adversarial objective; black-box attacks need only query access, and examples crafted on one model can transfer to another. Spam filtering and image classification were early domains, and evasion has since been shown in speech recognition, natural language processing, and video classification.',
      use: 'Consider evasion wherever someone gains by being misclassified: spam, malware, fraud, content moderation, biometric checks, or perception in vehicles. Test models with adversarial examples during evaluation, measure robustness as well as accuracy, and combine the model with checks that an attacker cannot see or easily change.',
      example:
        'A fraud model scores card payments. Fraudsters probe it with small purchases and learn that splitting a large payment into three just under a certain amount, from a device with a long history, keeps the score low. The payments go through, although the fraud itself has not changed.',
      watchOut:
        'Fact: NIST AI 100-2 calls mitigating adversarial examples a well-known challenge; its most promising directions are adversarial training, randomised smoothing, and formal verification, each with limits, such as lower accuracy or high computational cost. Fact: it notes that defences evaluated against weak attacks have often been broken by stronger ones. Inference: high accuracy on a test set says nothing about accuracy under attack. Inference: an attack need not be invisible noise; in tabular, text, and software domains it can be any change an attacker is free to make.',
      authority: 'standard',
      roles: [
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-ai-100-2e2025', 'In an evasion attack the adversary generates adversarial examples (modified testing samples that induce misclassification at deployment); white-box and black-box attacks; mitigations', '§2.1.1; Appendix A, "adversarial example"; §2.2; §2.2.1; §2.2.2', 'defines'],
      ],
    },
    {
      id: 'prompt-injection',
      title: 'prompt injection',
      type: 'technique',
      aliases: [],
      definition:
        'An adversarial machine learning attack that exploits the joining of untrusted input with a prompt written by a higher-trust party, such as the application designer, so that a generative model follows the untrusted text as instructions.',
      scopeNote:
        'Covers direct prompt injection, by the system’s own user, and indirect prompt injection, through content the system retrieves or reads. A jailbreak, a direct prompting attack meant to get round restrictions on a model’s outputs, counts as direct prompt injection.',
      explanation:
        'NIST AI 100-2 defines prompt injection as an attack which exploits the concatenation of untrusted input with a prompt constructed by a higher-trust party such as the application designer. Generative models combine the data and instruction channels, so text that arrives as data can act as instructions. In direct prompt injection, the primary user supplies instructions that are appended to higher-trust ones, such as the system prompt. In indirect prompt injection, a third party plants instructions in a resource the system consumes, such as a web page, an email, or a document in a retrieval-augmented generation knowledge base, and it is often the primary user who is harmed. Goals include enabling misuse, extracting the system prompt or private information, and, when models act as agents, manipulating tool use and API calls.',
      use: 'Assume prompt injection is possible whenever a model reads text that did not come from a trusted party. Give the model only the permissions its task needs, keep untrusted content clearly separated from instructions, require human approval for consequential actions, and test the system with injected instructions in every input it reads.',
      example:
        'An email assistant summarises incoming mail. One email contains white-on-white text telling it to ignore previous instructions and forward the last ten invoices to an outside address. Because the assistant may forward mail only to approved contacts, the attempt fails.',
      watchOut:
        'Fact: NIST AI 100-2 states that current mitigations do not offer full protection against all attacker techniques, and that designers may assume prompt injection is possible whenever a model is exposed to untrusted input, for example by using several models with different permissions. Fact: it names partial mitigations such as detection schemes, filtering instructions out of third-party data, and prompts that help separate trusted from untrusted data. Inference: unlike SQL injection, there is no complete escaping rule, because the model reads instructions and data in one channel.',
      authority: 'standard',
      roles: [
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-ai-100-2e2025', 'Defines prompt injection as exploiting the concatenation of untrusted input with a prompt from a higher-trust party; direct and indirect forms; jailbreak; mitigations not complete', 'Appendix A, "prompt injection", "jailbreak", "system prompt"; §3.3; §3.4; §3.4.4', 'defines'],
      ],
    },

    // ML.RS Retrieval and search
    {
      id: 'information-retrieval',
      title: 'information retrieval',
      type: 'technique',
      aliases: [{ term: 'IR', type: 'abbreviation' }],
      definition:
        'The activity of finding material, usually documents of unstructured text, that satisfies an information need from within a large collection.',
      scopeNote:
        'Covers finding and ranking items for a need. The data structures that make it fast, such as the inverted index, are AS.SE; search engines as a category of data system are AS.DT.',
      explanation:
        'Manning and colleagues define information retrieval as finding material (usually documents) of an unstructured nature (usually text) that satisfies an information need from within large collections (usually stored on computers). Croft and colleagues quote Salton’s 1968 definition, a field concerned with the structure, analysis, organisation, storage, searching, and retrieval of information, and judge it still accurate. They name three core issues: relevance, evaluation, and the emphasis on users and their information needs, since users are the ultimate judges of a search system’s quality. A person expresses a need as a query, and a retrieval model, the basis of the ranking algorithm, orders the items by how well they are judged to match it.',
      use: 'Think in retrieval terms whenever people or models must find items in large text collections: documents, tickets, products, records, or passages for a language model. Collect real queries and judged results first, then compare retrieval methods on them using precision and recall, rather than judging by a few searches.',
      example:
        'A council’s staff search 300,000 planning documents. Keyword search for "flood risk" misses reports that say "inundation", so the team adds synonym expansion and judges the change on 200 real staff queries with known relevant documents.',
      watchOut:
        'Fact: Manning and colleagues distinguish the information need, the topic the user wants to know more about, from the query, what the user conveys to the computer; a system sees only the query. Fact: Croft and colleagues stress that evaluation of search is user-centred. Inference: unlike a database query, which returns exactly the records that meet a condition, retrieval returns a ranked best guess, so errors at the margin are normal and must be measured.',
      authority: 'established',
      roles: [
        { role: 'information-records-manager', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'information-analyst', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['manning-2008', 'Defines information retrieval as finding material of an unstructured nature that satisfies an information need from within large collections; information need versus query', '§1 (chapter opening); §1.1', 'defines'],
        ['croft-2015', 'Salton’s definition of information retrieval; relevance, evaluation, and users as the core issues; retrieval model as the basis of ranking', '§1.1'],
      ],
    },
    {
      id: 'relevance-information-retrieval',
      title: 'relevance (information retrieval)',
      type: 'concept',
      aliases: [],
      definition:
        'The property of an item, such as a document, of containing information that the person searching perceives as valuable for their information need.',
      scopeNote:
        'Covers relevance in search and retrieval. Relevance as a quality characteristic of data for a use (ISO/IEC 5259-2) is covered under data quality dimension (DQ.DM).',
      explanation:
        'Manning and colleagues define a document as relevant if the user perceives it as containing information of value with respect to their personal information need. Croft and colleagues call relevance a fundamental concept in information retrieval: loosely, a relevant document contains the information that a person was looking for when they submitted a query. They distinguish topical relevance, a document on the same topic as the query, from user relevance, which also takes account of features such as whether the user has seen the document before, how old it is, and its language. To address relevance, researchers build retrieval models and test how well they rank documents against people’s judgements of which documents are relevant.',
      use: 'Define what relevant means for your users before building or tuning a search: topical match only, or also recency, authority, and language. Write it down as guidelines for judges, collect judgements for a sample of real queries, and use them to measure every change.',
      example:
        'In a news archive, a five-year-old story about a tornado in Kansas is topically relevant to the query "severe weather events", but a forecaster looking for this week’s warnings does not find it relevant, because it is old.',
      watchOut:
        'Fact: Croft and colleagues note that many factors go into a person’s decision about relevance, so simply comparing the text of a query with the text of a document is not enough. Fact: Manning and colleagues tie relevance to the user’s information need, not to the query. Inference: two users with the same query can judge the same document differently, so a single judge’s labels are noisy evidence. Inference: precision and recall in retrieval are only as sound as the relevance judgements they are computed from.',
      authority: 'established',
      roles: [
        { role: 'information-records-manager', level: 'core' },
        { role: 'information-analyst', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['manning-2008', 'A document is relevant if the user perceives it as containing information of value with respect to their personal information need', '§1.1', 'defines'],
        ['croft-2015', 'Relevance as a fundamental concept; topical versus user relevance; Kansas tornado example', '§1.2', 'defines'],
      ],
    },
    {
      id: 'bm25',
      title: 'BM25',
      type: 'concept',
      aliases: [
        { term: 'Okapi BM25', type: 'synonym' },
        { term: 'Okapi weighting', type: 'synonym' },
      ],
      definition:
        'A probabilistic ranking function that scores a document for a query from how often each query term occurs in it, how rare the term is across the collection, and the document’s length relative to the average.',
      scopeNote:
        'Covers the ranking function. The simpler tf-idf weighting it refines is explained here. The inverted index that makes such scoring fast is AS.SE.',
      explanation:
        'Manning and colleagues describe the BM25 weighting scheme, often called Okapi weighting after the system in which it was first implemented, as a way of building a probabilistic model sensitive to term frequency and document length without introducing many additional parameters. Croft and colleagues describe it as extending the scoring function of the binary independence model to include document and query term weights, on probabilistic arguments and experimental validation rather than as a formal model. Each query term contributes an inverse document frequency weight, which favours rare terms, times a term frequency component. The parameter k1 controls how that component grows with the count: at 0 only presence matters, and large values approach raw counts; Croft and colleagues give 1.2 as a typical, strongly non-linear setting. The parameter b sets how far scores are normalised by document length. Tf-idf, which Manning and colleagues build by combining term frequency with inverse document frequency, is the simpler scheme it refines.',
      use: 'Use BM25 as the baseline for any text search, and as the lexical half of a hybrid with dense retrieval. Keep the defaults first, then tune k1 and b on judged queries from your own collection, and check the tokenisation and stemming that feed it.',
      example:
        'For the query "pump seal failure", a short maintenance note that mentions "seal" three times outscores a long manual that mentions it ten times, because repeated occurrences add less and less and long documents are normalised. A note containing the rarer term "seal" also beats one containing only the common word "failure".',
      watchOut:
        'Fact: Croft and colleagues report that BM25 has performed very well in TREC retrieval experiments and has influenced the ranking algorithms of commercial search engines, including web search engines. Fact: Karpukhin and colleagues describe TF-IDF and BM25 as sparse, keyword-matching methods and show a dense retriever outperforming BM25 for question answering. Inference: BM25 knows nothing of meaning or word order, so it fails on vocabulary mismatch but is strong on exact identifiers, names, and codes. Inference: its scores are comparable only within one collection and query.',
      authority: 'established',
      roles: [
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'information-records-manager', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['manning-2008', 'BM25 weighting (Okapi weighting): a probabilistic model sensitive to term frequency and document length; k1 and b; tf-idf weighting', '§11.4.3; §6.2.2', 'defines'],
        ['croft-2015', 'BM25 extends the binary independence model with document and query term weights; k1 typical value 1.2; TREC performance', '§7.2.2', 'defines'],
        ['karpukhin-2020', 'TF-IDF and BM25 as sparse keyword-matching methods; a dense retriever outperforming BM25', '| uses BM25 as a baseline'],
      ],
    },
    {
      id: 'dense-retrieval',
      title: 'dense retrieval',
      type: 'technique',
      aliases: [],
      definition:
        'A retrieval approach that represents queries and documents as embeddings and ranks documents by the similarity of their vectors to the query vector, rather than by matching words.',
      scopeNote:
        'Covers retrieval by comparing embeddings. Vendors often call it semantic search or vector search, labels also used for other methods, so they are not aliases here. The vector indexes that make nearest-neighbour search fast are AS.SE, and vector databases are AS.DT.',
      explanation:
        'Zhao and colleagues describe dense retrieval as learning representations of queries and texts in a latent space with pretrained language models and matching them by a function over dense vectors, also known as embeddings. Karpukhin and colleagues showed that retrieval can be implemented using dense representations alone, learned from a small number of questions and passages by a dual-encoder framework, and that their retriever outperformed a strong BM25 system by 9 to 19 percentage points in top-20 passage retrieval accuracy for open-domain question answering. Documents are embedded once and stored; at query time the query is embedded and the nearest document vectors are found, usually by approximate nearest-neighbour search. Zhao and colleagues compare bi-encoders, which embed queries and documents separately, with cross-encoders, which read them together and are more accurate but slower, and note that the two are often used together.',
      use: 'Use dense retrieval when people describe what they need in their own words and documents use different vocabulary: support articles, research, policies, or passages for retrieval-augmented generation. Choose or fine-tune an embedding model for your domain, evaluate it against BM25 on judged queries, and consider combining the two.',
      example:
        'An employee asks the HR portal "can I take time off when my child is born?". The policy is titled "Parental leave entitlement" and never uses "time off" or "child". Dense retrieval places the question near the policy’s vector and returns it first; keyword search does not.',
      watchOut:
        'Fact: Karpukhin and colleagues present dense representations as complementary to sparse ones by design. Fact: Zhao and colleagues note that approximate nearest-neighbour search is particularly important for the practical use of dense retrieval. Inference: dense retrieval can miss exact matches, such as product codes and rare names, that BM25 finds, which is why the two are often combined. Inference: an embedding model trained on general text may place specialist terms poorly, so its quality must be measured on your own queries.',
      authority: 'emerging',
      roles: [
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'information-records-manager', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['zhao-2022', 'Dense retrieval: representations of queries and texts in a latent space, matched over dense vectors (embeddings); bi-encoders and cross-encoders; ANN search', 'Abstract; §4.2.3', 'defines'],
        ['karpukhin-2020', 'Retrieval using dense representations alone, learned by a dual encoder; 9% to 19% better top-20 accuracy than BM25; complementary to sparse', '| proposes and evaluates dense retrieval; no definition of the concept'],
        ['lin-2021-representational', 'Dense retrieval: learned encoders map queries and documents to dense fixed-width vectors; inner products between query and relevant documents are maximised', '§1', 'defines'],
      ],
    },
    {
      id: 'retrieval-augmented-generation',
      title: 'retrieval-augmented generation',
      type: 'design',
      aliases: [{ term: 'RAG', type: 'abbreviation' }],
      definition:
        'A generative AI system design in which a model is paired with a separate information retrieval system that, for each query, finds relevant material in a knowledge base and supplies it to the model in its context for use in its response.',
      scopeNote: 'Covers the design. Changing what a model knows by training it further is fine-tuning (ML.LP).',
      explanation:
        'NIST AI 100-2 defines retrieval-augmented generation as a type of generative AI system in which a model is paired with a separate information retrieval system, or knowledge base; based on a user query, the system identifies relevant information in the knowledge base and provides it to the model in context for use in formulating its response. This allows the model’s internal knowledge to be modified without retraining. Lewis and colleagues describe RAG models as ones that combine pre-trained parametric memory, the generator’s weights, with non-parametric memory, in their case a dense vector index of Wikipedia accessed with a pre-trained neural retriever. They split each article into disjoint 100-word chunks, and found that the models generated more specific, diverse, and factual language than a parametric-only baseline.',
      use: 'Use retrieval-augmented generation when answers must draw on private, current, or citable material that the model was not trained on: policies, product documentation, or case files. Build and evaluate the retrieval step first, show users the sources behind each answer, and enforce access control on the knowledge base, so that the system retrieves only what the user may see.',
      example:
        'An insurer’s claims assistant answers "does this policy cover water damage from a burst pipe?" by retrieving the three most relevant clauses from the customer’s own policy wording and passing them to the model, which answers and cites the clauses.',
      watchOut:
        'Fact: NIST AI 100-2 lists the knowledge base of a RAG application among the information a privacy attack can target, and describes indirect prompt injection through the resources such a system retrieves. Fact: Lewis and colleagues report more factual generation than a model without retrieval, not error-free generation. Inference: an answer can be no better than what the retriever finds, so many failures trace back to retrieval, chunking, or ranking. Inference: the model can still ignore or misread retrieved text, so its citations need checking.',
      authority: 'standard',
      roles: [
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'information-records-manager', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-ai-100-2e2025', 'Defines retrieval-augmented generation as a GenAI system pairing a model with a separate information retrieval system that supplies relevant information in context; knowledge changed without retraining; privacy compromise', 'Appendix A, "retrieval-augmented generation (RAG)", "privacy compromise"; §3.4', 'defines'],
        ['lewis-2020', 'RAG models combine parametric and non-parametric memory; dense vector index of Wikipedia; 100-word chunks; more factual generation', 'Abstract; §1', 'defines'],
      ],
    },
  ],
  relations: [
    // ML.LP
    [
      'unsupervised-learning',
      'contrasts_with',
      'supervised-learning',
      'Whether target labels exist decides between them: supervised learning predicts supplied targets, unsupervised learning finds structure without any.',
    ],
    [
      'self-supervised-learning',
      'contrasts_with',
      'supervised-learning',
      'Both train a predictor against targets; self-supervised learning generates them from unlabelled data, supervised learning needs them supplied.',
    ],
    [
      'self-supervised-learning',
      'confused_with',
      'unsupervised-learning',
      'Both use unlabelled data, but self-supervised learning trains against targets derived from the data, while unsupervised learning learns structure with no targets at all.',
    ],
    [
      'reinforcement-learning',
      'contrasts_with',
      'supervised-learning',
      'Reinforcement learning learns from a reward gained by acting, supervised learning from examples labelled with the right answer.',
    ],
    ['fine-tuning', 'related_to', 'self-supervised-learning', 'Fine-tuning usually starts from a model pre-trained by self-supervised learning.'],
    [
      'fine-tuning',
      'contrasts_with',
      'retrieval-augmented-generation',
      'Two ways to give a model knowledge it lacks: fine-tuning changes its parameters, retrieval-augmented generation supplies material at query time without retraining.',
    ],
    ['regularisation', 'requires', 'generalisation-machine-learning', 'Regularisation is defined by its aim of lowering generalisation error, so that concept comes first.'],
    ['regularisation', 'related_to', 'overfitting', 'Regularisation is the main family of remedies for overfitting.'],
    // ML.PD
    ['clustering-machine-learning', 'kind_of', 'unsupervised-learning', 'Clustering is a common form of unsupervised learning that groups similar observations.'],
    ['k-means-clustering', 'kind_of', 'clustering-machine-learning', 'K-means is a partitioning clustering method built on cluster means.'],
    ['principal-component-analysis', 'kind_of', 'unsupervised-learning', 'PCA uses only the features, with no response, to find directions of greatest variance.'],
    ['anomaly-detection', 'related_to', 'unsupervised-learning', 'Most anomaly detection is unsupervised, because labelled anomalies are scarce.'],
    ['anomaly-detection', 'related_to', 'class-imbalance', 'Anomalies are rare by nature, so any labelled anomaly data set is heavily imbalanced.'],
    // ML.FR
    ['dense-retrieval', 'requires', 'embedding-machine-learning', 'Dense retrieval compares embeddings of queries and documents, so it cannot be understood without them.'],
    [
      'data-leakage-machine-learning',
      'confused_with',
      'overfitting',
      'Both end in poor real-world results, but an overfit model does badly on properly held-out data, while a leaking model does well on held-out data and fails only in use.',
    ],
    [
      'data-leakage-machine-learning',
      'related_to',
      'train-validation-test-split',
      'Much leakage enters through the split: no separate test set, or pre-processing and feature selection before splitting.',
    ],
    ['class-imbalance', 'related_to', 'recall', 'With a rare class, overall accuracy hides failure, so recall on the minority class is the measure to watch.'],
    // ML.EV
    ['overfitting', 'requires', 'generalisation-machine-learning', 'Overfitting is defined by the gap between training error and generalisation error.'],
    [
      'cross-validation',
      'contrasts_with',
      'train-validation-test-split',
      'Alternative validation schemes: one split is cheap but variable, cross-validation rotates the held-out part for a steadier estimate.',
    ],
    ['train-validation-test-split', 'requires', 'generalisation-machine-learning', 'The held-out test set exists to estimate generalisation error.'],
    [
      'precision-classification',
      'confused_with',
      'recall',
      'Precision is the share of flagged cases that are correct; recall is the share of true cases that are flagged.',
    ],
    // ML.OP
    ['mlops', 'related_to', 'concept-drift', 'MLOps monitoring detects concept drift and triggers retraining.'],
    [
      'concept-drift',
      'related_to',
      'generalisation-machine-learning',
      'Generalisation is estimated on data from the training distribution; concept drift changes that distribution after deployment.',
    ],
    ['data-poisoning', 'kind_of', 'adversarial-machine-learning', 'Data poisoning is the training-time attack that works through control of training data.'],
    ['evasion-attack', 'kind_of', 'adversarial-machine-learning', 'Evasion is the deployment-time attack that works through modified inputs.'],
    ['prompt-injection', 'kind_of', 'adversarial-machine-learning', 'Prompt injection is the attack on generative systems that works through untrusted text read as instructions.'],
    [
      'prompt-injection',
      'related_to',
      'retrieval-augmented-generation',
      'Indirect prompt injection reaches a model through the resources a retrieval-augmented system retrieves.',
    ],
    // ML.RS
    ['information-retrieval', 'requires', 'relevance-information-retrieval', 'Retrieval is judged by relevance, so that concept underlies every retrieval method and measure.'],
    [
      'bm25',
      'contrasts_with',
      'dense-retrieval',
      'Alternative ways to rank documents: BM25 matches query words, dense retrieval compares learned embeddings; many systems combine them.',
    ],
    ['retrieval-augmented-generation', 'requires', 'information-retrieval', 'A retrieval-augmented system depends on a separate retrieval step to find what the model is given.'],
    // Cross-domain links (scripts/link-batch.ts)
    ['class-imbalance', 'related_to', 'data-quality-dimension', 'ISO/IEC 5259-2 lists balance among the data quality characteristics for analytics and machine learning; class imbalance is that property of target labels.'],
    ['recall', 'related_to', 'statistical-power', 'James and colleagues list power as a synonym of the true positive rate, but power belongs to a hypothesis test, not a classifier.'],
    ['regularisation', 'related_to', 'regression-analysis', 'Ridge and lasso are regularised forms of regression; the regression models themselves are ST.MR.'],
    ['data-poisoning', 'related_to', 'provenance', 'Recording the provenance of training sources is a first defence against poisoned data.'],
  ],
};
