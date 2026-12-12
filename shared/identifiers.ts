/*
 * Persistent identifiers (docs/MODEL.md §6). Every real entry has two:
 * - a persistent identifier, DRM- plus four digits, minted in sequence, never reused, never changed by a rename
 *   or a move; machines cite it;
 * - a reference code, DD.SS-NN (shared/framework.ts ENTRY_REFS), numbered in order of admission inside its
 *   sub-domain and never reused; people cite it. A move issues a new code and retires the old one (RETIRED_REFS).
 *
 * Never number by hand: `npm run mint -- <sub-domain> <slug> [slug ...]` prints the next free identifiers.
 * The retired Phase 0 fixtures (ids starting `placeholder-`) never carry either. Gate C1c checks these maps.
 */

/** Entry slug to persistent identifier, in minting order. Append only; a retired identifier moves to RETIRED_IDS. */
export const PERSISTENT_IDS: Record<string, string> = {
  'data-strategy': 'DRM-0001',
  'maturity-model': 'DRM-0002',
  'data-literacy': 'DRM-0003',
  'ai-literacy-ai-act': 'DRM-0004',
  'data-monetisation': 'DRM-0005',
  'data-lifecycle': 'DRM-0006',
  'data-governance': 'DRM-0007',
  'policy-organisational': 'DRM-0008',
  'data-standard': 'DRM-0009',
  'policy-as-code': 'DRM-0010',
  'data-mesh': 'DRM-0011',
  'data-product': 'DRM-0012',
  'transparency-ai': 'DRM-0013',
  'ai-system-impact-assessment': 'DRM-0014',
  'explainability': 'DRM-0015',
  'human-oversight': 'DRM-0016',
  'disparate-impact': 'DRM-0017',
  'compliance-obligation': 'DRM-0018',
  'management-system': 'DRM-0019',
  'control-risk': 'DRM-0020',
  'conformity-assessment-ai-act': 'DRM-0021',
  'risk-assessment': 'DRM-0022',
  'compliance-audit': 'DRM-0023',
  'supply-chain-risk': 'DRM-0024',
  'record-records-management': 'DRM-0025',
  'records-management': 'DRM-0026',
  'retention-schedule': 'DRM-0027',
  'disposition': 'DRM-0028',
  'appraisal-records': 'DRM-0029',
  'electronic-discovery': 'DRM-0030',
  'media-sanitization': 'DRM-0031',
  'archiving': 'DRM-0032',
  'information-security': 'DRM-0033',
  'confidentiality': 'DRM-0034',
  'integrity-security': 'DRM-0035',
  'data-classification-security': 'DRM-0036',
  'security-label': 'DRM-0037',
  'availability-security': 'DRM-0038',
  'authenticity-security': 'DRM-0039',
  'non-repudiation': 'DRM-0040',
  'threat': 'DRM-0041',
  'vulnerability': 'DRM-0042',
  'data-loss-prevention': 'DRM-0043',
  'access-control': 'DRM-0044',
  'authentication': 'DRM-0045',
  'authorisation': 'DRM-0046',
  'least-privilege': 'DRM-0047',
  'role-based-access-control': 'DRM-0048',
  'attribute-based-access-control': 'DRM-0049',
  'audit-trail': 'DRM-0050',
  'separation-of-duties': 'DRM-0051',
  'multi-factor-authentication': 'DRM-0052',
  'discretionary-access-control': 'DRM-0053',
  'mandatory-access-control': 'DRM-0054',
  'insider-threat': 'DRM-0055',
  'encryption': 'DRM-0056',
  'cryptographic-key': 'DRM-0057',
  'key-management': 'DRM-0058',
  'cryptographic-hash-function': 'DRM-0059',
  'cryptographic-erase': 'DRM-0060',
  'public-key-cryptography': 'DRM-0061',
  'digital-signature': 'DRM-0062',
  'block-cipher': 'DRM-0063',
  'de-identification': 'DRM-0064',
  'pseudonymisation': 'DRM-0065',
  'anonymisation': 'DRM-0066',
  'quasi-identifier': 'DRM-0067',
  'k-anonymity': 'DRM-0068',
  'differential-privacy': 'DRM-0069',
  're-identification-risk': 'DRM-0070',
  'data-masking': 'DRM-0071',
  'tokenization-data-protection': 'DRM-0072',
  'synthetic-data': 'DRM-0073',
  'personal-data': 'DRM-0074',
  'data-subject': 'DRM-0075',
  'consent': 'DRM-0076',
  'purpose-limitation': 'DRM-0077',
  'data-minimisation': 'DRM-0078',
  'privacy-impact-assessment': 'DRM-0079',
  'privacy-risk': 'DRM-0080',
  'privacy-by-design': 'DRM-0081',
  'metadata': 'DRM-0082',
  'metadata-registry': 'DRM-0083',
  'persistent-identifier': 'DRM-0084',
  'descriptive-metadata': 'DRM-0085',
  'administrative-metadata': 'DRM-0086',
  'technical-metadata': 'DRM-0087',
  'controlled-vocabulary': 'DRM-0088',
  'taxonomy': 'DRM-0089',
  'thesaurus': 'DRM-0090',
  'ontology': 'DRM-0091',
  'data-dictionary': 'DRM-0092',
  'data-element': 'DRM-0093',
  'business-rule': 'DRM-0094',
  'data-catalogue': 'DRM-0095',
  'dataset': 'DRM-0096',
  'distribution-dataset': 'DRM-0097',
  'data-asset': 'DRM-0098',
  'provenance': 'DRM-0099',
  'data-lineage': 'DRM-0100',
  'impact-analysis': 'DRM-0101',
  'derivation-provenance': 'DRM-0102',
  'primary-source': 'DRM-0103',
  'master-data': 'DRM-0104',
  'reference-data': 'DRM-0105',
  'data-fusion-integration': 'DRM-0106',
  'system-of-record': 'DRM-0107',
  'content-management': 'DRM-0108',
  'document-content': 'DRM-0109',
  'subject-indexing': 'DRM-0110',
  'document-version': 'DRM-0111',
  'optical-character-recognition': 'DRM-0112',
  'information-extraction': 'DRM-0113',
  'markup-language': 'DRM-0114',
  'data-quality': 'DRM-0115',
  'data-quality-dimension': 'DRM-0116',
  'accuracy-data-quality': 'DRM-0117',
  'completeness': 'DRM-0118',
  'consistency-data-quality': 'DRM-0119',
  'timeliness': 'DRM-0120',
  'null': 'DRM-0121',
  'data-quality-measure': 'DRM-0122',
  'disguised-missing-value': 'DRM-0123',
  'validity-data-quality': 'DRM-0124',
  'uniqueness-data-quality': 'DRM-0125',
  'data-profiling': 'DRM-0126',
  'data-quality-assessment': 'DRM-0127',
  'root-cause-analysis': 'DRM-0128',
  'data-quality-issue': 'DRM-0129',
  'data-smell': 'DRM-0130',
  'data-quality-management': 'DRM-0131',
  'pareto-chart': 'DRM-0132',
  'data-validation': 'DRM-0133',
  'data-quality-monitoring': 'DRM-0134',
  'data-drift': 'DRM-0135',
  'data-quality-rule': 'DRM-0136',
  'data-cleansing': 'DRM-0137',
  'data-standardisation': 'DRM-0138',
  'entity-resolution': 'DRM-0139',
  'blocking-record-linkage': 'DRM-0140',
  'deterministic-record-linkage': 'DRM-0141',
  'data-model': 'DRM-0142',
  'entity': 'DRM-0143',
  'attribute': 'DRM-0144',
  'relationship': 'DRM-0145',
  'cardinality-relationship': 'DRM-0146',
  'conceptual-data-model': 'DRM-0147',
  'generalization-data-modeling': 'DRM-0148',
  'associative-entity': 'DRM-0149',
  'physical-data-model': 'DRM-0150',
  'relational-model': 'DRM-0151',
  'relation-relational-model': 'DRM-0152',
  'primary-key': 'DRM-0153',
  'foreign-key': 'DRM-0154',
  'integrity-constraint': 'DRM-0155',
  'functional-dependency': 'DRM-0156',
  'normal-form': 'DRM-0157',
  'normalisation-relational': 'DRM-0158',
  'referential-integrity': 'DRM-0159',
  'surrogate-key': 'DRM-0160',
  'denormalization': 'DRM-0161',
  'data-independence': 'DRM-0162',
  'dimensional-model': 'DRM-0163',
  'fact-table': 'DRM-0164',
  'star-schema': 'DRM-0165',
  'bitemporal-table': 'DRM-0166',
  'grain': 'DRM-0167',
  'conformed-dimension': 'DRM-0168',
  'dimension-hierarchy': 'DRM-0169',
  'document-model': 'DRM-0170',
  'key-value-model': 'DRM-0171',
  'wide-column-model': 'DRM-0172',
  'rdf-data-model': 'DRM-0173',
  'schema': 'DRM-0174',
  'structured-data': 'DRM-0175',
  'semi-structured-data': 'DRM-0176',
  'unstructured-data': 'DRM-0177',
  'schema-on-read': 'DRM-0178',
  'data-type': 'DRM-0179',
  'schema-on-write': 'DRM-0180',
  'character-encoding': 'DRM-0181',
  'fault-tolerance': 'DRM-0182',
  'latency': 'DRM-0183',
  'horizontal-scaling': 'DRM-0184',
  'vertical-scaling': 'DRM-0185',
  'availability-system': 'DRM-0186',
  'scalability': 'DRM-0187',
  'reliability': 'DRM-0188',
  'throughput': 'DRM-0189',
  'elasticity': 'DRM-0190',
  'big-data': 'DRM-0191',
  'data-architecture': 'DRM-0192',
  'data-warehouse': 'DRM-0193',
  'data-lake': 'DRM-0194',
  'data-mart': 'DRM-0195',
  'data-federation': 'DRM-0196',
  'lakehouse': 'DRM-0197',
  'cloud-computing': 'DRM-0198',
  'event-sourcing': 'DRM-0199',
  'lambda-architecture': 'DRM-0200',
  'nosql-database': 'DRM-0201',
  'database-management-system': 'DRM-0202',
  'relational-database': 'DRM-0203',
  'document-database': 'DRM-0204',
  'graph-database': 'DRM-0205',
  'search-engine-data-system': 'DRM-0206',
  'in-memory-database': 'DRM-0207',
  'index-data-structure': 'DRM-0208',
  'b-tree': 'DRM-0209',
  'log-structured-merge-tree': 'DRM-0210',
  'column-oriented-storage': 'DRM-0211',
  'inverted-index': 'DRM-0212',
  'data-skipping': 'DRM-0213',
  'transaction': 'DRM-0214',
  'acid': 'DRM-0215',
  'isolation-level': 'DRM-0216',
  'write-ahead-logging': 'DRM-0217',
  'eventual-consistency': 'DRM-0218',
  'concurrency-control': 'DRM-0219',
  'consistency-model': 'DRM-0220',
  'cap-theorem': 'DRM-0221',
  'multi-version-concurrency-control': 'DRM-0222',
  'snapshot-isolation': 'DRM-0223',
  'two-phase-commit': 'DRM-0224',
  'query-plan': 'DRM-0225',
  'query-optimisation': 'DRM-0226',
  'materialised-view': 'DRM-0227',
  'declarative-query-language': 'DRM-0228',
  'join': 'DRM-0229',
  'relational-algebra': 'DRM-0230',
  'cardinality-estimation': 'DRM-0231',
  'predicate-pushdown': 'DRM-0232',
  'dataframe': 'DRM-0233',
  'sharding': 'DRM-0234',
  'consensus': 'DRM-0235',
  'distributed-database': 'DRM-0236',
  'distributed-file-system': 'DRM-0237',
  'logical-clock': 'DRM-0238',
  'backup': 'DRM-0239',
  'recovery-point-objective': 'DRM-0240',
  'recovery-time-objective': 'DRM-0241',
  'failover': 'DRM-0242',
  'service-level-objective': 'DRM-0243',
  'service-level-agreement': 'DRM-0244',
  'observability': 'DRM-0245',
  'disaster-recovery': 'DRM-0246',
  'data-ingestion': 'DRM-0247',
  'message-broker': 'DRM-0248',
  'incremental-loading': 'DRM-0249',
  'event-data': 'DRM-0250',
  'data-integration': 'DRM-0251',
  'extract-transform-load': 'DRM-0252',
  'schema-mapping': 'DRM-0253',
  'extract-load-transform': 'DRM-0254',
  'canonical-data-model': 'DRM-0255',
  'batch-processing': 'DRM-0256',
  'stream-processing': 'DRM-0257',
  'unbounded-data': 'DRM-0258',
  'event-time': 'DRM-0259',
  'windowing-streams': 'DRM-0260',
  'watermark-event-time': 'DRM-0261',
  'delivery-guarantee': 'DRM-0262',
  'data-pipeline': 'DRM-0263',
  'idempotency': 'DRM-0264',
  'checkpointing-processing': 'DRM-0265',
  'task-dependency-graph': 'DRM-0266',
  'workflow-orchestration': 'DRM-0267',
  'continuous-integration': 'DRM-0268',
  'continuous-delivery': 'DRM-0269',
  'infrastructure-as-code': 'DRM-0270',
  'dataops': 'DRM-0271',
  'reproducibility': 'DRM-0272',
  'version-control': 'DRM-0273',
  'data-service': 'DRM-0274',
  'data-sharing': 'DRM-0275',
  'data-interoperability': 'DRM-0276',
  'cognitive-bias-analysis': 'DRM-0277',
  'research-question': 'DRM-0278',
  'unit-of-analysis': 'DRM-0279',
  'operationalization': 'DRM-0280',
  'data-science': 'DRM-0281',
  'exploratory-data-analysis': 'DRM-0282',
  'summary-statistic': 'DRM-0283',
  'measure-of-location': 'DRM-0284',
  'measure-of-scale': 'DRM-0285',
  'outlier': 'DRM-0286',
  'histogram': 'DRM-0287',
  'box-plot': 'DRM-0288',
  'correlation-coefficient': 'DRM-0289',
  'cross-tabulation': 'DRM-0290',
  'cohort-analysis': 'DRM-0291',
  'metric-analytics': 'DRM-0292',
  'measure-additivity': 'DRM-0293',
  'key-performance-indicator': 'DRM-0294',
  'derived-measure': 'DRM-0295',
  'proxy-metric': 'DRM-0296',
  'goodharts-law': 'DRM-0297',
  'data-cube': 'DRM-0298',
  'drill-down': 'DRM-0299',
  'roll-up': 'DRM-0300',
  'slice-and-dice': 'DRM-0301',
  'pivot-olap': 'DRM-0302',
  'business-intelligence': 'DRM-0303',
  'data-visualisation': 'DRM-0304',
  'visual-encoding': 'DRM-0305',
  'exploratory-visualisation': 'DRM-0306',
  'explanatory-visualisation': 'DRM-0307',
  'colour-map': 'DRM-0308',
  'grammar-of-graphics': 'DRM-0309',
  'small-multiples': 'DRM-0310',
  'probability-distribution': 'DRM-0311',
  'conditional-probability': 'DRM-0312',
  'expected-value': 'DRM-0313',
  'normal-distribution': 'DRM-0314',
  'bayes-theorem': 'DRM-0315',
  'central-limit-theorem': 'DRM-0316',
  'probability': 'DRM-0317',
  'random-variable': 'DRM-0318',
  'statistical-independence': 'DRM-0319',
  'variance': 'DRM-0320',
  'law-of-large-numbers': 'DRM-0321',
  'probability-sampling': 'DRM-0322',
  'stratified-sampling': 'DRM-0323',
  'missing-data-mechanism': 'DRM-0324',
  'imputation': 'DRM-0325',
  'population-statistics': 'DRM-0326',
  'sample-statistics': 'DRM-0327',
  'simple-random-sampling': 'DRM-0328',
  'observational-study': 'DRM-0329',
  'selection-bias': 'DRM-0330',
  'statistical-hypothesis-test': 'DRM-0331',
  'standard-error': 'DRM-0332',
  'confidence-interval': 'DRM-0333',
  'p-value': 'DRM-0334',
  'significance-level': 'DRM-0335',
  'estimator': 'DRM-0336',
  'maximum-likelihood-estimation': 'DRM-0337',
  'prior-distribution': 'DRM-0338',
  'false-discovery-rate': 'DRM-0339',
  'regression-analysis': 'DRM-0340',
  'linear-regression': 'DRM-0341',
  'time-series': 'DRM-0342',
  'stationarity': 'DRM-0343',
  'seasonality': 'DRM-0344',
  'statistical-model': 'DRM-0345',
  'logistic-regression': 'DRM-0346',
  'autocorrelation': 'DRM-0347',
  'forecasting': 'DRM-0348',
  'exponential-smoothing': 'DRM-0349',
  'prediction-interval': 'DRM-0350',
  'survival-analysis': 'DRM-0351',
  'causal-effect': 'DRM-0352',
  'confounding': 'DRM-0353',
  'design-of-experiments': 'DRM-0354',
  'randomized-experiment': 'DRM-0355',
  'causal-inference': 'DRM-0356',
  'simpsons-paradox': 'DRM-0357',
  'supervised-learning': 'DRM-0358',
  'self-supervised-learning': 'DRM-0359',
  'reinforcement-learning': 'DRM-0360',
  'regularisation': 'DRM-0361',
  'fine-tuning': 'DRM-0362',
  'machine-learning': 'DRM-0363',
  'classification-machine-learning': 'DRM-0364',
  'neural-network': 'DRM-0365',
  'transformer': 'DRM-0366',
  'large-language-model': 'DRM-0367',
  'federated-learning': 'DRM-0368',
  'natural-language-processing': 'DRM-0369',
  'unsupervised-learning': 'DRM-0370',
  'clustering-machine-learning': 'DRM-0371',
  'k-means-clustering': 'DRM-0372',
  'principal-component-analysis': 'DRM-0373',
  'anomaly-detection': 'DRM-0374',
  'data-mining': 'DRM-0375',
  'dimensionality-reduction': 'DRM-0376',
  'embedding-machine-learning': 'DRM-0377',
  'data-leakage-machine-learning': 'DRM-0378',
  'class-imbalance': 'DRM-0379',
  'training-data': 'DRM-0380',
  'feature-engineering': 'DRM-0381',
  'feature-selection': 'DRM-0382',
  'data-labeling': 'DRM-0383',
  'tokenization-text': 'DRM-0384',
  'data-augmentation': 'DRM-0385',
  'generalisation-machine-learning': 'DRM-0386',
  'overfitting': 'DRM-0387',
  'train-validation-test-split': 'DRM-0388',
  'cross-validation': 'DRM-0389',
  'precision-classification': 'DRM-0390',
  'recall': 'DRM-0391',
  'bias-variance-trade-off': 'DRM-0392',
  'accuracy-classification': 'DRM-0393',
  'confusion-matrix': 'DRM-0394',
  'roc-curve': 'DRM-0395',
  'calibration-probability': 'DRM-0396',
  'hallucination': 'DRM-0397',
  'mlops': 'DRM-0398',
  'concept-drift': 'DRM-0399',
  'adversarial-machine-learning': 'DRM-0400',
  'data-poisoning': 'DRM-0401',
  'evasion-attack': 'DRM-0402',
  'prompt-injection': 'DRM-0403',
  'ai-agent': 'DRM-0404',
  'model-registry': 'DRM-0405',
  'membership-inference-attack': 'DRM-0406',
  'ai-system': 'DRM-0407',
  'relevance-information-retrieval': 'DRM-0408',
  'dense-retrieval': 'DRM-0409',
  'retrieval-augmented-generation': 'DRM-0410',
  'nearest-neighbor-search': 'DRM-0411',
  'tf-idf': 'DRM-0412',
  'data-security': 'DRM-0413',
  'data-privacy': 'DRM-0414',
  'lawful-basis-for-processing': 'DRM-0415',
  'personal-data-breach': 'DRM-0416',
  'business-metadata': 'DRM-0417',
  'metadata-repository': 'DRM-0418',
  'data-modeling': 'DRM-0419',
  'entity-relationship-model': 'DRM-0420',
  'enterprise-architecture': 'DRM-0421',
  'data-virtualization': 'DRM-0422',
  'vector-database': 'DRM-0423',
  'time-series-database': 'DRM-0424',
  'object-storage': 'DRM-0425',
  'cache': 'DRM-0426',
  'high-availability': 'DRM-0427',
  'application-programming-interface': 'DRM-0428',
  'predictive-analytics': 'DRM-0429',
  'prescriptive-analytics': 'DRM-0430',
  'self-service-analytics': 'DRM-0431',
  'level-of-measurement': 'DRM-0432',
  'deep-learning': 'DRM-0433',
  'generative-ai': 'DRM-0434',
  'gradient-descent': 'DRM-0435',
  'decision-tree': 'DRM-0436',
  'feature-store': 'DRM-0437',
  'model-monitoring': 'DRM-0438',
  'semantic-search': 'DRM-0439',
};

