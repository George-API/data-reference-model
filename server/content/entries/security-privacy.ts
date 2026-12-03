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
        'Covers the protection and the three properties it preserves: confidentiality, integrity (security), and availability. Availability as a security property is covered here; the uptime of a data system is availability (system), AS. Running security as a management system (an ISMS) is GV.RC. Upholding people’s privacy rights is SP.PR.',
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
      aliases: [{ term: 'data integrity', type: 'synonym' }],
      definition: 'A property of data that they have not been altered or destroyed in an unauthorised manner since they were created, transmitted, or stored.',
      scopeNote:
        'Covers integrity as a security property: protection against unauthorised or improper change. Whether values are correct and complete is data quality (DQ.DM); rules that a database enforces on values are integrity constraints (DM.RD); transactional consistency is AS.TC.',
      explanation:
        'NIST SP 800-57 defines data integrity as the property that data have not been altered in an unauthorised manner since they were created, transmitted, or stored. The FISMA definition quoted in NIST SP 800-53 and FIPS 199 adds destruction: guarding against improper modification or destruction, including ensuring non-repudiation and authenticity. Integrity is assured by checking, not by assumption: SP 800-57 calls this integrity authentication, gaining assurance that data have not changed since an authentication code or digital signature was computed on them. SP 800-53 names digital signatures, checksums, and message authentication codes as mechanisms that detect changes in transmission, and write-once-read-many storage as one way to protect integrity at rest.',
      use: 'Protect integrity wherever an unauthorised change would cause harm: payment details, financial records, audit trails, reference data, training sets. Limit who may write, record every change, and verify a checksum or signature whenever data cross a trust boundary.',
      example:
        'A daily file of supplier bank details is sent to the payments system with a keyed checksum computed by the sender. The payments system recomputes the checksum and rejects the file when it does not match, so a bank account number changed in transit is never paid.',
      watchOut:
        'Fact: authorities disagree. ISO/IEC 27000:2026 defines integrity as the property of accuracy and completeness; NIST SP 800-57 defines it as the absence of unauthorised alteration. Inference: in the NIST sense, integrity is not accuracy (data quality): data can be unchanged since they were stored and still wrong, because they were wrong when captured. Inference: a plain checksum sent alongside the data does not stop an attacker who can replace both; a keyed checksum or a signature does.',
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
        { term: 'security categorisation', type: 'synonym' },
        { term: 'security categorization', type: 'variant' },
      ],
      definition:
        'An assessment that assigns data to the levels or categories of a defined scheme according to the potential impact of a loss of their confidentiality, integrity, or availability, so that each level carries its required protection.',
      scopeNote:
        'Covers classifying data for protection. Classifying records by business activity (a business classification scheme) is GV.RR; classification as a machine learning task is ML.LP; describing data for discovery is MS.CD. The result is recorded on the data as a security label.',
      explanation:
        'FIPS 199 bases security categories on the potential impact on an organisation should events occur that jeopardise its information. For each information type it rates the impact of losing confidentiality, integrity, and availability as low, moderate, or high, written SC = {(confidentiality, impact), (integrity, impact), (availability, impact)}. A fourth value, not applicable, is allowed only for confidentiality, as for public information. NIST SP 800-53 calls the process security categorisation: determining the security category for information or a system. FIPS 199 notes that information types (such as privacy, medical, proprietary, or financial information) are defined by an organisation or, in some cases, by law. ISO/IEC 27002:2022 has controls titled Classification of information (5.12) and Labelling of information (5.13). The scheme is only half of the job: each level has to map to handling rules, such as who may access the data, whether encryption is required, and how the data are disposed of.',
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
        ['nist-sp-800-53r5-2020', 'Defines security categorization as determining the security category for information or a system', 'App. A, security categorization', 'defines'],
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
        'A security label is machine-readable; a security marking carries the same information in human-readable form, such as a banner on a document, and is covered here. The decision that a label records is data classification (security). Annotating training data with target values is data labelling (ML.FR); tags that help people find data are MS.CD.',
      explanation:
        'NIST SP 800-53 defines a security label as the means used to associate a set of security attributes with a specific information object as part of the data structure for that object, and a security marking as the same association in human-readable form. A security attribute represents properties of an entity that matter for safeguarding information: it supports access control and flow control and can carry special dissemination, handling, or distribution instructions. Control AC-16 asks for the means to associate such attributes with information in storage, in process, and in transmission, and for the associations to be made and retained with the information. A label is how a classification decision reaches the systems that must act on it.',
      use: 'Attach labels when data are classified, at the granularity at which protection differs: file, table, or column. Make pipelines carry labels forward to derived data, and write access and sharing policies against the labels rather than against lists of objects.',
      example:
        'The email and phone columns of a customer table carry the label “confidential: personal data”. A pipeline copies them into a marketing extract, which inherits the label, and the access policy then blocks users who are not cleared for that label.',
      watchOut:
        'Fact: AC-16 requires that attribute associations are made and retained with the information. Inference: a label that is lost when data are copied, exported, or joined protects only the original, so derived data need a rule for which label they inherit. Opinion: inheriting the most restrictive label of the inputs is the safe default.',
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
        'Covers the whole function: establishing who is asking (authentication), what they may do (authorisation), and enforcing the decision at each request. The rules it enforces come from policy (organisational), GV. Records of who accessed data are an audit trail; records of how data were derived are data lineage (MS.LP). Attacks that work through a model’s inputs rather than through access to data are adversarial machine learning (ML).',
      explanation:
        'ISO/IEC 27002:2022 defines access control as the means to ensure that physical and logical access to assets is authorised and restricted based on business and information security requirements. NIST SP 800-53, after FIPS 201-2, describes it as the process of granting or denying specific requests to obtain and use information and related services, and to enter physical facilities. Control AC-3 frames logical access between subjects (users, or processes acting for them) and objects (devices, files, records, domains). A request is first authenticated, then compared with the authorisations held, and then allowed or denied. Models differ in how authorisations are expressed: by lists of identities, by roles, or by attributes and policies, which NIST SP 800-162 compares.',
      use: 'For each data set, state who or what may read, change, or delete it, and why. Implement the rules through roles or attributes rather than grants to named people, enforce them on the platform that holds the data, and review them on a schedule and whenever people change jobs.',
      example:
        'A health data platform lets clinicians read the records of patients in their care, lets analysts query only de-identified views, and lets the nightly loading job write to staging tables but read nothing else. Each rule is checked on every request.',
      watchOut:
        'Fact: AC-3 notes that access enforcement can be applied at the application and service level as well as at the system level. Inference: a rule enforced only in a reporting tool can be bypassed by querying the database directly, so enforce as close to the data as possible. Fact: NIST SP 800-162 notes that when an access requirement changes, it can be hard to find every place an access list or role implementation must be updated. Opinion: grant to roles or attributes, not to individuals.',
      authority: 'standard',
      roles: [],
      foundation: true,
      lifecycle: ['store', 'use'],
      reviewed: '2026-12-02',
      sources: [
        ['iso-iec-27002-2022', 'Defines access control', 'cl. 3.1.1', 'defines'],
        ['nist-sp-800-53r5-2020', 'Access control as granting or denying requests (FIPS 201-2); access enforcement between subjects and objects at system and application level', 'App. A, access control; AC-3', 'after:fips-201-2-2013'],
        ['nist-sp-800-162-2014', 'Access lists, roles, and attribute-based policies compared; difficulty of updating list and role implementations', '§2 (text under Understanding ABAC: access control/authorization = decision to permit or deny)'],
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
        'Covers verifying who or what is asking. Deciding what the requester may do is authorisation, a separate step of access control. Assurance that data came from a stated source unchanged (source and integrity authentication) is a cryptographic service of SP.CR.',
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
        'Fact: NIST SP 800-162 notes that where access lists are kept per object, failure to remove or revoke access over time leads to users accumulating privileges. Inference: privileges grow by default, so removal has to be built into the process. Fact: NIST also uses the word for the approval of a system to operate, a homonym. Inference: an authorisation granted to an identity is only as good as the authentication behind that identity.',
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
        ['nist-sp-800-162-2014', 'Failure to revoke access leads to users accumulating privileges', '§2'],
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
        'Fact: Saltzer and Schroeder justify the principle by limiting damage and narrowing what must be audited. Inference: privileges drift upward over time, added for incidents and projects and rarely removed, so the principle needs periodic review to hold. Inference: least privilege is not data minimisation: it restricts who may reach data, while data minimisation asks whether the data should be collected or kept at all.',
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
        'Covers making data unreadable without a key, at rest and in transit. Replacing values with surrogates, and encryption schemes used for de-identification (such as format-preserving or homomorphic encryption), are SP.DI. Encoding, which changes representation without a key, is DM.SE. A cryptographic hash function is one-way and has no key that reverses it, so hashing is not encryption.',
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
        'Covers keys used with cryptographic algorithms. Primary, foreign, and candidate keys that identify rows are a different concept (DM.RD). Destroying keys to make data unreadable is cryptographic erase; disposition of records in general is GV.RR.',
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
        'Covers the cryptographic primitive. Hash functions used for hash partitioning and hash indexes need not be one-way and are AS. Replacing identifiers with keyed hash values is a way of pseudonymising (SP.DI). Encryption is reversible with a key; a cryptographic hash function is not reversible at all.',
      explanation:
        'NIST SP 800-57 defines a hash function as one that maps a bit string of arbitrary (bounded) length to a fixed-length bit string, and requires approved hash functions to be one-way (it is computationally infeasible to find any input that maps to a given output) and collision-resistant (it is infeasible to find two inputs with the same output). The output is a hash value. A keyed variant, the hash-based message authentication code (HMAC), mixes in a secret key. NIST SP 800-53 names hash functions among the mechanisms that protect integrity, in digital signatures, checksums, and message authentication codes. Unlike encryption, there is no key that recovers the input.',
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
        'Covers destroying data by destroying keys. Disposition of records in general and non-cryptographic media sanitisation are GV.RR; deletion as a person’s right is SP.PR.',
      explanation:
        'NIST SP 800-88 Rev. 2 defines it as a purge sanitisation technique in which key sanitisation (overwriting the target keys with zeros, ones, or random data) is applied to the keys that give confidentiality to encrypted data, making recovery of the decrypted data infeasible. Purge means recovery is infeasible even with state-of-the-art laboratory techniques. It rests on symmetric-key encryption and key management, and it is much faster than overwriting, because only keys are destroyed. SP 800-88 asks for evidence that matches: which areas of the media were encrypted and which were not, whether keys were wrapped and which wrapping key was sanitised, and whether any key was escrowed or injected.',
      use: 'Use it where overwriting is slow or impossible: self-encrypting drives, cloud storage, backups, and append-only logs. Design for it in advance: encrypt from the first write, and use separate keys for data that will be deleted separately, such as one key per tenant or per customer.',
      example:
        'An event log in append-only storage encrypts each customer’s events under a key for that customer. When the customer’s data must be removed, the key is destroyed, and the events in the log and in its backups become unreadable without rewriting either.',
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
        'Jurisdiction: the legal definition used here is the EU GDPR’s (Art. 4(5)). It is a kind of de-identification. Pseudonymised data can be re-attributed with the additional information; after anonymisation they cannot. In the EU, pseudonymised data remain personal data.',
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
        'An attribute, or set of attributes, that does not identify a person directly but can identify them when linked with other data.',
      scopeNote:
        'A direct identifier, such as a name or a national identity number, identifies a person on its own and is covered here as the contrast. Identifiers of records and entities in data management are MS.MF.',
      explanation:
        'NIST SP 800-188 defines a quasi-identifier as a variable that can be used to identify an individual through association with another variable, and a direct identifier (after ISO/IEC 20889) as an attribute that alone enables unique identification within a specific context. Sweeney (2002), crediting the term to Dalenius, defines it formally as a set of attributes in a table that can be joined with external information to re-identify individuals. Her paper reports an earlier finding from 1990 US census data that 87% of the US population was likely unique on 5-digit ZIP code, gender, and date of birth, and shows how a medical data set without names was re-identified by linking it to a voter list on those attributes.',
      use: 'List the quasi-identifiers before any release: demographics, dates, places, and rare values. Ask which external data sets a recipient could hold. Then treat the quasi-identifiers, by generalising or suppressing them, rather than removing only names and numbers.',
      example:
        'A health table released without names still holds date of birth, sex, and postcode. Joined to a public register that holds the same three fields with names, it re-identifies most of the patients.',
      watchOut:
        'Fact: Sweeney notes that if the data holder misjudges which attributes are quasi-identifiers, the release is less anonymous than intended, and that the risk cannot be fully resolved because the holder cannot know what each recipient knows. Fact: SP 800-188 observes that it is increasingly apparent that all information is potentially identifying. Inference: a fixed list of quasi-identifiers goes out of date as external data grow.',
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
        ['sweeney-2002', 'Formal definition; the ZIP, gender, and date of birth finding; re-identification by linking; the data holder’s assumption', 'Definition 2; §1, Example 1; Assumption', 'defines'],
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
        'Fact: Sweeney describes attacks on k-anonymous releases: unsorted matching, complementary release, and temporal attacks across releases. Fact: SP 800-188 notes that k-anonymity can be reversed in some instances. Fact: NIST SP 800-226 states that releases that are not differentially private cannot bound privacy risk. Inference: k-anonymity protects only against linkage on the attributes declared as quasi-identifiers, so a wrong list gives false assurance.',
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
        'Jurisdiction: the adopted definition is the EU GDPR’s (Art. 4(1)). US federal usage, followed by NIST, says personally identifiable information (OMB A-130), and ISO/IEC 29100 says PII; these are not aliases, because each regime’s text sets its own scope. Pseudonymisation does not take data out of this category in the EU. Data that are sensitive for other reasons, such as trade secrets, are SP.CL.',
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
      aliases: [{ term: 'PII principal', type: 'synonym' }],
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
        'Fact: authorities differ in detail: ISO/IEC 29100 requires agreement that is freely given, specific, and informed; the GDPR also requires it to be unambiguous and given by a statement or clear affirmative action. Fact: GDPR Art. 7(3) allows withdrawal at any time. Fact: PT-4 asks organisations to consider whether other controls would mitigate privacy risk more effectively than consent. Inference: a pre-ticked box, or consent bundled into terms of service, is weak evidence of agreement.',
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
        'Jurisdiction: the adopted wording is the EU GDPR’s (Art. 5(1)(c)). Data minimisation limits how much data about people are collected and kept; purpose limitation limits what they may be used for; least privilege limits who may access data that exist (SP.AC). Setting retention periods in general is GV.RR.',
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
        'Jurisdiction: the adopted wording is the EU GDPR’s (Art. 5(1)(b)). Purpose limitation governs what data may be used for; data minimisation governs how much is collected for those purposes.',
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
        'Covers assessing privacy impact. Jurisdiction: data protection impact assessment is the EU GDPR’s name (Art. 35). Assessing the wider impact of an AI system on people is AI system impact assessment (GV.ET); tracing the downstream effect of a change to data is impact analysis (MS.LP).',
      explanation:
        'NIST SP 800-53, after OMB A-130, defines it as an analysis of how information is handled to ensure the handling conforms to applicable legal, regulatory, and policy requirements regarding privacy, and to determine the risks and effects of collecting, using, storing, disclosing, and disposing of information in identifiable form. Control RA-8 requires one before developing or procuring technology that processes such information, and notes that it is both an analysis and a formal document. ISO/IEC 29134:2023 gives guidelines for the assessment process and for the structure and content of its report. The GDPR requires a data protection impact assessment, before processing, wherever processing is likely to result in a high risk to people’s rights and freedoms; it must contain at least a description of the processing and its purposes, an assessment of necessity and proportionality, an assessment of the risks, and the measures to address them.',
      use: 'Start while the design can still change. Describe the data flows and purposes, test each element for necessity, identify risks to the people concerned, choose measures such as minimisation, de-identification, or restricted access, record the decision, and revisit it when the processing changes.',
      example:
        'Before launching a model that predicts customer churn from call recordings, a telecoms team runs an assessment. It finds that callers often mention their health, so the design adds automatic redaction of transcripts and drops the plan to keep raw audio for two years.',
      watchOut:
        'Fact: the triggers differ: the GDPR requires the assessment where high risk is likely, while RA-8 requires one for US federal systems before developing or procuring technology that processes such information. Fact: RA-8 treats the assessment as both an analysis and a document. Inference: an assessment written after the system is built becomes paperwork; its value lies in changing the design.',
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
  ],
  relations: [
    // SP.CL
    ['information-security', 'requires', 'confidentiality', 'Information security is defined as preserving confidentiality, so it cannot be understood without it.'],
    ['information-security', 'requires', 'integrity-security', 'Information security is defined as preserving integrity, so it cannot be understood without it.'],
    ['data-classification-security', 'requires', 'information-security', 'A classification rates the harm of losing confidentiality, integrity, or availability, so those properties come first.'],
    ['security-label', 'requires', 'data-classification-security', 'A label records a classification decision on the data, so the scheme and the decision come first.'],
    // SP.AC
    ['authorisation', 'part_of', 'access-control', 'Holding and checking authorisations is the decision step of access control.'],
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
    ['information-security', 'related_to', 'management-system', 'An information security management system is how an organisation governs the protection that information security names.'],
    ['data-minimisation', 'related_to', 'retention-schedule', 'Keeping personal data only as long as necessary is part of minimisation in NIST and storage limitation in the GDPR; retention schedules implement it alongside business and legal retention needs.'],
    ['privacy-impact-assessment', 'confused_with', 'impact-analysis', 'A privacy impact assessment examines privacy risks of planned processing; impact analysis traces which downstream assets a change to data affects.'],
    ['personal-data', 'related_to', 'data-quality', 'GDPR Art. 5(1)(d) makes the accuracy of personal data a legal principle, which data quality work then measures.'],
    ['access-control', 'related_to', 'data-ownership', 'Data owners approve who may be granted access; access control enforces those decisions.'],
    ['quasi-identifier', 'kind_of', 'attribute', 'A quasi-identifier is an attribute of an entity, singled out by its power to identify a person when combined with other data.'],
  ],
};
