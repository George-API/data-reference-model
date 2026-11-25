import type { DomainContent } from '../types.ts';

// GV Data governance and strategy. Wave 1: GV.DR, GV.OA, GV.ET, GV.RC, GV.RR (prompts/ENTITIES.md, 2026-11-25).
// GV.SM holds no entries this wave: only two candidates had readable defining sources (M4; see data/pipeline/batch/governance.json).
// Placement and why-lines: data/pipeline/batch/governance.json (merged into shared/framework.ts PLACEMENTS by the lead).
export const content: DomainContent = {
  domainId: 'governance',
  entries: [
    // GV.DR Decision rights and policy
    {
      id: 'data-governance',
      title: 'data governance',
      type: 'practice',
      aliases: [
        { term: 'governance of data', type: 'synonym' },
        { term: 'DG', type: 'abbreviation' },
      ],
      definition: 'A domain of organisational governance in which the governing body evaluates, directs, and monitors how an organisation uses its data.',
      scopeNote:
        'Covers who holds authority over data and how it is exercised. Executing that direction, through the mechanics of storing, retrieving, and managing data, is data management, which this model does not yet hold as an entry. The governance of AI systems is AI governance. Who answers for particular data is data ownership and data stewardship (GV.OA).',
      explanation:
        'ISO/IEC 38505-1 applies the governance model of ISO/IEC 38500 to data. It defines the governance of data as a subset or domain of the governance of IT, which is itself a domain of organisational, or corporate, governance. It is addressed to the governing body: owners, directors, partners, or executive managers who are accountable for the organisation. ISO/IEC 37301 defines a governing body as the person or group with ultimate responsibility and authority for an organisation’s activities, governance, and policies, to which top management reports. The governing body evaluates the use of data, directs it through strategies and policies, and monitors the result; managers carry the direction out. ISO/IEC 38505-1 groups its guidance as six principles (responsibility, strategy, acquisition, performance, conformance, human behaviour), a model (evaluate, direct, monitor), and data-specific aspects: value, risk, and constraints such as regulation and organisational policy.',
      use: 'Use it to settle who may decide about data before deciding how data is handled. Name the governing body and what it delegates, state the policies through which it directs, and agree how it will monitor the outcome. Keep the decision rights explicit, so managers, owners, and stewards know which choices are theirs.',
      example:
        'A hospital board approves a policy that patient data may be reused for research only with ethics approval, and asks for a quarterly report on every reuse. Managers set up the approval process and the register; the board reviews the report and tightens the policy after one study links data it should not have.',
      watchOut:
        'Fact: authorities disagree on where governance sits (S2). ISO/IEC 38505-1 says governance is distinct from management and concerns evaluating, directing, and monitoring the use of data, not the mechanics of managing it. CNSSI 4009-2022, as given in the NIST CSRC glossary, defines data governance as a set of processes that ensures data assets are formally managed throughout the enterprise, which is closer to management. Inference: when people disagree about what data governance includes, they often hold these two senses. Opinion: name the governing body and its decisions first; the processes follow from them.',
      authority: 'standard',
      roles: [],
      foundation: true,
      lifecycle: ['cross-cutting'],
      reviewed: '2026-11-25',
      sources: [
        ['iso-iec-38505-1-2017', 'Defines the governance of data as a subset or domain of the governance of IT; governance distinct from management; evaluating, directing, and monitoring the use of data; structure of principles, model, and aspects', 'cl. 1; Introduction; Contents (cl. 7 to 9)'],
        ['iso-iec-38500-2015', 'Principles, definitions, and a model for governing bodies evaluating, directing, and monitoring IT; governance distinct from management', 'Introduction; cl. 1'],
        ['iso-37301-2021', 'Defines governing body', '3.21'],
        ['nist-csrc-glossary', 'Data governance as a set of processes that ensures data assets are formally managed (CNSSI 4009-2022, from NSA/CSS Policy 11-1)', 'Term: data governance'],
      ],
    },
    {
      id: 'ai-governance',
      title: 'AI governance',
      type: 'practice',
      aliases: [{ term: 'governance of AI', type: 'synonym' }],
      definition: 'A domain of organisational governance in which the governing body enables and directs an organisation’s development and use of artificial intelligence so that the use is effective, efficient, and acceptable.',
      scopeNote:
        'Covers the governing body’s direction of the use of AI. The governance of data in general is data governance. The management system that carries the direction out is a management system (GV.RC), and the handling of AI risks is AI risk management (GV.RC).',
      explanation:
        'ISO/IEC 38507 extends the governing-body model of ISO/IEC 38500 to AI. It gives guidance to members of the governing body to enable and govern the use of AI, in order to ensure its effective, efficient, and acceptable use, and it covers developing or applying an AI system through any part of its life cycle. It stresses that this governance is done by humans and concerns the organisation’s use of AI, not the technology itself, although governing well needs an understanding of what the technology implies. The organisation’s purpose and ethics are reflected in its policies, and management implements them. The NIST AI Risk Management Framework places the same work in its Govern function: governing authorities set the policies that direct mission, values, culture, and risk tolerance, and accountability structures make teams responsible for mapping, measuring, and managing AI risks.',
      use: 'Use it when an organisation starts to build, buy, or rely on AI. Decide who approves new uses, which policies apply to them, which risks the organisation will accept, and what the governing body will review. Write down the roles for human oversight of each system.',
      example:
        'A bank’s board decides that any AI system that affects credit decisions needs its risk committee’s approval, an impact assessment, and a named accountable executive. It asks for a yearly report on each system’s performance and complaints.',
      watchOut:
        'Fact: ISO/IEC 38507 says AI is not inherently good or evil, fair or biased, although its use can be or can seem to be. Fact: the NIST framework states that using it alone will not create the accountability, culture, and incentives that effective risk management needs. Inference: an AI policy without named decision rights and monitoring is a statement, not governance. Opinion: govern AI within the existing governance of data and IT, rather than as a separate structure, so the same body answers for both.',
      authority: 'standard',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['cross-cutting'],
      reviewed: '2026-11-25',
      sources: [
        ['iso-iec-38507-2022', 'Guidance for the governing body to enable and govern the use of AI for its effective, efficient, and acceptable use; governance done by humans; use of AI defined broadly', 'cl. 1; Introduction'],
        ['nist-ai-100-1-2023', 'The Govern function: policies, accountability structures, and roles for human-AI configurations and oversight; the framework alone does not create accountability or culture', '§1.2.4; §5.1 (GOVERN 1.2, 2, 3.2)'],
      ],
    },
    {
      id: 'policy-organisational',
      title: 'policy (organisational)',
      type: 'concept',
      aliases: [],
      definition: 'A statement of the intentions and direction of an organisation as formally expressed by its top management.',
      scopeNote:
        'Covers internal policy, including data policy, records policy, and AI policy, which are policies whose subject is data, records, or AI. A procedure, the specified way to carry out an activity, is not a policy. External law and regulation are compliance obligations (GV.RC). An access control policy (SP.AC) is a different concept.',
      explanation:
        'ISO management system standards share one definition of policy: the intentions and direction of an organisation as formally expressed by its top management. A policy says what the organisation intends and which way it is heading; procedures, the specified ways of carrying out an activity, say how. In ISO/IEC 38505-1 and 38507, the governing body directs through policies, and management implements them. A management system is built to establish policies and objectives, and processes to achieve them. Typical data policies state who may use which data for what, how data quality is assured, how long records are kept, and how AI may be used.',
      use: 'Write a policy when a decision about data should apply consistently and outlive the people who made it. Keep it short: the intention, the scope, who is accountable, and how compliance is monitored. Put the steps in procedures and standards that the policy points to, so the policy changes rarely.',
      example:
        'A retailer’s data policy states that customer data may be used for marketing only with recorded consent, that each data set has a named owner, and that breaches are reported to the data governance board within one day. A separate procedure explains how to record consent.',
      watchOut:
        'Fact: the ISO definition requires the policy to be formally expressed by top management; a team’s guideline is not a policy in this sense. Inference: policies that mix intention with step-by-step instructions go out of date quickly and are ignored. Opinion: every policy should name how it is monitored, or nobody will know whether it is followed.',
      authority: 'standard',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'information-records-manager', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['cross-cutting'],
      reviewed: '2026-11-25',
      sources: [
        ['iso-37301-2021', 'Defines policy; procedure as the specified way to carry out an activity', '3.5; 3.31'],
        ['iso-iec-42001-2023', 'The same harmonised definition of policy', '3.5'],
        ['iso-iec-38507-2022', 'Purpose and ethics reflected in policies; operational aspects implemented through management', 'Introduction'],
        ['iso-iec-38505-1-2017', 'Strategies and policies directed by the governing body', 'Introduction'],
      ],
    },

    // GV.OA Ownership and accountability
    {
      id: 'data-ownership',
      title: 'data ownership',
      type: 'practice',
      aliases: [
        { term: 'data owner', type: 'role' },
        { term: 'information owner', type: 'role' },
      ],
      definition: 'An assignment of accountability in which a named official holds authority over specified data and is responsible for establishing the controls for its generation, collection, processing, dissemination, and disposal.',
      scopeNote:
        'Covers accountability for particular data. Day-to-day care of its definitions and quality is data stewardship. Decentralising ownership to business domains is data mesh. Ownership here is an organisational assignment, not legal title to the data.',
      explanation:
        'FIPS 200 defines the information owner as the official with statutory or operational authority for specified information and responsibility for establishing the controls for its generation, collection, processing, dissemination, and disposal. Ownership therefore joins two things: authority to decide about the data, and responsibility for the controls that protect and govern it across its life. The owner usually delegates work, for example to stewards who maintain definitions and quality, or to custodians who hold the data, but keeps the accountability. In a data mesh, Dehghani moves ownership of analytical data to the business domains closest to it.',
      use: 'Name an owner for every important data set before arguments about access, quality, or retention arise. The owner approves who may use the data, accepts the risk of how it is protected, and decides when it is disposed of. Record the owner in the catalogue so people know whom to ask.',
      example:
        'The head of payroll is the owner of salary data. She approves requests from finance analysts, decides that salary data is kept for seven years, and accepts the risk when a supplier processes it. The payroll data steward maintains the field definitions; IT operates the database.',
      watchOut:
        'Fact: FIPS 200 ties ownership to an official with statutory or operational authority for the information. Inference: assigning ownership to the IT team that runs a system leaves no one with the business authority to decide. Inference: an owner who is never asked to decide is a name, not an owner. Ownership is often confused with stewardship: the owner holds authority and sets controls, the steward maintains definitions and quality day to day.',
      authority: 'standard',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-product-manager', level: 'core' },
        { role: 'information-records-manager', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['cross-cutting'],
      reviewed: '2026-11-25',
      sources: [
        ['fips-200-2006', 'Defines information owner: authority for specified information and responsibility for its controls', 'App. A, Terms and definitions'],
        ['dehghani-2020', 'Domain-oriented decentralised data ownership as the first principle of data mesh', 'Domain Ownership'],
      ],
    },
    {
      id: 'data-stewardship',
      title: 'data stewardship',
      type: 'practice',
      aliases: [
        { term: 'data steward', type: 'role' },
        { term: 'data custodian', type: 'role' },
      ],
      definition: 'An assignment of responsibility in which designated people maintain the definitions, quality, and protection of data in an assigned subject area on behalf of the organisation that holds it.',
      scopeNote:
        'Covers the day-to-day care of data on behalf of others. Authority over data and accountability for its controls is data ownership. Data quality dimensions and their measurement are DQ.DM.',
      explanation:
        'CNSSI 4009-2022, as given in the NIST CSRC glossary, makes data stewards accountable across the data life cycle, within an assigned subject area, for protection and sharing guidelines, data names, business definitions, integrity rules, domain values, compliance, and improving data quality. Peng and colleagues describe stewards as subject matter experts who continuously improve data assets that others produced. Both put stewards between the people who decide about data and the people who operate systems. A data custodian, in ISO/IEC 27559, is a person or entity that has custody, control, or possession of electronically stored information: custody of the data, where the steward cares for its meaning and quality.',
      use: 'Appoint stewards for the subject areas where definitions and quality matter most, such as customer, product, or finance. Give each one the authority to agree definitions, approve quality rules, and resolve issues, and time to do it. Route questions about meaning and quality to the steward, and decisions about access and risk to the owner.',
      example:
        'A product data steward agrees with sales and logistics on one definition of “active product”, sets a rule that every product needs a weight before it can be sold, and works through a weekly list of products that break it.',
      watchOut:
        'Fact: sources disagree on accountability (S2). CNSSI 4009-2022 calls data stewards legally accountable for the data in their subject area; in FIPS 200 that authority sits with the information owner. Fact: Peng and colleagues note that stewardship has largely been treated as a subset of data management. Inference: when the steward and owner roles are not separated, stewards are blamed for decisions they had no authority to make. Stewardship is often confused with ownership: the steward maintains definitions and quality day to day, the owner holds authority and sets controls.',
      authority: 'emerging',
      roles: [
        { role: 'data-steward', level: 'core' },
        { role: 'data-governance-lead', level: 'core' },
        { role: 'information-records-manager', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
      ],
      lifecycle: ['cross-cutting'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-csrc-glossary', 'Data steward: legally accountable within an assigned subject area for guidelines, names, definitions, integrity rules, domain values, and quality (CNSSI 4009-2022, from the IC Data Management Lexicon)', 'Term: data steward'],
        ['peng-2018', 'Stewards as domain experts who continuously improve data assets produced by others; stewardship treated as a subset of data management', '§1; Table 3'],
        ['iso-iec-27559-2022', 'Defines custodian as having custody, control, or possession of electronically stored information', '3.1'],
        ['fips-200-2006', 'Authority and responsibility for controls sit with the information owner', 'App. A, Terms and definitions'],
      ],
    },
    {
      id: 'data-sharing-agreement',
      title: 'data sharing agreement',
      type: 'practice',
      aliases: [
        { term: 'data use agreement', type: 'synonym' },
        { term: 'DUA', type: 'abbreviation' },
        { term: 'DSA', type: 'abbreviation' },
      ],
      definition: 'An executed agreement between a data provider and a data recipient that specifies the terms under which the recipient may use the data.',
      scopeNote:
        'Covers the legal terms of use between parties. The technical interface of the data, its schema, semantics, and quality, is a data contract. The contract a controller makes with a processor under personal-data law is a data processing agreement (SP.PR). The mechanics of providing the data are IP.SS.',
      explanation:
        'NIST SP 800-188 defines a data use agreement as an executed agreement between a data provider and a data recipient that specifies the terms under which the data can be used. In its data-sharing models, the agreement is legally binding and details what can and cannot be done with the data. Typical terms include security provisions and bans on attempted re-identification, on linking to other data, and on passing the data on without a similar agreement. Agreements may be negotiated with qualified researchers, or offered as click-through licences before download.',
      use: 'Put an agreement in place before data leaves the organisation, or before another unit uses it for a new purpose. State the purpose, the permitted uses, the security required, onward sharing, retention and return or destruction, and what happens on breach. Keep a register of agreements so the owner knows where the data has gone.',
      example:
        'A city transport authority shares anonymised journey data with a university. The agreement limits use to a named congestion study, forbids linking it to other data or trying to identify travellers, and requires the data to be deleted when the study ends.',
      watchOut:
        'Fact: NIST SP 800-188 presents the agreement as one way to release de-identified data, alongside public release, synthetic data, and enclaves. Inference: an agreement does not make shared data safe on its own; it adds legal remedies to technical protection. A data sharing agreement is often confused with a data contract: the agreement sets legal terms of use between parties, the contract specifies the structure, semantics, and quality of the data exchanged.',
      authority: 'standard',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'information-records-manager', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-sp-800-188-2023', 'Defines data use agreement; the data use agreement model and its typical terms', 'App. C, Glossary; §3.4'],
      ],
    },
    {
      id: 'data-contract',
      title: 'data contract',
      type: 'practice',
      aliases: [],
      definition: 'An agreement between a data producer and its consumers that specifies the structure, format, semantics, quality, and terms of use of the data exchanged between them.',
      scopeNote:
        'Covers the producer-consumer agreement. Legal terms of use between organisations are a data sharing agreement. The schema and its compatibility rules are DM.SE; the checks that enforce the contract are DQ.VM.',
      explanation:
        'The Open Data Contract Standard defines a data contract as the agreement between a data producer and consumers, and organises it in sections such as fundamentals, schema, references, and data quality. The Data Contract Specification defines it as a document that defines the structure, format, semantics, quality, and terms of use for exchanging data between a data provider and their consumers. A contract makes the producer’s promises explicit and testable, so a change that would break consumers can be caught before it ships. In data mesh writing, Goedegebuure and colleagues report that several sources use the data contract to represent the interface of a data product.',
      use: 'Write a contract for each data set other teams depend on. Agree with consumers the schema, the meaning of each field, quality expectations, how often data arrives, and how changes are announced. Keep it machine-readable beside the code, and test the data against it in the pipeline.',
      example:
        'An orders team publishes order events. Its contract states the fields and types, that order_id is unique and never null, that events arrive within 15 minutes, and that a field is removed only after 90 days’ notice. A pipeline check fails the release when a change would break the schema.',
      watchOut:
        'Fact: the Data Contract Specification is now deprecated in favour of the Open Data Contract Standard, which it calls its conceptual successor. Fact: both standards are recent and community-maintained, so the authority is emerging. Inference: a contract without automated checks is documentation that drifts. A data contract is often confused with a data sharing agreement: the contract specifies the structure, semantics, and quality of the data, the agreement sets legal terms of use between parties.',
      authority: 'emerging',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-product-manager', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['odcs-v3-2', 'Defines a data contract as the agreement between a data producer and consumers; its sections', 'README, What is a Data Contract?'],
        ['datacontract-spec', 'Defines a data contract by structure, format, semantics, quality, and terms of use; deprecation in favour of ODCS', 'Home page'],
        ['goedegebuure-2024', 'Data contracts used to represent the interface of a data product', '§3.1, Elements of a Data Product'],
      ],
    },
    {
      id: 'data-mesh',
      title: 'data mesh',
      type: 'practice',
      aliases: [],
      definition: 'A decentralised approach to analytical data in which business domains own and serve their data as products on a shared self-serve platform under federated governance.',
      scopeNote:
        'Covers decentralised ownership of analytical data. The self-serve platform as an arrangement of systems is AS.AA. Ownership in general is data ownership.',
      explanation:
        'Dehghani sets out four principles: domain-oriented decentralised data ownership and architecture, data as a product, self-serve data infrastructure as a platform, and federated computational governance. Ownership of analytical data moves to the domain teams closest to it. Each domain publishes data products, which Dehghani defines as the node on the mesh that encapsulates code, data and metadata, and infrastructure; a data product owner is accountable for measures such as quality, lead time, and user satisfaction. Federated computational governance is a decision model led by domain and platform product owners: domains keep local autonomy while global rules, aimed at interoperability, are automated by the platform. Goedegebuure and colleagues summarise the gray literature as describing a domain-oriented decentralised architecture for managing analytical data at scale.',
      use: 'Consider it when a central data team has become a bottleneck and business domains have the skills to own their data. Start with a few domains, define what a data product must provide, build the shared platform, and agree the few global rules all products follow.',
      example:
        'A retailer’s marketing, supply, and finance teams each publish their own data products, such as daily stock positions, through a shared platform. A federated group of product owners agrees one customer identifier and one way to classify sensitive data, which the platform enforces.',
      watchOut:
        'Fact: Goedegebuure and colleagues report that Dehghani first defined the term, and note a lack of academic attempts to define it; that is why the authority is emerging. Fact: they report that some sources treat a curated data set alone as a data product, while Dehghani’s definition also includes code and infrastructure. Inference: decentralising ownership without the platform and the global rules multiplies silos. Opinion: data mesh suits large organisations with mature domains; small ones gain little.',
      authority: 'emerging',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'data-product-manager', level: 'core' },
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['cross-cutting'],
      reviewed: '2026-11-25',
      sources: [
        ['dehghani-2020', 'The four principles; data product as architectural quantum; federated computational governance; data product owner', 'Core principles; Domain Ownership; Data as a product; Logical architecture; Federated computational governance'],
        ['goedegebuure-2024', 'Data mesh as a domain-oriented decentralised architecture for analytical data at scale; lack of academic definitions; differing views of a data product', 'Abstract; §1; §3.1'],
      ],
    },

    // GV.ET Data and AI ethics
    {
      id: 'trustworthy-ai',
      title: 'trustworthy AI',
      type: 'concept',
      aliases: [],
      definition: 'The quality of an AI system of being valid and reliable, safe, secure and resilient, accountable and transparent, explainable and interpretable, privacy-enhanced, and fair with harmful bias managed, in a balance suited to its context of use.',
      scopeNote:
        'Covers the set of characteristics as a whole. Fairness and transparency each have an entry here. How the characteristics are measured, such as accuracy and robustness metrics, is ML.EV. The legal requirements for AI are GV.RC and SP.PR.',
      explanation:
        'The NIST AI Risk Management Framework lists seven characteristics of trustworthy AI: valid and reliable; safe; secure and resilient; accountable and transparent; explainable and interpretable; privacy-enhanced; and fair with harmful bias managed. Validity and reliability are the base for the others, and accountability and transparency relate to all of them. The characteristics are socio-technical: they depend on the system and on the setting it is used in. They influence each other, so creating trustworthy AI means balancing them for the context of use. NIST SP 1270 gives an earlier list of the characteristics needed to cultivate trust: accuracy, explainability and interpretability, privacy, reliability, robustness, safety, security resilience, and harmful biases mitigated or controlled.',
      use: 'Use the characteristics as a checklist when deciding whether to build, buy, or deploy an AI system. For each one, ask what it means for this use, how it will be measured, and who decides on the trade-offs between them.',
      example:
        'A team evaluating a triage model for a clinic finds it accurate on test data but unable to explain its outputs to nurses, and less accurate for older patients. It holds the release until both gaps are addressed, because accuracy alone does not make the system trustworthy for this use.',
      watchOut:
        'Fact: NIST states that highly secure but unfair systems, accurate but opaque systems, and inaccurate but secure and transparent systems are all undesirable, and that addressing the characteristics one by one will not ensure trustworthiness. Fact: NIST says neglecting them increases the probability and magnitude of negative consequences. Inference: a single trust score hides which characteristic is failing. Opinion: decide the trade-offs explicitly and record who made them.',
      authority: 'standard',
      roles: [
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['cross-cutting'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-ai-100-1-2023', 'The seven characteristics of trustworthy AI; balancing them for the context of use; trade-offs', '§3, Fig. 4'],
        ['nist-sp-1270-2022', 'Characteristics needed to cultivate trust in AI systems, including that harmful biases are mitigated or controlled', '§1'],
      ],
    },
    {
      id: 'fairness-ai',
      title: 'fairness (AI)',
      type: 'concept',
      aliases: [],
      definition: 'A characteristic of a trustworthy AI system that concerns equality and equity in its effects on people, including the management of harmful bias and discrimination.',
      scopeNote:
        'Covers fairness as a property and obligation of AI systems. Metrics that measure it, such as demographic parity, are ML.EV. Fairness as a legal principle for processing personal data is SP.PR. Algorithmic bias is one source of unfairness, not the same thing.',
      explanation:
        'The NIST AI Risk Management Framework describes fairness in AI as including concerns for equality and equity by addressing issues such as harmful bias and discrimination. It lists fair with harmful bias managed as one characteristic of trustworthy AI. It warns that standards of fairness are complex and hard to define, because perceptions of fairness differ among cultures and can shift with the application. Fairness is broader than balanced statistics: a system whose predictions are balanced across demographic groups may still be inaccessible to people with disabilities, or may deepen existing disparities.',
      use: 'Decide early what fairness means for the use: who could be harmed, which groups to compare, and which kind of equality matters. Involve the people affected. Then choose metrics that reflect that choice, and review outcomes after deployment, not only before.',
      example:
        'A council’s model that ranks applications for housing support gives similar approval rates across ethnic groups, but applicants without internet access are rarely assessed at all. Judged by approval rates alone the model looks fair; judged by who can reach it, it is not.',
      watchOut:
        'Fact: NIST states that systems in which harmful biases are mitigated are not necessarily fair. Fact: NIST notes that perceptions of fairness differ among cultures. Inference: choosing one fairness metric is a value judgement, so it should be made and recorded by people accountable for the use, not by the modeller alone. Fairness is often confused with the absence of algorithmic bias: managing bias addresses systematic distortion, while fairness asks whether the effects on people are equitable.',
      authority: 'standard',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-ai-100-1-2023', 'Fairness in AI as concerns for equality and equity, addressing harmful bias and discrimination; cultural differences; mitigated bias not necessarily fair', '§3.7'],
      ],
    },
    {
      id: 'algorithmic-bias',
      title: 'algorithmic bias',
      type: 'concept',
      aliases: [{ term: 'AI bias', type: 'synonym' }],
      definition: 'A systematic distortion in an AI system, arising from systemic, computational and statistical, or human-cognitive sources, that can produce unfair outcomes for the people the system affects.',
      scopeNote:
        'Covers bias in AI systems and their use. The bias of a statistical estimator is ST.EH; the bias-variance trade-off is ML.EV; how well data represent a population is DQ.DM; an analyst’s cognitive bias is AB.AF. Fairness is the wider question of equitable effects.',
      explanation:
        'NIST SP 1270 and the NIST AI Risk Management Framework name three categories. Systemic biases result from the procedures and practices of institutions that advantage some social groups and disadvantage others; they sit in data sets, organisational norms, and society. Computational and statistical biases stem from systematic errors, often from samples that do not represent the population, and from algorithmic choices such as over-fitting or the treatment of outliers. Human-cognitive biases are systematic errors in human thought that shape how people perceive AI output and make decisions across the life cycle. SP 1270 notes that bias in the statistical sense means a systematic, not random, distortion, and that this view alone does not capture the societal impact.',
      use: 'Look for all three categories, not only the statistical one. Ask where the data came from and whom they leave out, which proxies the model uses, and how people will read and act on its output. Document the sources of bias you find, and the ones you could not test.',
      example:
        'A health system predicts which patients need extra care from their past medical costs. Groups with less access to care have lower past costs, so the model under-predicts their needs, although no attribute such as race is used directly.',
      watchOut:
        'Fact: NIST states that each category can occur without prejudice, partiality, or discriminatory intent, and that zero risk of bias is not achievable. Fact: SP 1270 notes that removing protected attributes does not remove bias, because proxies such as postcode can stand in for them. Inference: a model can be statistically unbiased and still reproduce systemic bias in its data. Algorithmic bias is often confused with unfairness: bias is a systematic distortion, while fairness asks whether the effects on people are equitable, and mitigating bias does not by itself make a system fair.',
      authority: 'standard',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-sp-1270-2022', 'Systemic, statistical and computational, and human biases; statistical bias as systematic distortion; proxies; zero risk not achievable', 'Abstract; §1; §2; §3.1.1'],
        ['nist-ai-100-1-2023', 'Three major categories of AI bias, each possible without discriminatory intent', '§3.7'],
      ],
    },
    {
      id: 'transparency-ai',
      title: 'transparency (AI)',
      type: 'concept',
      aliases: [],
      definition: 'A characteristic of a trustworthy AI system that describes the extent to which information about the system and its outputs is available to the individuals who interact with it.',
      scopeNote:
        'Covers the availability of information about an AI system. Explaining how a system reaches its outputs is explainability (ML.EV). The transparency principle for processing personal data is SP.PR.',
      explanation:
        'The NIST AI Risk Management Framework defines transparency as the extent to which information about an AI system and its outputs is available to individuals interacting with it, whether or not they are aware that they are doing so. Meaningful transparency gives information suited to the stage of the life cycle and to the role and knowledge of the person. Its scope runs from design decisions and training data to the model’s structure, intended uses, and who made deployment decisions, when, and how. NIST pairs it with accountability: accountability presupposes transparency, and transparency is often needed for redress when outputs are wrong.',
      use: 'Decide what each audience needs to know: the people affected, the operators, auditors, and regulators. Publish what the system is for, what data it uses, its known limits, and how to challenge an output. Tell people when they are interacting with an AI system.',
      example:
        'A job site tells applicants that an AI system ranks their applications, which information it uses, that a recruiter reviews every rejection, and how to ask for a human review.',
      watchOut:
        'Fact: NIST states that a transparent system is not necessarily accurate, privacy-enhanced, secure, or fair, but that an opaque one is hard to judge on any of these. Fact: NIST notes that transparency measures should weigh the cost to the provider and the need to protect proprietary information. Inference: publishing model details that affected people cannot use is disclosure, not transparency. Transparency is often confused with explainability: transparency is about what information is available, explainability about representing how the system works.',
      authority: 'standard',
      roles: [
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-ai-100-1-2023', 'Defines transparency; meaningful transparency; scope; accountability presupposes transparency; transparent not necessarily accurate or fair', '§3.4'],
      ],
    },
    {
      id: 'ai-system-impact-assessment',
      title: 'AI system impact assessment',
      type: 'technique',
      aliases: [],
      definition: 'A formal, documented process by which an organisation that develops, provides, or uses AI identifies, evaluates, and addresses the impacts of an AI system on individuals, groups of individuals, and societies.',
      scopeNote:
        'Covers impacts on people and society. Risks to the organisation’s objectives are handled by AI risk management (GV.RC). An assessment whose subject is the processing of personal data is a privacy impact assessment (SP.PR).',
      explanation:
        'ISO/IEC 42001 defines an AI system impact assessment as a formal, documented process by which the impacts on individuals, groups of individuals, or both, and societies are identified, evaluated, and addressed by an organisation developing, providing, or using products or services that use AI. It requires one in planning (6.1.4) and in operation (8.4), alongside, not inside, AI risk assessment. The NIST AI Risk Management Framework notes that impact assessment approaches help AI actors understand potential impacts or harms within specific contexts. The assessment looks outward: at who could be affected and how, including people who never use the system.',
      use: 'Run one before deploying a system that affects people, and again when its use, data, or population changes. Identify who is affected, how they could be helped or harmed, and how severe and reversible the harms are. Record the actions you take and who accepted the remaining impacts.',
      example:
        'Before a school district uses a model to flag students at risk of dropping out, it assesses the effects on flagged and unflagged students, on families, and on teachers’ workload. It finds that a false flag could lower expectations, so it limits use to offering support, never to placement decisions.',
      watchOut:
        'Fact: ISO/IEC 42001 lists AI risk assessment and AI system impact assessment as separate clauses. Inference: an assessment done once at launch misses harms that appear as use or data drift. Opinion: involve people from the affected groups, since the developers cannot see every impact. An impact assessment is often confused with AI risk management: the assessment looks at effects on individuals and societies, risk management at the effect of uncertainty on the organisation’s objectives.',
      authority: 'standard',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['iso-iec-42001-2023', 'Defines AI system impact assessment; separate clauses for impact assessment in planning and operation', '3.24; Contents (6.1.4, 8.4)'],
        ['nist-ai-100-1-2023', 'Impact assessment approaches help understand potential impacts or harms in context', '§1.2.1'],
      ],
    },

    // GV.RC Regulation, risk, and compliance
    {
      id: 'ai-risk-management',
      title: 'AI risk management',
      type: 'practice',
      aliases: [],
      definition: 'Coordinated activities that direct and control an organisation with regard to the risks arising from developing, providing, or using AI systems.',
      scopeNote:
        'Covers risk to the organisation and to the people and society its AI affects, as framed by risk management. Impacts on people assessed in their own right are AI system impact assessment (GV.ET). The governing body’s direction of AI is GV.DR.',
      explanation:
        'The NIST AI Risk Management Framework adopts the ISO 31000 definition: risk management refers to coordinated activities to direct and control an organisation with regard to risk. It frames risk as a combination of an event’s probability and the magnitude of its consequences, which can be positive or negative. It organises the work in four functions: Govern, Map, Measure, and Manage. ISO/IEC 23894 gives guidance on managing risk specifically related to AI, and mirrors ISO 31000’s principles, framework, and process: communicating and consulting, establishing the context, and assessing, treating, monitoring, reviewing, recording, and reporting risk. NIST adds that it should be continuous across the life cycle and integrated with wider enterprise risk management; ISO/IEC 23894 aims to integrate it into AI-related activities and functions.',
      use: 'Use it for every AI system the organisation builds or relies on. Map the context and intended use, identify risks with the people involved, measure them, and choose controls. Keep a register of AI risks beside other enterprise risks, and review it when the system, its data, or its use changes.',
      example:
        'An insurer using a model to price policies records risks such as discrimination, drift after a pricing change, and a supplier’s model being withdrawn. For each it sets a control, such as a monthly fairness review or a fallback rule, and a named owner.',
      watchOut:
        'Fact: NIST notes that risks measured early in the life cycle may differ from risks measured later, and that developers and deployers can see different risks. Fact: NIST states that the framework alone will not create the culture and incentives risk management needs. Inference: AI risks managed apart from other enterprise risks are easy to overlook. AI risk management is often confused with AI system impact assessment: risk management concerns the effect of uncertainty on objectives, the impact assessment the effects on individuals and societies.',
      authority: 'standard',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['cross-cutting'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-ai-100-1-2023', 'Risk management as coordinated activities to direct and control an organisation with regard to risk (quoting ISO 31000:2018); risk as probability and magnitude; four functions; integration with enterprise risk', '§1.1; §1.2.1; §1.2.4; §5'],
        ['iso-iec-23894-2023', 'Guidance on managing risk specifically related to AI; principles, framework, and processes mirroring ISO 31000', 'Introduction; cl. 1; cl. 4'],
      ],
    },
    {
      id: 'control-risk',
      title: 'control (risk)',
      type: 'concept',
      aliases: [],
      definition: 'A measure that maintains or modifies risk.',
      scopeNote:
        'Covers the generic concept. Security and privacy controls (SP) are kinds of it. A data quality rule (DQ.VM) is a testable condition on data, and an integrity constraint (DM.RD) a rule a database enforces; either may serve as a control, but neither is defined as one.',
      explanation:
        'ISO/IEC 42001 defines a control, in the risk sense, as a measure that maintains and/or modifies risk, adapting ISO 31000:2018. Controls include, but are not limited to, any process, policy, device, practice, or other conditions or actions that maintain or modify risk, and they may not always have the intended effect. NIST SP 800-188 gives the earlier ISO/IEC 27000:2014 wording, a measure that is modifying risk. Risk management selects controls to treat risks; a management system such as ISO/IEC 42001 records them, with its Annex A as a reference list and a statement of applicability that justifies including or excluding each one.',
      use: 'For each risk you decide to treat, name the control, what it does, who operates it, and how you will know it works. Test controls periodically, since a control on paper may not change the risk at all.',
      example:
        'To reduce the risk that a report uses stale data, a team adds three controls: a pipeline check that blocks publication if data are over a day old, a policy that every report shows its data date, and a weekly review of failed checks.',
      watchOut:
        'Fact: ISO/IEC 42001 notes that controls may not always exert the intended or assumed modifying effect. Fact: the 2014 and current wordings differ; the current one also covers controls that maintain a risk at its level. Inference: counting controls says little; what matters is evidence that each one changes the risk. Inference: in data work, the word also means a checked condition in a pipeline; say which sense you mean.',
      authority: 'standard',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'information-records-manager', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'database-administrator', level: 'adjacent' },
      ],
      lifecycle: ['cross-cutting'],
      reviewed: '2026-11-25',
      sources: [
        ['iso-iec-42001-2023', 'Defines control <risk> after ISO 31000:2018 3.8; notes; statement of applicability', '3.21; 3.26'],
        ['nist-sp-800-188-2023', 'Control as a measure that is modifying risk (ISO/IEC 27000:2014)', 'App. C, Glossary'],
      ],
    },
    {
      id: 'management-system',
      title: 'management system',
      type: 'practice',
      aliases: [],
      definition: 'A set of interrelated or interacting elements of an organisation that establishes policies and objectives, and the processes to achieve those objectives.',
      scopeNote:
        'Covers the generic structure that ISO management system standards share. The AI management system (ISO/IEC 42001), the compliance management system (ISO 37301), the management system for records (ISO 30300), and the information security management system (SP) are kinds of it, explained here.',
      explanation:
        'ISO 37301 and ISO/IEC 42001 share one definition: a set of interrelated or interacting elements of an organisation to establish policies and objectives, as well as processes to achieve those objectives. Its elements include the organisation’s structure, roles and responsibilities, planning, and operation, and it can address one discipline or several. Management system standards follow a harmonised structure with identical clause numbers, titles, core text, and definitions, which eases implementing several together, for example for AI, security, privacy, and compliance. ISO 15489-1 points to the management system for records of the ISO 30300 series, which links records management to accountability through policy, objectives, and directives.',
      use: 'Use one when an area such as AI, compliance, or records needs to be run consistently and shown to others, for example to auditors or for certification. Reuse the shared structure across standards rather than building parallel systems.',
      example:
        'A software company already certified for information security extends the same management system to cover AI. It adds an AI policy, AI objectives, an impact assessment process, and AI controls, and runs one internal audit and one management review for both.',
      watchOut:
        'Fact: ISO/IEC 42001 says adopting an AI management system to extend existing management structures is a strategic decision for the organisation. Inference: a management system run as paperwork for an audit produces certificates, not control. Opinion: integrate new management systems into the existing one wherever the harmonised structure allows.',
      authority: 'standard',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'information-records-manager', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['cross-cutting'],
      reviewed: '2026-11-25',
      sources: [
        ['iso-37301-2021', 'Defines management system and its elements; harmonised structure', '3.4; Introduction'],
        ['iso-iec-42001-2023', 'The same definition; harmonised structure; adopting an AI management system as a strategic decision', '3.4; Introduction'],
        ['iso-15489-1-2016', 'The management system for records of the ISO 30300 series', 'Introduction, Relationship to other standards'],
      ],
    },
    {
      id: 'compliance-obligation',
      title: 'compliance obligation',
      type: 'concept',
      aliases: [],
      definition: 'A requirement that an organisation mandatorily has to comply with, or one that it voluntarily chooses to comply with.',
      scopeNote:
        'Covers obligations from laws, regulations, contracts, codes, and voluntary commitments, except that personal-data law is SP.PR. Internal policies that an organisation sets for itself are GV.DR.',
      explanation:
        'ISO 37301 defines compliance obligations as requirements that an organisation mandatorily has to comply with, as well as those it voluntarily chooses to comply with. Compliance is meeting all of them; noncompliance is failing to; compliance risk is the likelihood and consequences of noncompliance. The standard describes compliance as an ongoing process and the outcome of an organisation meeting its obligations, sustained by embedding it in the culture and behaviour of the organisation. Sector regulation, data sovereignty and localisation rules, AI law, and contracts all enter data work as compliance obligations.',
      use: 'Keep a register of obligations that apply to your data and AI: the source, what it requires, which data and systems it affects, and who owns it. Assess the compliance risk of each, assign controls, and check the register when laws, contracts, or systems change.',
      example:
        'A payments firm’s register lists a regulator’s rule to keep transaction records for five years, a contract that forbids moving a client’s data outside the EU, and a voluntary commitment to publish an annual AI transparency report. Each has an owner and a control.',
      watchOut:
        'Fact: ISO 37301 notes that a nonconformity is not necessarily a noncompliance: failing an internal requirement is not the same as breaking an obligation. Fact: voluntary commitments are obligations once adopted. Inference: obligations that live only with the legal team are not met in pipelines and systems; data teams need to see them.',
      authority: 'standard',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'information-records-manager', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['cross-cutting'],
      reviewed: '2026-11-25',
      sources: [
        ['iso-37301-2021', 'Defines compliance obligations, compliance, noncompliance, compliance risk; nonconformity not necessarily noncompliance; compliance as an ongoing process', '3.25; 3.26; 3.27; 3.24; 3.16; Introduction'],
      ],
    },
    {
      id: 'conformity-assessment-ai-act',
      title: 'conformity assessment (AI Act, EU)',
      type: 'technique',
      aliases: [],
      definition: 'A process that demonstrates whether the requirements that the EU Artificial Intelligence Act sets for a high-risk AI system in its Chapter III, Section 2 have been fulfilled.',
      scopeNote:
        'Jurisdiction: European Union, Regulation (EU) 2024/1689. Covers the legal procedure for high-risk AI systems. Conformity in general is the fulfilment of a requirement (ISO/IEC 42001 3.15). Human oversight, one of the requirements assessed, is planned for GV.ET.',
      explanation:
        'Article 3(20) of the EU AI Act defines conformity assessment as the process of demonstrating whether the requirements set out in Chapter III, Section 2 relating to a high-risk AI system have been fulfilled. Those requirements include human oversight: Article 14 requires high-risk systems to be designed so that natural persons can oversee them effectively while they are in use, to prevent or minimise risks to health, safety, or fundamental rights. In the vocabulary of ISO management system standards, conformity is the fulfilment of a requirement, so the assessment produces evidence of conformity for each requirement.',
      use: 'If you provide a high-risk AI system in the EU, plan the assessment from the start: map each Chapter III, Section 2 requirement to the evidence you will produce, such as data governance records, technical documentation, and oversight measures, and keep that evidence current as the system changes.',
      example:
        'A provider of a recruitment screening system, which the Act treats as high-risk, assembles evidence for each requirement: how training data were selected and checked, test results, logging, and how recruiters can override the ranking. It completes the assessment before placing the system on the market.',
      watchOut:
        'Fact: the definition in Article 3(20) applies only to high-risk AI systems and the requirements of Chapter III, Section 2. Inference: passing the assessment shows that legal requirements were met, not that the system is fair or trustworthy in every context. The term has a general sense in ISO/IEC 17000, which was not read for this entry.',
      authority: 'standard',
      roles: [
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['eu-ai-act-2024', 'Defines conformity assessment for high-risk AI systems; human oversight requirement', 'Art. 3(20); Art. 14(1), (2)'],
        ['iso-iec-42001-2023', 'Conformity as fulfilment of a requirement', '3.15'],
      ],
    },

    // GV.RR Records and retention
    {
      id: 'record-records-management',
      title: 'record (records management)',
      type: 'concept',
      aliases: [],
      definition: 'Information created, received, and maintained as evidence and as an asset by an organisation or person, in pursuit of legal obligations or in the transaction of business.',
      scopeNote:
        'Covers records as evidence of business. A record as a row or tuple in a table is a different concept (DM.RD). Metadata for records is MS.MF. Any information, in any form, can be managed as a record.',
      explanation:
        'ISO 15489-1 defines records as information created, received, and maintained as evidence and as an asset by an organisation or person, in pursuit of legal obligations or in the transaction of business. Records are distinguished from other information assets by their role as evidence and by their reliance on metadata, which describes their context, content, and structure. Any set of information, regardless of structure or form, can be managed as a record: a document, a collection of data, or other digital or analogue information. To be authoritative evidence, a record should have four characteristics: authenticity (it is what it purports to be, created by whom and when it claims), reliability (its contents can be trusted as a full and accurate representation), integrity, and useability.',
      use: 'Decide which information your organisation must keep as evidence, for legal obligations, accountability, or business continuity, and manage it as records: capture it with its metadata, protect its authenticity and integrity, and apply a retention schedule.',
      example:
        'An approved credit decision is a record: the application data, the score, the reviewer’s decision, and the time it was made, captured together so the bank can later show what it decided and why. A draft spreadsheet the analyst deleted the same day was not kept as evidence and is not one.',
      watchOut:
        'Fact: ISO 15489-1 says records can be distinguished from other information by their role as evidence and their reliance on metadata. Inference: data in an operational database can be a record, and an important one, even if nobody calls it a document. Inference: a record without its metadata may no longer prove what it was meant to prove. The word is a homonym: in data modelling a record is a row.',
      authority: 'standard',
      roles: [
        { role: 'information-records-manager', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-governance-lead', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'database-administrator', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'retire'],
      reviewed: '2026-11-25',
      sources: [
        ['iso-15489-1-2016', 'Defines record(s) and evidence; records as evidence and information assets; any information can be a record; characteristics of authoritative records', '3.14; 3.10; Introduction; §5.1; §5.2.2'],
        ['iso-14721-2025', 'Authenticity as the degree to which an object is regarded as what it is purported to be, judged on evidence', '§1.6.2, Authenticity'],
      ],
    },
    {
      id: 'records-management',
      title: 'records management',
      type: 'practice',
      aliases: [
        { term: 'RM', type: 'abbreviation' },
        { term: 'records manager', type: 'role' },
      ],
      definition: 'The field of management responsible for the efficient and systematic control of the creation, receipt, maintenance, use, and disposition of records, including capturing and maintaining evidence of business activities.',
      scopeNote:
        'Covers the management of records as evidence. Long-term preservation in an archive is digital preservation. The management of content and documents in general is MS.CM.',
      explanation:
        'ISO 15489-1 defines records management as the field of management responsible for the efficient and systematic control of the creation, receipt, maintenance, use, and disposition of records, including processes for capturing and maintaining evidence of and information about business activities and transactions in the form of records. Its principles include: creating and managing records is part of doing business; records are authoritative when authentic, reliable, intact, and useable; records consist of content and metadata; decisions about records rest on analysis and risk assessment of business activities; and records systems, supported by policy, responsibilities, monitoring, and training, apply the controls. Among the tools it defines are the business classification scheme and the disposition authority, more often called a retention schedule.',
      use: 'Use it wherever the organisation must be able to prove what it did: regulated work, public administration, contracts, and decisions about people. Identify the records each business activity must produce, capture them in systems that protect them, and apply retention and disposition.',
      example:
        'A council maps its planning service: each application, consultation response, and decision must be kept as a record. It classifies them by activity, keeps decisions for 15 years and correspondence for 6, and destroys what is due each quarter, keeping a log of what was destroyed.',
      watchOut:
        'Fact: ISO 15489-1 bases decisions about which records to create and keep on recurrent analysis and risk assessment of business activities. Inference: records management applied only to documents misses the records held in databases and pipelines. Opinion: design records capture into systems when they are built, since adding it later is costly.',
      authority: 'standard',
      roles: [
        { role: 'information-records-manager', level: 'core' },
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['cross-cutting'],
      reviewed: '2026-11-25',
      sources: [
        ['iso-15489-1-2016', 'Defines records management and records system; principles for managing records', '3.15; 3.16; cl. 4'],
      ],
    },
    {
      id: 'retention-schedule',
      title: 'retention schedule',
      type: 'concept',
      aliases: [
        { term: 'disposition authority', type: 'synonym' },
        { term: 'records retention schedule', type: 'synonym' },
        { term: 'records schedule', type: 'synonym' },
      ],
      definition: 'An instrument that identifies an organisation’s records, usually by series, and defines the disposition actions authorised for each, such as how long to keep them and whether to destroy or transfer them.',
      scopeNote:
        'Covers retention of records for business, legal, or archival value. The privacy principle that personal data be kept no longer than necessary is storage limitation (SP.PR). Each entry in a schedule sets a retention period, explained here.',
      explanation:
        'ISO 15489-1 calls it a disposition authority: an instrument that defines the disposition actions that are authorised for specified records. The SAA Dictionary of Archives Terminology defines a retention schedule as a document that identifies and describes an organisation’s records, usually at the series level, and provides instructions for their disposition throughout their life cycle; it treats records schedule, records retention schedule, and disposal schedule as synonyms. Each entry sets a retention period: the length of time records should be kept in a location or form for administrative, legal, fiscal, historical, or other purposes. The SAA notes that periods are set by balancing the value of the information against the cost of keeping it, and that specific records may need keeping longer, for example because of litigation.',
      use: 'Build the schedule from the records each business activity produces, and set each period from the legal, regulatory, and business requirements that apply. Apply it in systems, not only on paper: tag data with its schedule entry so disposition can run automatically, and suspend it for records under a legal hold.',
      example:
        'A schedule entry reads: “Payroll records: keep 7 years after the end of the tax year, then destroy.” The payroll system tags each record with that entry, and a quarterly job lists records due for destruction for the owner to approve.',
      watchOut:
        'Fact: the SAA notes that records within a series may need to be kept longer than the schedule says, for litigation or unexpected archival value. Inference: a schedule that is not applied to databases and backups leaves most data kept indefinitely. Inference: keeping everything forever is not safe: it raises cost, legal exposure, and privacy risk. A retention schedule is often confused with storage limitation: the schedule keeps records as long as they have value, storage limitation keeps personal data no longer than necessary.',
      authority: 'standard',
      roles: [
        { role: 'information-records-manager', level: 'core' },
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['retire'],
      reviewed: '2026-11-25',
      sources: [
        ['iso-15489-1-2016', 'Defines disposition authority', '3.9'],
        ['saa-dictionary', 'Defines retention schedule and its synonyms; retention period, how it is set, and longer retention for litigation', 'Entries: retention schedule; retention period'],
      ],
    },
    {
      id: 'disposition',
      title: 'disposition',
      type: 'technique',
      aliases: [],
      definition: 'A range of processes that implements decisions to retain, destroy, or transfer records, as documented in a retention schedule or another instrument.',
      scopeNote:
        'Covers carrying out retention decisions. Destruction by deleting cryptographic keys is cryptographic erase (SP.CR). Deletion as a right of a person is SP.PR. Preserving transferred records over the long term is digital preservation.',
      explanation:
        'ISO 15489-1 defines disposition as the range of processes associated with implementing records retention, destruction, or transfer decisions which are documented in disposition authorities or other instruments. There are three outcomes. Retention keeps records for a further period. Destruction is the process of eliminating or deleting a record beyond any possible reconstruction. Transfer moves records elsewhere, for example to an archive, where they may be preserved over the long term. Disposition is planned: the decision is made in advance in the schedule, and the process carries it out when the period ends.',
      use: 'Run disposition on a regular cycle. List the records whose period has ended, check for holds, get the owner’s approval, carry out the action, and keep a record of what was destroyed or transferred, when, and on whose authority.',
      example:
        'At year end a university lists student files whose seven-year period has ended. After checking that none is involved in an appeal, it destroys the files in every system, including copies in the document store, and records the batch in its destruction log; graduation records are transferred to the archive instead.',
      watchOut:
        'Fact: ISO 15489-1 defines destruction as elimination beyond any possible reconstruction. Inference: deleting a row from a database while copies remain in backups, logs, and analytics stores is not destruction in this sense. Inference: disposition without a record of what was destroyed cannot show that the schedule was followed.',
      authority: 'standard',
      roles: [
        { role: 'information-records-manager', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['retire'],
      reviewed: '2026-11-25',
      sources: [
        ['iso-15489-1-2016', 'Defines disposition and destruction', '3.8; 3.7'],
      ],
    },
    {
      id: 'business-classification-scheme',
      title: 'business classification scheme',
      type: 'design',
      aliases: [],
      definition: 'A tool for linking records to the context of their creation by arranging business functions, activities, and records into categories.',
      scopeNote:
        'Covers the classification of records by the business activity that created them. Classification by sensitivity is SP.CL; classification schemes for describing subjects are MS.VO.',
      explanation:
        'ISO 15489-1 defines a business classification scheme as a tool for linking records to the context of their creation, and classification as the systematic identification or arrangement of business activities or records into categories according to logically structured conventions, methods, and procedural rules. A scheme is usually built from an analysis of what the organisation does: functions, the groups of activities that fulfil its major responsibilities; activities, the major tasks within a function; and transactions, the smallest units of work. Because records are classified by the activity that created them, the class can carry the retention and access rules for every record in it.',
      use: 'Build the scheme from an analysis of functions and activities, not from the current departments, which change more often. Attach retention and access rules to each class, and classify records when they are captured, ideally automatically from the system or process that creates them.',
      example:
        'A hospital’s scheme has a function “Patient care”, an activity “Admissions”, and a class “Admission records”. Every admission form, whichever system creates it, falls in that class and inherits its 8-year retention rule.',
      watchOut:
        'Fact: ISO 15489-1 defines function, activity, and transaction as distinct levels of business activity. Inference: a scheme based on the organisation chart breaks at every reorganisation. Inference: the word classification has several senses in data work; a security classification label is a different scheme with a different purpose.',
      authority: 'standard',
      roles: [
        { role: 'information-records-manager', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'acquire'],
      reviewed: '2026-11-25',
      sources: [
        ['iso-15489-1-2016', 'Defines business classification scheme, classification, function, activity, and transaction', '3.4; 3.5; 3.11; 3.2; 3.18'],
      ],
    },
    {
      id: 'digital-preservation',
      title: 'digital preservation',
      type: 'practice',
      aliases: [{ term: 'long-term preservation', type: 'synonym' }],
      definition: 'The act of maintaining digital information, with evidence supporting its authenticity, so that a designated community can understand it without special resources over a period long enough for technologies and users to change.',
      scopeNote:
        'Covers keeping information usable and authentic over the long term. Copies kept to restore operations are backups (AS.OP). Deciding what to keep and when to destroy it is the retention schedule and disposition.',
      explanation:
        'The OAIS reference model defines long term preservation as the act of maintaining information, independently understandable by a designated community, and with evidence supporting its authenticity, over the long term. The long term is a period long enough for concern about changing technologies, new media and formats, and a changing designated community, extending into the indefinite future. A designated community is the group of potential consumers who should be able to understand the information; independently understandable means they can understand it without special resources not widely available, including named individuals. An archive, in OAIS, is an organisation that intends to preserve information for access and use by such a community. Preservation uses digital migration, transfers that intend to preserve the information, and fixity information, which documents that content has not been altered in an undocumented way.',
      use: 'Use it for information that must outlive the systems that created it: archives, research data, and records with long or permanent retention. Define who must be able to use the information, store it with the documentation they will need, check fixity regularly, and plan format migrations before formats become obsolete.',
      example:
        'A national statistics office archives census microdata with the codebook, the questionnaire, and checksums. Twenty years later, when the original software is gone, researchers can still read the files and verify they have not changed.',
      watchOut:
        'Fact: OAIS defines the long term by the risk of technological and community change, not by a number of years. Fact: OAIS judges authenticity on the basis of evidence. Inference: a backup keeps bits for restoring a system; it does not keep information understandable for a future community. Inference: preserving data without its documentation preserves files nobody can interpret.',
      authority: 'standard',
      roles: [
        { role: 'information-records-manager', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'database-administrator', level: 'adjacent' },
      ],
      lifecycle: ['retire'],
      reviewed: '2026-11-25',
      sources: [
        ['iso-14721-2025', 'Defines long term preservation, long term, designated community, independently understandable, archive, digital migration, fixity information, and authenticity', '§1.6.2'],
      ],
    },
  ],
  relations: [
    // GV.DR
    ['data-governance', 'requires', 'policy-organisational', 'The governing body directs the use of data through policies, so data governance cannot be applied without them.'],
    ['ai-governance', 'related_to', 'data-governance', 'Both apply the governing-body model of ISO/IEC 38500, one to data and one to AI; governing AI also governs the data it uses.'],
    ['ai-governance', 'implements', 'trustworthy-ai', 'AI governance builds the characteristics of trustworthy AI into policies, roles, and oversight.'],
    // GV.OA
    [
      'data-stewardship',
      'confused_with',
      'data-ownership',
      'The owner holds authority over the data and sets its controls; the steward maintains its definitions and quality day to day on the owner’s behalf.',
    ],
    ['data-mesh', 'requires', 'data-ownership', 'Data mesh is built on moving data ownership to business domains, so it cannot be understood without ownership.'],
    [
      'data-contract',
      'confused_with',
      'data-sharing-agreement',
      'A data contract specifies the structure, semantics, and quality of the data exchanged; a data sharing agreement sets the legal terms of use between parties.',
    ],
    // GV.ET
    ['fairness-ai', 'part_of', 'trustworthy-ai', 'Fairness with harmful bias managed is one of the seven characteristics of trustworthy AI.'],
    ['transparency-ai', 'part_of', 'trustworthy-ai', 'Transparency, with accountability, is one of the characteristics of trustworthy AI and relates to all the others.'],
    [
      'algorithmic-bias',
      'confused_with',
      'fairness-ai',
      'Algorithmic bias is a systematic distortion in a system; fairness asks whether its effects on people are equitable, and a system with bias mitigated is not necessarily fair.',
    ],
    [
      'ai-system-impact-assessment',
      'confused_with',
      'ai-risk-management',
      'An impact assessment examines effects on individuals and societies; risk management handles the effect of uncertainty on the organisation’s objectives.',
    ],
    // GV.RC
    ['ai-risk-management', 'implements', 'trustworthy-ai', 'Managing AI risks across the life cycle is how organisations make AI systems more trustworthy.'],
    ['ai-risk-management', 'requires', 'control-risk', 'Risk treatment selects and operates controls, so AI risk management cannot be applied without them.'],
    ['management-system', 'requires', 'policy-organisational', 'A management system exists to establish policies and objectives and the processes to achieve them.'],
    ['conformity-assessment-ai-act', 'requires', 'compliance-obligation', 'The assessment demonstrates that mandatory requirements, which are compliance obligations, have been fulfilled.'],
    // GV.RR
    ['records-management', 'requires', 'record-records-management', 'Records management controls records, so the concept of a record comes first.'],
    ['disposition', 'requires', 'retention-schedule', 'Disposition carries out decisions documented in a retention schedule or similar instrument.'],
    ['retention-schedule', 'requires', 'record-records-management', 'A retention schedule identifies records, usually by series, before it sets their disposition.'],
    ['business-classification-scheme', 'requires', 'record-records-management', 'The scheme links records to the business context that created them.'],
    ['digital-preservation', 'related_to', 'disposition', 'Transfer to an archive is one outcome of disposition, after which long-term preservation begins.'],
    // Cross-domain links (scripts/link-batch.ts)
    ['data-sharing-agreement', 'related_to', 'data-sharing', 'The agreement sets the terms; data sharing is the mechanics of providing the data (C-IP14).'],
    ['data-stewardship', 'related_to', 'data-quality', 'Stewards maintain the quality of data in their subject area.'],
    ['ai-system-impact-assessment', 'confused_with', 'privacy-impact-assessment', 'An AI system impact assessment covers effects of an AI system on individuals and societies; a privacy impact assessment covers the processing of personal data (C-GV6).'],
    ['disposition', 'related_to', 'cryptographic-erase', 'Destroying data by deleting its keys is one way to carry out destruction (C-GV11).'],
    ['business-classification-scheme', 'confused_with', 'data-classification-security', 'A business classification scheme groups records by the activity that created them; a security classification labels data by sensitivity (C-GV12).'],
    ['digital-preservation', 'confused_with', 'backup', 'A backup keeps copies to restore operations; preservation keeps information understandable and authentic for a future community (C-GV24).'],
  ],
};
