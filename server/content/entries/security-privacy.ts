import type { DomainContent } from '../types.ts';

// SP Security and privacy. Wave 1: SP.CL, SP.AC, SP.CR, SP.DI, SP.PR (prompts/ENTITIES.md, 2026-11-25).
// Placement and why-lines: data/pipeline/batch/security-privacy.json (merged into shared/framework.ts PLACEMENTS by the lead).
// Sources: server/content/sources.ts (new works listed in the sidecar).
export const content: DomainContent = {
  domainId: 'security-privacy',
  entries: [
    // SP.CL Sensitivity classification and handling
    {
      id: 'information-security',
      title: 'information security',
      type: 'concept',
      aliases: [{ term: 'infosec', type: 'abbreviation' }],
      definition:
        'A form of protection of information and the systems that hold it against unauthorised access, use, disclosure, disruption, modification, or destruction, which preserves their confidentiality, integrity, and availability.',
      scopeNote:
        'Covers the protection and the three properties it preserves: confidentiality, integrity (security), and availability. Availability as a security property is availability (security); the uptime of a data system is availability (system), AS. Running security as a management system (an ISMS) is GV.RC. Upholding people’s privacy rights is SP.PR. Protection applied to data themselves, as distinct from the systems that hold them, is data security (SP.CL), a kind of information security.',
      explanation:
        'ISO/IEC 27000:2026 defines information security as the preservation of three properties of information: confidentiality (not disclosed to anyone unauthorised), integrity, and availability (accessible and usable on demand by an authorised entity). NIST SP 800-53, following OMB Circular A-130, defines it as the protection of information and systems from unauthorised access, use, disclosure, disruption, modification, or destruction, in order to provide the same three properties. FIPS 199 states what a loss of each means: unauthorised disclosure, unauthorised modification or destruction, and disruption of access or use. Classifying data, controlling access, and encryption are all ways of preserving one or more of the three.',
      use: 'When deciding how to protect a data set, ask which of the three properties matters, and how much harm a loss of each would cause. FIPS 199 rates each one separately as low, moderate, or high impact. Then choose controls for the properties that matter, rather than treating security as secrecy alone.',
      example:
        'A payroll file needs high confidentiality, because it holds salaries, and high integrity, because a changed bank account number diverts pay. Its availability need is moderate: the monthly pay run can tolerate a short outage. A published bus timetable needs no confidentiality at all, but wrong or missing times would harm passengers.',
      watchOut:
        'Fact: ISO/IEC 27000:2026 defines integrity as accuracy and completeness, while NIST texts define it as protection against improper or unauthorised change; the two framings differ (see integrity (security)). Fact: FIPS 199 expects the three properties to be rated separately, and some information, such as public information, has no confidentiality requirement at all. Inference: a control that keeps data secret but leaves them unusable to the people who need them fails availability, so a security decision has to weigh all three.',
      authority: 'standard',
      roles: [],
      foundation: true,
      lifecycle: ['store', 'use'],
      reviewed: '2026-12-02',
      sources: [
        ['iso-iec-27000-2026', 'Information security as preservation of confidentiality, integrity, and availability; the three properties defined', 'cl. 3.1 to 3.4', 'defines'],
        ['nist-sp-800-53r5-2020', 'Information security, after OMB A-130, as protection from unauthorised access, use, disclosure, disruption, modification, or destruction; availability', 'App. A, information security; availability', 'after:omb-a-130-2016'],
        ['fips-199-2004', 'The three security objectives, what a loss of each means, and impact levels rated per objective', '§3 Security objectives; Potential impact'],
      ],
    },
    {
      id: 'confidentiality',
      title: 'confidentiality',
      type: 'concept',
      aliases: [],
      definition: 'A property of information that it is not made available or disclosed to unauthorised individuals, entities, or processes.',
      scopeNote:
        'Confidentiality is one of the three properties of information security. Keeping data about people private needs more than confidentiality: privacy principles also limit what authorised parties may do with the data (SP.PR).',
      explanation:
        'ISO/IEC 27000:2026 defines confidentiality as the property that information is not made available or disclosed to unauthorised individuals, entities, or processes. The US federal definition (FISMA, quoted in NIST SP 800-53 and FIPS 199) frames it as preserving authorised restrictions on access and disclosure, including means for protecting personal privacy and proprietary information. FIPS 199 defines a loss of confidentiality as the unauthorised disclosure of information. NIST SP 800-57 applies the property to keys as well: the secrecy of key information must be kept. In data work it is provided by restricting who may read data, by making data unreadable without a key, and by removing what identifies people before data are shared.',
      use: 'Rate the confidentiality need of each data set from the harm its disclosure would cause. Then restrict access to those who need it, encrypt the data where they are stored and as they move, and share reduced forms (aggregates, de-identified extracts) when the full detail is not needed.',
      example:
        'An analyst needs to compare salary costs across departments. Instead of receiving the full payroll file, she gets totals per department and grade. The full file stays readable only by the payroll team, on encrypted storage.',
      watchOut:
        'Fact: the FISMA definition used by NIST includes protecting personal privacy; the ISO/IEC 27000:2026 definition does not mention privacy. Inference: confidentiality controls stop unauthorised parties, but do nothing about authorised parties using personal data for a purpose it was not collected for; that is purpose limitation. Fact: NIST SP 800-57 treats the secrecy of keys as part of confidentiality. Inference: encrypted data are only as confidential as their keys.',
      authority: 'standard',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'information-records-manager', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['store', 'use'],
      reviewed: '2026-12-02',
      sources: [
        ['iso-iec-27000-2026', 'Defines confidentiality', 'cl. 3.2', 'defines'],
        ['nist-sp-800-53r5-2020', 'Confidentiality as preserving authorised restrictions on access and disclosure, including personal privacy (FISMA)', 'App. A, confidentiality', 'after:fisma-2014'],
        ['fips-199-2004', 'A loss of confidentiality is the unauthorised disclosure of information', '§3 Security objectives', 'after:fisma-2014'],
        ['nist-sp-800-57p1r5-2020', 'Confidentiality as sensitive information not disclosed to unauthorised entities, including key secrecy', '§2.1, Confidentiality', 'defines'],
      ],
    },
    {
      id: 'integrity-security',
      title: 'integrity (security)',
      type: 'concept',
      aliases: [{ term: 'data integrity (security)', type: 'synonym' }],
      definition: 'A property of data that they have not been altered or destroyed in an unauthorised manner since they were created, transmitted, or stored.',
      scopeNote:
        'Covers integrity as a security property: protection against unauthorised or improper change. Whether values are correct and complete is data quality (DQ.DM); rules that a database enforces on values are integrity constraints (DM.RD); transactional consistency is AS.TC. Integrity (security) is one of the three properties that information security preserves.',
      explanation:
        'NIST SP 800-57 defines data integrity as the property that data have not been altered in an unauthorised manner since they were created, transmitted, or stored. The FISMA definition quoted in NIST SP 800-53 and FIPS 199 adds destruction: guarding against improper modification or destruction, including ensuring non-repudiation and authenticity. Integrity is assured by checking, not by assumption: SP 800-57 calls this integrity authentication, gaining assurance that data have not changed since an authentication code or digital signature was computed on them. SP 800-53 names digital signatures, checksums, and message authentication codes as mechanisms that detect changes in transmission, and write-once-read-many storage as one way to protect integrity at rest.',
      use: 'Protect integrity wherever an unauthorised change would cause harm: payment details, financial records, audit trails, reference data, training sets. Limit who may write, record every change, and verify a checksum or signature whenever data cross a trust boundary.',
      example:
        'A daily file of supplier bank details is sent to the payments system with a keyed checksum computed by the sender. The payments system recomputes the checksum and rejects the file when it does not match, so a bank account number changed in transit is never paid.',
      watchOut:
        'Fact: authorities disagree. ISO/IEC 27000:2026 defines integrity as the property of accuracy and completeness; NIST SP 800-57 defines it as the absence of unauthorised alteration. Inference: in the NIST sense, integrity is not accuracy (data quality): data can be unchanged since they were stored and still wrong, because they were wrong when captured. Inference: a plain checksum sent alongside the data does not stop an attacker who can replace both; a keyed checksum or a signature does. authenticity (security) is often confused with it; integrity says data were not altered, authenticity says they came from their claimed source.',
      authority: 'standard',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
        { role: 'information-records-manager', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-12-02',
      sources: [
        ['nist-sp-800-57p1r5-2020', 'Defines data integrity; integrity authentication by authentication code or digital signature', '§2.1, Data integrity; Integrity authentication', 'defines'],
        ['nist-sp-800-53r5-2020', 'Integrity as guarding against improper modification or destruction (FISMA); hash functions and WORM storage as integrity mechanisms', 'App. A, integrity; SC-8(1); SC-28', 'after:fisma-2014'],
        ['iso-iec-27000-2026', 'Defines integrity as the property of accuracy and completeness', 'cl. 3.3', 'defines'],
        ['fips-199-2004', 'A loss of integrity is the unauthorised modification or destruction of information', '§3 Security objectives', 'after:fisma-2014'],
      ],
    },
    {
      id: 'data-classification-security',
      title: 'data classification (security)',
      type: 'technique',
      aliases: [
        { term: 'information classification', type: 'synonym' },
      ],
      definition:
        'An assessment that assigns data to the levels or categories of a defined scheme according to the potential impact of a loss of their confidentiality, integrity, or availability, so that each level carries its required protection.',
      scopeNote:
        'Covers classifying data for protection. Classifying records by business activity (a business classification scheme) is GV.RR; classification (machine learning) is ML.LP; describing data for discovery is MS.CD; a taxonomy, which organises terms by meaning, is MS.VO. The result is recorded on the data as a security label. the control that stops classified data leaving a boundary is data loss prevention.',
      explanation:
        'FIPS 199 bases security categories on the potential impact on an organisation should events occur that jeopardise its information. For each information type it rates the impact of losing confidentiality, integrity, and availability as low, moderate, or high, written SC = {(confidentiality, impact), (integrity, impact), (availability, impact)}. A fourth value, not applicable, is allowed only for confidentiality, as for public information. NIST SP 800-53 defines security categorisation, the US federal form, as determining the security category for information or a system. It yields one impact level per security objective, not a level in a scheme, and SP 800-53 names the security category and the classification of information as distinct terms (CP-9(8)). FIPS 199 notes that information types (such as privacy, medical, proprietary, or financial information) are defined by an organisation or, in some cases, by law. ISO/IEC 27002:2022 has controls titled Classification of information (5.12) and Labelling of information (5.13). The scheme is only half of the job: each level has to map to handling rules, such as who may access the data, whether encryption is required, and how the data are disposed of.',
      use: 'Classify data when they are created or acquired, and before they are shared, at the level where protection differs: a data set, a table, or a column. Map every level to concrete handling rules that systems can enforce. Reclassify when the content or context changes, for example when two data sets are combined.',
      example:
        'A retailer uses four levels. Its product catalogue is public; unpublished sales figures are confidential; card data are restricted and must be encrypted, with named access only. A new data set joining loyalty records with location history is classified restricted, although each input was only confidential, because the combination could reveal where individual customers live.',
      watchOut:
        'Fact: FIPS 199 rates confidentiality, integrity, and availability separately. Inference: a scheme that grades only secrecy leaves out data whose main risk is unauthorised change or loss. Fact: FIPS 199 says security categories are to be used together with vulnerability and threat information to assess risk. Inference: a category is therefore an input to risk assessment, not a risk rating. Opinion: labels that no system enforces give false assurance; keep the scheme small enough that people apply it consistently.',
      authority: 'standard',
      roles: [
        { role: 'data-steward', level: 'core' },
        { role: 'data-governance-lead', level: 'core' },
        { role: 'information-records-manager', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'store'],
      reviewed: '2026-12-02',
      sources: [
        ['fips-199-2004', 'Security categories based on potential impact; per-objective impact levels; the SC notation; information types', '§3, incl. footnote 1; Security categorization applied to information types'],
        ['nist-sp-800-53r5-2020', 'Defines security categorization as determining the security category for information or a system; names security category and classification side by side', 'App. A, security categorization; CP-9(8)', 'defines'],
        ['iso-iec-27002-2022', 'Controls titled Classification of information and Labelling of information (contents only read)', 'Contents, 5.12, 5.13'],
      ],
    },
    {
      id: 'security-label',
      title: 'security label',
      type: 'concept',
      aliases: [{ term: 'sensitivity label', type: 'synonym' }],
      definition:
        'A machine-readable association of security attributes, such as a classification level, with an information object, held as part of the object’s data structure so that systems can enforce policy on it.',
      scopeNote:
        'A security label is machine-readable. A security marking, which carries the same information in human-readable form such as a banner on a document, is outside this entry and is described only in the explanation. The decision that a label records is data classification (security). Annotating training data with target values is data labeling (ML.FR); tags that help people find data are MS.CD.',
      explanation:
        'NIST SP 800-53 defines a security label as the means used to associate a set of security attributes with a specific information object as part of the data structure for that object, and a security marking as the same association in human-readable form. A security attribute represents properties of an entity that matter for safeguarding information: it supports access control and flow control and can carry special dissemination, handling, or distribution instructions. Control AC-16 asks for the means to associate such attributes with information in storage, in process, and in transmission, and for the associations to be made and retained with the information. A label is how a classification decision reaches the systems that must act on it.',
      use: 'Attach labels when data are classified, at the granularity at which protection differs: file, table, or column. Make pipelines carry labels forward to derived data, and write access and sharing policies against the labels rather than against lists of objects.',
      example:
        'The email and phone columns of a customer table carry the label “confidential: personal data”. A pipeline copies them into a marketing extract, which inherits the label, and the access policy then blocks users who are not cleared for that label.',
      watchOut:
        'Fact: AC-16 requires that attribute associations are made and retained with the information. Inference: a label that is lost when data are copied, exported, or joined protects only the original, so derived data need a rule for which label they inherit. Opinion: inheriting the most restrictive label of the inputs is the safe default. Inference: it is often confused with data labeling for machine learning, which annotates examples so a model can learn from them.',
      authority: 'standard',
      roles: [
        { role: 'data-steward', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'data-governance-lead', level: 'adjacent' },
        { role: 'information-records-manager', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'store'],
      reviewed: '2026-12-02',
      sources: [
        ['nist-sp-800-53r5-2020', 'Defines security label, security marking, and security attribute; AC-16 binds attributes to information and retains them', 'App. A, security label; security marking; security attribute; AC-16', 'defines'],
        ['iso-iec-27002-2022', 'A control titled Labelling of information (contents only read)', 'Contents, 5.13'],
      ],
    },

    // SP.AC Access control and audit
    {
      id: 'access-control',
      title: 'access control',
      type: 'concept',
      aliases: [],
      definition:
        'A means of ensuring that physical and logical access to assets, including data, is authorised and restricted according to business and information security requirements.',
      scopeNote:
        'Covers the whole function: checking what a verified requester may do (authorisation) and enforcing the decision at each request. Establishing who is asking comes first and is authentication. The rules it enforces come from policy (organisational), GV. Records of who accessed data are an audit trail; records of how data were derived are data lineage (MS.LP). Attacks that work through a model’s inputs rather than through access to data are adversarial machine learning (ML).',
      explanation:
        'ISO/IEC 27002:2022 defines access control as the means to ensure that physical and logical access to assets is authorised and restricted based on business and information security requirements. NIST SP 800-53, after FIPS 201-2, describes it as the process of granting or denying specific requests to obtain and use information and related services, and to enter physical facilities. Control AC-3 frames logical access between subjects (users, or processes acting for them) and objects (devices, files, records, domains). A request is first authenticated, then compared with the authorisations held, and then allowed or denied. Models differ in how authorisations are expressed: by lists of identities, by roles, or by attributes and policies, which NIST SP 800-162 compares.',
      use: 'For each data set, state who or what may read, change, or delete it, and why. Implement the rules through roles or attributes rather than grants to named people, enforce them on the platform that holds the data, and review them on a schedule and whenever people change jobs.',
      example:
        'A health data platform lets clinicians read the records of patients in their care, lets analysts query only de-identified views, and lets the nightly loading job write to staging tables but read nothing else. Each rule is checked on every request.',
      watchOut:
        'Fact: AC-3 notes that access enforcement can be applied at the application and service level as well as at the system level. Inference: a rule enforced only in a reporting tool can be bypassed by querying the database directly, so enforce as close to the data as possible. Fact: NIST SP 800-162 notes that when an access requirement changes, it can be hard to find every place an access list or role implementation must be updated. Fact: authorities disagree on the terms (S2). NIST SP 800-162 (§1.4) uses access control and authorisation as synonyms, for the decision to permit or deny a request. This entry follows ISO/IEC 27002 and NIST SP 800-53, where access control is the whole function and an authorisation is a privilege it enforces. Opinion: grant to roles or attributes, not to individuals.',
      authority: 'standard',
      roles: [],
      foundation: true,
      lifecycle: ['store', 'use'],
      reviewed: '2026-12-02',
      sources: [
        ['iso-iec-27002-2022', 'Defines access control', 'cl. 3.1.1', 'defines'],
        ['nist-sp-800-53r5-2020', 'Access control as granting or denying requests (FIPS 201-2); access enforcement between subjects and objects at system and application level', 'App. A, access control; AC-3', 'after:fips-201-2-2013'],
        ['nist-sp-800-162-2014', 'Access lists, roles, and attribute-based policies compared; difficulty of updating list and role implementations', '§1.4; §2'],
      ],
    },
    {
      id: 'authentication',
      title: 'authentication',
      type: 'technique',
      aliases: [
        { term: 'identity authentication', type: 'synonym' },
        { term: 'entity authentication', type: 'synonym' },
      ],
      definition: 'A verification of the identity of a user, process, or device, often as a prerequisite to allowing access to resources in a system.',
      scopeNote:
        'Covers verifying who or what is asking. Deciding what the requester may do is authorisation, a separate step of access control. Assurance that data came from a stated source unchanged (source and integrity authentication) is a cryptographic service of SP.CR. the property that authentication verifies for data or an entity is authenticity (security).',
      explanation:
        'NIST SP 800-53, after FIPS 200, defines authentication as verifying the identity of a user, process, or device, often as a prerequisite to allowing access to resources. The requester proves a claimed identity with an authenticator, something it possesses and controls, typically a cryptographic module or a password. Multi-factor authentication requires more than one authentication factor to succeed. NIST SP 800-57 uses the word more widely, for assurance of the source and integrity of information as well as of the identity of an entity, and calls the identity sense identity, or entity, authentication. In data platforms, processes authenticate as well as people: pipelines, services, and scheduled jobs each need their own identity.',
      use: 'Require every person and every process that touches data to authenticate with its own identity. Use multi-factor authentication for people with broad or privileged access. Give pipelines and services their own credentials, never a person’s, so their actions can be told apart.',
      example:
        'A data engineer signs in to the warehouse with a password and a code from a hardware token. The nightly load job signs in with its own certificate. Every audit record therefore names a distinct, verified identity.',
      watchOut:
        'Fact: NIST SP 800-53 treats authentication as a prerequisite to access, not as the access decision. Inference: authentication says who the requester is; authorisation says what they may do, and confusing the two leads to systems where anyone who can sign in can see everything. Fact: NIST SP 800-57 also uses the word for assurance of data origin and integrity. Inference: that is a different service, so qualify the word. Inference: shared accounts defeat the purpose, because actions can no longer be traced to one person.',
      authority: 'standard',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-02',
      sources: [
        ['nist-sp-800-53r5-2020', 'Defines authentication (FIPS 200), authenticator, and multi-factor authentication (SP 800-63-3)', 'App. A, authentication; authenticator; multi-factor authentication', 'after:fips-200-2006'],
        ['nist-sp-800-57p1r5-2020', 'Authentication as assurance of source, integrity, or identity; identity (entity) authentication', '§2.1, Authentication; Identity authentication', 'defines'],
      ],
    },
    {
      id: 'authorisation',
      title: 'authorisation',
      type: 'concept',
      aliases: [
        { term: 'authorization', type: 'variant' },
        { term: 'access right', type: 'synonym' },
        { term: 'entitlement', type: 'synonym' },
      ],
      definition: 'A grant of access privileges to a user, program, or process, or the act of making that grant.',
      scopeNote:
        'Covers the privileges to act on data, which access control enforces. Proving who the requester is comes first and is authentication: authentication answers who, authorisation answers what they may do. The formal approval for a system to operate (NIST authorisation to operate) is a different concept.',
      explanation:
        'NIST SP 800-53, after CNSSI 4009, defines authorisation as the access privileges granted to a user, program, or process, or the act of granting them. NIST SP 800-57 adds that the privileges convey an official sanction to perform a function or activity. ISO/IEC 27002:2022 treats them in a control titled Access rights (5.18). Authorisations are what access control enforces: control AC-3 requires approved authorisations to be enforced for logical access in line with access control policies. They are held as entries in access lists, as role memberships, or as attributes evaluated by policies.',
      use: 'Make every grant traceable to a reason and an approver. Grant to roles or groups rather than individuals, set an expiry on temporary access, and review grants periodically and whenever someone changes job, removing what is no longer needed.',
      example:
        'An analyst joins the finance team. Her request for the finance reader role is approved by the data owner and grants read access to three schemas. When she moves to marketing, the role is removed on the day of the move, not at the next annual review.',
      watchOut:
        'Fact: NIST SP 800-162 notes that where access lists are kept per object, failure to remove or revoke access over time leads to users accumulating privileges. Inference: privileges grow by default, so removal has to be built into the process. Fact: NIST also uses the word for the approval of a system to operate, a homonym. Inference: an authorisation granted to an identity is only as good as the authentication behind that identity. Fact: authorities disagree on the sense (S2). NIST SP 800-162 (§1.4) uses authorisation and access control as synonyms, for the decision to permit or deny a request; this entry follows NIST SP 800-53 and SP 800-57, where an authorisation is the privilege granted.',
      authority: 'standard',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['store', 'use'],
      reviewed: '2026-12-02',
      sources: [
        ['nist-sp-800-53r5-2020', 'Defines authorization (CNSSI 4009) and authorization to operate; AC-3 enforces approved authorizations', 'App. A, authorization; authorization to operate; AC-3', 'after:cnssi-4009-2022'],
        ['nist-sp-800-57p1r5-2020', 'Authorization as access privileges that convey an official sanction', '§2.1, Authorization', 'defines'],
        ['iso-iec-27002-2022', 'A control titled Access rights (contents only read)', 'Contents, 5.18'],
        ['nist-sp-800-162-2014', 'Failure to revoke access leads to users accumulating privileges; authorization and access control used synonymously for the decision to permit or deny', '§1.4; §2'],
      ],
    },
    {
      id: 'least-privilege',
      title: 'least privilege',
      type: 'concept',
      aliases: [{ term: 'principle of least privilege', type: 'synonym' }],
      definition: 'A security design principle that each user, program, or process is given only the privileges it needs to perform its task, and no more.',
      scopeNote:
        'Least privilege limits what an authorised party may access among data that exist; data minimisation limits what data about people are collected and kept in the first place (SP.PR). Need to know, the rule for classified information, is an example of this principle and is covered here.',
      explanation:
        'Saltzer and Schroeder (1975) state the principle: every program and every user of a system should operate using the least set of privileges necessary to complete the job. It limits the damage an accident or error can cause, and it reduces the number of privileged programs that must be audited if misuse is suspected; they give the military rule of need to know as an example. Ferraiolo and Kuhn (1992) require that a user be given no more privilege than necessary for the job, which means identifying the job, determining the minimum privileges it needs, and restricting the user to them; they show that role-based access control makes this practical. NIST SP 800-53 defines it as designing a security architecture so that each entity has the minimum resources and authorisations it needs, and control AC-6 applies it to processes as well as users.',
      use: 'Start every grant from nothing and add what the task needs. Separate read from write, production from development, and administration from everyday use. Give pipelines access only to the tables they read and write. Remove access when the task ends.',
      example:
        'A job that loads sales data may write to the staging schema and read nothing else. When it is compromised, the attacker cannot read the customer tables, because the job never had that privilege.',
      watchOut:
        'Fact: Saltzer and Schroeder justify the principle by limiting damage and narrowing what must be audited. Inference: privileges drift upward over time, added for incidents and projects and rarely removed, so the principle needs periodic review to hold. Inference: least privilege is not data minimisation: it restricts who may reach data, while data minimisation asks whether the data should be collected or kept at all. separation of duties is often confused with it; least privilege limits each user to what one task needs, while separation of duties stops one user holding a conflicting pair of duties.',
      authority: 'established',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['store', 'use'],
      reviewed: '2026-12-02',
      sources: [
        ['saltzer-schroeder-1975', 'States the principle; limits damage; need to know as an example', '§I.A.3, design principle f', 'defines'],
        ['ferraiolo-kuhn-1992', 'No more privilege than necessary for the job; enforced through roles', '§5 Principle of least privilege', 'defines'],
        ['nist-sp-800-53r5-2020', 'Defines least privilege (CNSSI 4009); control applied to users and processes', 'App. A, least privilege; AC-6', 'after:cnssi-4009-2022'],
      ],
    },
    {
      id: 'role-based-access-control',
      title: 'role-based access control',
      type: 'design',
      aliases: [{ term: 'RBAC', type: 'abbreviation' }],
      definition:
        'An access control model in which privileges are assigned to roles that reflect functions in an organisation, and users gain privileges by being made members of roles.',
      explanation:
        'Ferraiolo and Kuhn (1992) describe it as a type of non-discretionary access control: a role is a set of transactions that a user or set of users can perform within an organisation, and an administrator assigns members and transactions according to organisational protection rules, not at users’ discretion. A doctor may prescribe medicine but cannot pass that transaction to a nurse. Roles make least privilege and separation of duties enforceable. NIST SP 800-53 defines it as access control based on user roles, where role permissions may be inherited through a role hierarchy. NIST SP 800-162 notes that a role can be seen as one attribute of a subject, and that role-based control made central management of enterprise access practical and reduced the need for per-object access lists.',
      use: 'Use roles where access follows stable job functions. Define roles from the work, grant privileges to roles, assign people to roles, and review both. Keep the number of roles small enough to understand.',
      example:
        'A hospital data platform has the roles ward nurse, pharmacist, and clinical analyst. A new pharmacist is made a member of the pharmacist role and immediately has exactly its privileges: dispensing records but not prescribing.',
      watchOut:
        'Fact: NIST SP 800-162 notes that role-based control does not easily support decisions that depend on, for example, location or recent training, and that trying leads to many ad hoc roles, often called role explosion. Fact: Ferraiolo and Kuhn call role-based control a form of mandatory access control, but one not based on multilevel security. Inference: when roles start to mirror individuals or projects, attributes may fit the requirement better.',
      authority: 'standard',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['store', 'use'],
      reviewed: '2026-12-02',
      sources: [
        ['ferraiolo-kuhn-1992', 'Role-based control as non-discretionary access control; roles as sets of transactions; least privilege and separation of duty', '§3 Formal description of RBAC; Abstract; §2; §§4 to 6', 'defines'],
        ['nist-sp-800-53r5-2020', 'Defines role-based access control, with role hierarchies', 'App. A, role-based access control', 'defines'],
        ['nist-sp-800-162-2014', 'A role as a subject attribute; reduced need for access lists; role explosion', '§2 (RBAC paragraph)'],
      ],
    },
    {
      id: 'attribute-based-access-control',
      title: 'attribute-based access control',
      type: 'design',
      aliases: [
        { term: 'ABAC', type: 'abbreviation' },
      ],
      definition:
        'An access control model in which each request to perform an operation on an object is granted or denied by evaluating policies over attributes of the subject, attributes of the object, and environment conditions.',
      explanation:
        'NIST SP 800-162 defines it as an access control method where subject requests to perform operations on objects are granted or denied based on assigned attributes of the subject, assigned attributes of the object, environment conditions, and a set of policies specified in terms of those attributes and conditions. Attributes are name-value pairs; environment conditions include the time, the day, the user’s location, or the current threat level. A policy decision point computes the decision and a policy enforcement point applies it. Because policies refer to attributes rather than to named users and objects, users and objects can be added without changing policy. SP 800-162 calls access lists and role-based control special cases, working on the attributes identity and role.',
      use: 'Use attributes where access depends on the data’s classification, the purpose of use, the requester’s location, training, or other conditions that would multiply roles. It needs trustworthy attributes on both sides: verified user attributes and labels on the data.',
      example:
        'A policy allows reading rows of personal data only to users whose privacy training is current, only for customers in their own region, and only from managed devices. A new region needs no new roles: its rows and users carry the region attribute.',
      watchOut:
        'Fact: NIST SP 800-162 says the approach relies on subject and object attributes being consistently defined, including between organisations. Inference: wrong or missing attributes grant or deny wrongly, so attribute quality becomes a security control. Opinion: policies built from many attributes are hard to review by reading; test them with example requests like code.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['store', 'use'],
      reviewed: '2026-12-02',
      sources: [
        ['nist-sp-800-162-2014', 'Defines the model; attributes, environment conditions, policies; decision and enforcement points; access lists and roles as special cases', '§2.2 (definition); §1.4; §2', 'defines'],
      ],
    },
    {
      id: 'audit-trail',
      title: 'audit trail',
      type: 'concept',
      aliases: [],
      definition:
        'A chronological record of system activities from which the sequence of events surrounding an operation, such as an access to data or a change of data, can be reconstructed and examined.',
      scopeNote:
        'An audit trail records who or what did what to data, and when. How data were derived from other data is data lineage (MS.LP), which records transformations, not actors; where data came from and who was responsible for them is provenance. Access control decides who may act; the trail records what they did. A compliance audit is GV.RC.',
      explanation:
        'NIST SP 800-53 defines an audit trail as a chronological record that reconstructs and examines the sequence of activities surrounding or leading to an operation, procedure, or event, from inception to result. It separates this from an audit log, a chronological record of system activities including accesses and operations in a given period, and an audit record, one entry in an audit log. Control AU-3 requires each record to establish what type of event occurred, when, where, its source, its outcome, and the identity of the individuals, subjects, or entities involved. A trail is assembled from records, often across several logs, to answer a question about one operation.',
      use: 'Decide which events to record for sensitive data: reads, exports, changes to privileges, deletions, and failed attempts. Send records to a store that the people being recorded cannot alter, keep them for a set period, and review them, both routinely and after incidents.',
      example:
        'After a customer complains that her address leaked, the trail shows that a support account exported the customer table at 02:14 from an unknown device, two days after the account’s privileges were widened. The investigation starts from those two events.',
      watchOut:
        'Fact: AU-3 requires the identity of those involved in each event. Inference: shared accounts make a trail useless for attribution, which is why it depends on authentication. Fact: AU-3 notes that audit records can themselves reveal personally identifiable information. Inference: a trail of who did what to personal data is personal data too, and needs protection and a retention limit. Inference: logs that can be changed by the people they record lose their value as evidence.',
      authority: 'standard',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-governance-lead', level: 'core' },
        { role: 'information-records-manager', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['store', 'use'],
      reviewed: '2026-12-02',
      sources: [
        ['nist-sp-800-53r5-2020', 'Defines audit trail, audit log, and audit record; required contents of audit records; privacy risk in audit records', 'App. A, audit log; audit record; audit trail; AU-3', 'defines'],
        ['iso-iec-27002-2022', 'A control titled Logging (contents only read)', 'Contents, 8.15'],
      ],
    },

    // SP.CR Cryptographic protection
    {
      id: 'encryption',
      title: 'encryption',
      type: 'technique',
      aliases: [],
      definition:
        'A cryptographic transformation of plaintext into ciphertext using an algorithm and a key, so that the plaintext can be recovered only by using the right key.',
      scopeNote:
        'Covers making data unreadable without a key, at rest and in transit. Replacing values with surrogates, and encryption schemes used for de-identification (such as format-preserving or homomorphic encryption), are SP.DI. Encoding, which changes representation without a key, is DM.SE. A cryptographic hash function is one-way and has no key that reverses it, so hashing is not encryption. Character encoding, a public mapping from characters to bytes, gives no protection (DM.SE).',
      explanation:
        'NIST SP 800-57 defines encryption as changing plaintext (intelligible data) into ciphertext (data in encrypted form) using a cryptographic algorithm and key, and decryption as the reverse. Symmetric-key algorithms use the same secret key for an operation and its complement; public-key algorithms use a related public and private key, where deriving the private key from the public one is computationally infeasible. NIST SP 800-53 applies encryption to data at rest (SC-28: information not in process or in transit and located on system components; SC-28(1) allows encrypting media, files, records, or fields) and in transmission (SC-8(1), with TLS and IPsec as examples). Protection rests on the key: anyone who holds it can reverse the operation.',
      use: 'Encrypt sensitive data on every storage layer and on every network connection. Choose the layer by the threat: storage encryption protects lost or discarded media; field-level encryption also protects specific values from administrators and from anyone who reaches the database. Use approved algorithms and keep keys apart from the data they protect.',
      example:
        'A warehouse keeps customer data on encrypted disks, so a decommissioned drive reveals nothing. The column of national identity numbers is encrypted again with a key that only the payments service can use, so database administrators see only ciphertext. Reporting tools connect over TLS.',
      watchOut:
        'Fact: SC-28 says protecting data at rest is about the state of the information, not the type of storage device. Inference: storage-level encryption is transparent to anyone the system lets in, so it does nothing against misuse of granted access; that is access control. Inference: encrypted data are only as safe as their keys, and keys stored beside the data protect little. Inference: encryption is often confused with hashing; encryption is designed to be reversed by the key holder, a hash function to be irreversible.',
      authority: 'standard',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-12-02',
      sources: [
        ['nist-sp-800-57p1r5-2020', 'Defines encryption, decryption, plaintext, ciphertext, and symmetric-key and public-key algorithms', '§2.1, Encryption; Decryption; Plaintext; Ciphertext', 'defines'],
        ['nist-sp-800-53r5-2020', 'Information at rest and its cryptographic protection; cryptographic protection in transmission', 'SC-28, SC-28(1); SC-8(1)'],
      ],
    },
    {
      id: 'cryptographic-key',
      title: 'cryptographic key',
      type: 'concept',
      aliases: [{ term: 'key (cryptography)', type: 'synonym' }],
      definition:
        'A parameter used with a cryptographic algorithm that determines its operation, so that an entity that knows it can reproduce, reverse, or verify the operation while an entity that does not cannot.',
      scopeNote:
        'Covers keys used with cryptographic algorithms. Primary keys, foreign keys, and candidate keys that identify rows are a different concept (DM.RD). Destroying keys to make data unreadable is cryptographic erase; disposition of records in general is GV.RR.',
      explanation:
        'NIST SP 800-57 defines a cryptographic key by what it controls: with the key, an entity can encrypt or decrypt, compute or verify a digital signature or authentication code, or compute a shared secret; without it, it cannot. A symmetric (secret) key is used with a symmetric-key algorithm and is kept secret; a public key may be made public, and its matching private key is not. A data-encryption key encrypts data; a key-encrypting key, also called a key-wrapping key, protects other keys. Each key has a cryptoperiod, the time span during which it is authorised for use, which limits how much data it protects and how much is exposed if it is compromised.',
      use: 'Treat keys as the most sensitive data you hold. Keep them apart from the data, restrict and log their use, give each a purpose and a cryptoperiod, and protect data keys under key-encrypting keys so that keys can be rotated or destroyed without re-encrypting everything.',
      example:
        'Each table in a data lake is encrypted with its own data-encryption key. Those keys are stored only in wrapped form, encrypted under a key-encrypting key held in a key management system. Destroying one wrapped key makes one table unreadable and leaves the others intact.',
      watchOut:
        'Fact: NIST SP 800-57 states that a compromised key’s cryptoperiod is no longer valid. Fact: NIST SP 800-88 Rev. 2 notes that a key may have been escrowed, backed up, or stored elsewhere. Inference: every copy of a key is a way back into the data, so count the copies. Fact: SP 800-57 notes that the word secret in secret key does not mean a classification level.',
      authority: 'standard',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-12-02',
      sources: [
        ['nist-sp-800-57p1r5-2020', 'Defines cryptographic key, symmetric, public, and private keys, data-encryption and key-encrypting keys, and cryptoperiod', '§2.1, Cryptographic key; §5.3', 'defines'],
        ['nist-sp-800-88r2-2025', 'Key-encryption key; keys escrowed, backed up, or stored elsewhere', 'App. A; §3.2.2; §3.2.5'],
      ],
    },
    {
      id: 'key-management',
      title: 'key management',
      type: 'technique',
      aliases: [],
      definition:
        'A set of activities that handle cryptographic keys and their related information through their whole lifecycle, including generation, storage, establishment, entry and output, use, and destruction.',
      scopeNote:
        'Covers the activities performed on keys, including rotation at the end of a cryptoperiod. The software or hardware that carries them out is covered here, not as an alias.',
      explanation:
        'NIST SP 800-57 defines key management as the activities involving the handling of cryptographic keys and related information during their entire lifecycle, and a key management system as a system for managing keys and their metadata: generation, distribution, storage, backup, archive, recovery, use, revocation, and destruction. A key passes through states such as pre-activation, active, deactivated (no longer used to protect data, but possibly still to decrypt), compromised, and destroyed. Each key may be used only during its cryptoperiod. Keys at rest are protected by key wrapping, a method that uses a symmetric key to give both confidentiality and integrity protection. NIST SP 800-53 control SC-12 requires keys to be established and managed under stated requirements for generation, distribution, storage, access, and destruction.',
      use: 'For each key, record its owner, purpose, cryptoperiod, where it is stored, how it is backed up and recovered, who may use it, and how it will be destroyed. Automate rotation, log every use, and store keys in hardware-protected or dedicated key stores.',
      example:
        'A company’s key management system replaces the key-encrypting key for its analytics platform every year. New data keys are wrapped with the new key, old wrapped keys are re-wrapped in the background, and the old key stays deactivated, usable only for decryption, until no data depend on it. Then it is destroyed.',
      watchOut:
        'Fact: NIST SP 800-57 disallows key update, computing a new key from the old one, as a way of replacing a key. Fact: NIST SP 800-88 Rev. 2 warns that keys may have been escrowed, backed up, or stored elsewhere, which matters when destroying them. Inference: losing a key loses its data, so key backups are as important as data backups, and as dangerous.',
      authority: 'standard',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-12-02',
      sources: [
        ['nist-sp-800-57p1r5-2020', 'Defines key management, key management system, key states, key update, and key wrapping', '§2.1, Key management; Key-management system', 'defines'],
        ['nist-sp-800-53r5-2020', 'Key establishment and management requirements', 'SC-12'],
        ['nist-sp-800-88r2-2025', 'Key copies to account for when keys are destroyed', '§3.2.5'],
      ],
    },
    {
      id: 'cryptographic-hash-function',
      title: 'cryptographic hash function',
      type: 'concept',
      aliases: [],
      definition: 'A function that maps a bit string of any length to a fixed-length bit string in a way that is one-way and collision-resistant.',
      scopeNote:
        'Covers the cryptographic primitive. Hash functions used for hash partitioning and hash indexes need not be one-way and are AS. Replacing identifiers with keyed hash values is one form of pseudonymisation (SP.DI). Encryption is reversible with a key; a cryptographic hash function is not reversible at all.',
      explanation:
        'NIST SP 800-57 defines a hash function as one that maps a bit string of arbitrary (bounded) length to a fixed-length bit string, and requires approved hash functions to be one-way (it is computationally infeasible to find any input that maps to a given output) and collision-resistant (it is infeasible to find two inputs with the same output). The output is a hash value. Its entry for cryptographic hash function only points to hash function, so the two properties come from the requirements on approved functions, not from the NIST definition itself. A keyed variant, the hash-based message authentication code (HMAC), mixes in a secret key. NIST SP 800-53 names hash functions among the mechanisms that protect integrity, in digital signatures, checksums, and message authentication codes. Unlike encryption, there is no key that recovers the input.',
      use: 'Use hash values to detect change (checksums on files and records), as inputs to signatures, and with a secret key to derive stable pseudonyms. Use approved functions; older functions with known collisions should not protect anything that matters.',
      example:
        'A data provider publishes the hash value of each daily extract. A consumer recomputes the value after download; a mismatch shows the file was corrupted or altered, and the load stops.',
      watchOut:
        'Fact: NIST SP 800-57’s one-way property is about finding an input for a given output. Inference: it does not protect inputs drawn from a small set: anyone can hash every possible phone number or identity number and match the results, so an unkeyed hash of such an identifier is not de-identification. Inference: a hash published beside the file protects only against accidental change; an attacker who can replace both needs a keyed hash or a signature to be stopped. Inference: hashing is often confused with encryption, but only encryption can be reversed.',
      authority: 'standard',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
      ],
      lifecycle: ['store', 'transform'],
      reviewed: '2026-12-02',
      sources: [
        ['nist-sp-800-57p1r5-2020', 'Defines hash function with one-way and collision-resistant properties; hash value; HMAC', '§2.1, Hash function; Hash value; HMAC', 'defines'],
        ['nist-sp-800-53r5-2020', 'Hash functions in signatures, checksums, and message authentication codes protect integrity', 'SC-8(1)'],
      ],
    },
    {
      id: 'cryptographic-erase',
      title: 'cryptographic erase',
      type: 'technique',
      aliases: [
        { term: 'CE', type: 'abbreviation' },
        { term: 'cryptographic erasure', type: 'synonym' },
        { term: 'crypto-shredding', type: 'synonym' },
      ],
      definition:
        'A sanitisation technique that destroys the keys protecting encrypted data, so that the data can no longer be decrypted and their recovery becomes infeasible.',
      scopeNote:
        'Covers destroying data by destroying keys; the keys destroyed are cryptographic keys. Disposition of records in general and non-cryptographic media sanitisation are GV.RR; deletion as a person’s right is SP.PR. it is one method of media sanitization (GV.RR), which also covers clearing, purging, and destroying media (admission condition of media sanitization).',
      explanation:
        'NIST SP 800-88 Rev. 2 defines it as a purge sanitisation technique in which key sanitisation (overwriting the target keys with zeros, ones, or random data) is applied to the keys that give confidentiality to encrypted data, making recovery of the decrypted data infeasible. Purge means recovery is infeasible even with state-of-the-art laboratory techniques. It rests on symmetric-key encryption and key management, and it is much faster than overwriting, because only keys are destroyed. SP 800-88 asks for evidence that matches: which areas of the media were encrypted and which were not, whether keys were wrapped and which wrapping key was sanitised, and whether any key was escrowed or injected.',
      use: 'Use it where overwriting is slow or impossible: self-encrypting drives, cloud storage, backups, and append-only logs. Design for it in advance: encrypt from the first write, and use separate keys for data that will be deleted separately, such as one key per tenant or per customer.',
      example:
        'An event log in append-only storage encrypts each customer’s events under a key for that customer. When the customer’s data must be removed, the key is destroyed. Provided that key has no copy outside the key store, the events in the log and in its backups become unreadable without rewriting either.',
      watchOut:
        'Fact: NIST SP 800-88 Rev. 2 notes that keys held in an external key management system may have been escrowed, backed up, or stored elsewhere, and that unencrypted areas need another sanitisation method. Inference: data written before encryption was enabled, or copied out in plaintext (caches, extracts, exports), survive the erase. Inference: whether destroying a key satisfies a legal duty to erase personal data is a question for SP.PR and legal advice, not a technical given.',
      authority: 'standard',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'information-records-manager', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['retire'],
      reviewed: '2026-12-02',
      sources: [
        ['nist-sp-800-88r2-2025', 'Defines cryptographic erase, key sanitisation, and purge; basis in symmetric encryption; evidence for CE operations', 'App. A; §3.2; §3.2.5', 'defines'],
        ['nist-sp-800-53r5-2020', 'Media sanitisation techniques include cryptographic erase', 'MP-6'],
      ],
    },

    // SP.DI De-identification and privacy-preserving computation
    {
      id: 'de-identification',
      title: 'de-identification',
      type: 'technique',
      aliases: [{ term: 'deidentification', type: 'variant' }],
      definition: 'A transformation of data that removes the association between a set of identifying data and the data subject.',
      scopeNote:
        'De-identification is the general term; pseudonymisation and anonymisation are kinds of it. Differential privacy is a mathematical definition that a release can satisfy, not a process applied to data. k-anonymity is a property of a table that de-identification can reach. Keeping stored data unreadable without a key is encryption (SP.CR).',
      explanation:
        'NIST SP 800-188 and SP 800-53 (control SI-19) both define it, after ISO/TS 25237, as a general term for any process of removing the association between a set of identifying data and the data subject. SP 800-188 is concerned with techniques that limit disclosure while still allowing aggregate statistics: removing values (suppression or redaction), adding noise, producing synthetic data, or answering queries under a privacy guarantee. Re-identification risk, the likelihood that a third party can re-identify data subjects in a de-identified data set, is what the process reduces. ISO/IEC 20889:2018 classifies de-identification techniques and their applicability for reducing that risk, and ISO/IEC 27559:2022 gives a framework for identifying and mitigating re-identification risk across the lifecycle of de-identified data.',
      use: 'Apply it before data are used or shared beyond their original purpose. Remove direct identifiers, treat quasi-identifiers (generalise, suppress, add noise), assess re-identification risk for the intended release (public, or to a controlled recipient), document what was done, and re-evaluate on a schedule, as SI-19 requires.',
      example:
        'A hospital shares admissions data with a university. It removes names and record numbers, replaces dates of birth with age bands and postcodes with districts, suppresses rare diagnoses in small districts, and contracts the university not to attempt re-identification. It repeats the risk assessment each year.',
      watchOut:
        'Fact: SP 800-188 warns that many de-identification procedures can be readily reversed if another data set maps the remaining attributes to identities. Fact: SI-19 calls re-identification a residual risk of de-identified data. Fact: SP 800-188 notes that leakage from multiple releases can accumulate. Inference: de-identification lowers risk but does not remove it, so pair it with contracts and access controls when data are not published openly. Inference: differential privacy is often confused with it. Fact: SP 800-226 calls differential privacy a definition rather than a process or technique, unlike de-identification.',
      authority: 'standard',
      roles: [
        { role: 'data-steward', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'information-records-manager', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['transform', 'use'],
      reviewed: '2026-12-02',
      sources: [
        ['nist-sp-800-188-2023', 'Defines de-identification and re-identification risk; techniques and release models; reversibility; accumulated leakage', 'App. C, de-identification; §2.2', 'after:iso-ts-25237-2008'],
        ['nist-sp-800-53r5-2020', 'Defines de-identification (ISO 25237); control requiring removal and periodic evaluation; residual risk', 'App. A, de-identification; SI-19', 'after:iso-ts-25237-2008'],
        ['iso-iec-20889-2018', 'Classifies de-identification techniques and their applicability for reducing re-identification risk', 'cl. 1'],
        ['iso-iec-27559-2022', 'Framework for identifying and mitigating re-identification risks of de-identified data', 'cl. 1'],
        ['nist-sp-800-226-2025', 'Differential privacy as a definition, unlike de-identification techniques', '§1.2'],
      ],
    },
    {
      id: 'pseudonymisation',
      title: 'pseudonymisation',
      type: 'technique',
      aliases: [{ term: 'pseudonymization', type: 'variant' }],
      definition:
        'A de-identification technique that replaces a person’s identifiers with pseudonyms, so that records about the same person stay linkable but cannot be attributed to that person without additional information kept separately.',
      scopeNote:
        'Jurisdiction: the definition combines the EU GDPR’s (Art. 4(5)) with the ISO/IEC 20889 wording given in NIST SP 800-188, from which the genus and the pseudonym come; the linkability clause follows SP 800-188 §2.2. It is a kind of de-identification. Keyed hashing, one way to make pseudonyms, uses a cryptographic hash function (SP.CR). Pseudonymised data can be re-attributed with the additional information; after anonymisation they cannot. In the EU, pseudonymised data remain personal data. Vault-held random tokens are tokenization (data protection); irreversible hiding is data masking.',
      explanation:
        'NIST SP 800-188, using the ISO/IEC 20889 wording, defines it as a de-identification technique that replaces an identifier (or identifiers) for a data principal with a pseudonym, to hide that person’s identity. After ISO/TS 25237, it both removes the association with the data subject and adds an association with one or more pseudonyms; healthcare often calls such data coded. The GDPR defines it as processing personal data so they can no longer be attributed to a specific data subject without additional information, which is kept separately under technical and organisational measures. Pseudonyms may be random values held in a separate lookup table, or values computed with a keyed cryptographic hash function; the table or the key is the additional information.',
      use: 'Use it when analysis must follow the same person across records or over time without knowing who they are: cohort studies, customer analytics, model features. Keep the table or key apart from the data, restrict and log access to it, and keep treating the output as personal data.',
      example:
        'A bank sends transaction data to its analytics team with each customer number replaced by a keyed hash computed with a secret key held by the privacy team. Analysts can count repeat purchases per pseudonym; only the privacy team can map a pseudonym back to a customer.',
      watchOut:
        'Fact: SP 800-188 notes that pseudonymised data are usually re-identified by consulting a protected key, but that the pseudonyms themselves often raise the risk of re-identification by other means. Fact: GDPR Recital 26 treats pseudonymised data that can be attributed with additional information as data about an identifiable person. Inference: pseudonymisation leaves quasi-identifiers untouched, so it does nothing against linkage on date of birth and postcode. Inference: it is often confused with anonymisation, which must be irreversible; a kept key or table means the data are not anonymous.',
      authority: 'standard',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-12-02',
      sources: [
        ['nist-sp-800-188-2023', 'Defines pseudonymization (ISO/IEC 20889 wording) and pseudonym; ISO 25237 sense; coded data; residual risk', 'App. C, pseudonymization; pseudonym; §2.2', 'after:iso-iec-20889-2018'],
        ['eu-gdpr-2016', 'Legal definition of pseudonymisation; pseudonymised data as information on an identifiable person', 'Art. 4(5); Recital 26', 'defines'],
      ],
    },
    {
      id: 'anonymisation',
      title: 'anonymisation',
      type: 'technique',
      aliases: [{ term: 'anonymization', type: 'variant' }],
      definition:
        'A de-identification technique that alters personal data irreversibly, so that the person they describe can no longer be identified directly or indirectly by the controller alone or together with any other party.',
      scopeNote:
        'A kind of de-identification. Anonymisation is irreversible by definition; pseudonymisation keeps a way back. Its output is anonymised data, covered here. Jurisdiction: in EU law (GDPR Recital 26), anonymous information falls outside the regulation.',
      explanation:
        'ISO/IEC 29100:2024 defines anonymisation as the process by which personally identifiable information is irreversibly altered so that the PII principal can no longer be identified directly or indirectly, by the PII controller alone or with any other party, and anonymised data as its output. NIST SP 800-188, after ISO/TS 25237, defines it as a process that removes the association between the identifying data set and the data subject, and reserves the term for processes that cannot be reversed. GDPR Recital 26 judges identifiability by all the means reasonably likely to be used, such as singling out, taking account of cost, time, the technology available at the time of processing, and technological developments.',
      use: 'Claim that data are anonymised only after testing them against the means reasonably likely to be used, including linkage with other available data. Aggregation, suppression of small counts, noise, synthetic data, and differentially private releases are the usual routes. Reassess as technology and available data change.',
      example:
        'A city publishes monthly counts of bicycle trips per district and suppresses counts below ten. Publishing the trip records themselves, with start times and coordinates, would not be anonymous even without names, because a home address and a daily departure time identify a rider.',
      watchOut:
        'Fact: authorities disagree. ISO/IEC 29100 requires that no party can re-identify; the ISO/TS 25237 definition quoted by SP 800-188 requires only removal of the association; SP 800-188 recommends avoiding the term because it is used inconsistently. Fact: GDPR Recital 26 counts technological developments. Inference: anonymity is a judgement about risk at a time, not a permanent property of a data set. Inference: it is often confused with pseudonymisation; if a key or lookup table still exists, the data are pseudonymised, not anonymised.',
      authority: 'standard',
      roles: [
        { role: 'data-steward', level: 'core' },
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['transform', 'use'],
      reviewed: '2026-12-02',
      sources: [
        ['iso-iec-29100-2024', 'Defines anonymity, anonymization, and anonymized data', 'cl. 3.2, 3.3', 'defines'],
        ['nist-sp-800-188-2023', 'Defines anonymization (ISO 25237); reserved for irreversible processes; recommends avoiding the term', '§2.2', 'after:iso-ts-25237-2008'],
        ['eu-gdpr-2016', 'Means reasonably likely to be used; anonymous information outside the regulation', 'Recital 26'],
      ],
    },
    {
      id: 'quasi-identifier',
      title: 'quasi-identifier',
      type: 'concept',
      aliases: [{ term: 'QI', type: 'abbreviation' }],
      definition:
        'A set of one or more attributes that can identify a person when linked with other data.',
      scopeNote:
        'A direct identifier, such as a name or a national identity number, identifies a person on its own and is covered here as the contrast. Identifiers of records and entities in data management are MS.MF.',
      explanation:
        'NIST SP 800-188 defines a quasi-identifier as a variable that can be used to identify an individual through association with another variable, and a direct identifier (after ISO/IEC 20889) as an attribute that alone enables unique identification within a specific context. Sweeney (2002), crediting the term to Dalenius, defines it formally as a set of attributes in a table that can be joined with external information to re-identify individuals. Her paper reports an earlier finding from 1990 US census data that 87% of the US population was likely unique on 5-digit ZIP code, gender, and date of birth, and shows how a medical data set without names was re-identified by linking it to a voter list on those attributes.',
      use: 'List the quasi-identifiers before any release: demographics, dates, places, and rare values. Ask which external data sets a recipient could hold. Then treat the quasi-identifiers, by generalising or suppressing them, rather than removing only names and numbers.',
      example:
        'A health table released without names still holds date of birth, sex, and postcode. Joined to a public register that holds the same three fields with names, it re-identifies most of the patients.',
      watchOut:
        'Fact: Sweeney notes that if the data holder misjudges which attributes are quasi-identifiers, the release is less anonymous than intended, and that the risk cannot be fully resolved because the holder cannot know what each recipient knows. Fact: SP 800-188 observes that it is increasingly apparent that all information is potentially identifying. Inference: a fixed list of quasi-identifiers goes out of date as external data grow. Fact: Sweeney’s quasi-identifier can include name and address (Example 2), so her sense is not limited to attributes that fail to identify a person directly; the split between direct identifiers and quasi-identifiers comes from NIST SP 800-188 (S2).',
      authority: 'standard',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['transform', 'use'],
      reviewed: '2026-12-02',
      sources: [
        ['nist-sp-800-188-2023', 'Defines quasi-identifier and direct identifier; all information potentially identifying', 'App. C; §2.2', 'defines'],
        ['sweeney-2002', 'Formal definition; the ZIP, gender, and date of birth finding; re-identification by linking; the data holder’s assumption', 'Definition 2; §1, Example 1; Example 2; Assumption', 'defines'],
      ],
    },
    {
      id: 'k-anonymity',
      title: 'k-anonymity',
      type: 'concept',
      aliases: [],
      definition:
        'A property of a released table that each combination of values of its quasi-identifiers appears in at least k records, so that each person is indistinguishable from at least k minus 1 others on those attributes.',
      scopeNote:
        'A property of a table, reached by de-identification techniques such as generalisation and suppression. l-diversity, a refinement, is covered here. Differential privacy is a guarantee on an analysis process, not a property of a table.',
      explanation:
        'Sweeney (2002) defines it: a table satisfies k-anonymity if and only if each sequence of values in its quasi-identifier appears with at least k occurrences. The aim is to release person-specific data so that linking to other information through the quasi-identifier is limited. It is reached by generalising values (a full postcode to its first digits, a date of birth to a year) and by suppressing rare records. NIST SP 800-188 adds that it is achieved by suppression and output perturbation, and defines l-diversity as a refinement that requires enough diversity of sensitive values within each group to prevent inferential disclosure.',
      use: 'Choose k from the release risk and the recipient. Generalise and suppress quasi-identifiers until every group has at least k records, check that sensitive values vary within each group, and keep successive releases of the same data consistent with each other.',
      example:
        'A table of age band, sex, and district is 5-anonymous: every combination appears at least five times. But in one group of five, every record has the same diagnosis, so anyone who knows a neighbour is in that group learns the diagnosis. l-diversity would reject this group.',
      watchOut:
        'Fact: Sweeney describes attacks on k-anonymous releases: unsorted matching, complementary release, and temporal attacks across releases. Fact: SP 800-188 notes that k-anonymity can be reversed in some instances. Fact: authorities disagree on the genus (S2): Sweeney (Definition 3) and Samarati define k-anonymity as a property of a table, while NIST SP 800-188 (App. C) defines it as a technique. Fact: NIST SP 800-226 states that releases that are not differentially private cannot bound privacy risk. Inference: k-anonymity protects only against linkage on the attributes declared as quasi-identifiers, so a wrong list gives false assurance.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['transform', 'use'],
      reviewed: '2026-12-02',
      sources: [
        ['sweeney-2002', 'Defines k-anonymity; generalised example table; attacks', 'Definition 3; §4.1 to §4.3', 'defines'],
        ['nist-sp-800-188-2023', 'Defines k-anonymity and l-diversity; reversibility in some instances', 'App. C', 'after:sweeney-2002'],
        ['nist-sp-800-226-2025', 'Releases that are not differentially private cannot bound privacy risk', '§1.2'],
        ['samarati-2001', 'Defines k-anonymity: a table satisfies it with respect to a quasi-identifier if each sequence of values in the quasi-identifier projection appears at least k times', '§2, Definition 2.2', 'defines'],
      ],
    },
    {
      id: 'differential-privacy',
      title: 'differential privacy',
      type: 'concept',
      aliases: [{ term: 'DP (privacy)', type: 'abbreviation' }],
      definition:
        'A mathematical definition of privacy for data analyses, under which the probability of any outcome changes by at most a bounded factor whether or not any one individual’s data are included.',
      scopeNote:
        'Covers the definition, its privacy parameter, and the privacy budget. It is a guarantee that a release can satisfy, not a de-identification process, and not a property of a table such as k-anonymity. Training machine learning models under it is ML.LP; the attacks it bounds, such as membership inference, are ML.OP.',
      explanation:
        'NIST SP 800-226 defines it as a mathematical framework that quantifies privacy risk to individuals as a consequence of data collection and release. A mechanism M satisfies ε-differential privacy if, for any two neighbouring data sets that differ in one individual’s data and any set of outcomes, the probability of an outcome under one is at most e to the power ε times its probability under the other. ε is the privacy parameter: it bounds the privacy loss of one analysis, and a privacy budget bounds the total loss across all analyses of a data set. Mechanisms such as the Laplace mechanism add calibrated noise. Guarantees compose: ten analyses at ε = 0.1 have a total budget of 1. The unit of privacy, the choice of what counts as neighbouring data sets, decides whom the guarantee protects. SP 800-188 calls it a rigorous mathematical definition of disclosure.',
      use: 'Use it when statistics, models, or synthetic data are released from sensitive data, especially repeatedly. Fix the unit of privacy (a person, not a record), set a total budget, allocate it across releases, and use vetted libraries rather than writing mechanisms yourself.',
      example:
        'A ministry publishes monthly counts of benefit claimants by district, adding noise to each count for ε = 0.1. Over a year the twelve releases spend a total of 1.2, which the ministry reports with the figures.',
      watchOut:
        'Fact: SP 800-226 says the parameter is an upper bound on privacy loss, not a measurement of it, and names the privacy-utility trade-off as a fundamental tension between privacy and accuracy. Fact: SP 800-226 notes that robust tools, standards, and best practices are not yet easily accessible outside research communities. Opinion: a claim of differential privacy means little unless it states ε and the unit of privacy. Inference: it is often confused with de-identification. Fact: SP 800-226 calls it a definition, which a release satisfies, rather than a process or technique like de-identification.',
      authority: 'standard',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-02',
      sources: [
        ['nist-sp-800-226-2025', 'Defines differential privacy, privacy loss, privacy budget, unit of privacy; formal definition; composition; definition not technique', 'App. A, differential privacy; privacy loss; privacy budget; unit of privacy; §1.2; §2.1', 'after:dwork-2006'],
        ['nist-sp-800-188-2023', 'Differential privacy as a rigorous mathematical definition of disclosure', 'App. C', 'defines'],
      ],
    },

    // SP.PR Privacy principles and rights
    {
      id: 'personal-data',
      title: 'personal data',
      type: 'concept',
      aliases: [{ term: 'personal information', type: 'synonym' }],
      definition: 'An item of information that relates to an identified or identifiable natural person.',
      scopeNote:
        'Jurisdiction: the adopted definition is the EU GDPR’s (Art. 4(1)). US federal usage, followed by NIST, says personally identifiable information (OMB A-130), and ISO/IEC 29100 says PII; these are not aliases, because each regime’s text sets its own scope. Pseudonymisation does not take data out of this category in the EU. Data that are sensitive for other reasons, such as trade secrets, are SP.CL. The condition in which people keep control over information about them is data privacy (SP.PR); an incident that compromises personal data is a personal data breach.',
      explanation:
        'The GDPR defines personal data as any information relating to an identified or identifiable natural person, the data subject. A person is identifiable if they can be identified directly or indirectly, in particular by an identifier such as a name, an identification number, location data, or an online identifier, or by factors specific to their physical, physiological, genetic, mental, economic, cultural, or social identity. Recital 26 judges identifiability by the means reasonably likely to be used. NIST SP 800-53 and SP 800-188, after OMB A-130, define personally identifiable information as information that can be used to distinguish or trace an individual’s identity, alone or combined with other information that is linked or linkable to a specific individual. Every privacy principle and right applies to data in this category.',
      use: 'Inventory which data sets and fields are personal data, including indirect identifiers and derived data such as device identifiers and inferred attributes. Recheck when data sets are combined, because a join can make data identifiable that were not before.',
      example:
        'A delivery firm’s parcel-scan table holds no names, only a device identifier, a timestamp, and the coordinates of each doorstep. Because the coordinates and the device can be linked to a customer, the table is personal data.',
      watchOut:
        'Fact: GDPR Recital 26 keeps pseudonymised data inside the definition. Fact: the GDPR speaks of information relating to a person; the OMB definition used by NIST speaks of information that can distinguish or trace identity. Inference: the two usually coincide but are drafted differently, so whether a field counts can differ between regimes; check the one that applies. Opinion: treat data about a person’s behaviour or devices as personal unless shown otherwise.',
      authority: 'standard',
      roles: [],
      foundation: true,
      lifecycle: ['acquire', 'use'],
      reviewed: '2026-12-02',
      sources: [
        ['eu-gdpr-2016', 'Legal definition of personal data and identifiability; means reasonably likely to be used', 'Art. 4(1); Recital 26', 'defines'],
        ['nist-sp-800-53r5-2020', 'Defines personally identifiable information (OMB A-130)', 'App. A Glossary, personally identifiable information'],
        ['nist-sp-800-188-2023', 'Defines personally identifiable information (A-130) and personal data (ISO/TS 25237)', 'App. C', 'after:iso-ts-25237-2008'],
      ],
    },
    {
      id: 'data-subject',
      title: 'data subject',
      type: 'concept',
      aliases: [],
      definition: 'A natural person who is identified or identifiable from the personal data being processed.',
      scopeNote:
        'Jurisdiction: the term is the EU GDPR’s (Art. 4(1)); ISO/IEC 29100 says PII principal. People who own or look after data are roles in GV.OA, not data subjects.',
      explanation:
        'The GDPR introduces the data subject inside its definition of personal data: the identified or identifiable natural person to whom the information relates. NIST SP 800-188, after ISO/TS 25237, defines data subjects as the persons to whom data refer. ISO/IEC 29100:2024 calls the same person the PII principal. The rights in chapter III of the GDPR, titled Rights of the data subject, belong to this person, and de-identification is defined as removing the association between identifying data and the data subject.',
      use: 'For each data set, name the kinds of data subject it holds: customers, employees, patients, children, contacts. Each kind may bring different rules, and requests to exercise rights must be traced to every record about the person who asks.',
      example:
        'A school attendance table has the pupils as data subjects, but also the parents named as emergency contacts and the teachers recorded as taking the register. A request from a parent concerns the contact fields, not the pupil’s attendance.',
      watchOut:
        'Fact: the GDPR definition covers natural persons only. Inference: data about companies are not personal data, but data about a sole trader or an employee’s work contact details can be. Inference: one record can concern several data subjects, so access and deletion requests need care not to expose or remove another person’s data.',
      authority: 'standard',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'information-records-manager', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['acquire'],
      reviewed: '2026-12-02',
      sources: [
        ['eu-gdpr-2016', 'Data subject defined within the definition of personal data; chapter III rights of the data subject', 'Art. 4(1); ch. III heading', 'defines'],
        ['nist-sp-800-188-2023', 'Defines data subjects as persons to whom data refer (ISO/TS 25237)', 'App. C', 'after:iso-ts-25237-2008'],
        ['iso-iec-29100-2024', 'Uses PII principal for the person the PII relates to', 'cl. 3.1 to 3.4'],
      ],
    },
    {
      id: 'consent',
      title: 'consent',
      type: 'concept',
      aliases: [],
      definition: 'A freely given, specific, and informed agreement by a person to the processing of their personal data.',
      scopeNote:
        'Covers a person’s agreement to the processing of data about them. Informed consent to take part in research is a related but separate concept (GV.ET). Jurisdiction: in the EU GDPR, consent is one of several lawful bases for processing (Art. 6(1)), not always required.',
      explanation:
        'ISO/IEC 29100:2024 defines consent as a PII principal’s freely given, specific, and informed agreement to the processing of their PII. The GDPR adds that it must be an unambiguous indication of the data subject’s wishes, given by a statement or a clear affirmative action (Art. 4(11)). Article 7 requires the controller to be able to demonstrate consent, a request clearly distinguishable from other matters when consent is given in a written declaration that also covers them, and a right to withdraw at any time that is as easy as giving consent. NIST SP 800-53 control PT-4 asks for mechanisms for individuals to consent before collection, and its discussion says consent transfers some privacy risk to the individual, so organisations should consider whether people can understand the risks they accept and whether they can revoke consent.',
      use: 'Rely on consent only where the person has a real choice. Ask separately for each purpose, record what was agreed, when, and how, make withdrawal as easy as agreement, and make sure a withdrawal reaches every downstream copy and process.',
      example:
        'A fitness app asks, with an unticked box, whether the user agrees to share workout data with research partners. The answer and its time are stored with the account; when the user later withdraws in settings, the next export to partners leaves the user’s data out.',
      watchOut:
        'Fact: authorities differ in detail: ISO/IEC 29100 requires agreement that is freely given, specific, and informed; the GDPR also requires it to be unambiguous and given by a statement or clear affirmative action. Fact: GDPR Art. 7(3) allows withdrawal at any time. Fact: PT-4 asks organisations to consider whether other controls would mitigate privacy risk more effectively than consent. Inference: a pre-ticked box, or consent bundled into terms of service, is weak evidence of agreement. Inference: consent is often taken to be required for all processing. It is one of the six lawful bases under the GDPR; many purposes rest on another basis, such as contract or legal obligation (see lawful basis (for processing)).',
      authority: 'standard',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-product-manager', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'use'],
      reviewed: '2026-12-02',
      sources: [
        ['iso-iec-29100-2024', 'Defines consent', 'cl. 3.4', 'defines'],
        ['eu-gdpr-2016', 'Legal definition of consent; conditions for consent; withdrawal; consent as one lawful basis', 'Art. 4(11); Art. 6(1); Art. 7', 'defines'],
        ['nist-sp-800-53r5-2020', 'Consent mechanisms before collection; risk transfer; revocation', 'PT-4'],
      ],
    },
    {
      id: 'data-minimisation',
      title: 'data minimisation',
      type: 'concept',
      aliases: [{ term: 'data minimization', type: 'variant' }],
      definition:
        'A privacy principle that personal data are limited to what is adequate, relevant, and necessary for the purposes for which they are processed.',
      scopeNote:
        'Jurisdiction: the adopted wording is the EU GDPR’s (Art. 5(1)(c)). Data minimisation limits how much data about people are collected and kept; purpose limitation limits what they may be used for; least privilege limits who may access data that exist (SP.AC). Setting retention periods in general is GV.RR. The justification for processing is its lawful basis (SP.PR); minimization limits how much data that justification covers.',
      explanation:
        'The GDPR requires personal data to be adequate, relevant, and limited to what is necessary in relation to the purposes for which they are processed. NIST SP 800-53 (SA-8(33)) states the principle of minimisation as processing only personally identifiable information that is directly relevant and necessary to an authorised purpose, and keeping it only as long as necessary. ISO/IEC 29100:2024 lists data minimisation among its privacy principles (6.5). GDPR Art. 25 asks controllers to build measures such as pseudonymisation into processing to implement principles such as data minimisation, and SP 800-53 SI-19(1) describes de-identifying a data set at collection by not collecting the identifying data.',
      use: 'For each field, name the purpose that needs it, and drop the field if there is none. Collect less precise forms where they suffice (a year of birth, not a date), remove fields that downstream uses do not need, aggregate early, and delete when the purpose is met.',
      example:
        'A newsletter sign-up form asked for name, date of birth, phone, and postal address. Sending the newsletter needs only an email address, and age matters only to confirm the reader is an adult, so the form now asks for an email address and a yes-or-no adult check.',
      watchOut:
        'Fact: NIST’s principle includes keeping data only as long as necessary; the GDPR puts that in a separate principle, storage limitation (Art. 5(1)(e)). Inference: might be useful later is not a purpose, so data minimisation pulls against exploratory analytics and machine learning that want every feature; stating purposes and de-identifying are the usual reconciliations. Inference: it is often confused with least privilege, which restricts access to data that exist; data minimisation asks whether the data should exist at all.',
      authority: 'standard',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-product-manager', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'acquire'],
      reviewed: '2026-12-02',
      sources: [
        ['eu-gdpr-2016', 'Legal statement of data minimisation; storage limitation; design measures to implement it', 'Art. 5(1)(c), 5(1)(e); Art. 25(1)', 'defines'],
        ['nist-sp-800-53r5-2020', 'Principle of minimisation, including retention; de-identification at collection', 'SA-8(33); SI-19(1)', 'defines'],
        ['iso-iec-29100-2024', 'Data minimization listed as a privacy principle (contents only read)', 'Contents, 6.5'],
      ],
    },
    {
      id: 'purpose-limitation',
      title: 'purpose limitation',
      type: 'concept',
      aliases: [],
      definition:
        'A privacy principle that personal data are collected for specified, explicit, and legitimate purposes and not further processed in ways incompatible with those purposes.',
      scopeNote:
        'Jurisdiction: the adopted wording is the EU GDPR’s (Art. 5(1)(b)). Purpose limitation governs what data may be used for; data minimisation governs how much is collected for those purposes. Whether processing may happen at all is decided by its lawful basis (SP.PR); purpose limitation then bounds what the data may be used for.',
      explanation:
        'The GDPR requires personal data to be collected for specified, explicit, and legitimate purposes and not further processed in a manner incompatible with them; further processing for archiving in the public interest, scientific or historical research, or statistics is not considered incompatible, subject to the safeguards of Art. 89(1). NIST SP 800-53 control PT-3 asks organisations to identify and document the purposes for processing personally identifiable information, describe them in privacy notices, restrict processing to what is compatible with them, and monitor changes; enhancement PT-3(1) attaches data tags carrying the purposes to data elements, so a system can tell whether a change in processing is compatible. ISO/IEC 29100:2024 has a principle titled purpose legitimacy and specification (6.3).',
      use: 'Record the purposes of each data set in its catalogue entry, tag data with their permitted purposes, and check compatibility before any new use, such as a new model or report. If the new purpose is incompatible, it needs its own basis.',
      example:
        'Phone numbers collected to send delivery updates are tagged with the purpose delivery. When the marketing team asks to use them for campaigns, the check flags an incompatible purpose, and the team must first obtain consent.',
      watchOut:
        'Fact: the GDPR names research, archiving, and statistics as further purposes that are not incompatible, subject to Art. 89(1) safeguards. Fact: PT-3(1) uses data tags so that purposes travel with the data. Inference: once data land in a shared platform without purpose tags, the purpose they were collected for is lost, and incompatible reuse becomes invisible.',
      authority: 'standard',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-product-manager', level: 'core' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'information-records-manager', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'use'],
      reviewed: '2026-12-02',
      sources: [
        ['eu-gdpr-2016', 'Legal statement of purpose limitation; compatible further processing', 'Art. 5(1)(b); Art. 89(1)', 'defines'],
        ['nist-sp-800-53r5-2020', 'Identify, document, and restrict processing purposes; data tagging of purposes', 'PT-3; PT-3(1)'],
        ['iso-iec-29100-2024', 'A principle titled purpose legitimacy and specification (contents only read)', 'Contents, 6.3'],
      ],
    },
    {
      id: 'privacy-impact-assessment',
      title: 'privacy impact assessment',
      type: 'technique',
      aliases: [
        { term: 'PIA', type: 'abbreviation' },
        { term: 'data protection impact assessment', type: 'synonym' },
        { term: 'DPIA', type: 'abbreviation' },
      ],
      definition:
        'An analysis of how a system, project, or process will handle personal data, to check that the handling conforms to privacy requirements and to determine and treat its privacy risks before processing begins.',
      scopeNote:
        'Covers assessing privacy impact. Jurisdiction: data protection impact assessment is the EU GDPR’s name (Art. 35). Assessing the wider impact of an AI system on people is AI system impact assessment (GV.ET); tracing the downstream effect of a change to data is impact analysis (MS.LP). the general process of identifying, analyzing, and evaluating risks is risk assessment (GV.RC); the risk a PIA treats is privacy risk.',
      explanation:
        'NIST SP 800-53, after OMB A-130, defines it as an analysis of how information is handled to ensure the handling conforms to applicable legal, regulatory, and policy requirements regarding privacy, and to determine the risks and effects of collecting, using, storing, disclosing, and disposing of information in identifiable form. Control RA-8 requires one before developing or procuring technology that processes such information, and before starting certain new collections of it, and notes that it is both an analysis and a formal document. ISO/IEC 29134:2023 gives guidelines for the assessment process and for the structure and content of its report. The GDPR requires a data protection impact assessment, before processing, wherever processing is likely to result in a high risk to people’s rights and freedoms; it must contain at least a description of the processing and its purposes, an assessment of necessity and proportionality, an assessment of the risks, and the measures to address them.',
      use: 'Start while the design can still change. Describe the data flows and purposes, test each element for necessity, identify risks to the people concerned, choose measures such as minimisation, de-identification, or restricted access, record the decision, and revisit it when the processing changes.',
      example:
        'Before launching a model that predicts customer churn from call recordings, a telecoms team runs an assessment. It finds that callers often mention their health, so the design adds automatic redaction of transcripts and drops the plan to keep raw audio for two years.',
      watchOut:
        'Fact: the triggers differ: the GDPR requires the assessment where high risk is likely, while RA-8 requires one for US federal systems before developing or procuring technology that processes such information, and before starting certain new collections of it. Fact: RA-8 treats the assessment as both an analysis and a document. Inference: an assessment written after the system is built becomes paperwork; its value lies in changing the design.',
      authority: 'standard',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-product-manager', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'information-records-manager', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-12-02',
      sources: [
        ['nist-sp-800-53r5-2020', 'Defines privacy impact assessment (OMB A-130); when required; analysis and document', 'App. A, privacy impact assessment; RA-8', 'after:omb-a-130-2016'],
        ['iso-iec-29134-2023', 'Guidelines for the assessment process and the report', 'Introduction (first paragraph); cl. 1', 'defines'],
        ['eu-gdpr-2016', 'Data protection impact assessment: when required and minimum content', 'Art. 35(1), 35(7)'],
      ],
    },
    // SP.CL Security goals
    {
      id: 'threat',
      title: 'threat',
      type: 'concept',
      aliases: [{ term: 'security threat', type: 'synonym' }],
      definition:
        'A circumstance, event, or potential action that could harm an organization’s operations, assets, or people, for example through unauthorized access to information, its disclosure, modification, or destruction, or a denial of service.',
      scopeNote:
        'Covers the potential for harm. The weakness a threat exploits is a vulnerability; the chance and size of the resulting loss is risk, which a risk assessment (GV.RC) estimates. A threat from people who already hold authorized access is an insider threat.',
      explanation:
        'DAMA-DMBOK2 defines a threat as a potential offensive action that could be taken against an organization, and adds that threats can be internal or external and are not always malicious. FIPS 200, adapting the CNSS glossary, defines it more broadly as any circumstance or event with the potential to adversely impact organizational operations, assets, or individuals through an information system, by unauthorized access, destruction, disclosure, modification of information, or denial of service. FIPS 200 also gives a second sense: the potential for a threat source to exploit a particular vulnerability. Threats are listed and matched to vulnerabilities so that controls can be chosen against the ones that matter.',
      use: 'List the threats to a data set or platform before choosing controls: who or what could harm it, and how. For each threat, note the vulnerabilities it could exploit and the control that prevents it or limits the damage, as DMBOK2 recommends.',
      example:
        'For a customer database, the team lists three threats: an external attacker exploiting an unpatched server, an employee emailing an export to a personal account, and a storage failure during a busy period. Each threat is matched to a control: patching, outbound data monitoring, and replication.',
      watchOut:
        'Fact: DMBOK2 frames a threat as an offensive action; FIPS 200 frames it as any circumstance or event, including accidents and natural events (S2). Fact: DMBOK2 also says an occurrence of a threat is called an attack surface; in common security usage, attack surface means the set of points where a system can be attacked, so treat that sentence with care. Inference: a threat with no matching vulnerability poses little risk, so threats and vulnerabilities are assessed together.',
      authority: 'standard',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['store', 'use'],
      reviewed: '2026-12-10',
      sources: [
        ['dama-dmbok2-2017', 'Threat as a potential offensive action against an organization; internal or external, not always malicious; matched to capabilities', 'ch. 7, §1.3.2 Threat, p. 223', 'defines'],
        ['fips-200-2006', 'Threat as any circumstance or event with the potential to adversely impact operations, assets, or individuals through an information system', 'App. A Terms and Definitions, Threat', 'after:cnssi-4009-2003'],
      ],
    },
    {
      id: 'vulnerability',
      title: 'vulnerability',
      type: 'concept',
      aliases: [{ term: 'security vulnerability', type: 'synonym' }],
      definition:
        'A weakness in a system, its security procedures, internal controls, or implementation that a threat source could exploit or trigger to compromise it.',
      scopeNote:
        'Covers the weakness itself. What could exploit it is a threat; the likely loss is risk, estimated in a risk assessment (GV.RC).',
      explanation:
        'DAMA-DMBOK2 defines a vulnerability as a weakness or defect in a system that allows it to be successfully attacked and compromised, in effect a hole in an organization’s defenses. FIPS 200, adapting the CNSS glossary, defines it as a weakness in an information system, system security procedures, internal controls, or implementation that could be exploited or triggered by a threat source. The FIPS wording makes clear that weaknesses lie in procedures and controls as well as in software. DMBOK2 gives examples from both: out-of-date security patches, weak passwords on web pages, and users not trained to ignore attachments from unknown senders.',
      use: 'Look for vulnerabilities in technology, procedures, and people, not only in code. Rank them by the threats that could exploit them and the harm that would follow, and fix or mitigate the highest first.',
      example:
        'A test environment holds a full copy of production customer data, with weaker access controls than production. The copy is a vulnerability: an attacker who breaches the test system reaches real data. The team replaces the copy with masked data.',
      watchOut:
        'Fact: DMBOK2 notes that non-production environments are often more vulnerable than production, which is why production data should be kept out of them. Inference: a vulnerability that no plausible threat can reach may matter less than one that is easy to exploit, so a count of vulnerabilities alone says little about risk.',
      authority: 'standard',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['store', 'use'],
      reviewed: '2026-12-10',
      sources: [
        ['dama-dmbok2-2017', 'Vulnerability as a weakness or defect in a system that allows it to be attacked and compromised; examples', 'ch. 7, §1.3.1 Vulnerability, p. 223', 'defines'],
        ['fips-200-2006', 'Vulnerability as a weakness in a system, security procedures, internal controls, or implementation exploitable by a threat source', 'App. A Terms and Definitions, Vulnerability', 'after:cnssi-4009-2003'],
      ],
    },
    {
      id: 'availability-security',
      title: 'availability (security)',
      type: 'concept',
      aliases: [],
      definition:
        'A property of information and of the systems that hold it of being accessible and usable on demand, in a timely and reliable way, by an authorized entity.',
      scopeNote:
        'Covers availability as one of the three properties information security preserves, with confidentiality and integrity (security). The engineering measure of how often a data system or service is up is availability (system), AS.AP.',
      explanation:
        'ISO/IEC 27000:2026 defines availability as the property of being accessible and usable on demand by an authorized entity. FIPS 199, quoting the US federal definition (44 U.S.C. 3542), defines it as ensuring timely and reliable access to and use of information, and defines a loss of availability as the disruption of access to or use of information or an information system. FIPS 199 rates the impact of such a loss as low, moderate, or high, separately from confidentiality and integrity. Backups, replication, and failover provide it; a denial-of-service attack or a ransomware attack takes it away.',
      use: 'Rate the availability need of each data set from the harm an outage would cause, then choose recovery targets and controls to match. Check that security controls, such as encryption or strict access rules, do not themselves leave authorized users unable to reach the data.',
      example:
        'A hospital rates the availability of its medication records as high, because staff cannot treat patients safely without them. It keeps a replica in a second site and tests a restore every quarter. Its archive of old invoices is rated low and is restored only on request.',
      watchOut:
        'Fact: the ISO wording ties availability to an authorized entity; the FIPS 199 wording stresses timeliness and reliability (S2). Inference: data that are encrypted under a lost key, or locked by over-strict access rules, are confidential but unavailable, so a security decision weighs all three properties. Fact: the uptime percentages used in service agreements measure availability (system), not this property directly.',
      authority: 'standard',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['store', 'use'],
      reviewed: '2026-12-10',
      sources: [
        ['iso-iec-27000-2026', 'Availability as the property of being accessible and usable on demand by an authorized entity', 'cl. 3.4', 'defines'],
        ['fips-199-2004', 'Availability as ensuring timely and reliable access to and use of information; what a loss of availability means', '§3 Security objectives, Availability; App. A', 'after:fisma-2014'],
      ],
    },
    {
      id: 'authenticity-security',
      title: 'authenticity (security)',
      type: 'concept',
      aliases: [],
      definition:
        'A property of data, or of an entity, of being genuine, so that its claimed origin can be verified and trusted.',
      scopeNote:
        'Covers the property. The act of verifying who a user, process, or device is, is authentication (SP.AC). That data have not been changed is integrity (security).',
      explanation:
        'RFC 4949 defines authenticity as the property of being genuine and able to be verified and be trusted. NIST SP 800-38D defines it, for data, as the property that data originated from its purported source. In cryptography, authenticity of data is shown with a message authentication code or a digital signature: anyone with the right key can check that the data came from whoever holds the signing or shared key. Authentication is the process that checks this property for a user or a message.',
      use: 'Ask for authenticity whenever data from outside a trust boundary will drive a decision: files received from partners, software updates, or messages between services. Require a signature or an authentication tag, and reject data that fail the check.',
      example:
        'A bank receives a daily payments file from a clearing house. The file is signed with the clearing house’s private key. Before loading it, the bank verifies the signature with the clearing house’s public key, so a file planted by someone else is rejected.',
      watchOut:
        'Fact: RFC 4949 is an Informational RFC, not an Internet standard; NIST SP 800-38D gives the data-origin sense used in cryptography. Inference: authenticity and integrity are usually checked together by one mechanism, but they answer different questions: who sent it, and whether it was changed. Fact: archival practice uses authenticity in a wider sense, the trustworthiness of a record as what it claims to be over time.',
      authority: 'standard',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'information-records-manager', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'use'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-sp-800-38d-2007', 'Authenticity as the property that data originated from its purported source', '§4.1 Definitions and Abbreviations, Authenticity', 'defines'],
        ['shirey-rfc4949-2007', 'Authenticity as the property of being genuine and able to be verified and be trusted', '§4 Definitions, $ authenticity', 'defines'],
      ],
    },
    {
      id: 'non-repudiation',
      title: 'non-repudiation',
      type: 'concept',
      aliases: [
        { term: 'nonrepudiation', type: 'variant' },
        { term: 'non-repudiation service', type: 'synonym' },
      ],
      definition:
        'A security service that gives a third party verifiable evidence of the origin and integrity of data, so that the entity that sent or signed them cannot later falsely deny having done so.',
      explanation:
        'FIPS 186-5 defines it as a service that provides assurance of the integrity and origin of data in such a way that a third party can verify them as having originated from a specific entity holding the private key. RFC 4949 defines a non-repudiation service as protection against false denial of involvement in an association, and separates two kinds: proof of origin, against a sender who denies sending, and proof of receipt, against a recipient who denies receiving. Digital signatures provide it, because only the holder of the private key can create a signature that verifies with the matching public key.',
      use: 'Require it where a party may later dispute an action that has legal or financial weight: approving a payment, submitting a regulatory filing, or accepting a contract. Use digital signatures with keys held only by the signer, and keep the signed data, signatures, and certificates long enough to settle a dispute.',
      example:
        'A supplier signs each electronic invoice with its private key. Months later, it claims one invoice was never sent. The buyer produces the invoice and its signature, which verifies with the supplier’s certificate, showing that it came from the supplier and was not changed.',
      watchOut:
        'Fact: FIPS 186-5 ties the service to possession of the private key; RFC 4949 defines it by the false denial it protects against (S2). Inference: non-repudiation is only as strong as the control of the private key; a shared or stolen key lets the signer credibly deny. Inference: a symmetric message authentication code cannot provide it, because both parties hold the same key.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'information-records-manager', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['fips-186-5-2023', 'Non-repudiation as a service assuring the integrity and origin of data, verifiable by a third party', '§2.1 Glossary, Non-repudiation', 'defines'],
        ['shirey-rfc4949-2007', 'Non-repudiation service as protection against false denial of involvement; proof of origin and proof of receipt', '§4 Definitions, $ non-repudiation service, sense 1', 'defines'],
      ],
    },
    {
      id: 'data-loss-prevention',
      title: 'data loss prevention',
      type: 'design',
      aliases: [
        { term: 'DLP', type: 'abbreviation' },
        { term: 'data leakage prevention', type: 'synonym' },
      ],
      definition:
        'A set of capabilities and procedures that identify, monitor, and protect sensitive data in use, in motion, and at rest, so that they do not leave a security boundary without authorization.',
      scopeNote:
        'Covers the protective capability. Restoring data that were lost through deletion or failure is backup and recovery (AS.OP). Deciding which data are sensitive is data classification (security).',
      explanation:
        'The CNSS glossary (CNSSI 4009-2022), as given in the NIST CSRC glossary, defines it as a system’s ability to identify, monitor, and protect data in use, data in motion, and data at rest, through content inspection and contextual analysis within a central management framework. The CISA NICCS glossary defines it more briefly as a set of procedures and mechanisms to stop sensitive data from leaving a security boundary. In practice the capability sits on endpoints, on network gateways, and in storage and cloud services. It matches content against rules, such as patterns for card numbers or classification labels, and blocks, encrypts, or reports a transfer that breaks a rule.',
      use: 'Use it after data are classified, so that rules can target what matters. Start by monitoring and reporting, tune the rules to cut false alarms, and only then block. Review the reports with the data owners.',
      example:
        'An insurer labels claim files that hold medical details as restricted. Its rules flag any email with a restricted attachment sent outside the company. In the first month the rules only report; after tuning, they block such emails and tell the sender how to use the approved secure transfer service.',
      watchOut:
        'Fact: the CNSS definition frames it as a capability of a system; NICCS frames it as procedures and mechanisms (S2). Inference: content rules catch known patterns but miss sensitive data in unusual formats, such as photographs of documents, so it reduces leaks rather than preventing all of them. Opinion: heavy blocking without tuning pushes staff towards unsanctioned workarounds.',
      authority: 'emerging',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'database-administrator', level: 'adjacent' },
      ],
      lifecycle: ['use', 'store'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-csrc-glossary', 'Data loss prevention as a system’s ability to identify, monitor, and protect data in use, in motion, and at rest (CNSSI 4009-2022, from CNSSI 1011)', 'term: data loss prevention', 'after:cnssi-4009-2022'],
        ['cisa-niccs-glossary', 'Data loss prevention as a set of procedures and mechanisms to stop sensitive data from leaving a security boundary', 'entry: Data Loss Prevention', 'defines'],
      ],
    },
    // SP.AC Access control
    {
      id: 'separation-of-duties',
      title: 'separation of duties',
      type: 'concept',
      aliases: [
        { term: 'SoD', type: 'abbreviation' },
        { term: 'separation of duty', type: 'variant' },
        { term: 'segregation of duties', type: 'synonym' },
      ],
      definition:
        'A security principle that divides sensitive combinations of duties among different people, so that no single user holds enough privileges to misuse a system alone.',
      explanation:
        'NIST SP 800-192 defines it as the principle that no user should be given enough privileges to misuse the system on their own, with the example that the person authorizing a paycheck should not also prepare it. Crampton defines it as a control principle in management whereby sensitive combinations of duties are partitioned between different individuals. NIST describes two ways to enforce it: statically, by defining conflicting roles that one user may not hold together, and dynamically, by checking at access time, as in a two-person rule. Role-based access control expresses these rules as constraints on role membership and activation.',
      use: 'Identify the combinations of duties that would let one person commit and hide a fraud or a serious error: request and approve, change and deploy, grant access and audit access. Assign them to different roles, mark the roles as mutually exclusive, and check assignments regularly.',
      example:
        'In a data platform, the engineer who writes a pipeline change cannot also approve its release to production, and the administrator who grants access to the finance schema cannot also edit the access log. A periodic review flags any user who holds both roles in a pair.',
      watchOut:
        'Fact: NIST lists several variants, static, dynamic, object-based, operational, and history-based, which differ in when the conflict is checked. Inference: in small teams strict separation may be impractical; compensating controls, such as independent review of logs, take its place. Fact: it differs from least privilege, which limits each user to what one task needs; a user can hold only needed privileges and still hold a conflicting pair.',
      authority: 'standard',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'use'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-sp-800-192-2017', 'Separation of duty as the principle that no user has enough privileges to misuse the system alone; static and dynamic enforcement; variants', 'App. B, Separation of Duty (SOD); §3.1', 'defines'],
        ['crampton-2003', 'Separation of duty as partitioning sensitive combinations of duties between individuals; constraints in RBAC', '§1 Introduction', 'defines'],
      ],
    },
    {
      id: 'multi-factor-authentication',
      title: 'multi-factor authentication',
      type: 'technique',
      aliases: [
        { term: 'MFA', type: 'abbreviation' },
        { term: 'multifactor authentication', type: 'variant' },
      ],
      definition:
        'An authentication that succeeds only when the claimant proves two or more independent factors of different types, such as something they know, something they have, and something they are.',
      explanation:
        'NIST SP 800-63-4 defines it as an authentication system that requires more than one distinct type of authentication factor for successful authentication. It names the three types: something you know, such as a password; something you have, such as a device holding a cryptographic key; and something you are, such as a fingerprint. Two instances of the same type, such as a PIN and a password, remain single-factor. ITU-T X.1254, taking its wording from ISO/IEC 19790, defines it as authentication with at least two independent authentication factors. Because an attacker must now steal or defeat factors of different kinds, a guessed or phished password alone no longer opens the account.',
      use: 'Require it for every account that can reach sensitive data or change systems: administrators, service consoles, remote access, and data exports. Prefer factors that resist phishing, such as hardware keys, and plan how users recover when they lose a factor.',
      example:
        'A data engineer signs in to the cloud console with a password and then touches a hardware security key. Later, an attacker phishes her password, but the sign-in fails, because the attacker does not have the key.',
      watchOut:
        'Fact: NIST SP 800-63-4 says biometrics should be used only as part of multi-factor authentication with a physical authenticator. Fact: two-factor authentication is the case with exactly two factors. Inference: factors are not equally strong; a code sent by text message can be intercepted or redirected, so the second factor matters as much as the count.',
      authority: 'standard',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-sp-800-63-4-2025', 'Multi-factor authentication as requiring more than one distinct type of authentication factor; the three factor types; biometrics only with a physical authenticator', 'App. Definitions, multi-factor authentication (MFA); §2', 'defines'],
        ['itu-t-x1254-2020', 'Multifactor authentication as authentication with at least two independent authentication factors', 'cl. 3.1.13', 'after:iso-iec-19790-2012'],
      ],
    },
    {
      id: 'insider-threat',
      title: 'insider threat',
      type: 'concept',
      aliases: [],
      definition:
        'A threat that a person who has or had authorized access to an organization’s assets will use that access, maliciously or unintentionally, in a way that harms the organization.',
      explanation:
        'NIST SP 800-53, adapting the CNSS glossary, defines it as the threat that an insider will use their authorized access, wittingly or unwittingly, to do harm to the security of organizational operations and assets, individuals, other organizations, and the Nation. The CERT National Insider Threat Center defines it as the potential for an individual who has or had authorized access to an organization’s critical assets to use that access, maliciously or unintentionally, to act in a way that could negatively affect the organization. Both include accidents as well as malice, and CERT includes former staff and contractors. Because the insider already holds valid access, perimeter defenses do not stop it; least privilege, separation of duties, monitoring, and prompt removal of access do.',
      use: 'Treat insiders as a distinct threat in a data protection plan. Limit access to what each role needs, separate sensitive duties, log and review access to critical data, and remove access as soon as someone leaves or changes role.',
      example:
        'A departing analyst downloads a customer list the week before leaving. Monitoring flags the unusual export volume, the access is reviewed, and the account is disabled on the last working day rather than a month later.',
      watchOut:
        'Fact: CERT’s definition counts people who had access in the past; the NIST wording speaks of an insider with authorized access (S2). Fact: CERT also defines insider risk, the impact and likelihood of an insider threat being realized. Opinion: monitoring staff raises privacy and trust concerns, so the program should be proportionate and transparent; NIST SP 800-53 notes that using human resources records in such programs can raise significant privacy concerns.',
      authority: 'emerging',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-sp-800-53r5-2020', 'Insider threat as an insider using authorized access, wittingly or unwittingly, to do harm [CNSSI 4009, Adapted]; privacy concern of HR records', 'App. A Glossary, insider threat; PM-12 discussion', 'after:cnssi-4009-2022'],
        ['cert-csg-7-2022', 'Insider threat as the potential for a person who has or had authorized access to use it, maliciously or unintentionally, to harm the organization; insider risk', 'Glossary, Insider Threat; Introduction', 'defines'],
      ],
    },
    {
      id: 'discretionary-access-control',
      title: 'discretionary access control',
      type: 'design',
      aliases: [{ term: 'DAC', type: 'abbreviation' }],
      definition:
        'An access control model, enforced over all subjects and objects of a system, under which a subject that has been granted access to information may, at its own discretion, pass the information on, grant its privileges to others, or change the security attributes that govern access.',
      explanation:
        'NIST SP 800-53 defines it as an access control policy enforced over all subjects and objects in a system, where a subject granted access can pass the information to others, grant its privileges, change security attributes, or change the rules governing access. The Trusted Computer System Evaluation Criteria (TCSEC, 1985) define it as a means of restricting access to objects based on the identity of subjects or the groups they belong to, discretionary in the sense that a subject with a permission can pass it on. File permissions set by a file’s owner are the familiar case. NIST SP 800-53 notes that, under it, subjects are not constrained in what they do with information once they have access.',
      use: 'Recognize it where owners grant access to their own objects: shared drives, database object grants, and collaboration tools. Where data are sensitive, combine it with mandatory rules or central review, because owners may share more widely than policy allows.',
      example:
        'An analyst creates a table in a shared database and grants read access to a colleague in another team. No administrator is involved: the grant is at the owner’s discretion. A quarterly review later finds that the table holds personal data and the grant is withdrawn.',
      watchOut:
        'Fact: NIST frames it as a policy; the TCSEC frames it as a means of restricting access (S2). Fact: the TCSEC is a historical 1985 standard; the research record for this entry notes that it was withdrawn (cancelled) in 2002, which the author did not confirm in this reading. Inference: because a subject can copy what it reads, the model cannot stop information spreading beyond the owner’s intent, which is the gap mandatory access control closes.',
      authority: 'standard',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-sp-800-53r5-2020', 'Discretionary access control as a policy under which a subject granted access can pass it on, grant privileges, or change attributes; AC-3(4) discussion', 'App. A Glossary, discretionary access control; AC-3(4)', 'defines'],
        ['dod-5200-28-std-1985', 'Discretionary access control as restricting access by the identity of subjects or groups, discretionary because permissions can be passed on', 'Glossary, Discretionary Access Control', 'defines'],
      ],
    },
    {
      id: 'mandatory-access-control',
      title: 'mandatory access control',
      type: 'design',
      aliases: [{ term: 'MAC (access control)', type: 'abbreviation' }],
      definition:
        'An access control model, enforced uniformly across all subjects and objects of a system, that decides access from security labels, such as the sensitivity of the information and the clearance of the subject, and does not let a subject pass on information or privileges at its own discretion.',
      explanation:
        'NIST SP 800-53 defines it as an access control policy uniformly enforced across all subjects and objects within a system, under which a subject granted access is constrained from passing information to unauthorized subjects, granting its privileges, or changing security attributes or access rules. The TCSEC (1985) define it as a means of restricting access to objects based on the sensitivity, represented by a label, of the information they hold and the formal clearance of subjects. Only a security administrator sets the rules and labels; users cannot override them.',
      use: 'Use it where policy must hold regardless of what users choose: classified or highly regulated data, and systems that separate tenants. Label data by sensitivity, give subjects clearances, and let the system enforce the comparison on every access.',
      example:
        'A defense contractor labels documents as public, internal, or secret, and gives each engineer a clearance. An engineer cleared to internal cannot open a secret document, and cannot copy content from a secret document into an internal one, whoever owns the files.',
      watchOut:
        'Fact: NIST defines it by uniform enforcement and the constraints on subjects; the TCSEC define it by labels and clearances (S2). Fact: the TCSEC is a historical standard; the research record notes that it was withdrawn (cancelled) in 2002, which the author did not confirm in this reading. Inference: strict label rules are costly to administer and can block legitimate work, so many systems combine them with discretionary or role-based control. The abbreviation MAC also means message authentication code in cryptography.',
      authority: 'standard',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-sp-800-53r5-2020', 'Mandatory access control as a policy uniformly enforced across all subjects and objects, constraining what subjects may pass on; AC-3(3)', 'App. A Glossary, mandatory access control; AC-3(3)', 'defines'],
        ['dod-5200-28-std-1985', 'Mandatory access control as restricting access by the sensitivity label of information and the clearance of subjects', 'Glossary, Mandatory Access Control', 'defines'],
      ],
    },
    // SP.CR Cryptography
    {
      id: 'public-key-cryptography',
      title: 'public-key cryptography',
      type: 'technique',
      aliases: [
        { term: 'asymmetric cryptography', type: 'synonym' },
        { term: 'PKC', type: 'abbreviation' },
      ],
      definition:
        'A form of cryptography that uses a pair of related keys, a public key that can be shared and a private key kept secret, with each key used for one of two counterpart operations and the private key infeasible to derive from the public one.',
      explanation:
        'NIST SP 800-56B Rev. 2 defines it as a form of cryptography that uses two related keys, a public key and a private key, such that, given the public key, it is computationally infeasible to derive the private key. RFC 4949 defines asymmetric cryptography, which it says is popularly known as public-key cryptography, as a branch of cryptography whose algorithms use a pair of keys and a different component of the pair for each of two counterpart operations, such as encryption and decryption, or signature creation and verification. It solves the problem of sharing secret keys: anyone can encrypt to, or verify a signature from, the owner of a published public key.',
      use: 'Use it to set up secure connections, to exchange or wrap the symmetric keys that encrypt bulk data, and to sign data and software. Protect the private keys most of all, and bind public keys to their owners with certificates.',
      example:
        'Two companies set up a nightly file exchange. Each publishes a public key. The sender encrypts a fresh symmetric key with the receiver’s public key and encrypts the file with that symmetric key; only the receiver’s private key can recover it.',
      watchOut:
        'Fact: NIST SP 800-56B notes that, for key establishment, it lets parties share a secret without having shared one before. Inference: public-key operations are much slower than symmetric ones, so bulk data are almost always encrypted with a symmetric key that public-key cryptography protects. Inference: the widely used algorithms can be broken by a large quantum computer, which is why new post-quantum algorithms are being standardized.',
      authority: 'standard',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'database-administrator', level: 'adjacent' },
      ],
      lifecycle: ['store', 'use'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-sp-800-56br2-2019', 'Public-key cryptography as cryptography using a related public and private key, the private infeasible to derive', '§3.1 Definitions, Public-key cryptography', 'defines'],
        ['shirey-rfc4949-2007', 'Asymmetric cryptography, popularly public-key cryptography, using a key pair for counterpart operations', '§4 Definitions, $ asymmetric cryptography', 'defines'],
      ],
    },
    {
      id: 'digital-signature',
      title: 'digital signature',
      type: 'concept',
      aliases: [],
      definition:
        'A value computed from a data object with a cryptographic algorithm and the signer’s private key, which any recipient can check with the matching public key to verify the data’s origin and integrity.',
      scopeNote:
        'Covers the cryptographic value. An electronic signature in law, such as a typed name or a scanned signature, need not be cryptographic.',
      explanation:
        'NIST SP 800-57 Part 1 defines a digital signature as the result of a cryptographic transformation of data that, with a supporting infrastructure and policy, provides source authentication, data integrity authentication, and support for signer non-repudiation. RFC 4949 defines it as a value computed with a cryptographic algorithm and associated with a data object so that any recipient can use it to verify the data’s origin and integrity. The signer uses a private key; verifiers use the public key, usually delivered in a certificate. If a single bit of the data changes, the signature no longer verifies.',
      use: 'Sign data and code whose origin must be checkable by others: data files exchanged with partners, software and model releases, audit records, and documents with legal weight. Verify every signature before use, and keep certificates so that old signatures can still be checked.',
      example:
        'A statistics office signs each published data file. A researcher downloads a file from a mirror site and verifies the signature with the office’s public key; it verifies, so the file is the office’s and unchanged.',
      watchOut:
        'Fact: RFC 4949 contrasts a digital signature with a digitized signature, an image of a handwritten one. Inference: a signature proves which key signed, not which person; its value depends on how the private key is protected and how the public key is bound to its owner. Inference: a signature shows the data are unchanged since signing, not that they were correct when signed.',
      authority: 'standard',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'information-records-manager', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-sp-800-57p1r5-2020', 'Digital signature as the result of a cryptographic transformation providing source and integrity authentication and support for non-repudiation', '§2.1 Glossary, Digital signature', 'defines'],
        ['shirey-rfc4949-2007', 'Digital signature as a value computed with a cryptographic algorithm letting any recipient verify origin and integrity', '§4 Definitions, $ digital signature, sense 1', 'defines'],
      ],
    },
    {
      id: 'block-cipher',
      title: 'block cipher',
      type: 'concept',
      aliases: [],
      definition:
        'A cryptographic algorithm that transforms data in fixed-length blocks, each by a permutation selected by a key, so that the same key reverses the transformation.',
      explanation:
        'NIST SP 800-38D defines a block cipher as a parameterized family of permutations on bit strings of a fixed length, where the parameter that selects the permutation is a bit string called the key. RFC 4949 defines it as an encryption algorithm that breaks plain text into fixed-size segments and uses the same key to transform each segment into a fixed-size segment of cipher text. AES is the standard example. Encrypting more than one block needs a mode of operation, such as GCM, which NIST SP 800-38D specifies and which also authenticates the data.',
      use: 'Rely on a standard block cipher, in practice AES, inside a standard authenticated mode such as GCM, through a vetted library. Never design a cipher or a mode yourself, and never reuse a nonce with the same key in GCM.',
      example:
        'A database encrypts each data page with AES in GCM mode. AES transforms 128-bit blocks under a 256-bit key; the mode chains the blocks and adds a tag that reveals any tampering when the page is read.',
      watchOut:
        'Fact: NIST frames it as a family of permutations; RFC 4949 frames it as an encryption algorithm (S2), and RFC 4949 is Informational. Fact: RFC 4949 contrasts block ciphers with stream ciphers. Inference: most real weaknesses come from the mode and its use, such as encrypting each block independently so that patterns show, rather than from the cipher itself.',
      authority: 'standard',
      roles: [
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'data-architect', level: 'core' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-sp-800-38d-2007', 'Block cipher as a parameterized family of permutations on fixed-length bit strings selected by a key; GCM mode', '§4.1 Definitions and Abbreviations, Block Cipher', 'defines'],
        ['shirey-rfc4949-2007', 'Block cipher as an encryption algorithm transforming fixed-size segments with the same key; contrast with stream cipher', '§4 Definitions, $ block cipher', 'defines'],
      ],
    },
    // SP.DI De-identification
    {
      id: 'data-masking',
      title: 'data masking',
      type: 'technique',
      aliases: [{ term: 'masking (data)', type: 'synonym' }],
      definition:
        'A de-identification technique that hides an identifying value, in whole or in part, by removing it or overwriting it with characters or values that carry none of its analytic use.',
      scopeNote:
        'Covers hiding values. Replacing identifiers with consistent surrogates that keep records linkable is pseudonymization; replacing them with random tokens held in a separate vault is tokenization (data protection).',
      explanation:
        'NIST SP 800-188, after El Emam and Arbuckle, defines masking as systematically removing a field or replacing it with a value in a way that does not preserve the analytic utility of the value, such as replacing a phone number with asterisks. ENISA (2018) defines masking as hiding part of an individual’s identifier with random characters or other data, as when a card number is shown with only its last four digits. The two differ in scope: NIST treats the whole field, ENISA a part of it. NIST SP 800-188 also describes data masking tools, built so developers and testers can work with realistic data, which replace designated fields while keeping relationships between tables.',
      use: 'Mask direct identifiers in data shown on screens, printed on receipts, or copied into test and development systems. Do not rely on masking alone to make a data set safe to release: check the remaining attributes for re-identification risk.',
      example:
        'A call center screen shows a caller’s card number as XXXX XXXX XXXX 5239. The agent can confirm the card with the caller without ever seeing the full number.',
      watchOut:
        'Fact: NIST SP 800-188 says data masking tools generally cannot find or modify quasi-identifiers in line with a risk analysis, and provide minimal privacy protection on their own. Fact: NIST and ENISA differ on whether the whole value or only part is hidden (S2). Inference: partially masked values, such as the last four digits, can still be combined with other data to identify someone.',
      authority: 'emerging',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['transform', 'use'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-sp-800-188-2023', 'Masking as removing a field or replacing it without preserving analytic utility; data masking tools and their limits', 'Glossary, masking; §5.2.3 Data Masking Tools', 'after:el-emam-arbuckle-2013'],
        ['enisa-pseudonymisation-2018', 'Masking as hiding part of an identifier with random characters or other data; card-number example', 'Pseudonymisation techniques, Other approaches, p. 29', 'defines'],
      ],
    },
    {
      id: 'tokenization-data-protection',
      title: 'tokenization (data protection)',
      type: 'technique',
      aliases: [{ term: 'tokenisation (data protection)', type: 'synonym' }],
      definition:
        'A pseudonymization technique that replaces identifiers or other sensitive values with randomly generated surrogates, called tokens, that have no mathematical relationship to the originals, so that only a separately held mapping can recover them.',
      scopeNote:
        'Covers the data protection sense. Splitting text into units for language processing is tokenization (text), ML.FR.',
      explanation:
        'The PCI Security Standards Council defines tokenization as a process by which the primary account number (PAN) of a payment card is replaced with a surrogate value called a token; de-tokenization redeems the token for the PAN. ENISA (2018) defines it, in general terms, as replacing data subjects’ identifiers with randomly generated values, known as tokens, without any mathematical relationship to the original identifiers, so that knowing a token is of no use to a third party. The mapping between tokens and originals is kept in a protected store, often called a token vault. Systems that hold only tokens can still join and count records, but a breach of them reveals no card numbers or identifiers.',
      use: 'Tokenize sensitive identifiers as early as possible, at the point of capture, so that downstream systems, analytics, and logs hold only tokens. Restrict de-tokenization to the few systems and people that truly need the original value, and protect and audit the vault.',
      example:
        'An online shop sends each card number to a tokenization service at checkout and stores only the returned token. Its order database, reports, and refunds work on tokens; only the payment service can exchange a token for the card number.',
      watchOut:
        'Fact: the PCI definition covers card numbers only; ENISA covers identifiers in general (S2). Fact: PCI states that a token’s security relies on the infeasibility of finding the PAN from the token alone. Inference: tokenized data remain personal data under laws such as the GDPR, because the organization can reverse them; tokenization reduces exposure, it does not anonymize.',
      authority: 'emerging',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'database-administrator', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'store'],
      reviewed: '2026-12-10',
      sources: [
        ['pci-ssc-tokenization-2011', 'Tokenization as replacing the PAN with a surrogate token; de-tokenization; security relies on infeasibility of reversing', '§1.3 Introduction to Tokenization', 'defines'],
        ['enisa-pseudonymisation-2018', 'Tokenisation as replacing identifiers with random tokens with no mathematical relationship to them', 'Pseudonymisation techniques, Tokenisation, p. 28', 'defines'],
      ],
    },
    {
      id: 'synthetic-data',
      title: 'synthetic data',
      type: 'concept',
      aliases: [],
      definition:
        'Data generated by a purpose-built mathematical model or algorithm, rather than recorded from real-world events, usually to reproduce the statistical properties of an original data set for analysis, testing, or model training.',
      explanation:
        'Jordon and colleagues define synthetic data as data generated using a purpose-built mathematical model or algorithm, with the aim of solving a data science task, and contrast it with real data generated by real-world systems. The European Data Protection Supervisor defines it more narrowly as artificial data generated from original data and a model trained to reproduce the characteristics and structure of the original data, so that both give very similar results under the same statistical analysis. Generators range from simulations and statistical models to deep generative networks. In privacy work it is used to share data that behave like the original without being the original.',
      use: 'Use it to share data for development, testing, teaching, or early analysis when the real data cannot be released. Measure both how useful it is, by comparing analyses on synthetic and real data, and how much it reveals, by testing whether records of real people can be recovered or inferred.',
      example:
        'A hospital trains a generator on its admissions records and releases a synthetic table with the same columns and similar distributions. Researchers develop and debug their code on it, then send the code to the hospital to run on the real records.',
      watchOut:
        'Fact: the EDPS ties the term to generation from original data; Jordon and colleagues include data from any purpose-built model, such as simulations (S2). Fact: Jordon and colleagues stress that synthetic data are not automatically private: they can leak information about the data they were derived from. Inference: it preserves only the relationships the generator captured, so findings on rare groups or unusual patterns must be checked on real data.',
      authority: 'emerging',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['transform', 'use'],
      reviewed: '2026-12-10',
      sources: [
        ['jordon-2022', 'Synthetic data as data generated by a purpose-built model or algorithm for a data science task; contrast with real data; privacy limits', '§2, Definition 1', 'defines'],
        ['edps-techsonar-synthetic-data', 'Synthetic data as artificial data generated from original data and a model trained to reproduce its characteristics', 'TechSonar: Synthetic Data, opening paragraph', 'defines'],
      ],
    },
    {
      id: 're-identification-risk',
      title: 're-identification risk',
      type: 'concept',
      aliases: [{ term: 'reidentification risk', type: 'variant' }],
      definition:
        'A privacy risk that a third party can identify the people described in a de-identified data set, measured by the likelihood that this happens and the harm it would cause.',
      scopeNote:
        'Covers identifying people from de-identified data. Statistical practice often uses the broader term disclosure risk, which also covers learning confidential facts about a person without identifying their record.',
      explanation:
        'NIST SP 800-188 defines it as the likelihood that a third party can re-identify data subjects in a de-identified dataset. It adds that it is typically a function of the adverse impacts that would arise and the likelihood of occurrence, and calls it a specific form of privacy risk from the release or use of de-identified data. The OCHA Centre for Humanitarian Data treats disclosure risk and re-identification risk together as the risk that confidential information on an individual can be derived from an aggregated dataset. The risk rises with the number of quasi-identifiers released, the uniqueness of records, and the other data an attacker may hold.',
      use: 'Estimate it before releasing or sharing de-identified data, against a stated attacker and the data that attacker could link. Reduce it with generalization, suppression, or noise until it meets a threshold agreed with the data owner, and record the assessment.',
      example:
        'Before publishing a table of hospital stays, an analyst finds that age, postcode, and admission date together make 30% of records unique. She coarsens age to five-year bands and postcode to district, and the unique share falls below 1%.',
      watchOut:
        'Fact: NIST frames it as a likelihood in a de-identified dataset; OCHA frames it for aggregated data and merges it with disclosure risk (S2). Inference: the risk is never zero and changes as new data are published elsewhere, so an assessment holds only for the data and context it considered.',
      authority: 'standard',
      roles: [
        { role: 'data-steward', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-sp-800-188-2023', 'Re-identification risk as the likelihood that a third party can re-identify data subjects in a de-identified dataset; a specific form of privacy risk', 'Glossary, re-identification risk; §2 risk discussion', 'defines'],
        ['ocha-glossary-disclosure-risk', 'Disclosure risk/re-identification risk as the risk that confidential information on an individual can be derived from an aggregated dataset', 'glossary entry, Disclosure risk/Re-identification risk', 'defines'],
      ],
    },
    // SP.PR Privacy rights
    {
      id: 'privacy-risk',
      title: 'privacy risk',
      type: 'concept',
      aliases: [],
      definition:
        'A risk to individuals that arises from the processing of data about them, measured by the likelihood that they will experience problems and the impact on them if they do.',
      explanation:
        'The NIST Privacy Framework defines privacy risk as the likelihood that individuals will experience problems resulting from data processing, and the impact should they occur. The draft of ISO 31700-1 (FDIS, 2022) defines it, following the general definition of risk, as the effect of uncertainty on privacy, and notes that it can be the misuse of personal information or the risk that consumers suffer adverse consequences from its processing. The NIST view centers on the people affected, not the organization: its problems range from dignity-type effects such as embarrassment or stigma to tangible harms such as discrimination, economic loss, or physical harm. A privacy impact assessment identifies and treats these risks.',
      use: 'Assess privacy risk for each system or project that processes personal data, from the point of view of the people in the data. List the data actions that could cause them problems, rate likelihood and impact, and reduce the highest risks before processing begins.',
      example:
        'A city plans to analyze public transport card journeys. The team identifies a privacy risk: frequent journeys between two stops can reveal where a person lives and works. It aggregates journeys by hour and zone before analysts see them.',
      watchOut:
        'Fact: NIST defines it as likelihood and impact on individuals; the ISO draft defines it as the effect of uncertainty on privacy (S2). Fact: the ISO 31700-1 text read is the final draft (FDIS), not the published 2023 standard. Inference: privacy risk can exist with no security failure, for example when data are used as designed but for a purpose people did not expect.',
      authority: 'standard',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'use'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-pf-1-0-2020', 'Privacy risk as the likelihood that individuals experience problems from data processing, and the impact', 'App. B Glossary, Privacy Risk', 'defines'],
        ['iso-fdis-31700-1-2022', 'Privacy risk as the effect of uncertainty on privacy; notes on misuse and adverse consequences', 'term 3.18 (FDIS)', 'defines'],
      ],
    },
    {
      id: 'privacy-by-design',
      title: 'privacy by design',
      type: 'practice',
      aliases: [{ term: 'PbD', type: 'abbreviation' }],
      definition:
        'An approach to system design in which privacy is considered and built into products, processes, or services from their first design stage and throughout their lifecycle, rather than added later.',
      scopeNote:
        'Covers the general approach. The specific legal duty of data protection by design and by default in the GDPR (Art. 25, EU) is narrower.',
      explanation:
        'The final draft of ISO 31700-1 (2022) defines it as design methodologies in which privacy is considered and integrated into the initial design stage and throughout the complete lifecycle of products, processes, or services that involve processing personal information, including retirement and the deletion of that information. The European Data Protection Supervisor uses the term for the broad concept of technological measures for ensuring privacy, as it has developed in international debate, and reserves data protection by design and by default for the legal obligations of GDPR Article 25. In practice it means that privacy requirements are written alongside functional ones, that defaults collect and share the least data, and that privacy risks are assessed before building.',
      use: 'Bring privacy requirements into the first design discussion of any system that will handle personal data. Assess privacy risks early, choose defaults that collect and keep the least data, and plan how data will be deleted when the product is retired.',
      example:
        'A team designing a fitness app decides at the start that location history stays on the phone by default, that only weekly totals go to the server, and that deleting an account deletes the server data within 30 days. These choices go into the design specification, not a later fix.',
      watchOut:
        'Fact: ISO frames it as design methodologies; the EDPS frames it as a concept of technological measures with an ethical dimension (S2). Fact: the ISO text read is the final draft (FDIS) of ISO 31700-1. Opinion: the term is easy to claim and hard to verify; ask what concrete design decisions it changed.',
      authority: 'emerging',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'data-product-manager', level: 'core' },
        { role: 'data-governance-lead', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-12-10',
      sources: [
        ['iso-fdis-31700-1-2022', 'Privacy by design as design methodologies integrating privacy from the initial design stage throughout the lifecycle', 'term 3.5 (FDIS)', 'defines'],
        ['edps-pbd-opinion-2018', 'Privacy by design as the broad concept of technological measures for ensuring privacy, distinct from GDPR Art. 25 duties', '§1 Introduction, para. 4', 'defines'],
      ],
    },
    // SP.PR Privacy rights
    {
      id: 'data-privacy',
      title: 'data privacy',
      type: 'concept',
      aliases: [{ term: 'information privacy', type: 'synonym' }],
      definition:
        'A condition in which information that can be traced to a person is collected, used, shared, and destroyed under that person’s control and in ways that safeguard their autonomy and dignity.',
      scopeNote:
        'Covers the condition that privacy law, principles, and techniques aim at. Keeping data safe from unauthorized disclosure, alteration, or loss is data security, which is one means to it. What counts as data about a person is personal data.',
      explanation:
        'NIST SP 800-50r1 defines data privacy as a condition that safeguards human autonomy and dignity through various means, including confidentiality, predictability, manageability, and disassociability. The Sedona Conference describes it as the right to control the collection, sharing, and destruction of information that can be traced to a specific individual. The two views meet: people keep control over information about them, and systems are built so that its handling is predictable, manageable, and, where possible, not linked to them. Law gives the condition force through principles such as purpose limitation and data minimization and through rights such as access and erasure.',
      use: 'Use it as the goal when designing a system, product, or process that handles personal data. For each flow of personal data, ask whether the person would expect it, whether they can see and change it, and whether it could be done with less identifying data.',
      example:
        'A fitness app stores heart-rate data only on the phone by default, shows users what is uploaded and to whom, lets them delete it, and shares only aggregated statistics with research partners.',
      watchOut:
        'Fact: the sources differ in genus (S2). NIST calls data privacy a condition; Sedona calls it a right to control. This entry follows the NIST genus and folds in Sedona’s element of control. Fact: Sedona notes that data privacy is more comprehensively protected outside the United States, particularly in the European Union. Inference: privacy is often equated with security, but data can be perfectly secure and still be used in ways the person never agreed to. Opinion: privacy is judged by the people in the data, not by the organization holding it.',
      authority: 'standard',
      roles: [],
      foundation: true,
      lifecycle: ['acquire', 'use'],
      reviewed: '2026-12-11',
      sources: [
        ['nist-sp-800-50r1-2024', 'Data privacy as a condition that safeguards human autonomy and dignity through confidentiality, predictability, manageability, and disassociability', 'Appendix B. Glossary, data privacy', 'defines'],
        ['sedona-ig-2019', 'Data privacy as the right to control the collection, sharing, and destruction of information traceable to a specific individual; stronger protection in the EU', 'I. Introduction, fn. 2, p. 104', 'defines'],
      ],
    },
    {
      id: 'personal-data-breach',
      title: 'personal data breach',
      type: 'concept',
      aliases: [],
      definition:
        'A security incident that leads to the accidental or unlawful destruction, loss, alteration, or unauthorized disclosure of, or access to, personal data.',
      scopeNote:
        'Covers incidents that affect personal data, whether by attack, error, or loss of a device or document. A security incident that touches no personal data is not one. A privacy breach, in ISO 31700-1 and ISO/IEC 29100 terms, is broader: any processing of personal data that violates privacy requirements, even without a security failure.',
      explanation:
        'The GDPR, Article 4(12), defines a personal data breach as a breach of security leading to the accidental or unlawful destruction, loss, alteration, unauthorized disclosure of, or access to, personal data transmitted, stored, or otherwise processed. US federal policy (OMB M-17-12) defines a breach as a type of incident: a loss of control, compromise, or unauthorized disclosure or acquisition in which someone other than an authorized user accesses, or could access, personally identifiable information, or an authorized user does so for an unauthorized purpose. Both make the event a security incident and the object personal data. A breach triggers duties: assessing the risk of harm to the people affected, containing it, and, where the law requires, notifying the regulator and the individuals.',
      use: 'Have a breach response plan before you need it. When an incident occurs, decide quickly whether personal data were affected, assess the likely harm to the people involved, contain the incident, record it, and meet the notification duties and deadlines of the law that applies.',
      example:
        'An employee emails a spreadsheet of 2,000 customers’ names and account balances to the wrong external address. Nothing was hacked, but personal data were disclosed without authorization, so the company records a breach, asks the recipient to delete the file, assesses the risk, and notifies the regulator.',
      watchOut:
        'Fact: OMB M-17-12 notes that a breach is not limited to network intrusions; it includes lost or stolen documents and devices, inadvertent publication, and oral disclosure. Fact: the GDPR term covers loss of availability and integrity, not only disclosure. Inference: treating breaches as only cyberattacks leaves misdirected email and lost laptops unreported. Opinion: "data breach" in everyday use often means any leak of sensitive data, personal or not; use the qualified term where legal duties depend on it.',
      authority: 'standard',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['store', 'use'],
      reviewed: '2026-12-11',
      sources: [
        ['eu-gdpr-2016', 'Personal data breach as a breach of security leading to destruction, loss, alteration, unauthorized disclosure of, or access to, personal data', 'Art. 4(12) (read at gdpr-info.eu)', 'defines'],
        ['omb-m-17-12-2017', 'Breach as a type of incident involving loss of control, compromise, or unauthorized disclosure or access to personally identifiable information; not limited to network intrusion', 'III.C Definition of a Breach, pp. 8-9', 'defines'],
        ['iso-fdis-31700-1-2022', 'Privacy breach as a situation where PII is processed in violation of privacy safeguarding requirements, after ISO/IEC 29100:2011', '3.3 privacy breach'],
      ],
    },
    {
      id: 'lawful-basis-for-processing',
      title: 'lawful basis (for processing)',
      type: 'concept',
      aliases: [
        { term: 'lawful basis', type: 'synonym' },
        { term: 'legal basis (data protection)', type: 'synonym' },
      ],
      definition:
        'A legal justification, one of a closed set that a data protection law lists, that must apply before an organization may collect or use personal data.',
      scopeNote:
        'Covers the justification for processing as a whole. Consent is one such basis, not a requirement for all processing. The limits on what may be done once a basis applies are separate principles, such as purpose limitation and data minimization.',
      explanation:
        'The UK Information Commissioner’s Office says that whenever you collect or use personal information you must have a valid reason, and that this reason is known as a lawful basis. The European Data Protection Board calls it a legal basis, a legal justification that a controller needs in order to process personal data lawfully. The GDPR, Article 6(1), makes processing lawful only if at least one of six bases applies: consent, performance of a contract, a legal obligation, the vital interests of a person, a task in the public interest or official authority, or the controller’s legitimate interests. The EDPB’s checklist asks controllers to identify the legal basis for each processing of personal data.',
      use: 'Identify and document the basis for each purpose of processing before it starts, and tell people which one you rely on. Choose the basis that genuinely fits: contract for what a service needs, legal obligation for what the law requires, legitimate interests only after balancing them against the person’s rights, and consent only where the person has a real choice.',
      example:
        'An online shop processes delivery addresses under contract, keeps invoices under a legal obligation, runs fraud checks under legitimate interests after a balancing test, and sends marketing email only to customers who consented.',
      watchOut:
        'Fact: the GDPR does not use the phrase lawful basis in Article 6; it says when processing shall be lawful and refers to a legal basis in paragraph 3. Fact: both defining sources are regulator guidance. Inference: relying on consent by default is a common mistake; where the person has no real choice, consent is not freely given, and another basis usually fits better. Opinion: a basis chosen after the fact to fit what was already done is not a basis.',
      authority: 'emerging',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'acquire'],
      reviewed: '2026-12-11',
      sources: [
        ['ico-key-terms', 'A lawful basis as the valid reason you must have whenever you collect or use personal information', 'Key terms: Lawful basis', 'defines'],
        ['edpb-sme-guide', 'Legal basis as the legal justification controllers rely on to process personal data lawfully; the possible bases under the GDPR', 'Process personal data lawfully; checklist', 'defines'],
        ['eu-gdpr-2016', 'Processing lawful only if at least one of six conditions applies; legal basis in Art. 6(3)', 'Art. 6(1) and 6(3) (read at gdpr-info.eu)'],
      ],
    },
    // SP.CL Security goals
    {
      id: 'data-security',
      title: 'data security',
      type: 'concept',
      aliases: [],
      definition:
        'A form of protection that applies security policies, procedures, and controls to data themselves, so that they are not disclosed, altered, destroyed, or lost, whether by accident or without authorization.',
      scopeNote:
        'Covers the protection of data and the practices that deliver it. Information security is the broader protection of information and of the systems that hold it. Whether people keep control over data about them is data privacy.',
      explanation:
        'RFC 4949 defines data security as the protection of data from disclosure, alteration, destruction, or loss that is either accidental or intentional but unauthorized, and notes that it needs both confidentiality and integrity services. DAMA-DMBOK2 defines it as the definition, planning, development, and execution of security policies and procedures to provide proper authentication, authorization, access, and auditing of data and information assets. The first names the goal, the second the work that reaches it. In practice, data security starts from classification, which says how sensitive each data set is, and applies controls in proportion: access rules, encryption at rest and in transit, masking in non-production copies, monitoring, and audit.',
      use: 'Classify the data first, then choose controls for each class: who may access it, whether it is encrypted, how it is masked outside production, how access is logged, and how it is disposed of. Review access regularly and test that the controls work.',
      example:
        'A bank labels account numbers as restricted. Only the payments service can read them in clear, they are encrypted at rest and in transit, test databases receive masked copies, and every query against them is logged and reviewed monthly.',
      watchOut:
        'Fact: the defining sources differ in genus (S2): RFC 4949 defines a protection, DMBOK a set of management activities. Fact: DMBOK lists the goals as enabling appropriate access, preventing inappropriate access, and complying with privacy and protection rules. Inference: data security is necessary for privacy but not sufficient; secure data can still be used in ways people never agreed to. Opinion: controls that are not tied to a classification are either too weak for sensitive data or too costly for the rest.',
      authority: 'standard',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['store', 'use'],
      reviewed: '2026-12-11',
      sources: [
        ['dama-dmbok2-2017', 'Data security as definition, planning, development, and execution of security policies and procedures for authentication, authorization, access, and auditing of data', 'ch. 7, Data Security, context diagram, p. 219', 'defines'],
        ['shirey-rfc4949-2007', 'Data security as protection of data from disclosure, alteration, destruction, or loss, accidental or intentional but unauthorized; needs confidentiality and integrity services', 'Section 4, data security', 'defines'],
      ],
    },
    {
      id: 'federated-learning',
      title: 'federated learning',
      type: 'technique',
      aliases: [{ term: 'FL (machine learning)', type: 'abbreviation' }],
      definition:
        'A machine learning setting in which several data holders train one shared model together by exchanging model updates, while each keeps its own training data where it is and never pools it with the others.',
      scopeNote:
        'Covers training without pooling data. Querying several autonomous databases through one virtual database is data federation (AS.AA).',
      explanation:
        'NIST AI 100-2 defines federated learning as a type of machine learning in which a model is trained in a decentralized way on multiple data sources without pooling or combining the data in any central location; entities exchange model updates instead of data. Kairouz and colleagues define it as a setting where many clients, such as mobile devices or whole organizations, collaboratively train a model under the orchestration of a central server while the training data stay decentralized. In a typical round, the server sends the current model to the clients, each trains on its own data, and the server combines their updates into a new global model.',
      use: 'Consider federated learning when the data needed to train a model sit with several parties that cannot or will not share them, such as hospitals, banks, or users’ phones. Plan for data that differ between parties, for clients that drop out, and for protecting the updates themselves.',
      example:
        'Five hospitals train a model to detect a condition on chest X-rays. Each hospital trains on its own images and sends only weight updates to a coordinator, which averages them into a shared model that all five then use.',
      watchOut:
        'Fact: Kairouz and colleagues present federated learning as embodying focused data collection and minimization, which can reduce privacy risks. Inference: keeping data in place is not by itself a privacy guarantee; model updates can leak information about the data, so add protections such as secure aggregation or differential privacy where the risk warrants. Fact: NIST AI 100-2 notes that model poisoning attacks are most prevalent in federated learning, where clients send local model updates to the server. Inference: it is often confused with data federation, but data federation answers queries over remote databases, while federated learning trains a model across them.',
      authority: 'standard',
      roles: [
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'data-governance-lead', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['nist-ai-100-2e2025', 'Glossary entry: a type of machine learning in which a model is trained in a decentralized fashion without pooling the data; exchange of model updates', 'Appendix A, "federated learning"', 'defines'],
        ['kairouz-2021', 'Defines federated learning as a setting where many clients collaboratively train a model under a central server while keeping data decentralized', 'Abstract', 'defines'],
      ],
    },
  ],
  relations: [
    // SP.CL
    ['information-security', 'requires', 'confidentiality', 'Information security is defined as preserving confidentiality, so it cannot be understood without it.'],
    ['information-security', 'requires', 'integrity-security', 'Information security is defined as preserving integrity, so it cannot be understood without it.'],
    ['data-classification-security', 'requires', 'information-security', 'A classification rates the harm of losing confidentiality, integrity, or availability, so those properties come first.'],
    ['security-label', 'requires', 'data-classification-security', 'A label records a classification decision on the data, so the scheme and the decision come first.'],
    // SP.AC
    ['authorisation', 'part_of', 'access-control', 'Authorisations are the grants that access control checks and enforces at each request.'],
    ['access-control', 'requires', 'authentication', 'An access decision applies to a verified identity, so the requester must first be authenticated.'],
    [
      'authentication',
      'confused_with',
      'authorisation',
      'Authentication verifies who the requester is; authorisation states what that requester may do, so signing in proves nothing about permitted access.',
    ],
    ['role-based-access-control', 'implements', 'access-control', 'Role-based control realises access control by granting privileges to roles.'],
    ['attribute-based-access-control', 'implements', 'access-control', 'Attribute-based control realises access control by evaluating policies over attributes at each request.'],
    ['role-based-access-control', 'implements', 'least-privilege', 'Roles built from job functions make it practical to give each user only the privileges the job needs.'],
    [
      'role-based-access-control',
      'contrasts_with',
      'attribute-based-access-control',
      'Two ways to express who may access what: by role membership, or by policies over attributes; teams choose by how dynamic their access rules are.',
    ],
    ['audit-trail', 'requires', 'authentication', 'A trail attributes each action to an identity, which is only meaningful if identities were verified.'],
    [
      'least-privilege',
      'confused_with',
      'data-minimisation',
      'Least privilege limits who may access data that exist; data minimisation limits which personal data are collected and kept at all.',
    ],
    ['least-privilege', 'requires', 'authorisation', 'Least privilege limits the authorisations granted to what each task needs, so the concept of an authorisation comes first.'],
    // SP.CR
    ['encryption', 'implements', 'confidentiality', 'Encryption keeps data confidential by making them unreadable without the key.'],
    ['encryption', 'requires', 'cryptographic-key', 'Encryption cannot be performed or reversed without a key.'],
    ['key-management', 'requires', 'cryptographic-key', 'Key management is the handling of keys through their lifecycle.'],
    [
      'cryptographic-hash-function',
      'confused_with',
      'encryption',
      'Encryption is designed to be reversed by whoever holds the key; a cryptographic hash function is one-way and nothing recovers its input.',
    ],
    ['cryptographic-erase', 'requires', 'encryption', 'Destroying keys erases data only if the data were encrypted under those keys.'],
    ['cryptographic-erase', 'requires', 'key-management', 'The erase works only if every copy of the key is known and sanitised, which key management records.'],
    ['cryptographic-erase', 'requires', 'cryptographic-key', 'The erase destroys the cryptographic keys that protect the data, so the concept of a key comes first.'],
    // SP.DI
    ['pseudonymisation', 'kind_of', 'de-identification', 'Pseudonymisation de-identifies by replacing identifiers with pseudonyms.'],
    ['anonymisation', 'kind_of', 'de-identification', 'Anonymisation is de-identification that cannot be reversed by any party.'],
    [
      'anonymisation',
      'confused_with',
      'pseudonymisation',
      'Anonymisation is irreversible; pseudonymisation keeps a key or table that re-attributes the data, which therefore stay personal data.',
    ],
    ['k-anonymity', 'requires', 'quasi-identifier', 'k-anonymity is defined over the quasi-identifier of a table.'],
    [
      'k-anonymity',
      'contrasts_with',
      'differential-privacy',
      'Two answers to how much a release protects people: a property of the released table, or a bound on what any analysis reveals; practitioners choose between them.',
    ],
    [
      'differential-privacy',
      'confused_with',
      'de-identification',
      'Differential privacy is a mathematical guarantee that a release satisfies; de-identification is a process applied to data that reduces but does not bound risk.',
    ],
    ['de-identification', 'requires', 'quasi-identifier', 'Removing direct identifiers is not enough; de-identification must also find and treat the quasi-identifiers.'],
    ['de-identification', 'requires', 'personal-data', 'De-identification removes what links data to a person, so it presupposes knowing which data are personal.'],
    // SP.PR
    ['data-subject', 'requires', 'personal-data', 'A data subject is defined as the person that personal data relate to.'],
    ['consent', 'requires', 'data-subject', 'Consent is an agreement given by the data subject.'],
    ['data-minimisation', 'requires', 'purpose-limitation', 'What is necessary can only be judged against specified purposes.'],
    ['data-minimisation', 'requires', 'personal-data', 'The principle limits the personal data that are collected and kept.'],
    ['pseudonymisation', 'implements', 'data-minimisation', 'GDPR Art. 25 names pseudonymisation as a measure that implements data minimisation.'],
    ['purpose-limitation', 'requires', 'personal-data', 'The principle governs the purposes for which personal data are processed.'],
    ['privacy-impact-assessment', 'requires', 'personal-data', 'The assessment analyses how personal data will be handled.'],
    // Cross-domain links (scripts/link-batch.ts)
    ['integrity-security', 'confused_with', 'accuracy-data-quality', 'Integrity in the security sense means data were not altered without authorisation; accuracy means values match reality, so unaltered data can still be wrong.'],
    ['integrity-security', 'confused_with', 'integrity-constraint', 'Integrity constraints are rules a database enforces on values; integrity (security) is protection against unauthorised change, whatever the values.'],
    ['audit-trail', 'confused_with', 'data-lineage', 'An audit trail records who or what acted on data and when; lineage records how data were derived from other data.'],
    ['cryptographic-key', 'confused_with', 'primary-key', 'A cryptographic key is a secret parameter of an algorithm; a primary key identifies rows in a relation.'],
    ['privacy-impact-assessment', 'confused_with', 'impact-analysis', 'A privacy impact assessment examines privacy risks of planned processing; impact analysis traces which downstream assets a change to data affects.'],
    ['personal-data', 'related_to', 'data-quality', 'GDPR Art. 5(1)(d) makes the accuracy of personal data a legal principle, which data quality work then measures.'],
    ['access-control', 'related_to', 'data-ownership', 'Data owners approve who may be granted access; access control enforces those decisions.'],
    ['quasi-identifier', 'requires', 'attribute', 'A quasi-identifier is a set of attributes, so the concept of an attribute comes first.'],
  // SP.CL
  ['threat', 'confused_with', 'vulnerability', 'A threat is what could cause harm; a vulnerability is the weakness it would exploit. Risk arises where the two meet.'],
  ['availability-security', 'part_of', 'information-security', 'Availability is one of the three properties that information security preserves.'],
  ['authenticity-security', 'confused_with', 'integrity-security', 'Authenticity says data came from their claimed source; integrity says they were not changed. One mechanism often checks both, but they answer different questions.'],
  ['non-repudiation', 'requires', 'authenticity-security', 'Non-repudiation gives a third party proof of origin, so it builds on the property that data are genuine.'],
  ['data-loss-prevention', 'requires', 'data-classification-security', 'Loss prevention rules target data by sensitivity, so the data must be classified first.'],
  // SP.AC
  ['separation-of-duties', 'confused_with', 'least-privilege', 'Least privilege limits each user to what one task needs; separation of duties stops one user holding a conflicting pair of duties, even if each is needed.'],
  ['role-based-access-control', 'implements', 'separation-of-duties', 'RBAC expresses separation of duties as constraints on which roles one user may hold or activate together.'],
  ['multi-factor-authentication', 'kind_of', 'authentication', 'It is authentication that requires factors of two or more different types.'],
  ['insider-threat', 'kind_of', 'threat', 'It is a threat whose source is a person with authorized access.'],
  ['discretionary-access-control', 'implements', 'access-control', 'It realizes access control by letting owners of objects grant access to them.'],
  ['mandatory-access-control', 'implements', 'access-control', 'It realizes access control by comparing labels and clearances under rules users cannot change.'],
  ['discretionary-access-control', 'contrasts_with', 'mandatory-access-control', 'The two models answer who may set access rules: the owner of each object, or the system’s central policy.'],
  // SP.CR
  ['public-key-cryptography', 'requires', 'cryptographic-key', 'It is defined by its use of a related public and private key pair.'],
  ['digital-signature', 'requires', 'public-key-cryptography', 'A signature is created with a private key and checked with the matching public key.'],
  ['digital-signature', 'related_to', 'non-repudiation', 'Digital signatures are the usual means of providing non-repudiation, which FIPS 186-5 defines with reference to the signer’s private key.'],
  ['block-cipher', 'requires', 'cryptographic-key', 'The key selects which permutation the cipher applies, so the cipher cannot be used without one.'],
  ['block-cipher', 'related_to', 'encryption', 'Block ciphers are the algorithms most encryption of stored data uses, inside a mode of operation.'],
  ['cryptographic-erase', 'kind_of', 'media-sanitization', 'Cryptographic erase is defined as a sanitization technique; media sanitization is now its genus entry (GV.RR).'],
  // SP.DI
  ['data-masking', 'kind_of', 'de-identification', 'Masking de-identifies by hiding identifying values.'],
  ['tokenization-data-protection', 'kind_of', 'pseudonymisation', 'ENISA lists tokenization among pseudonymization techniques: identifiers are replaced by random tokens, linkable only through a separate mapping.'],
  ['tokenization-data-protection', 'confused_with', 'data-masking', 'Masking hides values for good; tokenization replaces them with tokens that the holder of the mapping can reverse.'],
  ['synthetic-data', 'contrasts_with', 'anonymisation', 'Both answer how to share data that behave like the original without exposing people: alter the real records, or generate new ones.'],
  ['re-identification-risk', 'kind_of', 'privacy-risk', 'NIST SP 800-188 calls re-identification risk a specific form of privacy risk.'],
  ['re-identification-risk', 'requires', 'quasi-identifier', 'Re-identification usually works by linking quasi-identifiers to other data, so the risk is assessed over them.'],
  // SP.PR
  ['privacy-impact-assessment', 'requires', 'privacy-risk', 'A privacy impact assessment determines and treats privacy risks, so the concept of privacy risk comes first.'],
  ['privacy-by-design', 'implements', 'data-minimisation', 'Choosing at design time to collect and keep the least data is how minimization is built into a system.'],
  ['privacy-by-design', 'related_to', 'privacy-impact-assessment', 'Assessing privacy risks early in design is a main tool of privacy by design.'],
    // Cross-domain links (scripts/link-batch.ts)
    ['availability-security', 'confused_with', 'availability-system', 'Availability (security) is a property information security preserves for authorized users; availability (system) measures the share of time or requests for which a service is usable.'],
    ['synthetic-data', 'related_to', 'training-data', 'Synthetic data are often generated to train or test models when real training data cannot be used.'],
  // SP.PR
  ['data-privacy', 'requires', 'personal-data', 'Privacy is a condition of information that can be traced to a person, so what counts as personal data must be understood first.'],
  ['data-privacy', 'confused_with', 'data-security', 'Data security protects data from unauthorized disclosure, alteration, or loss; data privacy is whether people keep control over information about them, which secure data can still violate.'],
  ['personal-data-breach', 'requires', 'personal-data', 'A security incident is a personal data breach only when personal data are affected.'],
  ['personal-data-breach', 'related_to', 'confidentiality', 'Unauthorized disclosure of personal data, the most reported kind of breach, is a failure of confidentiality.'],
  ['lawful-basis-for-processing', 'requires', 'personal-data', 'A lawful basis is needed only for processing personal data, so the scope of personal data decides when one is required.'],
  ['lawful-basis-for-processing', 'confused_with', 'consent', 'Consent is one of the six lawful bases under the GDPR; a lawful basis is the justification as a whole, and many processing purposes rest on another basis, such as contract or legal obligation.'],
  // SP.CL
  ['data-security', 'kind_of', 'information-security', 'Data security is information security applied to data themselves, as distinct from the systems and services that hold them.'],
  ['data-security', 'requires', 'data-classification-security', 'Controls for data are chosen by the sensitivity class the data are assigned, so classification comes first.'],
    // Cross-domain links (scripts/link-batch.ts)
  ['federated-learning', 'kind_of', 'machine-learning', 'Federated learning is a way of doing machine learning in which data stay with their holders.'],
    ['federated-learning', 'confused_with', 'data-federation', 'Federated learning trains one model across separate data holders; data federation answers queries over autonomous databases through one virtual database.'],
    ['federated-learning', 'implements', 'data-minimisation', 'Kairouz and colleagues present federated learning as embodying focused collection and data minimization: raw data never leave their holders.'],
  ],
};