/**
 * Retired persistent identifiers, each mapped to its successor's identifier (superseded), or null (withdrawn).
 * A retired identifier is never reissued, and stays resolvable.
 */
export const RETIRED_IDS: Record<string, string | null> = {};

export const PID_PATTERN = /^DRM-(\d{4})$/;
export const REF_PATTERN = /^([A-Z]{2}\.[A-Z]{2})-(\d{2})$/;
/** The Phase 0 engine fixtures, now retired (RETIRED_ENTRIES); they never take identifiers. */
export const isPlaceholder = (id: string) => id.startsWith('placeholder-');

const pidNumber = (pid: string) => Number(PID_PATTERN.exec(pid)?.[1] ?? NaN);
const refParts = (ref: string) => {
  const m = REF_PATTERN.exec(ref);
  return m ? { sub: m[1]!, n: Number(m[2]) } : undefined;
};

/** The next persistent identifier: one past the highest ever minted, live or retired. */
export function nextPid(pids: Record<string, string> = PERSISTENT_IDS, retired: Record<string, string | null> = RETIRED_IDS): string {
  const used = [...Object.values(pids), ...Object.keys(retired)].map(pidNumber).filter(Number.isFinite);
  const n = Math.max(0, ...used) + 1;
  if (n > 9999) throw new Error('Persistent identifiers are exhausted (DRM-9999)');
  return `DRM-${String(n).padStart(4, '0')}`;
}

