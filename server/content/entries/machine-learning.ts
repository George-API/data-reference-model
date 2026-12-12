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
        ['murphy-2022', 'Regularisation as adding a complexity penalty to the empirical risk, weighted by a regularisation parameter', '§4.5'],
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
        'Covers learning groups from data. Dividing a population by attributes chosen in advance, such as age bands, is segmentation (AB.ED). Cluster sampling in survey design and clusters of computers are unrelated senses.',
      explanation:
        'James and colleagues describe clustering as a very broad set of techniques for finding subgroups, or clusters, in a data set, so that observations within each group are quite similar to each other and observations in different groups quite different. Murphy calls it a very common form of unsupervised learning, which works either from the data points themselves or from a matrix of pairwise dissimilarities, assigning similar points to the same cluster. Everything depends on what similar means, so the choice of features, their scaling, and the dissimilarity measure shape the result as much as the algorithm does. Partitioning methods such as k-means clustering need the number of clusters in advance; hierarchical clustering instead builds a tree, a dendrogram, that shows the clusterings for every number of clusters at once.',
      use: 'Use clustering to find natural groups of customers, documents, products, or events when no labels exist. Decide what similarity should mean for the purpose, choose and scale the features to match, run more than one method or setting, and keep only groups that are stable and that people who know the domain can recognise and act on.',
      example:
        'A utility clusters a year of half-hourly meter readings from 100,000 homes, scaled so that each home’s total use is the same. Four daily load shapes emerge, including a group with a large evening peak, which informs a trial of time-of-use tariffs.',
      watchOut:
        'Fact: James and colleagues warn that small decisions, such as whether to scale the variables, which dissimilarity measure and linkage to use, and how many clusters to seek, can have a large effect on the results; they recommend trying several choices, looking for patterns that consistently emerge, and clustering subsets of the data, since clustering can be non-robust. Inference: clusters are a lens on the data, not a fact about them. Inference: clustering is often confused with segmentation, but segmentation imposes groups chosen in advance, while clustering learns them from the data. Inference: clustering is often confused with classification; clustering finds groups nobody named in advance, while classification predicts categories fixed beforehand from labeled examples.',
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
      scopeNote:
        'Covers the linear method. Dimensionality reduction, the family of methods it belongs to, has its own entry.',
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
        ['murphy-2022', 'Novelty detection used for recognising inputs from a class not seen in training', 'ch. 16, p. 551'],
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
        ['karpukhin-2020', 'Dense embeddings of questions and passages learned by a dual encoder; paraphrases mapped to nearby vectors', 'Abstract; §1'],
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
        'Covers the property and its measurement as error on new data. Generalisation in data modelling, abstracting the shared features of entity types into a supertype, is an unrelated sense (DM). Generalization in data modeling, a subtype link between entities, is DM.CL.',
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
        'Covers splitting the data once. Rotating the held-out part across the whole data set is cross-validation. Training data, the examples used to fit the model, have their own entry (ML.FR).',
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
        'Fact: Croft and colleagues note that for ranked results precision is usually taken at a cut-off, most commonly precision at 10 or at 20, which changes the task to finding the most relevant documents at a given rank. Inference: precision depends on the share of positives in the data, so a value measured on a balanced test set overstates what users of an imbalanced stream will see. Inference: precision is often confused with recall, but precision is the share of flagged cases that are correct, while recall is the share of true cases that are flagged. Inference: precision is often confused with accuracy; precision counts only the cases flagged positive, while accuracy counts correct decisions over all cases.',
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
        ['kreuzberger-2022', 'Defines MLOps as a paradigm and engineering practice drawing on ML, software engineering, and data engineering; principles P1 to P9; components; roles; challenges', '§4; §6; §7', 'defines'],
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
        ['webb-2016', 'Concept drift as a change in distributions between times; counterpart of dataset shift; class drift (real concept drift) and covariate drift', '§2.2; §4.2.1; §4.2.2', 'after:gama-2014'],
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
        'Covers direct prompt injection, by the system’s own user, and indirect prompt injection, through content the system retrieves or reads. A jailbreak, a direct prompting attack meant to get round restrictions on a model’s outputs, is a separate kind of direct prompting attack in NIST AI 100-2, not prompt injection.',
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
      history: 'published on maintainer ruling F-516 (2026-12-12); open: withdrawal proposed (or reword as a field), maintainer decision',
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
        ['karpukhin-2020', 'Retrieval using dense representations alone, learned by a dual encoder; 9% to 19% better top-20 accuracy than BM25; complementary to sparse', 'Abstract; §1'],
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
    // ML.LP Learning methods
    {
      id: 'machine-learning',
      title: 'machine learning',
      type: 'concept',
      aliases: [{ term: 'ML', type: 'abbreviation' }],
      definition:
        'A field of computing that builds and studies algorithms and systems that learn from data, adapting with experience so as to improve their performance on a task.',
      scopeNote:
        'Covers the field as a whole. Its learning approaches, methods, and operations have their own entries across the ML domain. Inference about the parameters of a probability model is statistics (ST).',
      explanation:
        'Instead of following rules written by hand, a machine learning system fits a model to examples and uses it on new cases. DAMA-DMBOK2 defines the field as exploring the construction and study of learning algorithms, and divides them into supervised learning (learning from known outcomes), unsupervised learning (finding hidden patterns), and reinforcement learning (learning to reach a goal). NIST SP 800-55v1 defines it as the development and use of computer systems that adapt and learn from data with the goal of improving accuracy. The two definitions name different genera, a field of study and an activity, but agree on what sets it apart: learning from data.',
      use: 'Reach for machine learning when a decision or prediction recurs often, depends on many signals, and past cases with known outcomes exist. Frame the task, decide which approach fits the signal you have, and plan how the model will be checked on new data and kept working after release.',
      example:
        'An insurer replaces a hand-written list of fraud rules with a model trained on five years of claims marked as fraudulent or genuine. The model scores each new claim, and investigators review the highest scores first.',
      watchOut:
        'Fact: DMBOK2 equates unsupervised learning with data mining, while Fayyad and colleagues define data mining as one step of a wider discovery process that can use any learning method. Inference: a model learns only what its data show, so gaps and bias in the data become gaps and bias in its outputs. Opinion: if a fixed rule works and can be explained, prefer it to a learned model.',
      authority: 'standard',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['dama-dmbok2-2017', 'Defines machine learning as exploring the construction and study of learning algorithms; supervised, unsupervised, and reinforcement types', 'ch. 14, §1.3.8, p. 506', 'defines'],
        ['nist-sp-800-55v1-2024', 'Glossary entry: development and use of computer systems that adapt and learn from data to improve accuracy', 'Appendix A, Glossary, "machine learning"', 'defines'],
      ],
    },
    {
      id: 'classification-machine-learning',
      title: 'classification (machine learning)',
      type: 'technique',
      aliases: [{ term: 'classification learning', type: 'synonym' }],
      definition:
        'A supervised learning task in which a model, trained on examples whose categories are known, predicts which of a fixed set of discrete categories a new input belongs to.',
      scopeNote:
        'Covers classification as a learning task. Assigning data to protection levels is data classification (security) (SP.CL); arranging records by business activity is GV.RR. Predicting a numeric value instead of a category is regression, explained here.',
      explanation:
        'NIST AI 100-2 defines classification as the task of predicting which of a set of discrete categories an input belongs to. Witten describes classification learning as an algorithm presented with classified examples, from which it infers a way to classify unseen instances, each described by its attributes. The categories are fixed in advance and the examples carry them, which is what makes it supervised. When there are two categories the task is binary classification; with more it is multiclass. Witten treats numeric prediction, or regression, as a variant in which the class is a number rather than a category.',
      use: 'Use classification when the outcome you want to predict is a category: spam or not, which product line a complaint concerns, whether a payment is fraudulent. Define the categories so that every case fits exactly one, gather labeled examples for each, and judge the model with measures that suit the costs of its errors.',
      example:
        'A support team trains a model on 40,000 past tickets, each tagged with one of six queues. New tickets are routed to the queue the model predicts, and agents correct the wrong ones, which become new training examples.',
      watchOut:
        'Fact: Witten contrasts classification, where the classes are given, with clustering, where they are not. Inference: classification and clustering are often confused; a classifier needs labeled examples and predicts known categories, while clustering discovers groups that nobody named in advance. Inference: many classifiers output a score, and the category depends on the threshold chosen, so the threshold is part of the design.',
      authority: 'standard',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-ai-100-2e2025', 'Glossary entry: the task of predicting which of a set of discrete categories an input belongs to', 'Appendix A, "classification"', 'defines'],
        ['witten-2009-classification', 'Defines classification learning: inferring from classified examples a way to classify unseen instances; regression as a variant; contrast with clustering', 'Entry "Classification", Definition', 'defines'],
      ],
    },
    {
      id: 'neural-network',
      title: 'neural network',
      type: 'design',
      aliases: [
        { term: 'artificial neural network', type: 'synonym' },
        { term: 'ANN', type: 'abbreviation' },
      ],
      definition:
        'A computational model made of many small interconnected units, arranged in layers, each of which combines a vector of input values into a single output value that it passes on to other units.',
      explanation:
        'Jurafsky and Martin define a modern neural network as a network of small computing units, each taking a vector of input values and producing a single output value. D’Addona defines an artificial neural network as a mathematical or computational model inspired by the structure or function of biological neural networks, made of an interconnected group of artificial neurons. Each unit weighs its inputs, adds them, and applies a nonlinear function. Training adjusts the weights so that the network’s outputs fit the training examples. Networks with many layers are called deep, and their use is called deep learning.',
      use: 'Consider a neural network when the inputs are raw and high-dimensional, such as images, audio, or text, and plenty of training data exist. For small tables of well-understood features, compare it first with simpler models such as logistic regression or tree ensembles, which are often as accurate and easier to explain.',
      example:
        'A retailer trains a network with two hidden layers to read photographs of shelves and output, for each product slot, whether it is empty. The network learns its own visual features from 100,000 labeled photographs.',
      watchOut:
        'Fact: Jurafsky and Martin note that modern use no longer draws on the biological inspiration behind the name. Inference: the brain analogy misleads; a network computes weighted sums and simple functions, it does not understand. Inference: networks with many weights can fit noise, so they need held-out data and regularization to show they generalize.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['jurafsky-martin-2026', 'Defines a modern neural network as a network of small computing units, each mapping a vector of inputs to one output; deep learning', 'ch. 6 Neural Networks, opening', 'defines'],
        ['daddona-2019-neural-network', 'Defines an artificial neural network as a computational model inspired by biological neural networks, of interconnected artificial neurons', 'Entry "Neural Network", Definition', 'defines'],
      ],
    },
    {
      id: 'transformer',
      title: 'transformer',
      type: 'design',
      aliases: [{ term: 'transformer architecture', type: 'synonym' }],
      definition:
        'A neural network architecture for sequences that relies entirely on attention, letting each position weigh information from other positions directly, instead of processing the sequence step by step through recurrence.',
      explanation:
        'Vaswani and colleagues proposed the transformer as a model architecture that drops recurrence and relies entirely on an attention mechanism to draw global dependencies between input and output. Jurafsky and Martin define transformers as networks based on the idea of attention. Each token is turned into an embedding, a position signal is added, and the result passes through a stack of blocks. In each block, multi-head attention mixes in information from other tokens, weighted by how relevant they are, and a feedforward layer transforms the result. Because positions are processed in parallel rather than one at a time, transformers train efficiently on large data, which is why they became the standard architecture for large language models.',
      use: 'Practitioners rarely build a transformer from scratch. They choose a pre-trained transformer model and fine-tune it, or call it as a service. Knowing the architecture helps to understand its limits, such as the context length it can attend to and how cost grows with input length.',
      example:
        'A legal team fine-tunes a pre-trained transformer encoder on 8,000 contract clauses labeled by clause type. For each clause the model attends across all its words at once and outputs the most likely type.',
      watchOut:
        'Fact: Vaswani and colleagues introduced it for machine translation, with an encoder and a decoder; Jurafsky and Martin describe decoder-only transformers for language modeling and encoders separately. Inference: the cost of standard attention grows with the square of the input length, which limits how much text a model can take in at once. Inference: attention weights are often read as explanations, but they do not by themselves show why a model produced an output.',
      authority: 'established',
      roles: [
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-scientist', level: 'core' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['vaswani-2017', 'Proposes the Transformer: an architecture without recurrence, relying entirely on attention to draw global dependencies', '§1 Introduction', 'defines'],
        ['jurafsky-martin-2026', 'Transformers are networks based on attention; multi-head attention, transformer blocks, standard architecture for large language models', 'ch. 7 Transformers and Pretraining, opening and §7.9 Summary', 'defines'],
      ],
    },
    {
      id: 'large-language-model',
      title: 'large language model',
      type: 'design',
      aliases: [{ term: 'LLM', type: 'abbreviation' }],
      definition:
        'A language model, usually a transformer with billions of parameters, that is trained on very large collections of text so that it can generate and interpret natural language for many tasks.',
      explanation:
        'A language model assigns probabilities to sequences of words or tokens, and so can predict what comes next. Zhao and colleagues define large language models as Transformer language models with hundreds of billions or more parameters, trained on massive text data. The EU-U.S. Terminology and Taxonomy for Artificial Intelligence defines them as a class of language models that use deep learning and are trained on extremely large textual data sets, and notes that most can generate text while some only produce representations for tasks such as classification. A large language model is first pre-trained, usually by self-supervised learning on unlabeled text, and then often fine-tuned or instructed for particular tasks.',
      use: 'Use a large language model for tasks expressed in language: drafting, summarizing, extracting fields from documents, classifying text, or answering questions. Ground it in your own content with retrieval when facts matter, test it on your own cases before relying on it, and check its outputs where errors are costly.',
      example:
        'A procurement team gives a large language model each supplier contract and asks it to extract the renewal date, notice period, and liability cap into a table. Staff check a sample of extractions against the contracts each week.',
      watchOut:
        'Fact: the two sources draw the line differently; Zhao and colleagues require a transformer with hundreds of billions of parameters, while the EU-U.S. terminology requires only deep learning and extremely large training text. Inference: "large" is a moving threshold, so state the model and its size rather than rely on the label. Inference: fluent output is not evidence of correct output; such models can produce false statements with confidence.',
      authority: 'emerging',
      roles: [
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['zhao-2023-llm-survey', 'Defines LLMs as Transformer language models with hundreds of billions or more parameters, trained on massive text data', '§2.1 Background for LLMs', 'defines'],
        ['ttc-2024-ai-terminology', 'Defines a large language model as a class of language models using deep learning, trained on extremely large textual data sets', 'Cluster 3, "Large language model (LLM)", p. 12', 'defines'],
      ],
    },
    {
      id: 'ai-system',
      title: 'AI system',
      type: 'design',
      aliases: [{ term: 'artificial intelligence system', type: 'synonym' }],
      definition:
        'An engineered, machine-based system that, for a given set of objectives, infers from its input how to generate outputs such as predictions, content, recommendations, or decisions that can influence physical or virtual environments.',
      explanation:
        'The term marks the unit that standards and law regulate. The EU AI Act defines an AI system as a machine-based system designed to operate with varying levels of autonomy, which may adapt after deployment, and which infers from its input how to generate outputs that can influence physical or virtual environments. ISO/IEC 22989 defines it as an engineered system that generates outputs such as content, forecasts, recommendations, or decisions for a given set of human-defined objectives. NIST AI 100-1 adopts a similar definition, adapted from the OECD and ISO/IEC 22989. An AI system usually contains one or more models together with the data pipelines, software, and interfaces around them.',
      use: 'Use the term when you scope governance, risk, or compliance work: an inventory of AI systems, an impact assessment, or a check against the EU AI Act. Agree with legal and engineering staff which components belong to each system, because obligations attach to the system as a whole, not to its model alone.',
      example:
        'A bank lists its AI systems for an EU AI Act review. Its credit scoring service counts as one AI system: the scoring model, the feature pipeline that feeds it, and the interface that shows the score to loan officers.',
      watchOut:
        'Fact: the definitions differ in detail. The EU AI Act stresses autonomy, adaptiveness, and inference from input; ISO/IEC 22989 stresses human-defined objectives. Fact: under the EU AI Act the definition decides which systems fall within the regulation, so the jurisdiction matters when the term is used in a legal sense. Inference: calling a product "AI" does not make it an AI system in the legal sense, and a system can meet the definition without being marketed as AI.',
      authority: 'standard',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['eu-ai-act-2024', 'Art. 3(1): ‘AI system’ means a machine-based system that infers from input how to generate outputs that can influence environments', 'Art. 3(1)', 'defines'],
        ['iso-iec-22989-2022', 'Defines artificial intelligence system as an engineered system generating outputs for a given set of human-defined objectives', '§3.1.4', 'defines'],
        ['nist-ai-100-1-2023', 'Defines an AI system as an engineered or machine-based system generating outputs for a given set of objectives (adapted from OECD and ISO/IEC 22989)', 'Executive Summary', 'after:iso-iec-22989-2022'],
      ],
    },

    // ML.PD Pattern discovery
    {
      id: 'text-mining',
      title: 'text mining',
      type: 'technique',
      aliases: [{ term: 'text data mining', type: 'synonym' }],
      definition:
        'A form of data mining that analyzes collections of documents with text analysis and data mining techniques, for example to classify content automatically, without first restructuring the text.',
      scopeNote:
        'Covers finding classes and patterns in collections of text. The wider field of computing with human language is natural language processing (ML.LP); finding the documents that meet an information need is information retrieval (ML.RS).',
      explanation:
        'DAMA-DMBOK2 defines text mining as analyzing documents with text analysis and data mining techniques to classify content automatically into ontologies, guided by workflows and subject matter experts, so that electronic text can be analyzed without restructuring or reformatting. It treats data mining and text mining together, with shared techniques: profiling, data reduction, association, clustering, and self-organizing maps. Text first has to be turned into something those techniques can use, such as terms, entities, or numeric vectors, which is where natural language processing comes in. The results, such as a class for each document or a set of recurring themes, can then be linked into search, reporting, or downstream models.',
      use: 'Use text mining when the evidence sits in free text that nobody can read at volume: complaints, contracts, clinical notes, or support tickets. Define the classes or themes the business needs, label a sample to check the results, and keep the link from each derived label back to the source document.',
      example:
        'An insurer mines 200,000 claim descriptions a month. Each is classified into a damage type and checked for phrases linked to past fraud cases, and the flagged claims go to an investigator with the matching sentences highlighted.',
      watchOut:
        'Fact: DMBOK2 frames text mining around classifying content into ontologies, while the same section lists general data mining techniques, such as association and clustering, as applying to text too. Inference: text mining inherits every bias in the documents it reads; a class derived from complaint text reflects who complains and how. Opinion: text mining, text analytics, and natural language processing are often used interchangeably; say which task is meant, such as classification or theme extraction.',
      authority: 'standard',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
        { role: 'information-records-manager', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-12',
      sources: [
        ['dama-dmbok2-2017', 'Text mining as analyzing documents with text analysis and data mining techniques to classify content automatically into workflow-guided and SME-directed ontologies, without restructuring; techniques shared with data mining', 'ch. 14, §1.3.10 Data and Text Mining, p. 508', 'defines'],
      ],
    },
    {
      id: 'data-mining',
      title: 'data mining',
      type: 'technique',
      aliases: [],
      definition:
        'An analytical process that applies data analysis and discovery algorithms to large data sets to find patterns, correlations, or models that were not known in advance.',
      scopeNote:
        'Covers the analytical step and its methods. The wider process of turning data into knowledge, knowledge discovery in databases (KDD), with its selection, preparation, and evaluation steps, is explained here.',
      explanation:
        'NIST SP 800-53 defines data mining as an analytical process that attempts to find correlations or patterns in large data sets for the purpose of data or knowledge discovery. Fayyad, Piatetsky-Shapiro, and Smyth define it more narrowly, as one step in the knowledge discovery in databases (KDD) process: applying data analysis and discovery algorithms that, within acceptable computational limits, produce patterns or models over the data. In their framework the KDD process also selects, preprocesses, and transforms the data before mining, and evaluates and interprets the patterns afterward. Mining methods include classification, clustering, association rules, and anomaly detection.',
      use: 'Use data mining when you hold a large body of data and want to find patterns you did not know to look for, such as products bought together or groups of similar customers. Decide in advance how you will judge whether a pattern is real and useful, and confirm the strongest findings on fresh data.',
      example:
        'A grocery chain mines a year of till receipts and finds that customers who buy fresh pasta often buy a particular sauce in the same basket. It tests placing the two together in ten stores before rolling the change out.',
      watchOut:
        'Fact: the authorities disagree on scope. NIST SP 800-53 treats data mining as the whole analytical process; Fayyad and colleagues treat it as one step inside KDD; DMBOK2 equates it with unsupervised learning. Inference: searching many data for patterns will find some by chance, so treat a mined pattern as a hypothesis to test, not a finding. Fact: NIST SP 800-53 lists data mining protection as a control, since mining can reveal sensitive information about individuals. Inference: data mining is often confused with machine learning; data mining is the search for patterns in a body of data, while machine learning is the field of learning algorithms that such a search may use.',
      authority: 'standard',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-sp-800-53r5-2020', 'Defines data mining as an analytical process that attempts to find correlations or patterns in large data sets for data or knowledge discovery', 'AC-23 Discussion; Appendix A Glossary, "data mining"', 'defines'],
        ['fayyad-1996-kdd', 'Defines data mining as a step in the KDD process applying data analysis and discovery algorithms to produce patterns; defines KDD', '§3 Basic Definitions', 'defines'],
        ['dama-dmbok2-2017', 'Equates unsupervised learning with data mining', 'ch. 14, §1.3.8, p. 506'],
      ],
    },
    {
      id: 'dimensionality-reduction',
      title: 'dimensionality reduction',
      type: 'technique',
      aliases: [],
      definition:
        'An unsupervised learning technique that maps high-dimensional data to a representation with far fewer dimensions while keeping as much of their meaningful structure as possible.',
      scopeNote:
        'Covers the family of methods. Principal component analysis, the most common linear method, has its own entry; choosing a subset of the original features is feature selection (ML.FR).',
      explanation:
        'Murphy defines dimensionality reduction as a common form of unsupervised learning that learns a mapping from a high-dimensional visible space to a low-dimensional latent space. Van der Maaten, Postma, and van den Herik define it as the transformation of high-dimensional data into a meaningful representation of reduced dimensionality, ideally matching the data’s intrinsic dimensionality: the minimum number of parameters needed to account for their observed properties. Linear methods, such as principal component analysis, project the data onto a few directions; nonlinear methods, such as t-SNE or autoencoders, can follow curved structure. Murphy notes that the mapping can be a model applicable to any new input, or a set of positions computed only for the data at hand, which is mostly used for visualization.',
      use: 'Reach for it to plot high-dimensional data in two or three dimensions, to compress many correlated features before another model, or to remove noise. Check how much structure the reduced data keep, and choose a method that can map new inputs if the reduction must be applied in production.',
      example:
        'A manufacturer records 300 sensor readings per machine per minute. It reduces them to 10 components that keep most of the variation, and its failure prediction model trains on those 10 instead of the 300.',
      watchOut:
        'Fact: van der Maaten and colleagues conclude that nonlinear techniques, despite their large variance, are often not capable of outperforming linear techniques such as principal component analysis. Inference: the reduced dimensions are combinations of the originals and rarely have a plain meaning, which makes models built on them harder to explain. Inference: maps such as t-SNE plots can show clusters and distances that are artifacts of the method. Inference: it is often confused with feature selection, but feature selection keeps a subset of the original features, while dimensionality reduction builds new ones.',
      authority: 'emerging',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-12-10',
      sources: [
        ['murphy-2022', 'Defines dimensionality reduction as a form of unsupervised learning mapping a high-dimensional visible space to a low-dimensional latent space', 'ch. 20, opening', 'defines'],
        ['van-der-maaten-2009', 'Defines dimensionality reduction as transforming high-dimensional data into a meaningful representation of reduced dimensionality; intrinsic dimensionality', '§1 Introduction', 'defines'],
      ],
    },

    // ML.FR Features
    {
      id: 'training-data',
      title: 'training data',
      type: 'concept',
      aliases: [
        { term: 'training set', type: 'synonym' },
        { term: 'training data set', type: 'synonym' },
        { term: 'training dataset', type: 'variant' },
      ],
      definition:
        'A collection of examples from which a learning algorithm fits the learnable parameters of a model, as distinct from data held back to tune or test it.',
      scopeNote:
        'Covers the data a model is fitted on. Dividing the available examples into training, validation, and test sets is the train-validation-test split; uneven classes in training data are class imbalance; a model that fits its training data too closely shows overfitting. A dataset as a published or curated collection is MS.CD.',
      explanation:
        'The EU AI Act defines training data as data used for training an AI system through fitting its learnable parameters, and separates it from validation data, used to tune non-learnable parameters, and testing data, used for an independent evaluation. James and colleagues call the observations used to train, or teach, a method how to estimate the function relating inputs to outputs the training data. In supervised learning each example pairs input values with a known target; in unsupervised learning the examples carry inputs only. A model can only learn what its training data show, so their coverage, labels, and quality set the limits of the model.',
      use: 'Treat training data as a governed asset. Record where each example came from, when it was collected, and how it was labeled; check that it resembles the cases the model will meet; keep it separate from validation and test data; and keep a versioned copy so that the model can be reproduced and audited.',
      example:
        'A lender trains a default model on 200,000 loans issued from 2019 to 2023, each with the applicant’s data at the time of application and whether the loan defaulted. Loans from 2024 are held back to test the model.',
      watchOut:
        'Fact: the EU AI Act sets data governance requirements for the training, validation, and testing data of high-risk AI systems (Art. 10). Inference: training data that underrepresent a group produce models that serve that group worse. Inference: if test cases leak into training data, measured performance is inflated. Inference: training data that contain personal data stay subject to data protection law, and a trained model can sometimes reveal them.',
      authority: 'standard',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['eu-ai-act-2024', 'Art. 3(29): ‘training data’ means data used for training an AI system through fitting its learnable parameters; validation and testing data, Art. 3(30) to (32)', 'Art. 3(29)', 'defines'],
        ['james-isl-2023', 'Observations used to train, or teach, a method how to estimate f are called the training data', '§2.1.2', 'defines'],
      ],
    },
    {
      id: 'feature-engineering',
      title: 'feature engineering',
      type: 'technique',
      aliases: [],
      definition:
        'A data preparation technique that transforms, combines, or re-represents a model’s input variables so that a learning algorithm can better find the relationship between them and the target.',
      scopeNote:
        'Covers creating and reshaping input features. Choosing a subset of the existing features is feature selection; representations that a model learns for itself are embeddings (ML.FR).',
      explanation:
        'Kuhn and Johnson define feature engineering as adjusting and reworking the predictors so that models can better uncover predictor-response relationships. Khurana, Samulowitz, and Turaga define it as the task or process of altering the feature representation of a predictive modeling problem to better fit a training algorithm. Typical steps include transforming a variable (a logarithm or a sine), combining variables (a ratio or a product), encoding categories as numbers, and deriving variables from dates, text, or history, such as the number of purchases in the last 30 days. Good features can let a simple model match a complex one.',
      use: 'Engineer features when a model underperforms although the needed information is present in the data in a form the model cannot use. Start from domain knowledge of what drives the outcome, compute each feature only from information available at prediction time, and apply the same code in training and production.',
      example:
        'A bike rental firm forecasts hourly demand. Raw timestamps help little, so it derives hour of day, day of week, a holiday flag, and the previous hour’s rentals, and the forecast error drops by a third.',
      watchOut:
        'Fact: both sources describe the work as more art than science, relying on experience and trial and error. Inference: features computed from the whole data set, or from information recorded after the prediction moment, leak the answer and inflate measured performance. Inference: it is often confused with feature selection; feature engineering creates or reshapes features, while feature selection only chooses among those that exist.',
      authority: 'emerging',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-12-10',
      sources: [
        ['kuhn-johnson-2019', 'Adjusting and reworking the predictors to uncover predictor-response relationships has been termed feature engineering; more art than science', 'Preface', 'defines'],
        ['khurana-2017', 'The task or process of altering the feature representation of a predictive modeling problem to better fit a training algorithm is called feature engineering', '§1 Introduction', 'defines'],
      ],
    },
    {
      id: 'feature-selection',
      title: 'feature selection',
      type: 'technique',
      aliases: [
        { term: 'variable selection', type: 'synonym' },
        { term: 'feature subset selection', type: 'synonym' },
      ],
      definition:
        'A data preparation technique that chooses a subset of the existing input variables, excluding irrelevant or redundant ones, so that a model built on the subset predicts as well or better and is simpler.',
      scopeNote:
        'Covers choosing among existing features. Creating or reshaping features is feature engineering; mapping data onto new, fewer dimensions is dimensionality reduction (ML.PD).',
      explanation:
        'Kohavi and John define feature subset selection as finding a subset of the original features of a data set such that an induction algorithm run on only those features generates the most accurate classifier, and stress that it constructs no new features. James and colleagues describe feature selection, or variable selection, as excluding irrelevant variables from a model, which makes it easier to interpret and can reduce its variance. Methods fall into three families: filters score each feature before modeling; wrappers, which Kohavi and John propose, search for the subset that gives the best measured performance with the chosen algorithm; and embedded methods, such as the lasso, select features as part of fitting the model.',
      use: 'Use feature selection when you have many candidate inputs relative to examples, when collecting or computing features is costly, or when a model must be simple enough to explain. Select within cross-validation, not on the full data, so that the selection does not see the test cases.',
      example:
        'A churn model has 600 candidate features from billing, usage, and support logs. A wrapper search with cross-validation keeps 25, the accuracy is unchanged, and the scoring service no longer needs to query three slow systems.',
      watchOut:
        'Fact: James and colleagues scope their treatment to excluding irrelevant variables from a multiple regression model, while Kohavi and John address classifiers generally. Inference: selecting features on the full data before validation leaks information and overstates performance. Inference: a feature that is dropped is not proven irrelevant; it may be redundant with a kept one. Inference: it is often confused with dimensionality reduction, which builds new combined dimensions instead of keeping a subset of the originals.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-12-10',
      sources: [
        ['kohavi-john-1997', 'Defines feature subset selection as finding a subset of the original features giving the most accurate classifier; no new features constructed; wrapper approach', '§2 Feature subset selection', 'defines'],
        ['james-islp-2023', 'Approaches for automatically performing feature selection or variable selection, excluding irrelevant variables from a multiple regression model', 'ch. 6, opening', 'defines'],
      ],
    },
    {
      id: 'tokenization-text',
      title: 'tokenization (text)',
      type: 'technique',
      aliases: [
        { term: 'tokenisation (text)', type: 'synonym' },
        { term: 'text tokenization', type: 'synonym' },
      ],
      definition:
        'A text processing technique that segments running text into a sequence of units, such as words, subwords, characters, or punctuation marks, that later processing treats as its basic symbols.',
      scopeNote:
        'Covers splitting text for language processing. Replacing sensitive values with surrogate values, also called tokenization, is a data protection technique (SP.DI).',
      explanation:
        'Jurafsky and Martin define tokenization as the first stage of natural language processing: the process of segmenting the running input text into tokens. Bird, Klein, and Loper define it as the task of cutting a string into identifiable linguistic units that constitute a piece of language data. Simple tokenizers split on spaces and punctuation, with rules for cases such as contractions and numbers. Modern language models use subword tokenizers, such as byte-pair encoding, which learn a vocabulary from data so that common words stay whole and rare words are split into known pieces. The model then sees only the identifiers of these units.',
      use: 'Tokenization comes first in any text pipeline: search indexing, text classification, or a language model. Use the same tokenizer in training and production; with a pre-trained model, use the tokenizer it was trained with. Count tokens, not words, when you estimate a language model’s context limits or costs.',
      example:
        'A subword tokenizer splits "unbelievably" into "un", "believ", and "ably", while "the" stays one token. A 1,000-word English report becomes about 1,300 tokens for the model.',
      watchOut:
        'Fact: Jurafsky and Martin note that words and morphemes are hard to define formally and characters are too small a unit, which is why subword tokenization is used in practice. Inference: languages without spaces between words, such as Chinese or Japanese, need different methods, and subword tokenizers trained mostly on English split other languages into more pieces, which raises cost and can lower quality. Inference: it is often confused with tokenization for data protection, which replaces sensitive values with surrogates and has nothing to do with language.',
      authority: 'established',
      roles: [
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-12-10',
      sources: [
        ['jurafsky-martin-2026', 'Tokenization, the first stage of natural language processing, is the process of segmenting running input text into tokens; byte-pair encoding', 'ch. 2, §2.4 Subword Tokenization: Byte-Pair Encoding', 'defines'],
        ['bird-2009-nltk', 'Tokenization is the task of cutting a string into identifiable linguistic units that constitute a piece of language data', 'ch. 3, §3.7 Regular Expressions for Tokenizing Text', 'defines'],
      ],
    },
    {
      id: 'data-augmentation',
      title: 'data augmentation',
      type: 'technique',
      aliases: [],
      definition:
        'A training technique that enlarges and diversifies a training set by adding modified copies of existing examples, or examples generated from them, without collecting new data.',
      scopeNote:
        'Covers enlarging training data from existing examples. Generating artificial data to stand in for real data, for sharing or privacy, is SP.DI.',
      explanation:
        'Shorten and Khoshgoftaar define data augmentation as a suite of techniques that enhance the size and quality of training data sets so that better deep learning models can be built. Feng and colleagues define it as strategies for increasing the diversity of training examples without explicitly collecting new data. For images, examples are flipped, cropped, rotated, recolored, or mixed; for text, words are replaced with synonyms, sentences are back-translated, or examples are paraphrased by a model. Each altered copy keeps the original label, which teaches the model that such changes do not matter.',
      use: 'Use data augmentation when labeled data are scarce or a model overfits, and when you know which changes leave the label unchanged. Apply it to the training set only, never to validation or test data, and check that the altered examples still look like real inputs.',
      example:
        'A team with 2,000 photographs of damaged parcels trains a damage classifier. Random flips, crops, and brightness changes give the model a different version of each photograph in every training pass, and accuracy on new photographs rises.',
      watchOut:
        'Fact: Feng and colleagues note that augmentation is harder for text than for images, because small changes to text can change its meaning. Inference: a transformation that changes the label, such as flipping a "6" into a "9", teaches the model a falsehood. Inference: augmented copies of a test example that end up in training data inflate measured performance. Inference: it is often confused with synthetic data; augmentation alters existing training examples to improve a model, while synthetic data are generated to stand in for real data, often to protect privacy.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-12-10',
      sources: [
        ['shorten-2019', 'Data Augmentation encompasses a suite of techniques that enhance the size and quality of training data sets for deep learning', 'Abstract', 'defines'],
        ['feng-2021', 'Data augmentation refers to strategies for increasing the diversity of training examples without explicitly collecting new data', '§1 Introduction', 'defines'],
      ],
    },
    {
      id: 'data-labeling',
      title: 'data labeling',
      type: 'technique',
      aliases: [
        { term: 'data labelling', type: 'synonym' },
        { term: 'data annotation', type: 'synonym' },
      ],
      definition:
        'A data preparation process that adds labels or annotations, such as a class or a target value, to examples so that a machine learning model can learn from them.',
      scopeNote:
        'Covers annotating examples for learning. A security label, which records a protection classification on data, is SP.CL.',
      explanation:
        'Zha and colleagues define data labeling as the process of assigning one or more descriptive tags or labels to a data set, enabling algorithms to learn from and predict on the labeled data. Whang and colleagues define it as the problem of adding informative annotations to data so that a machine learning model can learn from them. Labels can come from people (in-house experts or crowd workers), from rules or weak signals combined programmatically, from a model whose confident predictions are kept, or from records of what happened, such as whether a customer churned. Supervised learning cannot start without labeled examples.',
      use: 'Plan labeling as part of the model, not a chore before it. Write labeling guidelines with examples of hard cases, have several people label a sample to measure how often they agree, check a share of labels after the fact, and record who or what produced each label.',
      example:
        'An insurer needs 20,000 claim notes labeled as injury or no injury. Two adjusters label 500 notes each to refine the guidelines until they agree on 95% of them; a vendor team then labels the rest, with 5% checked by the adjusters.',
      watchOut:
        'Fact: the sources name different genera: Zha and colleagues call labeling a process, Whang and colleagues a problem. Fact: Zha and colleagues describe it as traditionally time-consuming and resource-intensive. Inference: labelers’ disagreement sets a ceiling on how accurate a model can appear, and systematic labeling errors become model errors. Inference: it is often confused with security labeling; a data label tells a model what an example is, while a security label tells systems how data must be protected.',
      authority: 'emerging',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-12-10',
      sources: [
        ['zha-2023-dcai', 'Data labeling is the process of assigning descriptive tags or labels to a data set so that algorithms can learn from it', '§3.2 Data Labeling', 'defines'],
        ['whang-2022', 'Data labeling is the problem of adding informative annotations to data so that a machine learning model can learn from them', '§2 Data Collection', 'defines'],
      ],
    },

    // ML.EV Evaluation
    {
      id: 'bias-variance-trade-off',
      title: 'bias-variance trade-off',
      type: 'concept',
      aliases: [{ term: 'bias-variance tradeoff', type: 'variant' }],
      definition:
        'A tension in supervised learning between a method’s bias and its variance, in which changes that lower one usually raise the other, so that the expected error on new data is lowest at an intermediate level of model flexibility.',
      scopeNote:
        'Covers the trade-off in learning methods. Algorithmic bias, a systematic distortion in an AI system’s effects on people, is GV.ET; the bias of a statistical estimator is ST.EH.',
      explanation:
        'The expected error of a model on new data splits into its bias, the error from simplifying assumptions; its variance, how much the fitted model would change with a different training set; and irreducible noise. James and colleagues call the relationship between bias, variance, and test error the bias-variance trade-off: it is easy to get very low bias with high variance, by drawing a curve through every training point, or very low variance with high bias, by fitting a flat line. Manning, Raghavan, and Schütze state it as learning error equals bias plus variance, which in general cannot both be minimized, so one must weigh them for the application. Flexible methods lower bias and raise variance.',
      use: 'Use it to diagnose a model. High error on both training and validation data points to high bias: add features or flexibility. Low training error but high validation error points to high variance: add data, simplify, or regularize. Validation curves across model complexity show where the balance lies.',
      example:
        'An analyst fits polynomials of degree 1 to 15 to predict energy use from temperature. Validation error falls until degree 4 and then rises as the curve starts to chase noise, so degree 4 is kept.',
      watchOut:
        'Fact: James and colleagues call it one of the most important recurring themes in their book. Inference: the classic U-shaped curve is a guide, not a law; very large models, such as deep networks, can show error that falls again past the point where they fit the training data exactly. Inference: "bias" here is a statistical term and is often confused with algorithmic bias, which is about unfair effects on people, not error from simplifying assumptions.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['james-isl-2023', 'The relationship between bias, variance, and test MSE is referred to as the bias-variance trade-off; extreme cases; challenge of keeping both low', '§2.2.2, pp. 33-36', 'defines'],
        ['manning-2008', 'Learning error = bias + variance, which cannot be minimized simultaneously; this tradeoff is called the bias-variance tradeoff', '§14.6, p. 312', 'defines'],
      ],
    },
    {
      id: 'accuracy-classification',
      title: 'accuracy (classification)',
      type: 'concept',
      aliases: [{ term: 'classification accuracy', type: 'synonym' }],
      definition:
        'A classification performance measure equal to the share of all cases, positive and negative alike, that a model classifies correctly.',
      scopeNote:
        'Covers the evaluation measure. Accuracy as a data quality dimension, whether stored values match the real world, is accuracy (data quality) (DQ.DM).',
      explanation:
        'Goodfellow, Bengio, and Courville define accuracy as the proportion of examples for which the model produces the correct output; its complement is the error rate, also called the expected 0-1 loss. Manning, Raghavan, and Schütze define it as the fraction of a system’s classifications that are correct; in terms of the confusion matrix it is the true positives plus true negatives divided by all cases. It is estimated on test data not used in training.',
      use: 'Use accuracy as a first summary when classes are roughly balanced and all errors cost about the same. Always report it next to the accuracy of the trivial model that predicts the most common class, and add precision and recall when one class is rare or errors differ in cost.',
      example:
        'A fraud model is 99.5% accurate on a test set in which 0.5% of transactions are fraudulent. A model that flags nothing would score the same, so the team reports recall and precision on the fraud class instead.',
      watchOut:
        'Fact: Manning and colleagues explain why accuracy is unsuitable for retrieval: when over 99.9% of documents are not relevant, a system that marks everything not relevant scores high. Inference: on imbalanced data, high accuracy says little. Inference: accuracy is often confused with precision; accuracy counts correct decisions over all cases, while precision counts only the cases flagged positive. It is also confused with the data quality dimension of the same name.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['goodfellow-2016', 'Accuracy is the proportion of examples for which the model produces the correct output; error rate; 0-1 loss', '§5.1.2, pp. 101-102', 'defines'],
        ['manning-2008', 'Accuracy is the fraction of classifications that are correct, (tp + tn) over all; unsuitable for skewed retrieval data', '§8.3, p. 155', 'defines'],
      ],
    },
    {
      id: 'confusion-matrix',
      title: 'confusion matrix',
      type: 'concept',
      aliases: [],
      definition:
        'A table that summarizes a classifier’s results on test data by counting the cases for each pair of true class and predicted class.',
      explanation:
        'Kohavi and Provost define a confusion matrix as a matrix showing the predicted and actual classifications, of size L by L for L classes. Ting defines it as a two-dimensional matrix, indexed in one dimension by the true class of an object and in the other by the class the classifier assigns. For two classes its four cells are the true positives, false positives, false negatives, and true negatives. Accuracy, precision, recall, specificity, and the false positive rate are all computed from these cells.',
      use: 'Look at the confusion matrix before any single score. It shows which classes the model mixes up and which kind of error dominates, which tells you where to improve the data or the model and which threshold to choose. Normalize rows by the true class count to compare classes of different sizes.',
      example:
        'A document classifier sorts invoices, receipts, and contracts. Its confusion matrix shows that 12% of receipts are predicted as invoices but almost no contracts are misfiled, so the team adds labeled receipt examples.',
      watchOut:
        'Fact: Kohavi and Provost put the actual classes in rows and the predicted classes in columns. Inference: authors and tools differ on this layout, so read the axis labels before reading a cell. Inference: the counts depend on the test set’s class mix and on the threshold used to turn scores into classes, so a matrix describes one operating point, not the model as a whole.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['kohavi-provost-1998', 'Confusion matrix: a matrix showing the predicted and actual classifications, of size L by L; measures derived from its cells', 'Glossary entry "Confusion matrix"', 'defines'],
        ['ting-2017-confusion-matrix', 'Defines a confusion matrix as a two-dimensional matrix indexed by the true class and by the class the classifier assigns', 'Entry "Confusion Matrix", Definition', 'defines'],
      ],
    },
    {
      id: 'roc-curve',
      title: 'ROC curve',
      type: 'concept',
      aliases: [
        { term: 'receiver operating characteristic curve', type: 'synonym' },
        { term: 'receiver operating characteristic', type: 'synonym' },
      ],
      definition:
        'A graph that plots a classifier’s true positive rate against its false positive rate as its decision threshold is varied across all possible values, showing the trade-off between the two kinds of error.',
      scopeNote:
        'Covers the curve and the area under it (AUC), its one-number summary, which is explained here.',
      explanation:
        'NIST AI 100-2 defines the receiver operating characteristic (ROC) as a curve that plots the true positive rate against the false positive rate for a classifier. James and colleagues describe it as a popular graphic for displaying both types of error for all possible thresholds; the name comes from communications theory. Each point on the curve is one threshold. A curve that hugs the top left corner means a high true positive rate at a low false positive rate; the diagonal is what a model with no information would give. The area under the curve (AUC), which NIST AI 100-2 also defines, summarizes the curve in one number: 1 is perfect and 0.5 is no better than chance.',
      use: 'Use the ROC curve to compare classifiers independently of any one threshold, and to choose a threshold once the costs of false positives and false negatives are known. When positives are rare, look also at precision, since a low false positive rate can still mean many false alarms.',
      example:
        'Two credit default models have AUCs of 0.95 and 0.91. The bank reads both curves at the 5% false positive rate it can afford, finds the first model catches more defaulters there, and sets its threshold at that point.',
      watchOut:
        'Fact: James and colleagues note that choosing the threshold must rest on domain knowledge, such as the costs associated with each error. Inference: AUC measures how well scores rank positives above negatives, not whether the scores are calibrated probabilities; a model can have a high AUC and badly calibrated scores. Inference: with highly imbalanced classes, ROC curves can look good while precision is poor.',
      authority: 'standard',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-ai-100-2e2025', 'Glossary entries: receiver operating characteristic (ROC), a curve plotting true positive rate versus false positive rate; area under the curve (AUC)', 'Appendix A, "receiver operating characteristic (ROC)" and "area under the curve"', 'defines'],
        ['james-isl-2023', 'The ROC curve displays the two types of errors for all possible thresholds; AUC; ideal curve hugs the top left corner', '§4.4.2, pp. 150-151', 'defines'],
      ],
    },
    {
      id: 'calibration-probability',
      title: 'calibration (probability)',
      type: 'concept',
      aliases: [
        { term: 'probability calibration', type: 'synonym' },
        { term: 'confidence calibration', type: 'synonym' },
      ],
      definition:
        'A property of a model’s probability scores in which, among all cases given a score of p, the proportion that turn out positive or correct is p.',
      scopeNote:
        'Covers calibration of probability scores and the methods that restore it. Calibrating a measuring instrument against a reference is outside this entry.',
      explanation:
        'Guo and colleagues want a classifier’s confidence estimate to be calibrated, which intuitively means that it represents a true probability: of 100 predictions made with confidence 0.8, about 80 should be correct. Barocas, Hardt, and Narayanan define a score as calibrated with respect to an outcome if, for every score value r, the probability that the outcome is positive given that score is r. Calibration is checked with a reliability diagram, which plots observed frequency against predicted score in bins, or summarized by the expected calibration error. A poorly calibrated model can be corrected after training with methods such as Platt scaling, isotonic regression, or temperature scaling, which Guo and colleagues found effective.',
      use: 'Check calibration whenever scores are used as probabilities: to set prices, to rank by expected cost, to combine with other evidence, or to show a risk to a person. Calibrate on held-out data, not on the training set, and recheck after retraining or when the population changes.',
      example:
        'A hospital model gives 1,000 patients a 20% risk of readmission, but 35% of them are readmitted. After temperature scaling on a validation set, patients scored at 20% are readmitted at about 20%.',
      watchOut:
        'Fact: Guo and colleagues found that modern deep neural networks are poorly calibrated, unlike networks from a decade earlier. Fact: Barocas and colleagues note that calibration holds for the group receiving a score, not for each individual, and need not hold within subgroups. Inference: it is often confused with discrimination as measured by the ROC curve; a model can rank cases well and still give scores far from observed frequencies.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['guo-2017-calibration', 'Defines perfect calibration: confidence estimate represents a true probability; reliability diagrams, expected calibration error, temperature scaling', '§2 Definitions', 'defines'],
        ['barocas-2023-fairml', 'A score R is calibrated with respect to Y if P{Y = 1 | R = r} = r for all r; holds for groups, not individuals', 'ch. 3, "Calibration and sufficiency"', 'defines'],
      ],
    },
    {
      id: 'hallucination',
      title: 'hallucination',
      type: 'concept',
      aliases: [
        { term: 'confabulation', type: 'synonym' },
        { term: 'AI hallucination', type: 'synonym' },
      ],
      definition:
        'A failure of a generative AI system in which it produces fluent, confidently presented content that is false, nonsensical, or unfaithful to its source or prompt.',
      scopeNote:
        'Covers false or unfaithful content that a model produces on its own. Content that an attacker induces through crafted input is ML.OP.',
      explanation:
        'NIST AI 600-1 names the risk confabulation: the production of confidently stated but erroneous or false content, known colloquially as hallucinations or fabrications, by which users may be misled. It also counts outputs that diverge from the prompt or contradict earlier statements in the same context. Ji and colleagues define hallucination in natural language generation as generated content that is nonsensical or unfaithful to the provided source content, and separate intrinsic hallucination, which contradicts the source, from extrinsic hallucination, which cannot be verified from it. NIST explains that confabulation is a natural result of how generative models work: they generate outputs that approximate the statistical distribution of their training data.',
      use: 'Plan for hallucination in any use of a generative model where facts matter. Ground answers in retrieved sources and ask for citations, check claims against those sources automatically or by sampling, measure the hallucination rate on your own test cases, and tell users when output has not been checked.',
      example:
        'A legal research assistant built on a language model cites a court decision that does not exist. After retrieval of real decisions is added and every citation is checked against the database before display, invented citations stop reaching users.',
      watchOut:
        'Fact: NIST AI 600-1 uses confabulation as its term and treats hallucination as colloquial; Ji and colleagues explain that hallucination is borrowed from psychology. Inference: the confident tone of a response is no guide to its truth. Inference: retrieval and citation reduce hallucination but do not remove it; a model can misstate a source it was given.',
      authority: 'standard',
      roles: [
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-ai-600-1-2024', 'Defines confabulation as the production of confidently stated but erroneous or false content, known colloquially as hallucinations; causes and risks', '§2 list item 2; §2.2 Confabulation', 'defines'],
        ['ji-2023-hallucination', 'Hallucination: generated content that is nonsensical or unfaithful to the provided source content; intrinsic and extrinsic types', '§2 Definitions; §2.1 Categorization', 'defines'],
      ],
    },

    // ML.OP Model operations
    {
      id: 'ai-agent',
      title: 'AI agent',
      type: 'design',
      aliases: [],
      definition:
        'An AI system that senses its environment and acts upon it with a degree of autonomy, using tools as needed, to achieve its goals.',
      explanation:
        'ISO/IEC 22989 defines an AI agent as an automated entity that senses and responds to its environment and takes actions to achieve its goals. The OECD defines AI agents as systems that can perceive and act upon their environment with a degree of autonomy, using tools as needed to achieve specific goals and adapt to changing inputs and contexts. Current agents are often built around a large language model that plans steps, calls tools such as search, code execution, or other software through their interfaces, reads the results, and decides what to do next. The OECD uses agentic AI for systems of several coordinated agents that break down tasks and pursue complex objectives over longer periods.',
      use: 'Consider an agent when a task needs several steps whose order depends on intermediate results, such as researching a question across systems or resolving a support case end to end. Give it the fewest tools and permissions the task needs, log every action, and require human approval for actions that are costly or cannot be undone.',
      example:
        'An IT service desk agent reads a password reset request, checks the user’s identity in the directory, resets the password through the identity system’s interface, and closes the ticket. Requests for admin rights go to a person instead.',
      watchOut:
        'Fact: the OECD notes that the integration of large language models has introduced new complexities and competing interpretations of the term. Inference: autonomy multiplies the effect of errors and of manipulated inputs, because the agent acts on them without a person in between. Inference: "agent" is also used in reinforcement learning for any learner that chooses actions; say which sense you mean.',
      authority: 'standard',
      roles: [
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['iso-iec-22989-2022', 'Defines AI agent as an automated entity that senses and responds to its environment and takes actions to achieve its goals', '§3.1.1', 'defines'],
        ['oecd-2026-agentic-ai', 'AI agents are systems that perceive and act upon their environment with a degree of autonomy, using tools to achieve goals; agentic AI', 'Executive summary', 'defines'],
      ],
    },
    {
      id: 'membership-inference-attack',
      title: 'membership inference attack',
      type: 'technique',
      aliases: [
        { term: 'MIA (machine learning)', type: 'abbreviation' },
      ],
      definition:
        'An adversarial machine learning attack that determines, from a trained model’s outputs, whether a given data record was part of the model’s training data.',
      explanation:
        'NIST AI 100-2 defines a membership-inference attack as a data privacy attack to determine whether a data sample was part of the training set of a machine learning model. Shokri and colleagues state the basic attack: given a data record and black-box access to a model, determine if the record was in its training data set. Their method trains shadow models that imitate the target model on data the attacker controls, then trains an attack model to tell, from the target model’s outputs, members from non-members. It works because models often behave differently, for instance with higher confidence, on records they were trained on.',
      use: 'Test models trained on sensitive data for membership inference before release, especially when membership itself is sensitive, such as inclusion in a patient registry. Reduce the risk by limiting overfitting, returning labels rather than full scores, and training with differential privacy where the stakes warrant it.',
      example:
        'A model trained on records of patients with a rare disease is offered as a public prediction service. An attacker who knows a neighbor’s details queries the service and infers, from its unusually confident output, that the neighbor is in the training set and so has the disease.',
      watchOut:
        'Fact: Shokri and colleagues found that overfitting is an important factor in the leakage, though not the only one. Inference: knowing that a person’s record was used can itself reveal sensitive facts. Inference: privacy reviews that look only at the stored data miss this risk, which comes from the released model.',
      authority: 'standard',
      roles: [
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-ai-100-2e2025', 'Glossary entry: a data privacy attack to determine whether a data sample was part of the training set of a machine learning model', 'Appendix A, "membership-inference attack"', 'defines'],
        ['shokri-2017', 'The basic membership inference attack: given a record and black-box access to a model, determine if the record was in its training data; shadow models', 'Abstract and §1 Introduction', 'defines'],
      ],
    },
    {
      id: 'model-registry',
      title: 'model registry',
      type: 'design',
      aliases: [],
      definition:
        'A central repository that stores trained machine learning models together with their versions and metadata, so that models can be tracked, compared, and promoted to production in a controlled way.',
      scopeNote:
        'Covers the store of trained models. A registry of data element metadata is a metadata registry (MS.MF).',
      explanation:
        'Khattak and colleagues define the model registry as a centralized repository that stores trained machine learning models, their metadata, and their versions. Pal, Bau, and Miller distinguish it from a plain model repository, a storage system for models, because a registry adds version control and typically enforces naming conventions and structured, standardized metadata. A registry entry usually records the model files, the training data and code versions, the evaluation results, and a stage such as staging, production, or archived. Deployment pipelines take the approved version from the registry.',
      use: 'Put a model registry in place once more than one model or version is in production. Register every model that could be deployed, record what produced it, require an approval step before promotion, and deploy only from the registry, so that what runs can be traced back to how it was built.',
      example:
        'A bank’s fraud model version 14 is registered with its training data snapshot, code commit, and validation results. A reviewer approves it, the pipeline deploys it, and version 13 stays in the registry for rollback.',
      watchOut:
        'Fact: both defining sources are preprints. Inference: a registry is only as useful as the metadata recorded in it; a registry of model files without lineage to their data and code cannot support an audit. Inference: it is often confused with a metadata registry; a model registry stores trained models and their versions, while a metadata registry administers descriptions of data elements and their meaning.',
      authority: 'emerging',
      roles: [
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-12-10',
      sources: [
        ['khattak-2023-mlhops', 'The model registry is a centralized repository that stores trained machine learning models, their metadata, and their versions', '§2.3 MLOps components, "Model registry"', 'defines'],
        ['pal-2025-model-lakes', 'A model registry goes beyond a model repository by offering version control; enforces naming conventions and structured metadata', '§4 State-of-the-art in model management', 'defines'],
      ],
    },

    // ML.RS Retrieval
    {
      id: 'nearest-neighbor-search',
      title: 'nearest-neighbor search',
      type: 'technique',
      aliases: [
        { term: 'nearest-neighbour search', type: 'synonym' },
        { term: 'closest-point problem', type: 'synonym' },
      ],
      definition:
        'A search problem in which, given a set of points and a query point, the points closest to the query under a distance measure are to be found, usually after preprocessing the set so that queries are fast.',
      scopeNote:
        'Covers the search problem in its exact and approximate forms. Index structures that speed it up are AS.SE; the k-nearest neighbors classifier, which predicts from the closest training examples, is outside this entry.',
      explanation:
        'Arya and colleagues define nearest neighbor searching as the problem of preprocessing a set of points in a metric space so that, given any query point, the data point nearest to it can be reported quickly. Andoni and Indyk define the nearest neighbor problem as an optimization problem: find the point that minimizes the distance to the query. In many dimensions exact search is little faster than comparing the query with every point, so practical systems solve approximate nearest-neighbor search, which returns points within a factor of the true nearest distance, using methods such as locality-sensitive hashing, trees, or proximity graphs. It underlies dense retrieval, recommendation, deduplication, and classification by similar cases.',
      use: 'Use nearest-neighbor search when items are represented as vectors and you need the most similar ones to a query, as in semantic search or retrieval for a language model. Choose an approximate index, measure its recall against exact search on a sample, and tune it for the balance of speed, memory, and recall you need.',
      example:
        'A help center stores 2 million article passages as embeddings. For each question, an approximate nearest-neighbor index returns the 20 closest passages in 15 milliseconds, and spot checks show it finds 95% of the true top 20.',
      watchOut:
        'Fact: Arya and colleagues note that it is also called the closest-point problem and the post office problem. Inference: approximate search trades recall for speed silently; without measurement, a tuning change can drop relevant results unnoticed. Inference: the answer depends on the distance measure and the representation, so a poor embedding gives fast but unhelpful neighbors.',
      authority: 'established',
      roles: [
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['arya-1998', 'Defines nearest neighbor searching as preprocessing points so that, for any query point, the nearest data point can be reported quickly; closest-point problem', '§1 Introduction', 'defines'],
        ['andoni-indyk-2008', 'The nearest neighbor problem as an optimization problem minimizing distance to the query; approximate variants; locality-sensitive hashing', '§2.2 Problem Definition', 'defines'],
      ],
    },
    {
      id: 'recommender-system',
      title: 'recommender system',
      type: 'design',
      aliases: [{ term: 'recommendation system', type: 'synonym' }],
      definition:
        'An information filtering system that predicts how much a user would value items, such as products, films, or articles, and suggests those most likely to interest that user.',
      explanation:
        'Croft, Metzler, and Strohman describe recommender systems as similar to document filtering systems, except that the goal is to predict how a user would rate an item rather than to retrieve relevant documents; predictions are often estimated from the ratings of similar users. Ricci, Rokach, and Shapira define recommender systems as software tools and techniques that provide suggestions for items likely to interest a particular user. Collaborative filtering predicts from the behavior of similar users, content-based methods from the features of items a user liked, and hybrid systems combine both.',
      use: 'Use a recommender system when users face more items than they can browse and past interactions are recorded, as in retail, media, or learning platforms. Decide what success means, such as purchases or long-term satisfaction, and test recommendations in controlled experiments rather than offline scores alone.',
      example:
        'A library app recommends books by finding readers whose borrowing history resembles a member’s and suggesting titles those readers borrowed that the member has not.',
      watchOut:
        'Fact: Croft and colleagues class recommender systems as social search, because predictions rest on ratings given by similar users. Inference: new users and new items have no history, so the system cannot recommend well for them at first. Inference: recommendations shape what users see and so shape the data the system learns from next, which can narrow what it shows.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-product-manager', level: 'core' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      history: 'published on maintainer ruling F-516 (2026-12-12); open: source unread: ricci-2015. The repository page that carries the chapter abstract refused automated access on 2026-12-10, so the second defining source was not read in this authoring pass.',
      sources: [
        ['croft-2015', 'Recommender systems are like document filtering systems but predict how a user would rate an item; social search based on similar users', '§10.1, p. 375', 'defines'],
        ['ricci-2015', 'Recommender systems are software tools and techniques that provide suggestions for items likely to interest a user (not read in this pass)', 'ch. 1, abstract', 'defines'],
      ],
    },
    {
      id: 'tf-idf',
      title: 'tf-idf',
      type: 'concept',
      aliases: [
        { term: 'term frequency-inverse document frequency', type: 'synonym' },
      ],
      definition:
        'A term weighting scheme that gives a term in a document a weight equal to how often the term occurs in that document multiplied by the inverse of how many documents in the collection contain it.',
      scopeNote:
        'Covers the weighting scheme. BM25, a refinement of it, is a section.',
      explanation:
        'Manning, Raghavan, and Schütze define the tf-idf weighting scheme as assigning a term a weight in a document equal to its term frequency times its inverse document frequency. Jurafsky and Martin define tf-idf as the product of two terms, the term frequency and the inverse document frequency, and name it one of the two common term weighting schemes with BM25. The weight is highest for a term that occurs often in few documents, lower for one that is rare in the document or common in the collection, and lowest for a term that occurs in nearly all documents. Documents and queries become vectors of these weights and are compared, usually by cosine similarity.',
      use: 'Use tf-idf as a simple, explainable baseline for keyword search, document similarity, or text features for a classifier. Apply the same vocabulary and document frequencies to new text as to the training collection, and compare against BM25 and dense retrieval before choosing.',
      example:
        'In a collection of 10,000 maintenance reports, "hydraulic" appears in 50 and "the" in all of them. In a report that mentions "hydraulic" five times, it gets a high weight, while "the" gets a weight near zero however often it appears.',
      watchOut:
        'Fact: Jurafsky and Martin note that the term frequency is usually log-scaled, and Manning and colleagues present several variants of both factors. Inference: "tf-idf" names a family of formulas, so state the variant used. Inference: tf-idf matches exact words only, so it misses synonyms and paraphrases unless combined with stemming or dense methods.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['manning-2008', 'The tf-idf weighting scheme assigns to term t a weight in document d equal to tf times idf; behavior of the weight', '§6.2.2, eq. 6.8, pp. 118-119', 'defines'],
        ['jurafsky-martin-2026', 'Tf-idf is the product of term frequency and inverse document frequency; one of two common term weighting schemes with BM25', 'ch. 11, §11.1.2 Term weighting: tf-idf and BM25', 'defines'],
      ],
    },
    // ML.LP Learning methods
    {
      id: 'natural-language-processing',
      title: 'natural language processing',
      type: 'concept',
      aliases: [{ term: 'NLP', type: 'abbreviation' }],
      definition:
        'A field of artificial intelligence and linguistics that develops computational methods for making human language accessible to computers, so that they can analyze, understand, and generate it.',
      scopeNote:
        'Covers the field as a whole. Its individual tasks and methods, such as splitting text into tokens or extracting named entities, are entries of their own where admitted.',
      explanation:
        'Eisenstein defines natural language processing as the set of methods for making human language accessible to computers, and lists its goals: extracting information from texts, translating between languages, answering questions, holding a conversation, and taking instructions. Khurana and colleagues describe it as a branch of artificial intelligence and linguistics devoted to making computers understand human language, and divide it into natural language understanding and natural language generation. Eisenstein separates it from computational linguistics by focus: there, language is the object of study; in NLP, success is measured by how well the computational task gets done. He also notes that contemporary NLP relies heavily on machine learning.',
      use: 'Reach for NLP methods when the data are text or speech: to classify support tickets, extract names and amounts from contracts, search documents by meaning, or summarize feedback. Start from the task and a labeled sample, choose the simplest method that meets the quality bar, and measure it on held-out text.',
      example:
        'An insurer routes incoming claim emails automatically. A text classifier assigns each email a claim type, an extraction step pulls out the policy number and the date of loss, and a person reviews only the emails the model is unsure about.',
      watchOut:
        'Fact: the two sources name different genera (S2): Eisenstein calls NLP a set of methods, Khurana and colleagues a branch of artificial intelligence and linguistics. Fact: Eisenstein notes that NLP and computational linguistics may be thought of as essentially synonymous, with a difference of focus. Inference: since these sources were written, most practice has moved to large pretrained language models, so methods and results in older texts may be out of date. Inference: models learn the gaps and biases of their training text, and quality drops on languages, dialects, and domains that are poorly represented in it.',
      authority: 'emerging',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['eisenstein-2018', 'NLP as the set of methods for making human language accessible to computers; its goals; relation to computational linguistics and machine learning', 'ch. 1 Introduction, pp. 1-2', 'defines'],
        ['khurana-koli-2017', 'NLP as a branch of artificial intelligence and linguistics devoted to making computers understand human language; understanding and generation', '1. Introduction', 'defines'],
      ],
    },
    // ML.LP Learning methods
    {
      id: 'deep-learning',
      title: 'deep learning',
      type: 'technique',
      aliases: [],
      definition:
        'A machine learning approach that trains neural networks with many layers, so that the model learns a hierarchy of representations in which more abstract concepts are computed from simpler ones.',
      explanation:
        'Goodfellow, Bengio, and Courville define deep learning as a particular kind of machine learning that represents the world as a nested hierarchy of concepts, each defined in relation to simpler ones; drawn as a graph, these concepts build on each other in many layers, which is why the approach is called deep. Murphy defines it as a branch of machine learning based on deep neural networks, nonlinear functions with many layers of processing. Each layer transforms the output of the one before, so the model learns its own features from raw input such as pixels or text instead of relying on features designed by hand. Murphy dates the wide uptake to 2012, when a deep network won the ImageNet image classification challenge by a large margin, enabled by graphics processors, large labeled data sets, and new algorithmic ideas.',
      use: 'Reach for deep learning when the input is unstructured, such as images, audio, or text, and there is enough data and compute to train or fine-tune a network. For tabular business data, compare it against simpler models, such as tree ensembles or regression, before committing.',
      example:
        'A manufacturer photographs every circuit board on the line. A convolutional network trained on 50,000 labeled photos flags boards with solder defects, learning edge and shape detectors in its early layers and defect patterns in later ones, without anyone specifying those features.',
      watchOut:
        'Fact: Goodfellow and colleagues note two views of depth: as a hierarchy of representations, and as a multistep program in which later layers build on the results of earlier ones. Inference: deep models need large amounts of data and compute, and their learned features are hard to inspect, which complicates explanation and audit. Inference: high accuracy on a benchmark does not show that a network has learned the intended concept rather than a shortcut present in its training data.',
      authority: 'established',
      roles: [
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['goodfellow-2016', 'Deep learning as a kind of machine learning that represents the world as a nested hierarchy of concepts; the depth of the concept graph; two perspectives on depth', 'ch. 1 Introduction, opening section and its summary', 'defines'],
        ['murphy-2022', 'Deep learning as a branch of machine learning based on deep neural networks with many layers of processing; 2012 ImageNet result; enabling advances', 'Preface', 'defines'],
      ],
    },
    {
      id: 'generative-ai',
      title: 'generative AI',
      type: 'concept',
      aliases: [
        { term: 'generative artificial intelligence', type: 'synonym' },
        { term: 'GenAI', type: 'abbreviation' },
        { term: 'GAI', type: 'abbreviation' },
      ],
      definition:
        'A branch of artificial intelligence that develops models which generate new content, such as text, images, audio, or code, with properties similar to those of the data they were trained on.',
      explanation:
        'NIST AI 100-2 defines generative AI as a branch of AI that develops models that can generate content, such as images, text, and other media, with properties similar to their training data. It names several model families with distinct origins, including generative adversarial networks, generative pre-trained transformers, and diffusion models, and notes that some systems now generate or understand several kinds of content at once. NIST AI 600-1 quotes the definition in US Executive Order 14110: the class of AI models that emulate the structure and characteristics of input data to generate derived synthetic content. NIST AI 100-2 distinguishes generative AI from predictive AI and gives each its own taxonomy of attacks.',
      use: 'Use generative AI when the output is new content: drafting text, summarizing, writing code, producing images, or answering questions in natural language. Ground it in trusted data where facts matter, check its output before use, and assess the risks of the specific use, such as confabulated facts, leaked data, and harmful content.',
      example:
        'An insurer uses a large language model to draft first replies to customer emails. Retrieval supplies the relevant policy text to the model, and an agent reviews and edits each draft before it is sent.',
      watchOut:
        'Fact: the sources name different genera (S2): NIST AI 100-2 calls generative AI a branch of AI, the executive order quoted by NIST AI 600-1 a class of AI models. Fact: NIST AI 600-1 notes that, for its purposes, the term generally refers to generative foundation models, although not all generative AI derives from them. Inference: fluent output is not evidence of correct output; generated content can be confidently false. Inference: what a model can generate depends on its training data, which raises questions of consent, copyright, and privacy.',
      authority: 'standard',
      roles: [
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'data-governance-lead', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-ai-100-2e2025', 'Generative AI as a branch of AI that develops models generating content with properties similar to their training data; model families; predictive and generative AI taxonomies', '§3 Generative AI Taxonomy, p. 34; §1 Introduction', 'defines'],
        ['nist-ai-600-1-2024', 'Quotes EO 14110: the class of AI models that emulate the structure and characteristics of input data to generate derived synthetic content; scope limited to generative foundation models', '§1 Introduction, footnote 1, p. 1', 'after:eo-14110-2023'],
      ],
    },
    {
      id: 'gradient-descent',
      title: 'gradient descent',
      type: 'technique',
      aliases: [{ term: 'steepest descent', type: 'synonym' }],
      definition:
        'An iterative optimization method that minimizes a function, such as a model’s loss, by repeatedly moving its parameters a small step in the direction opposite to the function’s gradient.',
      explanation:
        'Goodfellow, Bengio, and Courville explain that a function can be decreased by moving in the direction of the negative gradient, and call this the method of steepest descent, or gradient descent; each step moves the parameters by the gradient times the learning rate, a positive scalar that sets the step size. Jurafsky and Martin define it as a method that finds a minimum of a function by working out in which direction the function rises most steeply and moving the other way. In machine learning the function is the loss averaged over the training examples, and the parameters are the model’s weights. Stochastic gradient descent estimates the gradient from one example or a small batch at a time, which makes each step cheap enough for large data sets.',
      use: 'Gradient descent, usually in a stochastic or adaptive form, is how most models with many parameters are trained, including neural networks and logistic regression. In practice, tune the learning rate first: too large and the loss diverges or oscillates, too small and training crawls. Watch the training and validation loss as training runs.',
      example:
        'A logistic regression model for spam detection starts with all weights at zero. On each pass, it computes the gradient of the cross-entropy loss over a mini-batch of 256 emails and subtracts 0.01 times that gradient from the weights. After a few thousand steps the loss stops falling and training ends.',
      watchOut:
        'Fact: Jurafsky and Martin note that the logistic regression loss is convex, so gradient descent from any start finds the minimum, whereas the loss of multi-layer neural networks is not convex, and gradient descent may stop in a local minimum. Fact: Goodfellow and colleagues show that with a poorly chosen step size it can overshoot and zigzag across narrow valleys of the loss surface. Inference: it needs the gradient, so it applies only to functions that are differentiable, or approximately so, in their parameters.',
      authority: 'established',
      roles: [
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-scientist', level: 'core' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['goodfellow-2016', 'Moving in the direction of the negative gradient is the method of steepest descent, or gradient descent; learning rate; convergence; zigzagging when the step is too large', 'ch. 4, §4.3 Gradient-Based Optimization, p. 83', 'defines'],
        ['jurafsky-martin-2026', 'Gradient descent as a method that finds a minimum by moving opposite to the steepest rise; learning rate; convex versus non-convex loss; stochastic gradient descent', 'ch. 4 Logistic Regression and Text Classification, §4.6 Gradient Descent', 'defines'],
      ],
    },
    {
      id: 'decision-tree',
      title: 'decision tree',
      type: 'design',
      aliases: [
        { term: 'classification and regression tree', type: 'synonym' },
        { term: 'CART', type: 'abbreviation' },
      ],
      definition:
        'A predictive model that recursively partitions the space of its inputs by tests on input attributes, arranged as a tree whose leaves each assign a prediction, such as a class or a value, to the region they cover.',
      explanation:
        'Rokach and Maimon define a decision tree as a classifier expressed as a recursive partition of the instance space. Each internal node tests one or more input attributes and splits the instances among its branches; each leaf assigns a class, or a probability for each class. A new case is classified by following the tests from the root down to a leaf. Murphy defines classification and regression trees, also called decision trees, by recursive partitioning of the input space with a local model in each region, so the same structure predicts numbers as well as classes. Trees are usually grown greedily, choosing at each node the split that best separates the target, then pruned back to avoid fitting noise.',
      use: 'Use a single decision tree when a model must be explained or applied by hand, such as an eligibility rule or a triage guide, or as a quick first look at which inputs matter. For accuracy, use ensembles of trees, such as random forests or gradient boosting, which average many trees.',
      example:
        'A bank’s credit-limit model first splits applicants on debt-to-income ratio above 40 percent, then on missed payments in the past year, then on account age. Each of the eight leaves gives an approval rate, and a loan officer can follow the path that produced any decision.',
      watchOut:
        'Fact: the sources differ in scope (S2): Rokach and Maimon define the tree as a classifier, Murphy covers regression trees too. Fact: Murphy notes that trees predict less accurately than many other models, partly because they are grown greedily, and that they are unstable: removing one training point can change the tree substantially. Fact: Rokach and Maimon note that a fully grown tree overfits its training set, which pruning addresses. Inference: a tree’s readability is lost as it grows deep, and an ensemble of trees is no longer readable at all.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['rokach-maimon-2005', 'A decision tree is a classifier expressed as a recursive partition of the instance space; nodes, tests, leaves; greedy top-down induction; pruning against overfitting', 'ch. 9, §1 Decision Trees, pp. 165-166; §2 Algorithmic Framework for Decision Trees; §6 Pruning Methods', 'defines'],
        ['murphy-2022', 'Classification and regression trees, also called decision trees, defined by recursively partitioning the input space with a local model in each region; pros and cons; instability', '§18.1 Classification and regression trees (CART), §18.1.5 Pros and cons', 'defines'],
      ],
    },
    // ML.FR Features
    {
      id: 'feature-store',
      title: 'feature store',
      type: 'design',
      aliases: [],
      definition:
        'A data system that centrally stores, versions, and serves the features used by machine learning models, so that the same feature values are available for training and for predictions in production.',
      explanation:
        'Kreuzberger, Kühl, and Hirschl define the feature store system as the component of an MLOps architecture that ensures central storage of commonly used features. It usually has two databases: an offline store that serves features with normal latency for experimentation and training, and an online store that serves them with low latency for predictions in production. Orr and colleagues describe it as a system designed to standardize and manage model features and workflows, and date the first industrial feature store to 2017. Reis and Housley add that feature stores reduce the operational burden on ML engineers by keeping feature history and versions, letting teams share features, and supporting tasks such as backfilling.',
      use: 'Introduce a feature store when several models or teams reuse the same features, or when features computed differently in training and in production cause errors. Register each feature with its definition and owner, compute it once, and have both training jobs and serving code read it from the store.',
      example:
        'A payments company computes “number of transactions by this card in the past hour” once. Fraud models train on its historical values from the offline store and score live transactions with its current value from the online store, so the model sees the feature computed the same way in both places.',
      watchOut:
        'Fact: both defining sources are preprints, and Orr and colleagues include builders of an industrial feature store, so the evidence leans on practitioner experience. Fact: Orr and colleagues note that models increasingly use pretrained embeddings as features, which earlier feature stores built for tabular data were not designed to manage. Inference: a feature store adds infrastructure to run and govern; for one model with a few features it can cost more than it saves.',
      authority: 'emerging',
      roles: [
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-scientist', level: 'adjacent' },
      ],
      lifecycle: ['store', 'use'],
      reviewed: '2026-12-10',
      sources: [
        ['kreuzberger-2022', 'A feature store system ensures central storage of commonly used features; offline and online databases; feature ingestion and serving in the MLOps workflow', '§4.2 Technical Components, C4 Feature Store System; §5 Architecture and Workflow', 'defines'],
        ['orr-2021', 'Feature store as a system designed to standardize and manage model features and workflows; first industrial feature store in 2017; shift to embeddings', '§1 Introduction; abstract', 'defines'],
        ['reis-housley-2022', 'Feature stores maintain feature history and versions, support sharing among teams, and provide backfilling; data engineers support them', 'ch. 2, The Data Engineering Lifecycle, p. 46'],
      ],
    },
    // ML.OP Model operations
    {
      id: 'model-monitoring',
      title: 'model monitoring',
      type: 'technique',
      aliases: [
        { term: 'ML monitoring', type: 'synonym' },
        { term: 'machine learning monitoring', type: 'synonym' },
      ],
      definition:
        'A process that continuously observes a deployed machine learning model, its input data, its predictions, and its serving infrastructure, to detect failures, diagnose their causes, and prompt corrective action such as retraining.',
      explanation:
        'Leest and colleagues define model monitoring as the interpretation of collected metrics to detect model failures, diagnose their causes, assess their impact, and prescribe corrective actions. It runs continuously during deployment, on live data and under production constraints, which separates it from evaluation and testing, done at discrete points before deployment. Kreuzberger, Kühl, and Hirschl define the monitoring component of MLOps as taking care of continuous monitoring of model serving performance, such as prediction accuracy, along with the ML infrastructure, CI/CD, and orchestration. When a threshold is crossed, for example low accuracy or detected drift, a feedback loop sends the information upstream, to the data scientists, the data engineers, or a scheduler that triggers retraining.',
      use: 'Set it up before a model goes live. Track input distributions against the training data, prediction distributions, and, once true outcomes arrive, accuracy; add latency and error rates for the service. Set thresholds with the model owner, and decide in advance whether an alert means investigate, roll back, or retrain.',
      example:
        'A demand forecasting model is monitored daily. When a new product line enters the data, the share of inputs outside the training range jumps and forecast error for those items doubles within a week; the alert leads the team to retrain the model with the new products included.',
      watchOut:
        'Fact: Leest and colleagues argue that models in production fail when the wider system, from data pipelines to deployment environment, departs from training assumptions, not only because of the model itself, so monitoring needs context beyond the model’s inputs and outputs. Inference: true outcomes often arrive weeks after a prediction, so accuracy cannot be monitored in real time and input drift serves as an early but imperfect proxy. Inference: drift in the inputs does not always harm accuracy, so alerting on every drift creates noise.',
      authority: 'emerging',
      roles: [
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['leest-2025', 'Model monitoring as interpreting collected metrics to detect failures, diagnose causes, assess impact, and prescribe corrective actions; continuous versus pre-deployment evaluation; context beyond the model', '§II Background; abstract', 'defines'],
        ['kreuzberger-2022', 'Monitoring component: continuous monitoring of model serving performance and infrastructure; thresholds; feedback loop to retraining; drift detection', '§4.2 Technical Components, C9 Monitoring Component; §4.1 Principles P8, P9; §5 Architecture and Workflow', 'defines'],
      ],
    },
    // ML.RS Retrieval
    {
      id: 'semantic-search',
      title: 'semantic search',
      type: 'technique',
      aliases: [],
      definition:
        'A form of information retrieval that matches a query to content by the meaning and context of the query and of the data, rather than only by matching the query’s keywords.',
      explanation:
        'DMBOK defines semantic searching as search that focuses on meaning and context rather than predetermined keywords; a semantic search engine can use artificial intelligence to match queries by words and their context, and can analyze location, intent, word variations, synonyms, and concepts. Bast, Buchhold, and Haussmann describe semantic search, in a nutshell, as search with meaning, where the meaning can lie in understanding the query, understanding the data, or representing knowledge so that it can be retrieved meaningfully. They classify approaches by the data searched (text, knowledge bases, or both) and the kind of query (keywords, structured queries, or natural language). Current systems often realize it with embeddings, ranking documents by vector similarity to the query, or with knowledge graphs.',
      use: 'Use semantic search when users describe what they want in their own words and keyword matching misses relevant items, for example across support articles, contracts, or a data catalog. Combine it with keyword search where exact terms, codes, or names matter, and evaluate it on real queries with judged results.',
      example:
        'An employee searches an internal help center for “can’t get into my laptop after holiday.” Keyword search returns nothing, because no article uses those words; semantic search returns the article “Resetting an expired password,” which matches the meaning of the query.',
      watchOut:
        'Fact: Bast and colleagues state that there is no exact definition of semantic search and that it means different things in different research communities. Inference: the phrase covers knowledge-base approaches as well as embedding-based ones, so a claim about semantic search should say which is meant. Inference: matching by meaning can return results that are related but wrong, for example a similar product code; exact identifiers still need keyword or structured search. Inference: quality depends on how well the embeddings or knowledge base cover the domain.',
      authority: 'standard',
      roles: [
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'information-analyst', level: 'adjacent' },
        { role: 'information-records-manager', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['dama-dmbok2-2017', 'Semantic searching focuses on meaning and context rather than predetermined keywords; engines analyze intent, word variations, synonyms, and concepts; BI users’ needs', 'ch. 9, §1.3.9 Semantic Search, pp. 321-322', 'defines'],
        ['bast-2016', 'Semantic search as search with meaning (query, data, knowledge representation); classification by data type and search kind; no exact definition exists', 'Abstract; §1 Introduction', 'defines'],
      ],
    },
  ],
  relations: [
    ['text-mining', 'kind_of', 'data-mining', 'Text mining is data mining applied to collections of documents once text analysis has turned them into usable features.'],
    ['text-mining', 'requires', 'natural-language-processing', 'Turning raw text into terms, entities, or vectors that mining techniques can use relies on natural language processing.'],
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
    ['retrieval-augmented-generation', 'requires', 'information-retrieval', 'A retrieval-augmented system depends on a separate retrieval step to find what the model is given.'],
    // Cross-domain links (scripts/link-batch.ts)
    ['class-imbalance', 'related_to', 'data-quality-dimension', 'ISO/IEC 5259-2 lists balance among the data quality characteristics for analytics and machine learning; class imbalance is that property of target labels.'],
    ['recall', 'related_to', 'statistical-power', 'James and colleagues list power as a synonym of the true positive rate, but power belongs to a hypothesis test, not a classifier.'],
    ['regularisation', 'related_to', 'regression-analysis', 'Ridge and lasso are regularised forms of regression; the regression models themselves are ST.MR.'],
    ['data-poisoning', 'related_to', 'provenance', 'Recording the provenance of training sources is a first defence against poisoned data.'],
  // ML.LP
  ['classification-machine-learning', 'kind_of', 'supervised-learning', 'Classification is supervised learning whose targets are discrete categories, so it inherits the need for labeled examples.'],
  ['classification-machine-learning', 'confused_with', 'clustering-machine-learning', 'Classification predicts categories fixed in advance from labeled examples; clustering finds groups in unlabeled data that nobody named beforehand.'],
  ['transformer', 'kind_of', 'neural-network', 'A transformer is a neural network whose layers mix information across positions by attention.'],
  ['large-language-model', 'requires', 'transformer', 'Large language models are built on the transformer architecture, which explains their context limits and how they process text.'],
  ['large-language-model', 'requires', 'self-supervised-learning', 'Large language models are pre-trained by predicting parts of unlabeled text, which is self-supervised learning.'],
  ['large-language-model', 'requires', 'tokenization-text', 'A large language model reads and writes tokens, so its context limits and costs are counted in tokens, not words.'],
  // ML.PD
  ['data-mining', 'confused_with', 'machine-learning', 'Data mining is the search for patterns in a body of data; machine learning is the field of learning algorithms that such a search may use, and also serves prediction without any search for patterns.'],
  ['dimensionality-reduction', 'kind_of', 'unsupervised-learning', 'Dimensionality reduction learns a mapping from the inputs alone, with no target labels.'],
  // ML.FR
  ['feature-engineering', 'confused_with', 'feature-selection', 'Feature engineering creates or reshapes input features; feature selection only chooses a subset of the features that already exist.'],
  ['feature-engineering', 'contrasts_with', 'embedding-machine-learning', 'Two answers to how inputs are represented: features crafted by people from domain knowledge, or representations a model learns for itself.'],
  ['feature-selection', 'confused_with', 'dimensionality-reduction', 'Feature selection keeps a subset of the original features; dimensionality reduction builds new, fewer dimensions from combinations of them.'],
  ['data-augmentation', 'requires', 'training-data', 'Augmentation works by altering the examples of an existing training set.'],
  ['data-augmentation', 'contrasts_with', 'data-labeling', 'Two ways to get more training examples: label more real data, or create altered copies of the examples already labeled.'],
  ['data-labeling', 'requires', 'supervised-learning', 'Labels are the targets that supervised learning learns to predict, which is why labeling is needed and what it must capture.'],
  // ML.EV
  ['bias-variance-trade-off', 'requires', 'generalisation-machine-learning', 'The trade-off decomposes the error a model makes on new data, so it presumes the idea of generalization.'],
  ['accuracy-classification', 'confused_with', 'precision-classification', 'Accuracy is the share of all cases classified correctly; precision is the share of cases flagged positive that are truly positive.'],
  ['accuracy-classification', 'requires', 'confusion-matrix', 'Accuracy is computed from the cells of the confusion matrix: correct cases on its diagonal over all cases.'],
  ['confusion-matrix', 'requires', 'classification-machine-learning', 'A confusion matrix counts a classifier’s predicted classes against the true classes.'],
  ['roc-curve', 'requires', 'recall', 'The vertical axis of the ROC curve is the true positive rate, which is recall.'],
  ['roc-curve', 'contrasts_with', 'accuracy-classification', 'Two ways to judge a classifier: accuracy at one threshold, or the ROC curve across all thresholds.'],
  ['calibration-probability', 'confused_with', 'roc-curve', 'The ROC curve and its AUC measure how well scores rank positives above negatives; calibration measures whether scores match observed frequencies. A model can rank well and be poorly calibrated.'],
  ['hallucination', 'requires', 'large-language-model', 'Hallucination is explained by how generative language models produce statistically likely text rather than checked facts.'],
  // ML.OP
  ['ai-agent', 'kind_of', 'ai-system', 'An AI agent is an AI system that also acts on its environment toward goals.'],
  ['ai-agent', 'related_to', 'large-language-model', 'Most current AI agents use a large language model to plan steps and choose tools.'],
  ['membership-inference-attack', 'kind_of', 'adversarial-machine-learning', 'Membership inference is a privacy attack in NIST’s taxonomy of adversarial machine learning.'],
  ['membership-inference-attack', 'requires', 'training-data', 'The attack asks whether a record was in a model’s training data, so it presumes that notion.'],
  ['model-registry', 'part_of', 'mlops', 'The model registry is a component of the MLOps architecture, from which approved models are deployed.'],
  // ML.RS
  ['dense-retrieval', 'requires', 'nearest-neighbor-search', 'Ranking by vector similarity is answered by nearest-neighbor search over the document embeddings.'],
  ['principal-component-analysis', 'kind_of', 'dimensionality-reduction', 'PCA is the most common linear dimensionality reduction method.'],
  ['recommender-system', 'contrasts_with', 'information-retrieval', 'Two ways to bring items to a person: retrieval answers an explicit query, a recommender predicts what the person will value without one.'],
  ['tf-idf', 'contrasts_with', 'dense-retrieval', 'Two ways to score documents for a query: weights on exact words, or similarity of learned vectors.'],
    // Cross-domain links (scripts/link-batch.ts)
    ['accuracy-classification', 'confused_with', 'accuracy-data-quality', 'Accuracy (classification) is the share of a model’s predictions that are correct; accuracy (data quality) is how well stored values represent the real world.'],
    ['bias-variance-trade-off', 'confused_with', 'algorithmic-bias', 'Bias in the trade-off is error from a method’s simplifying assumptions; algorithmic bias is a systematic distortion that produces unfair effects on people.'],
    ['calibration-probability', 'related_to', 'fairness-ai', 'Barocas and colleagues treat calibration within each group as one formal fairness criterion for risk scores.'],
    ['classification-machine-learning', 'confused_with', 'data-classification-security', 'Classification in machine learning predicts a category from examples; data classification (security) assigns data to protection levels.'],
    ['data-labeling', 'confused_with', 'security-label', 'A data label tells a model what an example is; a security label records how data must be protected.'],
    ['ai-system', 'related_to', 'trustworthy-ai', 'Trustworthiness characteristics are qualities that an AI system is assessed against.'],
    ['model-registry', 'confused_with', 'metadata-registry', 'A model registry stores trained models and their versions; a metadata registry administers descriptions of data elements and their meaning.'],
    // Cross-domain links (scripts/link-batch.ts)
    ['bias-variance-trade-off', 'requires', 'variance', 'The trade-off uses variance in its statistical sense: how much a fitted model would change with another training set.'],
    ['tokenization-text', 'confused_with', 'tokenization-data-protection', 'Text tokenization splits language into units for processing; tokenization in data protection replaces sensitive values with surrogate tokens.'],
    ['data-augmentation', 'confused_with', 'synthetic-data', 'Augmentation alters existing training examples to improve a model; synthetic data are generated to stand in for real data, often for privacy.'],
  // ML.LP
  ['natural-language-processing', 'requires', 'tokenization-text', 'Almost every language-processing method first splits running text into the units it treats as basic symbols.'],
  ['large-language-model', 'implements', 'natural-language-processing', 'A large language model is one way of doing language processing: a single model trained on text and then applied to many language tasks.'],
  // ML.LP
  ['deep-learning', 'kind_of', 'machine-learning', 'Both defining sources call deep learning a kind, or branch, of machine learning.'],
  ['deep-learning', 'requires', 'neural-network', 'Deep learning trains neural networks with many layers, so it cannot be understood without them.'],
  ['deep-learning', 'requires', 'gradient-descent', 'Deep networks are trained by gradient descent in its stochastic forms, which explains learning rates, batches, and training instability.'],
  ['generative-ai', 'requires', 'deep-learning', 'The model families NIST names for generative AI, such as generative adversarial networks, transformers, and diffusion models, are deep neural networks.'],
  ['generative-ai', 'related_to', 'large-language-model', 'Large language models are the predominant family of generative models for text.'],
  ['decision-tree', 'related_to', 'supervised-learning', 'Decision trees are fitted by supervised learning from labeled examples and are one of its most common model families.'],
  ['decision-tree', 'related_to', 'overfitting', 'A tree grown until its leaves are pure fits the noise in its training data, which is why trees are pruned or combined in ensembles.'],
  // ML.FR
  ['feature-store', 'requires', 'feature-engineering', 'A feature store holds the outputs of feature engineering, so its contents and versions only make sense with the feature definitions behind them.'],
  // ML.OP
  ['model-monitoring', 'part_of', 'mlops', 'Continuous monitoring with a feedback loop is one of the principles and components of the MLOps architecture.'],
  // ML.RS
  ['semantic-search', 'kind_of', 'information-retrieval', 'Semantic search is information retrieval that matches by meaning rather than by keywords alone.'],
  ['dense-retrieval', 'implements', 'semantic-search', 'Dense retrieval is one way of realizing semantic search: it compares embeddings of query and documents instead of their words. Side A is the existing entry because implements is stored on the implementing side.'],
    // Cross-domain links (scripts/link-batch.ts)
    ['model-monitoring', 'confused_with', 'data-quality-monitoring', 'Data quality monitoring checks the data against quality measures; model monitoring checks a deployed model\'s inputs, predictions, and accuracy, and a drop in either can occur without the other.'],
    ['semantic-search', 'related_to', 'knowledge-graph', 'One family of semantic search answers queries over knowledge bases, whose entities and relations carry the meaning the search matches.'],
  ],
};
