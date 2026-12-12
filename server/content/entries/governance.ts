import type { DomainContent } from '../types.ts';

// GV Governance. Wave 1: GV.DR, GV.OA, GV.ET, GV.RC, GV.RR (prompts/ENTITIES.md, 2026-11-25).
// GV.SM added afterwards (2026-11-25): six entries, sidecar data/pipeline/batch/governance-sm.json.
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
      ],
      definition: 'A domain of IT governance in which the governing body evaluates, directs, and monitors how an organisation uses its data.',
      scopeNote:
        'Covers who holds authority over data and how it is exercised. Executing that direction, through the mechanics of storing, retrieving, and managing data, is data management (GV.SM). The governance of AI systems is AI governance. Who answers for particular data is data ownership and data stewardship (GV.OA). Coordinating data governance with records management, privacy, security, and e-discovery over all of an organization’s recorded information is information governance, of which Sedona treats data governance as one part.',
      explanation:
        'ISO/IEC 38505-1 applies the governance model of ISO/IEC 38500 to data. It defines the governance of data as a subset or domain of the governance of IT, which is itself a domain of organisational, or corporate, governance. It is addressed to the governing body: owners, directors, partners, or executive managers who are accountable for the organisation. ISO/IEC 37301 defines a governing body as the person or group with ultimate responsibility and authority for an organisation’s activities, governance, and policies, to which top management reports. The governing body evaluates the use of data, directs it through strategies and policies, and monitors the result; managers carry the direction out. ISO/IEC 38505-1 groups its guidance as six principles (responsibility, strategy, acquisition, performance, conformance, human behaviour), a model (evaluate, direct, monitor), and data-specific aspects: value, risk, and constraints such as regulation and organisational policy.',
      use: 'Use it to settle who may decide about data before deciding how data is handled. Name the governing body and what it delegates, state the policies through which it directs, and agree how it will monitor the outcome. Keep the decision rights explicit, so managers, owners, and stewards know which choices are theirs.',
      example:
        'A hospital board approves a policy that patient data may be reused for research only with ethics approval, and asks for a quarterly report on every reuse. Managers set up the approval process and the register; the board reviews the report and tightens the policy after one study links data it should not have.',
      watchOut:
        'Fact: authorities disagree on where governance sits (S2). ISO/IEC 38505-1 says governance is distinct from management and concerns evaluating, directing, and monitoring the use of data, not the mechanics of managing it. CNSSI 4009-2022, as given in the NIST CSRC glossary, defines data governance as a set of processes that ensures data assets are formally managed throughout the enterprise, which is closer to management. Inference: when people disagree about what data governance includes, they often hold these two senses. Opinion: name the governing body and its decisions first; the processes follow from them. data management is often confused with it; governance decides and monitors who holds authority over data, management carries out the plans and practices.',
      authority: 'standard',
      roles: [],
      foundation: true,
      lifecycle: ['plan'],
      reviewed: '2026-11-25',
      sources: [
        ['iso-iec-38505-1-2017', 'Defines the governance of data as a subset or domain of the governance of IT; governance distinct from management; evaluating, directing, and monitoring the use of data; structure of principles, model, and aspects', 'cl. 1; Introduction', 'defines'],
        ['iso-iec-38500-2015', 'Principles, definitions, and a model for governing bodies evaluating, directing, and monitoring IT; governance distinct from management', 'cl. 1; Introduction'],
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
      history: 'published on maintainer ruling F-516 (2026-12-12); open: reword pending: definers read use another genus (level pass 5)',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-11-25',
      sources: [
        ['iso-iec-38507-2022', 'Guidance for the governing body to enable and govern the use of AI for its effective, efficient, and acceptable use; governance done by humans; use of AI defined broadly', 'cl. 1; Introduction'],
        ['nist-ai-100-1-2023', 'The Govern function: policies, accountability structures, and roles for human-AI configurations and oversight; the framework alone does not create accountability or culture', '§1.2.4; §5.1 (GOVERN 1.2, 2, 3.2)'],
        ['mantymaki-2022', 'Defines AI governance at the organisation level as a system of rules, practices, processes, and tools ensuring the organisation\'s use of AI aligns with its strategy, objectives, values, legal requirements, and ethical principles', '§ Defining organizational AI governance', 'after:schneider-2022'],
        ['schneider-2022', 'Proposes a definition of AI governance for business as the structure of rules, practices, and processes used to ensure that the organisation\'s AI technology sustains and extends its strategies and objectives', '§ AI governance definition', 'defines'],
      ],
    },
    {
      id: 'policy-organisational',
      title: 'policy (organisational)',
      type: 'design',
      aliases: [],
      definition: 'A statement of the intentions and direction of an organisation as formally expressed by its top management.',
      scopeNote:
        'Covers internal policy, including data policy, records policy, and AI policy, which are policies whose subject is data, records, or AI. A procedure, the specified way to carry out an activity, is not a policy. External law and regulation are compliance obligations (GV.RC). A policy that a system enforces in its access decisions belongs to access control (SP.AC) and is a different concept. rules that put a policy into effect for data are a data standard; policies coded for machine enforcement are policy as code.',
      explanation:
        'ISO management system standards share one definition of policy: the intentions and direction of an organisation as formally expressed by its top management. A policy says what the organisation intends and which way it is heading; procedures, the specified ways of carrying out an activity, say how. In ISO/IEC 38505-1 and 38507, the governing body directs through policies, and management implements them. A management system is built to establish policies and objectives, and processes to achieve them. Typical data policies state who may use which data for what, how data quality is assured, how long records are kept, and how AI may be used.',
      use: 'Write a policy when a decision about data should apply consistently and outlive the people who made it. Keep it short: the intention, the scope, who is accountable, and how compliance is monitored. Put the steps in procedures and standards that the policy points to, so the policy changes rarely.',
      example:
        'A retailer’s data policy states that customer data may be used for marketing only with recorded consent, that each data set has a named owner, and that breaches are reported to the data governance board within one day. A separate procedure explains how to record consent.',
      watchOut:
        'Fact: the ISO definition says the policy is formally expressed by top management, and ISO 37301 adds in a note that the governing body can also express it; a team’s guideline is not a policy in this sense. Inference: policies that mix intention with step-by-step instructions go out of date quickly and are ignored. Opinion: every policy should name how it is monitored, or nobody will know whether it is followed.',
      authority: 'standard',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'information-records-manager', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-11-25',
      sources: [
        ['iso-37301-2021', 'Defines policy; procedure as the specified way to carry out an activity', '3.5; 3.31', 'defines'],
        ['iso-iec-42001-2023', 'The same harmonised definition of policy', '3.5', 'defines'],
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
        'Fact: FIPS 200 ties ownership to an official with statutory or operational authority for the information. Inference: assigning ownership to the IT team that runs a system leaves no one with the business authority to decide. Inference: an owner who is never asked to decide is a name, not an owner. Ownership is often confused with stewardship: the owner holds authority and sets controls, the steward maintains definitions and quality day to day. Inference: data ownership is often confused with data sovereignty. Ownership names who in an organization answers for particular data; sovereignty is the control an individual, organization, or state claims over data, including which law applies to them.',
      authority: 'standard',
      history: 'published on maintainer ruling F-516 (2026-12-12); open: source unread: DAMA-DMBOK2 (FIPS 200 relays CNSSI 4009, guidance)',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-product-manager', level: 'core' },
        { role: 'information-records-manager', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-11-25',
      sources: [
        ['fips-200-2006', 'Defines information owner: authority for specified information and responsibility for its controls', 'App. A, INFORMATION OWNER', 'after:cnssi-4009-2022'],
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
      history: 'published on maintainer ruling F-516 (2026-12-12); open: source unread: DAMA-DMBOK2 (CNSSI 4009 defines the role, not the practice)',
      roles: [
        { role: 'data-steward', level: 'core' },
        { role: 'data-governance-lead', level: 'core' },
        { role: 'information-records-manager', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-csrc-glossary', 'Data steward: legally accountable within an assigned subject area for guidelines, names, definitions, integrity rules, domain values, and quality (CNSSI 4009-2022, from the IC Data Management Lexicon)', 'Term: data steward'],
        ['peng-2018', 'Stewards as domain experts who continuously improve data assets produced by others; stewardship treated as a subset of data management', '§1; §3.2'],
        ['iso-iec-27559-2022', 'Defines custodian as having custody, control, or possession of electronically stored information', '3.1'],
        ['fips-200-2006', 'Authority and responsibility for controls sit with the information owner', 'App. A, Terms and definitions'],
        ['rosenbaum-2010', 'Data stewardship denotes an approach to the management of data, particularly identifiable data; a data steward carries a fiduciary level of responsibility toward the data', 'Abstract', 'defines'],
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
      history: 'published on maintainer ruling F-516 (2026-12-12); open: retitle pending: NIST SP 800-188 App. C gives this wording for "data use agreement"',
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
        ['ico-data-sharing-code-2021', 'Glossary: data sharing agreements or protocols, known by different names, set out the arrangements and a common set of rules to be adopted by the organisations involved in data sharing; an information sharing agreement is another name for one', 'Glossary; Data sharing agreements', 'defines'],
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
      history: 'published on maintainer ruling F-516 (2026-12-12); open: source unread: Jones, Driving Data Quality with Data Contracts (2023), chapter 2',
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
        ['odcs-v3-2', 'Defines a data contract as the agreement between a data producer and consumers; its sections', 'README, What is a Data Contract?', 'after:datacontract-spec'],
        ['datacontract-spec', 'Defines a data contract by structure, format, semantics, quality, and terms of use; deprecation in favour of ODCS', 'Home page', 'defines'],
        ['goedegebuure-2024', 'Data contracts used to represent the interface of a data product', '§3.1'],
      ],
    },
    {
      id: 'data-mesh',
      title: 'data mesh',
      type: 'practice',
      aliases: [],
      definition: 'A decentralised approach to analytical data in which business domains own and serve their data as products on a shared self-serve platform under federated governance.',
      scopeNote:
        'Covers decentralised ownership of analytical data. The self-serve platform as an arrangement of systems is AS.AA. Ownership in general is data ownership. the owned, managed unit a mesh is built from is a data product, which can also exist outside a mesh.',
      explanation:
        'Dehghani sets out four principles: domain-oriented decentralised data ownership and architecture, data as a product, self-serve data infrastructure as a platform, and federated computational governance. Ownership of analytical data moves to the domain teams closest to it. Each domain publishes data products, which Dehghani defines as the node on the mesh that encapsulates code, data and metadata, and infrastructure; a data product owner is accountable for measures such as quality, lead time, and user satisfaction. Federated computational governance is a decision model led by domain and platform product owners: domains keep local autonomy while global rules, aimed at interoperability, are automated by the platform. Goedegebuure and colleagues summarise the gray literature as describing a domain-oriented decentralised architecture for managing analytical data at scale.',
      use: 'Consider it when a central data team has become a bottleneck and business domains have the skills to own their data. Start with a few domains, define what a data product must provide, build the shared platform, and agree the few global rules all products follow.',
      example:
        'A retailer’s marketing, supply, and finance teams each publish their own data products, such as daily stock positions, through a shared platform. A federated group of product owners agrees one customer identifier and one way to classify sensitive data, which the platform enforces.',
      watchOut:
        'Fact: Goedegebuure and colleagues report that Dehghani first defined the term, and note a lack of academic attempts to define it; that is why the authority is emerging. Fact: they report that some sources treat a curated data set alone as a data product, while Dehghani’s definition also includes code and infrastructure. Inference: decentralising ownership without the platform and the global rules multiplies silos. Opinion: data mesh suits large organisations with mature domains; small ones gain little. Inference: data mesh is often confused with data fabric. The mesh is an organizational approach to ownership; the fabric is a technical, metadata-driven integration design, and the two can be combined.',
      authority: 'emerging',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'data-product-manager', level: 'core' },
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['dehghani-2020', 'The four principles; data product as architectural quantum; federated computational governance; data product owner', 'Logical architecture; Data as a product; Federated computational governance'],
        ['goedegebuure-2024', 'Data mesh as a domain-oriented decentralised architecture for analytical data at scale; lack of academic definitions; differing views of a data product', 'Abstract; §3; §3.1', 'defines'],
        ['dehghani-2022', 'Defines data mesh as a decentralized sociotechnical approach to share, access, and manage analytical data in complex and large-scale environments, within or across organizations', 'Ch. 1, p. 1', 'defines'],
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
      history: 'published on maintainer ruling F-516 (2026-12-12); open: reword pending: ISO/IEC TS 5723 3.1.1 defines trustworthiness with another genus',
      roles: [
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-ai-100-1-2023', 'The seven characteristics of trustworthy AI; balancing them for the context of use; trade-offs', '§3'],
        ['nist-sp-1270-2022', 'Characteristics needed to cultivate trust in AI systems, including that harmful biases are mitigated or controlled', '§1'],
        ['iso-iec-ts-5723-2022', 'Defines trustworthiness as the ability to meet stakeholders\' expectations in a verifiable way; the characteristics that apply depend on context', '3.1.1'],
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
      history: 'published on maintainer ruling F-516 (2026-12-12); open: no definer: ISO/IEC TR 24027 5.3 declines to define fairness, Mehrabi differs in genus',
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
        ['mehrabi-2022', 'Fairness in decision-making as the absence of prejudice or favoritism toward an individual or group based on inherent or acquired characteristics; no universal definition exists', '§1; §4'],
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
        'Fact: NIST states that each category can occur without prejudice, partiality, or discriminatory intent, and that zero risk of bias is not achievable. Fact: SP 1270 notes that removing protected attributes does not remove bias, because proxies such as postcode can stand in for them. Inference: a model can be statistically unbiased and still reproduce systemic bias in its data. Algorithmic bias is often confused with unfairness: bias is a systematic distortion, while fairness asks whether the effects on people are equitable, and mitigating bias does not by itself make a system fair. Inference: it is often confused with bias in the bias-variance trade-off, which is a statistical error from a method’s simplifying assumptions, not an unfair effect on people.',
      authority: 'standard',
      history: 'published on maintainer ruling F-516 (2026-12-12); open: reword pending: ISO/IEC TR 24027 3.2.2 defines bias with another genus',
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
        ['nist-sp-1270-2022', 'Systemic, statistical and computational, and human biases; statistical bias as systematic distortion; proxies; zero risk not achievable', 'Executive Summary; §2.1.1; §2.1.2; §3.1.1'],
        ['nist-ai-100-1-2023', 'Three major categories of AI bias, each possible without discriminatory intent', '§3.7'],
        ['iso-iec-tr-24027-2021', 'Defines bias as a systematic difference in treatment of certain objects, people, or groups in comparison to others; treatment includes perception, representation, prediction, and decision', '3.2.2'],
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
        'Fact: NIST states that a transparent system is not necessarily accurate, privacy-enhanced, secure, or fair, but that an opaque one is hard to judge on any of these. Fact: NIST notes that transparency measures should weigh the cost to the provider and the need to protect proprietary information. Inference: publishing model details that affected people cannot use is disclosure, not transparency. Transparency is often confused with explainability: transparency is about what information is available, explainability about representing how the system works. explainability is often confused with it; NIST says transparency answers what happened in a system, explainability how a decision was made.',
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
        ['nist-ai-100-1-2023', 'Defines transparency; meaningful transparency; scope; accountability presupposes transparency; transparent not necessarily accurate or fair', '§3.4', 'defines'],
      ],
    },
    {
      id: 'ai-system-impact-assessment',
      title: 'AI system impact assessment',
      type: 'technique',
      aliases: [],
      definition: 'A formal, documented process by which an organisation that develops, provides, or uses AI identifies, evaluates, and addresses the impacts of an AI system on individuals, groups of individuals, and societies.',
      scopeNote:
        'Covers impacts on people and society. Risks to the organisation’s objectives are handled by AI risk management (GV.RC). An assessment whose subject is the processing of personal data is a privacy impact assessment (SP.PR). the general process of identifying, analyzing, and evaluating risks to an organization is risk assessment.',
      explanation:
        'ISO/IEC 42001 defines an AI system impact assessment as a formal, documented process by which the impacts on individuals, groups of individuals, or both, and societies are identified, evaluated, and addressed by an organisation developing, providing, or using products or services that use AI. It has clauses on it in planning (6.1.4) and in operation (8.4), alongside, not inside, AI risk assessment. The NIST AI Risk Management Framework notes that impact assessment approaches help AI actors understand potential impacts or harms within specific contexts. The assessment looks outward: at who could be affected and how, including people who never use the system.',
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
        ['iso-iec-42001-2023', 'Defines AI system impact assessment; separate clauses for impact assessment in planning and operation', '3.24; Contents (6.1.4, 8.4)', 'defines'],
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
      history: 'published on maintainer ruling F-516 (2026-12-12); open: reword pending: definers read use another genus (level pass 5)',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-ai-100-1-2023', 'Risk management as coordinated activities to direct and control an organisation with regard to risk (quoting ISO 31000:2018); risk as probability and magnitude; four functions; integration with enterprise risk', '§1.1; §1.2.1; §1.2.4; §5'],
        ['iso-iec-23894-2023', 'Guidance on managing risk specifically related to AI; principles, framework, and processes mirroring ISO 31000', 'cl. 3 adopts ISO 31000, ISO/IEC 22989, Guide 73 terms; no own term (iTeh preview read)'],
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
      lifecycle: ['plan'],
      reviewed: '2026-11-25',
      sources: [
        ['iso-iec-42001-2023', 'Defines control <risk> after ISO 31000:2018 3.8; notes; statement of applicability', '3.21; 3.26', 'after:iso-31000-2018'],
        ['nist-sp-800-188-2023', 'Control as a measure that is modifying risk (ISO/IEC 27000:2014)', 'App. C Glossary', 'after:iso-iec-27000-2014'],
      ],
    },
    {
      id: 'management-system',
      title: 'management system',
      type: 'practice',
      aliases: [],
      definition: 'A set of interrelated or interacting elements of an organisation that establishes policies and objectives, and the processes to achieve those objectives.',
      scopeNote:
        'Covers the generic structure that ISO management system standards share. The AI management system (ISO/IEC 42001), the compliance management system (ISO 37301), the management system for records (ISO 30300), and the information security management system (ISMS) are kinds of it. The first three are explained here. The ISMS is also placed here, in GV.RC; the protection it runs is information security (SP).',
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
      lifecycle: ['plan'],
      reviewed: '2026-11-25',
      sources: [
        ['iso-37301-2021', 'Defines management system and its elements; harmonised structure', '3.4; Foreword', 'defines'],
        ['iso-iec-42001-2023', 'The same definition; harmonised structure; adopting an AI management system as a strategic decision', '3.4; Introduction', 'defines'],
        ['iso-15489-1-2016', 'The management system for records of the ISO 30300 series', 'Introduction'],
      ],
    },
    {
      id: 'compliance-obligation',
      title: 'compliance obligation',
      type: 'concept',
      aliases: [],
      definition: 'A requirement that an organisation mandatorily has to comply with, or one that it voluntarily chooses to comply with.',
      scopeNote:
        'Covers obligations from laws, regulations, contracts, codes, and voluntary commitments, including personal-data law: its requirements are compliance obligations, and that law itself is treated in SP.PR. Internal policies that an organisation sets for itself are GV.DR.',
      explanation:
        'ISO 37301 defines compliance obligations as requirements that an organisation mandatorily has to comply with, as well as those it voluntarily chooses to comply with. Compliance is meeting all of them; noncompliance is failing to; compliance risk is the likelihood and consequences of noncompliance. The standard describes compliance as an ongoing process and the outcome of an organisation meeting its obligations, sustained by embedding it in the culture and behaviour of the organisation.',
      use: 'Keep a register of obligations that apply to your data and AI: the source, what it requires, which data and systems it affects, and who owns it. Assess the compliance risk of each, assign controls, and check the register when laws, contracts, or systems change.',
      example:
        'A payments firm’s register lists a regulator’s rule to keep transaction records for five years, a contract that forbids moving a client’s data outside the EU, and a voluntary commitment to publish an annual AI transparency report. Each has an owner and a control.',
      watchOut:
        'Fact: ISO 37301 notes that a nonconformity is not necessarily a noncompliance: failing an internal requirement is not the same as breaking an obligation. Fact: voluntary commitments are obligations once adopted. Inference: obligations that live only with the legal team are not met in pipelines and systems; data teams need to see them. Inference: sector regulation, data sovereignty and localisation rules, AI law, and contracts all enter data work as compliance obligations.',
      authority: 'standard',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'information-records-manager', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-11-25',
      sources: [
        ['iso-37301-2021', 'Defines compliance obligations, compliance, noncompliance, compliance risk; nonconformity not necessarily noncompliance; compliance as an ongoing process', '3.16; 3.24 to 3.27; Introduction', 'defines'],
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
        ['eu-ai-act-2024', 'Defines conformity assessment for high-risk AI systems; human oversight requirement', 'Art. 3(20); Art. 14(1) to (2)', 'defines'],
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
        'Covers records as evidence of business. A record as a row or tuple in a table is a different concept (DM.RD). Metadata for records is MS.MF. Any information, in any form, can be managed as a record. A document as an item of content in general is document (content), MS.CM.',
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
        ['iso-15489-1-2016', 'Defines record(s) and evidence; records as evidence and information assets; any information can be a record; characteristics of authoritative records', 'Introduction; 3.14; 5.1; 5.2.2', 'defines'],
        ['iso-14721-2025', 'Authenticity as the degree to which an object is regarded as what it is purported to be, judged on evidence', '§1.6.2'],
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
        'Covers the management of records as evidence. Long-term preservation in an archive is digital preservation. The management of content and documents in general is content management (MS.CM); a document as an item of content is document (content). Reconciling records management with privacy, security, e-discovery, and data governance in one approach is information governance (GV.DR).',
      explanation:
        'ISO 15489-1 defines records management as the field of management responsible for the efficient and systematic control of the creation, receipt, maintenance, use, and disposition of records, including processes for capturing and maintaining evidence of and information about business activities and transactions in the form of records. Its principles include: creating and managing records is part of doing business; records are authoritative when authentic, reliable, intact, and useable; records consist of content and metadata; decisions about records rest on analysis and risk assessment of business activities; and records systems, supported by policy, responsibilities, monitoring, and training, apply the controls. Among the tools it defines are the business classification scheme and the disposition authority. ISO 15489-1 does not use the term retention schedule; this model treats the disposition authority as the instrument more often called a retention schedule (inference from the matching definitions).',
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
      lifecycle: ['store', 'retire'],
      reviewed: '2026-11-25',
      sources: [
        ['iso-15489-1-2016', 'Defines records management and records system; principles for managing records', '3.15; 3.16; cl. 4', 'defines'],
      ],
    },
    {
      id: 'retention-schedule',
      title: 'retention schedule',
      type: 'design',
      aliases: [
        { term: 'disposition authority', type: 'synonym' },
        { term: 'records retention schedule', type: 'synonym' },
        { term: 'records schedule', type: 'synonym' },
      ],
      definition: 'An instrument that identifies an organisation’s records, usually by series, and defines the disposition actions authorised for each, such as how long to keep them and whether to destroy or transfer them.',
      scopeNote:
        'Covers retention of records for business, legal, or archival value. The privacy principle that personal data be kept no longer than necessary is storage limitation (SP.PR). Each entry in a schedule sets a retention period, explained here.',
      explanation:
        'ISO 15489-1 does not use the term retention schedule. It defines a disposition authority as an instrument that defines the disposition actions that are authorised for specified records, which this model takes as the same concept (inference from the matching definitions). The SAA Dictionary of Archives Terminology defines a retention schedule as a document that identifies and describes an organisation’s records, usually at the series level, and provides instructions for their disposition throughout their life cycle; it treats records schedule, records retention schedule, and disposal schedule as synonyms. Each entry sets a retention period: the length of time records should be kept in a location or form for administrative, legal, fiscal, historical, or other purposes. The SAA notes that periods are set by balancing the value of the information against the cost of keeping it, and that specific records may need keeping longer, for example because of litigation.',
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
        ['iso-15489-1-2016', 'Defines disposition authority', '3.9', 'defines'],
        ['saa-dictionary', 'Defines retention schedule and its synonyms; retention period, how it is set, and longer retention for litigation', 'Entries: retention schedule; retention period', 'defines'],
      ],
    },
    {
      id: 'disposition',
      title: 'disposition',
      type: 'technique',
      aliases: [],
      definition: 'A range of processes that implements decisions to retain, destroy, or transfer records, as documented in a retention schedule or another instrument.',
      scopeNote:
        'Covers carrying out retention decisions. Destruction by deleting cryptographic keys is cryptographic erase (SP.CR). Deletion as a right of a person is SP.PR. Preserving transferred records over the long term is digital preservation. making data on storage media unrecoverable is media sanitization.',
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
        ['iso-15489-1-2016', 'Defines disposition and destruction', '3.7; 3.8', 'defines'],
      ],
    },
    {
      id: 'digital-preservation',
      title: 'digital preservation',
      type: 'practice',
      aliases: [{ term: 'long-term preservation', type: 'synonym' }],
      definition: 'The act of maintaining digital information, with evidence supporting its authenticity, so that a designated community can understand it without special resources over a period long enough for technologies and users to change.',
      scopeNote:
        'Covers keeping information usable and authentic over the long term. Copies kept to restore operations are backups (AS.OP). Deciding what to keep and when to destroy it is the retention schedule and disposition. Moving data out of active systems into long-term storage is archiving; preservation is what keeps the archived information usable and authentic.',
      explanation:
        'The OAIS reference model defines long term preservation as the act of maintaining information, independently understandable by a designated community, and with evidence supporting its authenticity, over the long term. The long term is a period long enough for concern about changing technologies, new media and formats, and a changing designated community, extending into the indefinite future. A designated community is the group of potential consumers who should be able to understand the information; independently understandable means they can understand it without special resources not widely available, including named individuals. An archive, in OAIS, is an organisation that intends to preserve information for access and use by such a community. Preservation uses digital migration, transfers that intend to preserve the information, and fixity information, which documents that content has not been altered in an undocumented way.',
      use: 'Use it for information that must outlive the systems that created it: archives, research data, and records with long or permanent retention. Define who must be able to use the information, store it with the documentation they will need, check fixity regularly, and plan format migrations before formats become obsolete.',
      example:
        'A national statistics office archives census microdata with the codebook, the questionnaire, and checksums. Twenty years later, when the original software is gone, researchers can still read the files and verify they have not changed.',
      watchOut:
        'Fact: OAIS defines the long term by the risk of technological and community change, not by a number of years. Fact: OAIS judges authenticity on the basis of evidence. Inference: a backup keeps bits for restoring a system; it does not keep information understandable for a future community. Inference: preserving data without its documentation preserves files nobody can interpret.',
      authority: 'standard',
      history: 'published on maintainer ruling F-516 (2026-12-12); open: retitle pending: OAIS defines it as "long-term preservation"',
      roles: [
        { role: 'information-records-manager', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'database-administrator', level: 'adjacent' },
      ],
      lifecycle: ['retire'],
      reviewed: '2026-11-25',
      sources: [
        ['iso-14721-2025', 'Defines long term preservation, long term, designated community, independently understandable, archive, digital migration, fixity information, and authenticity', '§1.6.2', 'defines'],
      ],
    },
    // GV.SM Strategy (added 2026-11-25; sidecar data/pipeline/batch/governance-sm.json)
    {
      id: 'data-strategy',
      title: 'data strategy',
      type: 'design',
      aliases: [],
      definition: 'A formal course of action that sets how an organisation will organise, govern, analyse, and use its data so that their use serves the organisation’s purpose and objectives.',
      scopeNote:
        'Covers the direction for all of an organisation’s data over a period. A document that describes how one research project will handle its data is a data management plan. Who holds authority over data, and how that authority is organised, is GV.DR.',
      explanation:
        'The United Nations Network of Economic Statisticians defines a data strategy as a formalised course of action for organising, governing, analysing, and leveraging data assets and expertise, so that data are used and reused to best effect, and says it must be aligned with the organisation’s purpose and objectives. It sets a central vision for using data as a strategic asset, gives departments a consistent approach, provides a roadmap, and assigns roles and accountabilities. Its usual components are governance and oversight, stewardship and management, technical infrastructure, ethics and inclusivity, and people and culture, including data literacy. An implementation plan breaks each component into actions with owners, deliverables, timelines, and performance indicators, and monitoring, including data maturity assessments, shows whether the actions achieved their outcomes. A UK Government data architecture post says a data strategy should describe how an organisation wants to manage its data, covering data management, analysis, security and compliance, and technology, aligned with the wider business strategy.',
      use: 'Write one when data work across an organisation needs a shared direction and a basis for funding. Start from the organisation’s objectives and the information they need, then set the components, a roadmap with owners and indicators, and how progress will be monitored. Review it when the organisation’s own strategy changes.',
      example:
        'A regional health authority adopts a three-year data strategy. For each of four objectives, such as shorter waiting lists through better use of referral data, it sets actions, an owner, and an indicator: a shared patient identifier in year one, a steward in every directorate, and data literacy training for 2,000 staff. A yearly maturity assessment reports progress to the board.',
      watchOut:
        'Fact: the UN primer is written for governments, and its definition draws on public-sector sources; the UK post is a short practitioner piece. No standard or peer-reviewed definition was read for this entry, so it is emerging. Fact: the UK post notes that alignment with the wider business strategy is often overlooked by those who write data strategies. Fact: the UN primer says a data strategy is successful only if partners and stakeholders buy in. Inference: a strategy without an implementation plan, owners, and indicators is a statement of intent, not a course of action. Opinion: keep the strategy short and put the detail in the implementation plan, so it can change without reopening the strategy.',
      authority: 'emerging',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-11-25',
      sources: [
        ['un-data-strategy-primer-2025', 'Defines a data strategy as a formalised course of action for organising, governing, analysing, and leveraging data assets; purposes; components; implementation plan; monitoring and maturity assessments; buy-in', '§II.A paras 6 to 7', 'defines'],
        ['uk-gda-data-strategies-2020', 'A data strategy should describe how an organisation wants to manage its data; components; alignment with the business strategy often overlooked', 'Lead paragraph; What is a data strategy?; What does a data strategy need to include?', 'defines'],
      ],
    },
    {
      id: 'maturity-model',
      title: 'maturity model',
      type: 'design',
      aliases: [
        { term: 'maturity assessment model', type: 'synonym' },
        { term: 'stages-of-growth model', type: 'synonym' },
      ],
      definition: 'A model that describes a sequence of levels forming an anticipated, desired, or logical path from an initial state to maturity, against which an organisation’s capabilities in a domain can be assessed and improved.',
      scopeNote:
        'Covers the general structure; a model of data management capability is one application of it. Applying a model to an organisation to place it at a level is a maturity assessment, explained here. A maturity grid, a short textual description of levels, is a simpler instrument.',
      explanation:
        'Röglinger, Pöppelbuß, and Becker describe maturity models as typically including a sequence of levels, or stages, that form an anticipated, desired, or logical path from an initial state to maturity; an organisation’s current level represents its capabilities for a class of objects in an application domain. The models rest on the assumption of predictable patterns of organisational evolution, and are also called stages-of-growth models. They are used to assess the current situation, guide improvement, and control progress, and serve three purposes: descriptive (an as-is assessment), prescriptive (how to reach a desirable future level), and comparative (benchmarking). Mettler describes maturity assessment models as describing the typical behaviour of a person or organisation at predefined levels for each of several maturity factors, together with the procedures that might lead to the next level: they combine state descriptions, the levels, with key practices, the improvement activities. He distinguishes process maturity, object maturity, and people capability as the things a model may measure.',
      use: 'Use one to set a baseline for an organisation’s data capability, agree target levels, choose improvements, and reassess to show progress. Pick a model whose levels and criteria are documented, apply the same model each time, and read the gaps per capability area rather than a single overall score.',
      example:
        'A water utility assesses its data management against a five-level model and places metadata at level 2 and data quality at level 1. It sets level 3 for both within two years, funds a steward for each business area, and repeats the assessment every year to report progress to its board.',
      watchOut:
        'Fact: Röglinger and colleagues report long-standing criticism that maturity models are step-by-step recipes that oversimplify reality and lack empirical foundation, neglect the existence of several possible paths to maturity, and often adopt the Capability Maturity Model blueprint without reflection. Fact: they found that the business process maturity models they reviewed seldom define the central term maturity explicitly. Fact: Mettler notes that maturity assessment models lack a clear definition, and that they should not be confused with maturity grids, which illustrate levels in a simple textual way, like a questionnaire with anchor phrases. Inference: levels from two different models are not comparable, so changing model breaks the trend. Opinion: treat a level as evidence for choosing improvements, not as a goal in itself.',
      authority: 'established',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-11-25',
      sources: [
        ['roglinger-2012', 'Maturity models as a sequence of levels forming an anticipated, desired, or logical path from an initial state to maturity; stages-of-growth models; purposes of use; criticism; maturity seldom defined', '§1', 'defines'],
        ['mettler-2011', 'Maturity assessment models combine state descriptions (levels) with key practices; process, object, and people maturity; lack a clear definition; not maturity grids', '§2.1; §3.1'],
        ['becker-2009', 'A maturity model consists of a sequence of maturity levels for a class of objects and represents an anticipated, desired, or typical evolution path shaped as discrete stages; it serves as the scale for appraising position on the path', '§1 The importance of maturity models for IT management', 'defines'],
        ['kohlegger-2009', 'Defines a maturity model, from a content analysis of 16 models, as a conceptual representation of phases of increasing capability of a maturing element, used to assess its advances in defined focus areas; phases are in sequential order and may be descriptive or normative', '§4 Implications for maturity modelling', 'defines'],
      ],
    },
    {
      id: 'data-literacy',
      title: 'data literacy',
      type: 'concept',
      aliases: [],
      definition: 'A competence that enables a person to access, interpret, critically assess, handle, and ethically use data to ask and answer questions about the real world.',
      scopeNote:
        'Covers working with data in general. The competence that the EU AI Act asks providers and deployers to support, for deploying AI systems, is AI literacy (AI Act, EU). Statistical literacy, the critical appraisal of statistical results, is treated by both sources as part of it.',
      explanation:
        'Wolff and colleagues define data literacy as the ability to ask and answer real-world questions from large and small data sets through an inquiry process, with consideration of the ethical use of data. It rests on core practical and creative skills, selecting, cleaning, analysing, visualising, critiquing, and interpreting data, communicating stories from data, and using data in design, with specialist skills added according to goals. They organise these skills around an inquiry cycle of problem, plan, data, analysis, and conclusion. Calzada Prado and Marzal define it as the component of information literacy that enables individuals to access, interpret, critically assess, manage, handle, and ethically use data, and see it as part of a continuum that begins at school and continues through life. Both treat statistical literacy, the critical appraisal of statistical results, as one component of data literacy rather than the whole.',
      use: 'Use it to plan who needs which data skills. Start from what each group does with data, such as reading reports, asking questions of analysts, or building analyses, and set the skills, and the evidence of them, for each. Make training work on the organisation’s own data and questions.',
      example:
        'A city council trains its housing officers to read the monthly lettings dashboard: where the figures come from, what a rate per 1,000 homes means, when a change is too small to act on, and how to put a well-formed question to the data team.',
      watchOut:
        'Fact: authorities place it differently (S2). Calzada Prado and Marzal treat data literacy as a component of information literacy and report that some authors equate it with statistical literacy; Wolff and colleagues frame it as an inquiry process and set out to distinguish it from statistical literacy. Fact: Wolff and colleagues found every definition they reviewed tied to a specific scenario, and judged current definitions not fit for purpose because they ignore larger, more complex data and the different roles people play. Data literacy is often confused with AI literacy: data literacy is the general competence to work with data, while AI literacy in the EU AI Act is the competence to deploy AI systems in an informed way and know their risks. Opinion: judge it by what people do with data, not by the courses they attended.',
      authority: 'established',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'information-analyst', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['wolff-2016', 'Proposed definition of data literacy: asking and answering real-world questions from data through an inquiry process, with ethical use; core skills; scenario-bound definitions; distinct from statistical literacy', 'Abstract; Definitions of Data Literacy and Statistical Literacy; Disambiguating Statistical Literacy; p. 23', 'defines'],
        ['calzada-prado-marzal-2013', 'Defines data literacy as the component of information literacy enabling individuals to access, interpret, critically assess, manage, handle, and ethically use data; statistical literacy a component; some equate the two', 'pp. 125 to 126 (Data Literacy)', 'defines'],
      ],
    },
    {
      id: 'ai-literacy-ai-act',
      title: 'AI literacy (AI Act, EU)',
      type: 'concept',
      aliases: [],
      definition: 'A competence, made up of skills, knowledge, and understanding, that allows providers, deployers, and affected persons to make an informed deployment of AI systems and to be aware of the opportunities and risks of AI and the harm it can cause.',
      scopeNote:
        'Covers the term as defined in Regulation (EU) 2024/1689 and the duty attached to it in the EU. The general competence to work with data is data literacy.',
      explanation:
        'Article 3(56) of the EU AI Act defines AI literacy as the skills, knowledge, and understanding that allow providers, deployers, and affected persons, taking into account their rights and obligations under the Regulation, to make an informed deployment of AI systems and to gain awareness of the opportunities and risks of AI and the possible harm it can cause. Recital 20 says the notions needed vary with context: the correct application of technical elements during development, the measures to apply during use, suitable ways to interpret a system’s output, and, for affected persons, how decisions taken with the help of AI will affect them. Article 4, in Chapter I, applied from 2 February 2025 and required providers and deployers to take measures to ensure, to their best extent, a sufficient level of AI literacy among staff and others operating or using AI systems on their behalf. Regulation (EU) 2026/1744, the Digital Omnibus on AI, replaced Article 4: providers and deployers must take measures to support the development of that literacy, taking into account the people’s knowledge, experience, education, and training, the context of use, and the persons on whom the systems are used, and the Commission and Member States support them, in particular SMEs.',
      use: 'Providers and deployers in the EU use it to decide what their staff and contractors need to know about each AI system. List who operates or relies on each system, set what they must understand for its context and the people it affects, and provide the training and guidance that meet it.',
      example:
        'A recruitment firm that deploys a CV-screening system briefs its recruiters on what the scores mean, the system’s known error patterns, when to override it, and how to explain its role to candidates, and repeats the briefing when the system is updated.',
      watchOut:
        'Fact: since Regulation (EU) 2026/1744, Article 4 states that the duty does not require providers or deployers to guarantee any specific level of AI literacy of any individual; the earlier text required measures to ensure a sufficient level. Fact: recital 8 of the amending regulation gives the compliance burden on smaller enterprises as a reason for the change. Fact: its amendments to Article 3 do not touch point (56), so the definition stands. Fact: the amended Article 4 asks the Commission to publish practical examples and the Board to adopt recommendations that take European competence frameworks into account. AI literacy is often confused with data literacy: this term is the competence to deploy AI systems in an informed way and know their risks, while data literacy is the wider competence to work with data. Inference: the definition is legal, so outside the EU AI Act use it with that context named.',
      authority: 'standard',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['eu-ai-act-2024', 'Defines AI literacy; the original duty on providers and deployers; the notions it covers; Chapter I applies from 2 February 2025', 'Art. 3(56); Art. 4; recital 20; Art. 113', 'defines'],
        ['eu-ai-omnibus-2026', 'Replaces Article 4: measures to support AI literacy, no specific level guaranteed, support by the Commission, Member States, and the Board; reasons for the change; Article 3 amendments limited to points (14) to (14b)', 'Art. 1(4) and (5); recital 8'],
      ],
    },
    {
      id: 'data-monetisation',
      title: 'data monetisation',
      type: 'practice',
      aliases: [{ term: 'data monetization', type: 'variant' }],
      definition: 'An activity in which an organisation turns data into measurable economic benefit, either directly by selling or exchanging the data or indirectly by using them to improve its products, services, or operations.',
      scopeNote:
        'Covers earning or saving from data, by any route. The platforms on which data are traded are IP; the terms on which data are provided to another party are GV.OA.',
      explanation:
        'Faroukhi and colleagues describe data monetisation as using an organisation’s data to generate profit, whether by selling the data directly for cash or by relying on them to create value indirectly, and note that the concept is not as new as it looks. Its aim is measurable economic benefit from raw data and the results of analysing them: explicit monetisation sells or shares data, implicit monetisation improves the organisation’s own data-based products. Ofulue and Benyoucef define it as the commercialisation of data and information assets, and stress that it goes beyond selling data: it includes products built on data, financial returns and other tangible benefits such as supplier-funded advertising and discounts, and avoided operating costs. They separate internal monetisation, where a company extracts value from data it does not share, from external monetisation, where it shares data with suppliers, customers, or others, and list models such as data wrapping, bartering, and selling.',
      use: 'Use it in a data strategy to decide how data will pay for themselves. Start with internal uses, then consider wrapping data into existing products, and sell data only where the organisation holds the rights, the quality is evidenced, and privacy and security risks are managed.',
      example:
        'A logistics firm uses its delivery-time data to cut fuel costs on its own routes, adds a delay forecast to its customer portal, and sells aggregated, anonymised traffic statistics to a city transport planner.',
      watchOut:
        'Fact: Ofulue and Benyoucef warn that the word monetisation may mislead, since the practice goes beyond selling data. Fact: they state that data monetisation cannot be discussed without security and privacy, and that a lack of trust and security is a major obstacle to sharing data. Fact: Faroukhi and colleagues found little academic research on monetisation in a big data context. Fact: both reviews build on work by Wixom and colleagues at MIT, which was not read for this entry. Inference: selling data about people carries legal exposure under personal-data law that internal use may not. Opinion: count avoided costs as well as revenue, or internal monetisation will look worthless.',
      authority: 'established',
      roles: [
        { role: 'data-product-manager', level: 'core' },
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['faroukhi-2020', 'Data monetisation as using an organisation’s data to generate profit, directly by selling or indirectly; explicit and implicit monetisation; little academic research; strategy for data to be monetised', 'Abstract; Introduction (p. 3); Towards Big Data monetization (pp. 15 to 18); Conclusion', 'defines'],
        ['ofulue-benyoucef-2022', 'Defines data monetisation as the commercialisation of data and information assets; goes beyond selling; internal and external monetisation; models; security and privacy as obstacles', 'Introduction; Conceptual background; Data monetization strategy; Data monetization challenges: Security and privacy', 'defines'],
      ],
    },
    // GV.SM Strategy
    {
      id: 'data-management',
      title: 'data management',
      type: 'practice',
      aliases: [],
      definition:
        'An organizational discipline that develops, carries out, and supervises the plans, policies, programs, and practices that deliver, control, protect, and enhance the value of data and information assets throughout their lifecycles.',
      scopeNote:
        'Covers the discipline as a whole. Deciding who holds authority over data, and monitoring how it is used, is data governance (GV.DR). The function of a database management system that stores and retrieves data is a different, narrower sense.',
      explanation:
        'DAMA International, using the wording of the DAMA-DMBOK, defines data management as the development, execution, and supervision of plans, policies, programs, and practices that deliver, control, protect, and enhance the value of data and information assets throughout their lifecycles. DAMA adds that it encompasses a range of disciplines and processes that together let organizations derive insight, make informed decisions, and stay compliant with regulation. In the governance model of ISO/IEC 38505-1, governance decides and monitors; management carries the decisions out.',
      use: 'Use the term to scope a program or an organization unit: name which of its disciplines are in place, who runs each, and how they connect. Keep it apart from governance, so that the people who decide about data and the people who carry out the decisions know their parts.',
      example:
        'A retailer sets up a data management office. It runs the data catalog, the quality monitoring, the master data process, and the retention schedule, and reports each quarter to the data governance council, which sets the priorities.',
      watchOut:
        'Fact: ISO/IEC 38505-1, as summarized in data governance, treats governance as distinct from management. Inference: the term is also used narrowly, in database texts, for the storage and retrieval functions of a database system. Inference: when people disagree about what a data management program covers, they often hold different senses.',
      authority: 'emerging',
      roles: [],
      foundation: true,
      lifecycle: ['plan'],
      reviewed: '2026-12-10',
      history: 'published on maintainer ruling F-516 (2026-12-12); open: source unread: ieee-sevocab. DMBOK2 defines it (p. 17); a second independent defining source (IEEE SEVOCAB timed out on 2026-12-10) is still to be read.',
      sources: [
        ['dama-dmbok2-2017', 'Data management as the development, execution, and supervision of plans, policies, programs, and practices that deliver, control, protect, and enhance the value of data and information assets throughout their lifecycles', 'ch. 1 §1, p. 17', 'defines'],
        ['dama-what-is-data-management', 'The same definition, restated on DAMA\'s website', 'What is Data Management?, page body', 'after:dama-dmbok2-2017'],
      ],
    },
    // GV.DR Decision rights
    {
      id: 'policy-as-code',
      title: 'policy as code',
      type: 'practice',
      aliases: [{ term: 'PaC', type: 'abbreviation' }],
      definition:
        'A set of runtime policies that systems must enforce, expressed as declarative, machine-readable code that is kept under version control and evaluated automatically when the systems run.',
      scopeNote:
        'Covers technical policies that a machine can evaluate, such as access, deployment, and data handling rules. Defining the infrastructure itself in code is infrastructure as code (IP.DO). The statement of intent by top management is policy (organizational).',
      explanation:
        'NIST SP 800-204C lists policy as code among the code types of a cloud-native application: runtime policies, such as zero trust policies, expressed as declarative code, each with its own CI/CD pipeline. The CNCF Cloud Native Glossary defines it as the practice of storing the definition of policies as one or more files in machine-readable and processable form, and notes that the code can then be managed with a version control system. A policy engine evaluates each request or change against the rules and allows, denies, or reports it. Because the rules are code, they can be reviewed, tested, and rolled back like any other change.',
      use: 'Use it where a written rule must be enforced the same way in many places: who may read a table, which data may leave a region, or which deployments need approval. Write each rule once, test it against examples, and run it in the pipeline and at run time.',
      example:
        'A data platform team writes a rule that tables tagged as personal data may be queried only from the analytics project in the home region. The rule is reviewed in a pull request, tested against sample requests, and then enforced by the policy engine on every query.',
      watchOut:
        'Fact: NIST names the policies themselves; CNCF names the practice of storing them as code (S2). Inference: only rules precise enough for a machine can be coded; judgments such as whether a use is fair stay with people. Opinion: a coded rule that nobody outside engineering can read loses the link to the policy it serves, so keep that link visible.',
      authority: 'standard',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'use'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-sp-800-204c-2022', 'Policy as code as runtime policies expressed as declarative code, with its own CI/CD pipeline', 'Executive Summary, item 4', 'defines'],
        ['cncf-glossary-policy-as-code', 'Policy as code as the practice of storing policies as machine-readable files; version control', 'Policy as Code (PaC)', 'defines'],
      ],
    },
    {
      id: 'data-standard',
      title: 'data standard',
      type: 'practice',
      aliases: [],
      definition:
        'A documented agreement on how data are represented, formatted, defined, structured, exchanged, and used, so that the parties who adopt it can share and process data consistently.',
      scopeNote:
        'Covers agreed rules for data, inside an organization or across a community. Converting existing values into one format is data standardization (DQ.CR). A published standard cited as a source is not an entry.',
      explanation:
        'The US Environmental Protection Agency defines data standards as documented agreements on representation, format, definition, structuring, tagging, transmission, manipulation, use, and management of data, and presents them as a means of efficient sharing between agencies and partners. The NIH NCATS rare disease registry glossary defines a data standard as an agreed set of rules that allow information to be shared and processed in a uniform and consistent manner, including representations, formats, and definitions. Data standards range from a company’s naming conventions and code lists to industry exchange formats.',
      use: 'Write a data standard when several teams or partners create or exchange the same kind of data: state the definitions, formats, and permitted values, name who maintains it, and check new data against it. Adopt an existing external standard before writing your own.',
      example:
        'A group of hospitals agrees that dates of birth are exchanged as ISO 8601 dates, that sex is coded from one shared code list, and that each patient carries the national health number. Each hospital maps its own systems to the standard, so the registry can merge their files without manual fixes.',
      watchOut:
        'Fact: the EPA wording covers the use and management of data as well as format; the NCATS wording focuses on rules for sharing and processing. Inference: a data standard that is written but never checked drifts away from the data; pair it with validation. Opinion: too many local standards for the same data defeat the purpose.',
      authority: 'emerging',
      roles: [
        { role: 'data-steward', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-governance-lead', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-12-10',
      sources: [
        ['epa-data-standards-2021', 'Data standards as documented agreements on representation, format, definition, structuring, tagging, transmission, use, and management of data', 'What are data standards?', 'defines'],
        ['ncats-rdr-glossary-data-standard', 'Data standard as an agreed set of rules for sharing and processing information uniformly, including representations, formats, and definitions', 'glossary entry, data standard', 'defines'],
      ],
    },
    // GV.OA Ownership
    {
      id: 'data-product',
      title: 'data product',
      type: 'design',
      aliases: [],
      definition:
        'A managed data artifact, owned by a team and packaged with the code, metadata, and infrastructure that serve it, that meets recurring information needs of its consumers in a consumable form.',
      scopeNote:
        'Covers the packaged, owned unit of data. A product that uses data, such as an application, is not a data product in this sense. The organization-wide approach built on data products is data mesh.',
      explanation:
        'Dehghani defines a data product as the node on the mesh that encapsulates three structural components required for its function, providing access to a domain’s analytical data as a product: code for its pipelines, APIs, and policies; the data and its metadata; and the infrastructure that builds, deploys, and runs it. Blohm and colleagues, following Hasan and Legner, define it as a managed artifact that satisfies recurring information needs and creates value by transforming and packaging relevant data elements into consumable form. A data product has a named owner, documented terms of use, and quality and service commitments, so consumers can rely on it without asking its producers.',
      use: 'Treat a widely used data set as a data product when many teams depend on it: give it an owner, a documented interface, quality checks, and a support route. Measure it by how well it serves its consumers, not by how much data it holds.',
      example:
        'The payments team publishes a daily settled transactions product. It has an owner, a schema and data contract, freshness and completeness checks, a catalog entry, and an access request process. Finance and fraud teams build on it instead of copying raw payment tables.',
      watchOut:
        'Fact: Dehghani defines it within data mesh as a node of the mesh; Blohm and colleagues define it independently of mesh, as a managed artifact (S2). Inference: renaming tables as products without owners, interfaces, or commitments changes nothing. Opinion: the term is used loosely in marketing; ask what is managed and who answers for it.',
      authority: 'emerging',
      roles: [
        { role: 'data-product-manager', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['dehghani-2020', 'Data product as the node on the mesh encapsulating code, data and metadata, and infrastructure', 'Logical architecture: data product the architectural quantum', 'defines'],
        ['blohm-2024', 'Data product as a managed artifact satisfying recurring information needs by packaging data into consumable form (after Hasan and Legner 2023)', '§2, Table 1 Definitions', 'after:hasan-legner-2023'],
      ],
    },
    // GV.ET Ethics
    {
      id: 'explainability',
      title: 'explainability',
      type: 'concept',
      aliases: [],
      definition:
        'A characteristic of a trustworthy AI system that it can give a representation of the mechanisms behind its operation, at a level of detail its audience can understand.',
      explanation:
        'The NIST AI Risk Management Framework defines explainability as a representation of the mechanisms underlying AI systems’ operation, and interpretability as the meaning of their output in the context of their designed purpose. It separates three characteristics: transparency answers what happened, explainability answers how a decision was made, and interpretability answers why. Barredo Arrieta and colleagues define explainability, for a given audience, as the details and reasons a model gives to make its functioning clear or easy to understand. Both stress that an explanation must suit the person receiving it.',
      use: 'Decide who needs explanations of an AI system and why: an engineer debugging it, a reviewer auditing it, or a person affected by a decision. Choose models and explanation methods that serve that audience, and test that the explanations are understood and faithful to the model.',
      example:
        'A lender’s credit model gives each declined applicant the three factors that weighed most against them, such as a high ratio of debt to income. Its validation team uses a fuller explanation of the model’s structure to check it before release.',
      watchOut:
        'Fact: NIST frames explainability as a representation of the system’s mechanisms; Barredo Arrieta and colleagues frame it as what the model gives a particular audience (S2). Fact: NIST notes that explainable systems are easier to debug, monitor, document, and audit. Inference: a plausible explanation produced after the fact may not reflect how the model actually decided.',
      authority: 'standard',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-ai-100-1-2023', 'Explainability as a representation of the mechanisms underlying AI systems’ operation; distinct from transparency and interpretability', '§3.5 Explainable and Interpretable', 'defines'],
        ['arrieta-2019', 'Explainability as the details and reasons a model gives, for an audience, to make its functioning clear', '§2.2 What?', 'defines'],
      ],
    },
    {
      id: 'human-oversight',
      title: 'human oversight',
      type: 'practice',
      aliases: [],
      definition:
        'An arrangement in which at least one person supervises an automated system and has the capacity and authority to monitor, interpret, and intervene in its operation or effects.',
      explanation:
        'Sterz and colleagues define human oversight as the supervision of a system by at least one natural person, typically with the authority to influence its operations or effects, for example by intervening during execution, reversing faulty decisions, or adjusting parameters. Xie and Cullen define it as the capacity to monitor, interpret, and intervene when required in the operation of complex systems, and note the usual configurations: human in the loop, on the loop, and in command. Laws such as the EU AI Act require it for high-risk AI systems. Its value depends on whether the overseer can notice failures and has the time and authority to act.',
      use: 'For an automated decision system, name who oversees it, what they can see, and what they may change or stop. Give them the information, training, time, and authority to act, and test whether they catch failures in practice.',
      example:
        'A benefits agency uses a model to flag claims for fraud review. A caseworker reviews every flagged claim before any payment is stopped, sees why the claim was flagged, and can overrule the flag. A monthly sample checks how often caseworkers overrule it.',
      watchOut:
        'Fact: Sterz and colleagues frame it as supervision, an activity; Xie and Cullen frame it as a capacity (S2). Fact: Sterz and colleagues discuss automation bias, the tendency to over-rely on automated outputs, as an obstacle to effective oversight. Opinion: oversight that only signs off on outputs gives an appearance of control without its substance.',
      authority: 'emerging',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['sterz-2024', 'Human oversight as supervision of a system by at least one natural person with authority to influence its operations or effects', '§3 What is effective human oversight?', 'defines'],
        ['xie-cullen-2025', 'Human oversight as the capacity to monitor, interpret, and intervene in the operation of complex systems; loop configurations', '§2 Redefining Human Oversight', 'defines'],
      ],
    },
    {
      id: 'disparate-impact',
      title: 'disparate impact',
      type: 'concept',
      aliases: [
        { term: 'adverse impact', type: 'synonym' },
        { term: 'disparate-impact discrimination', type: 'synonym' },
      ],
      definition:
        'A form of discrimination, in US law, in which a policy or practice that appears neutral causes a disproportionate and unjustified harm to a protected group, whatever the intent behind it.',
      explanation:
        'The Congressional Research Service describes two theories of discrimination: disparate treatment, which involves intentional harm based on a proscribed motive, and disparate impact, which occurs when a seemingly neutral policy or action causes a disproportionate and unjustified negative harm to a group, regardless of intent. The Legal Information Institute’s Wex defines disparate impact, also called adverse impact, as commonly referring to unintentional discriminatory practice, and a disparate impact rule as one that seems neutral but has a negative impact on a protected class. For data and AI, it matters because a model can produce it without using any protected attribute, through features correlated with them.',
      use: 'When a model or rule decides about people in areas such as hiring, lending, or housing, compare its outcomes across protected groups. If one group fares markedly worse, find the cause, ask whether it is justified by a legitimate need, and look for a less harmful alternative.',
      example:
        'A hiring screen ranks applicants by distance from the office. The rule names no protected group, but in a segregated city it rejects applicants of one ethnic group far more often. The employer cannot show the rule is needed for the job and drops it.',
      watchOut:
        'Fact: Wex describes it as unintentional; the CRS says it applies regardless of intent (S2). Fact: it is a US legal doctrine; EU law addresses a similar idea as indirect discrimination, with its own tests. Inference: a statistical gap alone does not establish the legal claim, which also weighs justification and alternatives.',
      authority: 'emerging',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-governance-lead', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['crs-if13057-2026', 'Disparate-impact discrimination as a seemingly neutral policy causing disproportionate, unjustified harm regardless of intent; contrast with disparate treatment', 'opening paragraphs', 'defines'],
        ['lii-wex-disparate-impact', 'Disparate impact, also adverse impact, as unintentional discriminatory practice; a neutral-seeming rule harming a protected class', 'Wex entry, disparate impact', 'defines'],
      ],
    },
    // GV.RC Risk and compliance
    {
      id: 'risk-assessment',
      title: 'risk assessment',
      type: 'technique',
      aliases: [],
      definition:
        'A process that identifies risks, analyzes their likelihood and impact, and evaluates them against criteria, so that they can be prioritized for treatment.',
      scopeNote:
        'Covers the general process. Assessing the impacts of an AI system on people and society is AI system impact assessment; assessing how a system handles personal data is privacy impact assessment (SP.PR).',
      explanation:
        'NIST SP 800-30 Rev. 1, following NIST SP 800-39, defines risk assessment as the process of identifying, estimating, and prioritizing risks to organizational operations, assets, individuals, other organizations, and the Nation, and says it needs careful analysis of threat and vulnerability information. NIST SP 800-160 Vol. 1 Rev. 1, taking ISO Guide 73, defines it as the overall process of risk identification, risk analysis, and risk evaluation. Its output, a ranked list of risks with their likelihood and impact, is the input to choosing controls.',
      use: 'Assess risk before choosing controls for a data platform, a new use of data, or a supplier. State the scope and criteria, list threats and vulnerabilities, rate likelihood and impact, and record the ranking and the reasoning so it can be repeated.',
      example:
        'Before moving its customer data to a cloud warehouse, a company lists risks such as misconfigured access, provider outage, and loss of keys. It rates each for likelihood and impact, ranks misconfigured access highest, and requires automated configuration checks before the move.',
      watchOut:
        'Fact: NIST frames it as identifying, estimating, and prioritizing; ISO Guide 73 as identification, analysis, and evaluation (S2). Inference: ratings of likelihood are often guesses; recording the evidence behind each rating makes the result open to challenge. Opinion: a risk register that is never revisited is a record of past worries, not an assessment.',
      authority: 'standard',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-sp-800-30r1-2012', 'Risk assessment as identifying, estimating, and prioritizing risks [NIST SP 800-39]; needs threat and vulnerability analysis', 'App. B Glossary, Risk Assessment; §1', 'after:nist-sp-800-39-2011'],
        ['nist-sp-800-160v1r1-2022', 'Risk assessment as the overall process of risk identification, analysis, and evaluation [ISO Guide 73]', 'Glossary, risk assessment', 'after:iso-guide-73-2009'],
      ],
    },
    {
      id: 'supply-chain-risk',
      title: 'supply chain risk',
      type: 'concept',
      aliases: [],
      definition:
        'A risk of harm or compromise to an organization that arises from its suppliers, their own supply chains, and the products and services they provide.',
      explanation:
        'NIST SP 800-53 Rev. 5 defines supply chain risk as the potential for harm or compromise that arises as a result of security risks from suppliers, their supply chains, and their products or services, including exposures, threats, and vulnerabilities associated with them. US law (10 U.S.C. 3252) defines it, for covered defense systems, as the risk that an adversary may sabotage, maliciously introduce unwanted function, or otherwise subvert the design, integrity, manufacturing, production, distribution, installation, operation, or maintenance of a system. In data work, suppliers include cloud platforms, software libraries, data providers, and pre-trained models.',
      use: 'List the suppliers each data system depends on, including open-source packages and external data sets. Assess what each could compromise, require security terms in contracts, and monitor suppliers for incidents and changes of ownership.',
      example:
        'A data team’s pipeline imports a popular open-source library. A compromised release adds code that copies credentials. Because the team pins versions and scans dependencies, the new release is blocked before it reaches production.',
      watchOut:
        'Fact: the NIST definition covers any security risk from suppliers; the US statute is narrower: adversarial action against covered defense systems (S2). Inference: the supply chain extends beyond direct suppliers to their suppliers, which are often unknown. Inference: data sets and models bought or downloaded are supplies too, and can carry poisoned or mislabeled data.',
      authority: 'standard',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['acquire'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-sp-800-53r5-2020', 'Supply chain risk as the potential for harm or compromise from suppliers, their supply chains, and their products or services', 'App. A Glossary, supply chain risk', 'defines'],
        ['usc-10-3252', 'Supply chain risk as the risk that an adversary may sabotage or subvert a covered system', '§3252(d)(4)', 'defines'],
      ],
    },
    {
      id: 'compliance-audit',
      title: 'compliance audit',
      type: 'practice',
      aliases: [{ term: 'compliance auditing', type: 'synonym' }],
      definition:
        'An independent assessment of whether an organization’s activities, information, or systems comply with the laws, regulations, policies, or other authorities that apply to them, taken as criteria.',
      explanation:
        'ISSAI 400 (INTOSAI) defines compliance auditing as the independent assessment of whether a given subject matter is in compliance with applicable authorities identified as criteria, carried out by assessing whether activities, financial transactions, and information comply in all material respects. NIST SP 800-57 Part 2 Rev. 1 defines a compliance audit as a comprehensive review of an organization’s adherence to governing documents, with the example of checking whether a certification practice statement satisfies a certificate policy. The auditor gathers evidence, compares it with the criteria, and reports findings that the organization must address.',
      use: 'Prepare for a compliance audit by mapping each obligation to the controls that meet it and the evidence that shows it, such as access reviews, retention logs, and training records. Use internal audits to find gaps before an external auditor does.',
      example:
        'An auditor checks a bank’s compliance with its data retention policy. She samples closed accounts, checks that their records were deleted on schedule, and finds that one archive was missed. The bank adds the archive to its disposal process.',
      watchOut:
        'Fact: ISSAI 400 stresses independence and criteria; the NIST definition speaks of adherence to governing documents (S2). Fact: ISSAI 400 is written for public-sector audit institutions. Inference: passing a compliance audit shows conformance with the criteria tested, not that data are safe or well managed.',
      authority: 'standard',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'information-records-manager', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-sp-800-57p2r1-2019', 'Compliance audit as a comprehensive review of an organization’s adherence to governing documents', '§1.5.1 Glossary, Compliance audit', 'defines'],
        ['intosai-issai-400-2019', 'Compliance auditing as the independent assessment of a subject matter against applicable authorities as criteria', 'para. 12, Objective of compliance auditing', 'defines'],
      ],
    },
    // GV.RR Records
    {
      id: 'appraisal-records',
      title: 'appraisal (records)',
      type: 'technique',
      aliases: [{ term: 'archival appraisal', type: 'synonym' }],
      definition:
        'A process that assesses the value of records to decide whether they should be kept, for how long, and under what conditions, including whether they merit permanent preservation in an archive.',
      explanation:
        'The SAA Dictionary of Archives Terminology defines appraisal as the process of identifying materials offered to an archives that have sufficient value to be accessioned, and explains that in an archival context it determines whether records have permanent value. It may be done at the level of collection, creator, series, file, or item, and weighs factors such as provenance, content, authenticity, reliability, and condition. The InterPARES 2 glossary defines it as the process of assessing the value of records for the purpose of determining the length and conditions of their preservation. Appraisal decisions are recorded in retention schedules.',
      use: 'Appraise a records series before setting its retention: ask what business, legal, and historical value it has, for whom, and for how long. Record the reasons, so the decision can be reviewed when the records or the law change.',
      example:
        'A university archivist appraises the records of its admissions office. Individual application files are kept for six years and then destroyed; annual admissions statistics and policy papers are marked for permanent transfer to the archive.',
      watchOut:
        'Fact: the SAA sense centers on accessioning into an archive; the InterPARES sense covers setting retention for all records (S2). Fact: appraisal in finance or human resources means something else. Inference: records not appraised tend to be kept by default, which raises storage, legal, and privacy exposure.',
      authority: 'emerging',
      roles: [
        { role: 'information-records-manager', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['retire'],
      reviewed: '2026-12-10',
      sources: [
        ['saa-dictionary', 'Appraisal as identifying materials with sufficient value to be accessioned; determining permanent value; levels and factors', 'entry: appraisal, sense 1', 'defines'],
        ['interpares2-terminology', 'Appraisal as assessing the value of records to determine the length and conditions of their preservation', 'Terminology Database, appraisal n.', 'defines'],
      ],
    },
    {
      id: 'electronic-discovery',
      title: 'electronic discovery',
      type: 'practice',
      aliases: [
        { term: 'e-discovery', type: 'synonym' },
        { term: 'eDiscovery', type: 'variant' },
      ],
      definition:
        'A legal process that identifies, preserves, collects, reviews, and produces electronically stored information relevant to pending or anticipated litigation, investigations, or government inquiries.',
      explanation:
        'The Sedona Conference defines eDiscovery as the process of identifying, preserving, collecting, preparing, analyzing, reviewing, and producing electronically stored information (ESI) relevant to pending or anticipated litigation or investigation, or requested in government inquiries, after applying any privileges or protections. DAMA-DMBOK2 defines it as the process of finding electronic records that might serve as evidence in a legal action, and notes that an organization’s ability to respond depends on how well it has managed email, chats, documents, application data, and metadata. Once litigation is reasonably anticipated, relevant data must be preserved, which suspends their normal disposal.',
      use: 'Prepare before a request arrives: know where each kind of data lives, who owns it, and how to place it on hold. When litigation is anticipated, suspend disposal for the relevant data, collect them with their metadata, and keep a record of every step.',
      example:
        'A company receives notice of a contract dispute. Its legal team places a hold on the email, chat, and project files of six employees, collects them with their metadata, and filters them by date and keyword before lawyers review what to produce.',
      watchOut:
        'Fact: Sedona lists the whole process up to production; DMBOK2 defines it as finding records that might serve as evidence (S2). Inference: data kept beyond their retention period remain discoverable, so good disposal reduces discovery cost and risk. Fact: DMBOK2 notes that the volume of electronically stored information has grown very fast.',
      authority: 'standard',
      roles: [
        { role: 'information-records-manager', level: 'core' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['retire'],
      reviewed: '2026-12-10',
      sources: [
        ['dama-dmbok2-2017', 'E-discovery as the process of finding electronic records that might serve as evidence in a legal action', 'ch. 9, §1.1 Business Drivers, p. 305', 'defines'],
        ['sedona-ig-2019', 'eDiscovery as identifying, preserving, collecting, preparing, analyzing, reviewing, and producing ESI for litigation or inquiries', '§I, footnote 4', 'defines'],
      ],
    },
    {
      id: 'media-sanitization',
      title: 'media sanitization',
      type: 'technique',
      aliases: [
        { term: 'media sanitisation', type: 'synonym' },
        { term: 'storage media sanitization', type: 'synonym' },
      ],
      definition:
        'A process that treats storage media so that recovering the data they held becomes infeasible for a given level of effort, by clearing, purging, or destroying them.',
      scopeNote:
        'Covers sanitizing storage media before reuse, release, or disposal. Making data unrecoverable by destroying the keys that encrypt them is cryptographic erase (SP.CR), one way to sanitize. Deciding when records are destroyed is disposition.',
      explanation:
        'NIST SP 800-88 Rev. 2 says sanitization refers to a process that renders access to target data on the media infeasible for a given level of effort, and its glossary defines media sanitization as the actions taken to render data written on media unrecoverable by both logical and state-of-the-art laboratory techniques. It distinguishes three methods: clear, which overwrites user-addressable storage against simple recovery; purge, which defeats laboratory recovery; and destroy, which also makes the media unusable. The UK NCSC defines sanitisation as treating data held on storage media to reduce the likelihood of retrieval and reconstruction, and notes that pressing delete is not enough.',
      use: 'Sanitize every storage device before it is reused, returned, sold, or disposed of, choosing the method by the sensitivity of the data and where the device is going. Verify the result and keep a certificate of sanitization.',
      example:
        'A company retires a rack of database servers. Drives that held only public data are cleared and resold; drives that held customer data are purged with the drive’s own sanitize command, verified, and then shredded, and a certificate is filed for each.',
      watchOut:
        'Fact: NIST SP 800-88 Rev. 2 itself gives two wordings: infeasible for a given level of effort, and unrecoverable by laboratory techniques (S2). Fact: the NCSC notes that devices of all kinds, even printers, can hold data. Inference: data held by cloud providers cannot be sanitized by the customer directly, which is why encryption and cryptographic erase matter there.',
      authority: 'standard',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'information-records-manager', level: 'core' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['retire'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-sp-800-88r2-2025', 'Sanitization as rendering access to target data infeasible for a given level of effort; clear, purge, destroy', '§1 Introduction; Glossary, media sanitization, clear, purge, destroy', 'defines'],
        ['ncsc-sanitisation-2016', 'Sanitisation as treating data on storage media to reduce the likelihood of retrieval and reconstruction', 'What is sanitisation?', 'defines'],
      ],
    },
    // GV.SM Strategy
    {
      id: 'data-lifecycle',
      title: 'data lifecycle',
      type: 'concept',
      aliases: [
        { term: 'life cycle of data', type: 'synonym' },
        { term: 'data life cycle', type: 'variant' },
      ],
      definition:
        'A sequence of stages through which data pass in their use, from the first idea of collecting them to their discontinuation.',
      scopeNote:
        'Covers the stages of data in general, as a frame for planning how they are managed. The development life cycle of software, or of a machine learning model, is a different sequence, although the two meet when data are prepared for training.',
      explanation:
        'ISO/IEC 5259-1:2024 defines the data life cycle as the stages in the process of data usage from idea conception to its discontinuation, and builds a data life cycle model for analytics and machine learning on it. NIST SP 1500-1 (2015) defines it as the set of processes in an application that transform raw data into actionable knowledge, in four stages: collection, preparation, analysis, and action. Models differ in the names and number of stages, but each orders the same idea: data are planned, acquired, kept, prepared, used, and finally archived or destroyed. Thinking in stages lets an organization assign owners, controls, and costs to each stage rather than to data in general. This model’s own lifecycle facet uses six stages: plan, acquire, store, prepare, use, and retire.',
      use: 'Use a lifecycle model to plan the management of a data set or a whole data estate. For each stage, name who is responsible, which controls apply (quality checks, access rules, retention), and what happens next. Pick one model and use its stage names the same way in policies, catalogs, and plans.',
      example:
        'A hospital maps its patient-monitoring data to a lifecycle. Bedside devices collect readings, a pipeline cleans and stores them, clinicians and researchers use them, and when the retention period ends the records are archived and later destroyed. Each stage has an owner, quality checks, and access rules.',
      watchOut:
        'Fact: the two defining sources differ in scope (S2). ISO/IEC 5259-1 runs to discontinuation; NIST SP 1500-1 (2015) ends when knowledge is turned into action, and leaves out retention and disposal. Inference: a model that stops at analysis hides the cost and the legal duties of keeping and destroying data. Opinion: the stages are a planning aid, not a strict sequence; data loop back, for example when archived data are restored for a new analysis.',
      authority: 'standard',
      roles: [],
      foundation: true,
      lifecycle: ['plan'],
      reviewed: '2026-12-10',
      sources: [
        ['iso-iec-5259-1-2024', 'Data life cycle as the stages in the process of data usage from idea conception to its discontinuation', '3.1 data life cycle', 'defines'],
        ['nist-sp-1500-1-2015', 'Data life cycle as the set of processes that transform raw data into actionable knowledge; four stages from collection to action', '2.2 Data Science Definitions, p. 8; 3.4', 'defines'],
      ],
    },
    // GV.RR Records
    {
      id: 'archiving',
      title: 'archiving',
      type: 'technique',
      aliases: [{ term: 'data archiving', type: 'synonym' }],
      definition:
        'A process that moves data no longer needed for active use from immediately accessible storage to long-term storage with lower cost and slower retrieval, from which they can be restored when needed.',
      scopeNote:
        'Covers moving data into long-term storage. Copies kept so that operations can be restored after a loss are backups (AS.OP). Keeping archived information usable and authentic over decades is digital preservation.',
      explanation:
        'DAMA-DMBOK2 defines archiving as moving data off immediately accessible storage media onto media with lower retrieval performance, and lists it among the processes that every database shares. NIST SP 800-57 Part 1 gives the general sense: to place information into long-term storage. Archived data leave the production system, which keeps it smaller and faster, but stay retrievable: DMBOK notes that an archive can be restored to the originating system for short-term use. Archiving is usually triggered by age or inactivity, follows the retention schedule, and ends in disposition when the retention period runs out.',
      use: 'Archive data that must be kept but are rarely read, such as closed accounts, old transactions, or finished projects. Define the trigger, the target storage, the file format, how long the archive is kept, and how it is restored, and test restoration on a schedule.',
      example:
        'An online shop moves orders older than three years from its transactional database to compressed files in low-cost object storage. Customer service can ask for an order back within a day, and the files are deleted when the seven-year retention period ends.',
      watchOut:
        'Fact: DMBOK warns that archives that cannot be read with current technology are useless; it advises re-evaluating an archive when the production system’s technology or structure changes, and testing restoration regularly. Fact: the sources stress different things (S2): DMBOK the move to slower media, NIST the long-term keeping. Inference: archiving is often mistaken for backup; a backup copies data that stay in place, while archiving moves data out of the active system. Opinion: archiving without a retention period only moves the cost of keeping everything to cheaper storage.',
      authority: 'standard',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'information-records-manager', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['retire'],
      reviewed: '2026-12-10',
      sources: [
        ['dama-dmbok2-2017', 'Archiving as moving data off immediately accessible storage onto media with lower retrieval performance; restoration; unreadable archives', 'ch. 6, 1.3.10.1 Archiving, pp. 189-190', 'defines'],
        ['nist-sp-800-57p1r5-2020', 'Archive (verb) as placing information into long-term storage', '2.1 Glossary, Archive (sense 1)', 'defines'],
      ],
    },
    // GV.DR Decision rights
    {
      id: 'data-management-operating-model',
      title: 'data management operating model',
      type: 'concept',
      aliases: [{ term: 'data governance operating model', type: 'synonym' }],
      definition:
        'A framework that sets out the roles, responsibilities, and decision-making processes through which an organization’s people and functions collaborate to manage data.',
      scopeNote:
        'Covers how data management work and decisions are organized across the organization, such as centralized, decentralized, or federated. The authority being organized is data governance (GV.DR); the accountability of named people for particular data is data ownership and data stewardship (GV.OA).',
      explanation:
        'DAMA-DMBOK2 calls identifying the best-fit operating model a critical step in designing a data management organization, and defines the operating model as a framework articulating roles, responsibilities, and decision-making processes, which describes how people and functions will collaborate. A sound one creates accountability by making sure the right functions are represented, eases communication, and provides a process for resolving issues. It is the basis for the organizational structure but is not an organization chart: it describes the relationships between the pieces, not names in boxes. DMBOK2 compares five models. In a decentralized model, responsibilities are spread across lines of business and IT and decisions are made by committee, with no single owner. A network model formalizes those connections with a RACI matrix. A centralized model places everything in one data management organization under one leader. A hybrid model combines a central center of excellence with business-unit teams, and a federated model layers several hybrids by division or region.',
      use: 'Choose the operating model before naming people to roles. Start from how decisions are already made in the business, pick the model that the culture can sustain, and write down which decisions sit centrally and which sit in business units, with a RACI for the roles in between. Revisit the choice as the program matures.',
      example:
        'A bank with strong regional businesses sets up a federated model: a central data office sets policy, standards, and the shared glossary, while each region runs its own data quality and stewardship team under that policy, and a steering committee settles disputes between regions.',
      watchOut:
        'Fact: DMBOK2 notes that decentralized models are less formal and harder to sustain over time, and that defining data ownership in them is often difficult. Fact: it notes that a centralized model usually needs significant organizational change and risks moving data management away from core business processes. Fact: it notes that in a hybrid model the priorities of the central and business-unit teams can conflict. Inference: no model is best in general; the fit depends on the organization’s culture and maturity. Opinion: the operating model is often confused with an org chart; draw the decision flows first and the boxes last.',
      authority: 'standard',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'information-records-manager', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-12-12',
      sources: [
        ['dama-dmbok2-2017', 'The operating model as a framework articulating roles, responsibilities, and decision-making processes, describing how people and functions will collaborate; not an org chart; decentralized, network, centralized, hybrid, and federated models with their benefits and drawbacks', 'ch. 16, §3 Data Management Organizational Constructs, pp. 553-557', 'defines'],
      ],
    },
    {
      id: 'information-governance',
      title: 'information governance',
      type: 'practice',
      aliases: [{ term: 'IG', type: 'abbreviation' }],
      definition:
        'An organization-wide, interdisciplinary approach that meets the compliance requirements on an organization’s information and manages its information risks while making the most of the information’s value.',
      scopeNote:
        'Covers all recorded information, structured or not, and reconciles the disciplines that each govern part of it, such as records management, privacy and security, e-discovery, and data governance. Governing data assets as such, through decision rights over their definition, quality, and use, is data governance.',
      explanation:
        'The Sedona Conference defines information governance as an organization’s coordinated, inter-disciplinary approach to satisfying information compliance requirements and managing information risks while optimizing information value. The point is coordination. Records managers, privacy officers, security teams, litigation counsel, and data governance teams each built their own rules and vocabulary, and the same email or file can fall under all of them at once. Information governance sets one set of decisions over that information: what is kept, for how long, who may see it, and when it is destroyed. Sedona treats data governance, which focuses on the reliability and efficiency of data, as a subset of information governance.',
      use: 'Reach for it when several functions make conflicting rules about the same information, for example a retention schedule that requires deletion while a litigation team needs a hold, or a privacy rule that limits what an analytics team wants to keep. Set up a cross-functional body with executive sponsorship, agree one policy framework, and assign each information type an owner and a retention rule.',
      example:
        'An insurer finds that claims files sit in email, a document system, and a data warehouse, each with different retention and access rules. An information governance council of records, legal, privacy, security, and data leaders agrees one classification, one retention schedule, and one legal-hold process that apply in all three places.',
      watchOut:
        'Fact: Sedona notes that various definitions of the term have been advanced, and calls its own definition the one used in its commentary. Fact: Sedona places data governance inside information governance; other sources treat the two as overlapping peers. Inference: the term is often used as a new name for records management, which loses its point of reconciling several disciplines. Opinion: an information governance program without authority to settle conflicts between functions adds a committee and changes nothing.',
      authority: 'emerging',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'information-records-manager', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-12-11',
      history: 'published on maintainer ruling F-516 (2026-12-12); open: source unread: second independent definer (ISO 24143:2022 preview blocked; Kooper et al. 2011 full text not open)',
      sources: [
        ['sedona-ig-2019', 'Information governance as an organization’s coordinated, inter-disciplinary approach to compliance, information risk, and information value; data governance as a subset', 'I. Introduction, p. 104; fn. 10, p. 109', 'defines'],
      ],
    },
    // GV.ET Ethics
    {
      id: 'data-ethics',
      title: 'data ethics',
      type: 'concept',
      aliases: [{ term: 'data handling ethics', type: 'synonym' }],
      definition:
        'A branch of applied ethics concerned with whether the ways data are procured, stored, managed, analyzed, applied, and disposed of accord with ethical principles, including responsibility to the community.',
      scopeNote:
        'Covers the ethics of handling data in general. The properties that make an AI system trustworthy, such as fairness and transparency, are their own entries in GV.ET; what the law requires is GV.RC or SP.PR.',
      explanation:
        'DAMA-DMBOK2 defines data handling ethics as being concerned with how to procure, store, manage, interpret, analyze or apply, and dispose of data in ways aligned with ethical principles, including community responsibility. It asks a question the law often does not settle: whether a use of data is right, not only whether it is permitted. DMBOK grounds it in principles drawn from research ethics, such as respect for persons, beneficence, and justice, and in the risks of unethical practice, such as misleading visualizations, unclear definitions or invalid comparisons, and bias. An organization acts on it through a stated set of principles, review of new uses of data, and training.',
      use: 'Use it when a proposed use of data is legal but may still harm people or trust, such as combining data sets in a way their subjects did not expect, or targeting vulnerable groups. Ask who benefits, who could be harmed, whether the people in the data would find the use reasonable, and record the decision.',
      example:
        'A retailer could infer pregnancy from purchase patterns and send baby-product offers. The data were collected lawfully, but an ethics review decides the inference is too sensitive to act on without the customer opting in.',
      watchOut:
        'Fact: DMBOK names the field data handling ethics; data ethics is the more common label for the same concern. Inference: ethics is often reduced to legal compliance, but a use can be lawful and still unfair or harmful. Opinion: principles that are never applied to a real decision give cover rather than guidance.',
      authority: 'standard',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'use'],
      reviewed: '2026-12-11',
      history: 'published on maintainer ruling F-516 (2026-12-12); open: source unread: second independent definer (Floridi and Taddeo 2016 blocked at publisher, PMC, and PhilArchive)',
      sources: [
        ['dama-dmbok2-2017', 'Data handling ethics: how to procure, store, manage, interpret, analyze or apply, and dispose of data in line with ethical principles, including community responsibility', 'ch. 2, Data Handling Ethics, context diagram, p. 49; §3.1 Ethical Principles for Data; §3.4 risks of unethical practice', 'defines'],
      ],
    },
    // GV.RC Risk and compliance
    {
      id: 'data-sovereignty',
      title: 'data sovereignty',
      type: 'concept',
      aliases: [],
      definition:
        'A form of control that an individual, an organization, or a state holds over how data under its authority are accessed, used, stored, and shared.',
      scopeNote:
        'Covers who holds control over data, including a state’s claim that its law applies to data within its jurisdiction. Where data are physically stored is data residency, one means by which that control is exercised. Who inside an organization answers for particular data is data ownership (GV.OA).',
      explanation:
        'Ryan, Gürtler, and Bogucki (2024), after reviewing 64 articles on data spaces, characterize data sovereignty as a specific control over how one’s data are shared, stored, accessed, and used, held by an individual, an organization, or a state. The term has two common uses. In law and cloud contracts it is jurisdictional: data are subject to the laws of the country where they are collected or held, so moving them abroad can change which courts and authorities can reach them. In data spaces it means self-determination: a data holder decides, and can technically enforce, the terms on which others use its data. Both concern who controls data, and they collide when an individual, a company, and a state each claim it.',
      use: 'Consider it when choosing where to store or process data, especially in a cloud region or with a foreign provider, and when joining a data-sharing arrangement. Map which jurisdictions can reach the data, what access rights foreign authorities have, and which usage terms you can enforce after the data leave your systems.',
      example:
        'A European hospital group chooses a cloud provider. It requires that patient data stay in data centers inside the EU, that the provider cannot be compelled by a foreign law to disclose them without notice, and that encryption keys stay under the hospital’s control.',
      watchOut:
        'Fact: Ryan et al. report that data sovereignty is a popular political concept that rarely appears in legislation and lacks a legal definition. Fact: the data space literature defines it in many different ways. Inference: keeping data in one country does not by itself secure control, since a provider subject to another state’s law may still be compelled to disclose them. Opinion: state the agent and the kind of control whenever the term is used.',
      authority: 'established',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'store'],
      reviewed: '2026-12-11',
      history: 'published on maintainer ruling F-516 (2026-12-12); open: source unread: second independent definer (Hummel et al. 2021 and the CACM data space article blocked at publisher)',
      sources: [
        ['ryan-gurtler-bogucki-2024', 'Data sovereignty as a specific control over how one’s data is shared, stored, accessed, and used, by an individual, organization, or state; lacks a legal definition', 'Introduction, p. 3', 'defines'],
        ['ruparelia-2023', 'Jurisdiction over cloud data stored in one country and used in others; questions of data sovereignty and ownership', 'ch. 8, Data Jurisdiction and Sovereignty, pp. 152-154'],
      ],
    },
  ],
  relations: [
    ['data-management-operating-model', 'part_of', 'data-governance', 'The operating model is how the governance program organizes its roles and decisions across the organization.'],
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
    ['data-mesh', 'requires', 'data-governance', 'Federated computational governance is one of the four principles of data mesh, so it cannot be applied without decisions about who governs data and how.'],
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
    ['retention-schedule', 'implements', 'data-minimisation', 'For personal data, the retention periods in a schedule realise the principle of keeping data no longer than necessary, alongside business and legal retention needs.'],
    ['record-records-management', 'requires', 'metadata', 'ISO 15489-1 says records consist of content and metadata and rely on metadata to serve as evidence, so the concept of metadata comes first.'],
    ['digital-preservation', 'related_to', 'disposition', 'Transfer to an archive is one outcome of disposition, after which long-term preservation begins.'],
    // GV.SM
    ['maturity-model', 'related_to', 'data-strategy', 'Data maturity assessments are one way to measure whether a data strategy’s planned actions achieved their outcomes.'],
    ['data-literacy', 'related_to', 'data-strategy', 'People and culture, including data literacy, is one of the usual components of a data strategy.'],
    [
      'ai-literacy-ai-act',
      'confused_with',
      'data-literacy',
      'AI literacy in the EU AI Act is the competence to deploy AI systems in an informed way and know their risks; data literacy is the wider competence to find, interpret, and use data.',
    ],
    ['data-monetisation', 'related_to', 'data-strategy', 'How an organisation will draw economic value from its data is one of the choices its data strategy makes.'],
    ['data-strategy', 'requires', 'data-governance', 'The governing body directs the use of data through strategies and policies (ISO/IEC 38505-1), so a data strategy cannot be applied without the decision rights that data governance sets.'],
    // Cross-domain links (scripts/link-batch.ts)
    ['data-sharing-agreement', 'related_to', 'data-sharing', 'The agreement sets the terms; data sharing is the mechanics of providing the data (C-IP14).'],
    ['data-stewardship', 'related_to', 'data-quality', 'Stewards maintain the quality of data in their subject area.'],
    ['ai-system-impact-assessment', 'confused_with', 'privacy-impact-assessment', 'An AI system impact assessment covers effects of an AI system on individuals and societies; a privacy impact assessment covers the processing of personal data (C-GV6).'],
    ['disposition', 'related_to', 'cryptographic-erase', 'Destroying data by deleting its keys is one way to carry out destruction (C-GV11).'],
    ['digital-preservation', 'confused_with', 'backup', 'A backup keeps copies to restore operations; preservation keeps information understandable and authentic for a future community (C-GV24).'],
  // GV.SM
  ['data-management', 'confused_with', 'data-governance', 'Data governance decides who holds authority over data and monitors its use; data management carries out the plans and practices that deliver and protect the data.'],
  // GV.DR
  ['policy-as-code', 'implements', 'policy-organisational', 'Coding a policy as machine-checked rules is one way to carry out the direction a policy sets.'],
  ['data-standard', 'implements', 'policy-organisational', 'A data standard states the detailed rules that data must follow, which is how a data policy is put into effect.'],
  // GV.OA
  ['data-product', 'requires', 'data-ownership', 'A data product is defined by being owned and managed, so the concept of ownership comes first.'],
  ['data-product', 'related_to', 'data-mesh', 'Data mesh is built from data products, but data products also exist outside a mesh.'],
  ['data-product', 'related_to', 'data-contract', 'A data contract often states a data product’s structure, quality, and terms of use for its consumers.'],
  // GV.ET
  ['explainability', 'part_of', 'trustworthy-ai', 'Explainable and interpretable is one of the characteristics of trustworthy AI in the NIST AI RMF.'],
  ['explainability', 'confused_with', 'transparency-ai', 'NIST separates them: transparency answers what happened in a system; explainability answers how a decision was made.'],
  ['human-oversight', 'related_to', 'ai-governance', 'Assigning people to oversee AI systems, with the authority to intervene, is one of the decisions AI governance makes.'],
  ['disparate-impact', 'related_to', 'fairness-ai', 'Disparate impact is a legal test of one kind of unfair outcome that fairness work tries to prevent.'],
  ['disparate-impact', 'related_to', 'algorithmic-bias', 'Algorithmic bias is one route by which a neutral-looking automated rule produces a disparate impact.'],
  // GV.RC
  ['risk-assessment', 'related_to', 'ai-risk-management', 'AI risk management applies risk assessment to the risks of developing and using AI systems.'],
  ['risk-assessment', 'requires', 'control-risk', 'A risk assessment rates risks after considering the controls in place, and its result is used to choose controls.'],
  ['supply-chain-risk', 'related_to', 'risk-assessment', 'NIST SP 800-53 names supply chain risk assessment as the systematic examination of these risks.'],
  ['compliance-audit', 'requires', 'compliance-obligation', 'An audit tests compliance against authorities taken as criteria, so the obligations must be known first.'],
  // GV.RR
  ['appraisal-records', 'related_to', 'retention-schedule', 'Appraisal decides the value and retention of records; the retention schedule records those decisions.'],
  ['electronic-discovery', 'related_to', 'records-management', 'DMBOK2 notes that how well an organization can respond to discovery depends on how it has managed its records.'],
  ['media-sanitization', 'implements', 'disposition', 'Sanitizing media is a way of carrying out a disposition decision to destroy data.'],
    // Cross-domain links (scripts/link-batch.ts)
    ['data-standard', 'confused_with', 'data-standardisation', 'A data standard is the agreed rule for how data are represented; data standardization is the cleansing step that converts existing values to one format.'],
    ['data-product', 'confused_with', 'dataset', 'A dataset is a collection of data; a data product packages data with an owner, an interface, metadata, and service commitments.'],
    ['policy-as-code', 'related_to', 'infrastructure-as-code', 'Both put operational definitions into versioned, declarative code; NIST SP 800-204C lists them as sibling code types.'],
    ['human-oversight', 'related_to', 'ai-system', 'Oversight is exercised over an AI system by people with authority to intervene.'],
    ['risk-assessment', 'requires', 'threat', 'NIST SP 800-30 says assessing risk requires careful analysis of threat information.'],
    ['risk-assessment', 'requires', 'vulnerability', 'NIST SP 800-30 says assessing risk requires careful analysis of vulnerability information.'],
    ['compliance-audit', 'related_to', 'audit-trail', 'Audit trails supply much of the evidence an auditor examines.'],
  // GV.SM
  ['data-management', 'requires', 'data-lifecycle', 'Data management delivers and protects data throughout their lifecycles, as its DAMA definition says, so the stages frame the discipline.'],
  // GV.RR
  ['archiving', 'implements', 'retention-schedule', 'Moving data to long-term storage for the period a retention schedule sets is one way its keeping decisions are carried out.'],
  ['archiving', 'confused_with', 'digital-preservation', 'Archiving moves data into long-term storage; digital preservation keeps information usable and authentic over time, which storing it in an archive does not ensure by itself.'],
    // Cross-domain links (scripts/link-batch.ts)
    ['archiving', 'confused_with', 'backup', 'A backup copies data so that they can be restored after a loss while the originals stay in use; archiving moves inactive data out of the active system for long-term keeping.'],
    ['data-standard', 'implements', 'data-interoperability', 'Agreed formats, definitions, and code lists are how parties reach interoperability.'],
  // GV.DR
  ['information-governance', 'confused_with', 'data-governance', 'Information governance reconciles the rules of several disciplines over all recorded information; data governance holds decision rights over data assets and, for Sedona, is one part of it.'],
  ['information-governance', 'contrasts_with', 'records-management', 'Records management controls records through their life; information governance coordinates it with privacy, security, e-discovery, and data governance into one approach.'],
  // GV.ET
  ['data-ethics', 'related_to', 'algorithmic-bias', 'Biased models are one of the harms that ethical review of data use is meant to catch before deployment.'],
  // GV.RC
  ['data-sovereignty', 'confused_with', 'data-ownership', 'Data ownership names who in an organization answers for particular data; data sovereignty is the control an individual, organization, or state claims over data, including which law applies to them.'],
  ['data-sovereignty', 'related_to', 'compliance-obligation', 'A state’s claim over data reaches an organization as compliance obligations, such as localization or disclosure rules.'],
    // Cross-domain links (scripts/link-batch.ts)
    ['data-ethics', 'confused_with', 'data-privacy', 'Data privacy is the condition in which people keep control over information about them; data ethics asks whether any use of data, personal or not, is right, including uses that respect privacy law and still do harm.'],
    ['data-sovereignty', 'related_to', 'cloud-computing', 'Storing and processing data with a cloud provider in another country is where questions of which jurisdiction controls the data most often arise.'],
  ],
};