/** The next reference code in a sub-domain (`GV.SM`): one past the highest ever issued there, live or retired. */
export function nextRef(sub: string, refs: Record<string, string>, retired: Record<string, string | null>): string {
  const used = [...Object.values(refs), ...Object.keys(retired)].map(refParts).filter((p) => p?.sub === sub).map((p) => p!.n);
  const n = Math.max(0, ...used) + 1;
  if (n > 99) throw new Error(`Sub-domain ${sub} has no reference numbers left`);
  return `${sub}-${String(n).padStart(2, '0')}`;
}

export interface IdentifierMaps {
  /** Every live real entry with the reference of its sub-domain (`GV.SM`), from its placement. */
  entries: Array<{ id: string; sub: string }>;
  pids: Record<string, string>;
  retiredIds: Record<string, string | null>;
  refs: Record<string, string>;
  /** Retired references; sub-domain references (`GV.OL`) may also appear here and are ignored. */
  retiredRefs: Record<string, string | null>;
}

/**
 * Everything wrong with the identifier maps (STANDARD.md C1; MODEL.md §6), as readable problems.
 * Checks: format; uniqueness; numbers contiguous from 1 counting retired ones (minted in sequence, so a gap means
 * one was hand-numbered or deleted); listed in minting order; never reused; retired ones resolve to a live
 * successor; every real entry has both identifiers and nothing else does; each reference matches its placement.
 */
export function identifierProblems(m: IdentifierMaps): string[] {
  const problems: string[] = [];
  const live = new Set(m.entries.map((e) => e.id));
  const sub = new Map(m.entries.map((e) => [e.id, e.sub]));
  const dupes = (xs: string[]) => [...new Set(xs.filter((x, i) => xs.indexOf(x) !== i))];

  // Persistent identifiers.
  const pids = Object.entries(m.pids);
  for (const [id, pid] of pids) if (!PID_PATTERN.test(pid)) problems.push(`${id}: persistent identifier "${pid}" is not DRM-NNNN`);
  for (const pid of dupes(pids.map(([, p]) => p))) problems.push(`${pid} is held by more than one entry`);
  for (const pid of Object.keys(m.retiredIds)) {
    if (!PID_PATTERN.test(pid)) problems.push(`Retired identifier "${pid}" is not DRM-NNNN`);
    if (pids.some(([, p]) => p === pid)) problems.push(`${pid} is retired but reissued`);
  }
  for (const [pid, next] of Object.entries(m.retiredIds)) if (next !== null && !pids.some(([, p]) => p === next)) problems.push(`Retired ${pid} points to ${next}, which is not live`);
  const minted = [...pids.map(([, p]) => p), ...Object.keys(m.retiredIds)].map(pidNumber).filter(Number.isFinite).sort((a, b) => a - b);
  const gap = minted.findIndex((n, i) => n !== i + 1);
  if (gap >= 0) problems.push(`Persistent identifiers are not contiguous from DRM-0001: DRM-${String(gap + 1).padStart(4, '0')} is missing or repeated`);
  const order = pids.map(([, p]) => pidNumber(p));
  if (order.some((n, i) => i > 0 && n < order[i - 1]!)) problems.push('PERSISTENT_IDS is not listed in minting order');

  // Reference codes.
  const refs = Object.entries(m.refs);
  for (const [id, ref] of refs) {
    const p = refParts(ref);
    if (!p) problems.push(`${id}: reference "${ref}" is not DD.SS-NN`);
    else if (sub.has(id) && p.sub !== sub.get(id)) problems.push(`${id}: reference ${ref} does not match its placement in ${sub.get(id)}`);
  }
  for (const ref of dupes(refs.map(([, r]) => r))) problems.push(`${ref} is held by more than one entry`);
  const retiredEntryRefs = Object.entries(m.retiredRefs).filter(([r]) => /-\d+$/.test(r));
  for (const [ref, next] of retiredEntryRefs) {
    if (!refParts(ref)) problems.push(`Retired reference "${ref}" is not DD.SS-NN`);
    if (refs.some(([, r]) => r === ref)) problems.push(`${ref} is retired but reissued`);
    if (next !== null && !refs.some(([, r]) => r === next)) problems.push(`Retired ${ref} points to ${next}, which is not live`);
  }
  const perSub = new Map<string, number[]>();
  for (const r of [...refs.map(([, r]) => r), ...retiredEntryRefs.map(([r]) => r)]) {
    const p = refParts(r);
    if (p) perSub.set(p.sub, [...(perSub.get(p.sub) ?? []), p.n]);
  }
  for (const [s, ns] of perSub) {
    const sorted = [...ns].sort((a, b) => a - b);
    if (sorted.some((n, i) => n !== i + 1)) problems.push(`References in ${s} are not contiguous from ${s}-01`);
  }

  // Coverage: every real entry has both; no identifier names anything else.
  for (const id of live) {
    if (!(id in m.pids)) problems.push(`${id} has no persistent identifier`);
    if (!(id in m.refs)) problems.push(`${id} has no reference`);
  }
  for (const id of new Set([...Object.keys(m.pids), ...Object.keys(m.refs)])) {
    if (isPlaceholder(id)) problems.push(`${id} is a placeholder fixture and takes no identifier`);
    else if (!live.has(id)) problems.push(`${id} holds an identifier but is not a live placed entry`);
  }
  return problems;
}
