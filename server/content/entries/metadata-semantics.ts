import type { DomainContent } from '../types.ts';

// MS Metadata. Wave 1: MS.MF, MS.VO, MS.CD, MS.LP, MS.MR, MS.CM (prompts/ENTITIES.md, 2026-11-25).
// Placement and why-lines: data/pipeline/batch/metadata-semantics.json (merged by the lead). Sources: same sidecar.
export const content: DomainContent = {
  domainId: 'metadata-semantics',
  entries: [
    // MS.MF Metadata foundations
    {
      id: 'metadata',
      title: 'metadata',
      type: 'concept',
      aliases: [{ term: 'meta-data', type: 'variant' }],
      definition: 'Data that describe the characteristics of other data or of a resource, such as its content, structure, context, and management, so that it can be found, understood, used, and managed.',
      scopeNote:
        'Covers description of any kind. The record of where data came from is provenance, a kind of metadata. A set of agreed elements for writing metadata is a metadata schema. The phrase "data about data" is the etymology, not an alias.',
      explanation:
        'Data cannot be used well without a description of what they are. ISO/IEC 11179-3 calls the characteristics that must be defined for data to be understood "metadata", that is, "data that describes data". The NIST Privacy Framework defines it as information describing the characteristics of data, including structural metadata (format, syntax, semantics) and descriptive metadata (contents). Communities sort metadata into types, but not the same ones. The NISO primer separates descriptive metadata (for finding or understanding a resource), administrative metadata (with technical, preservation, and rights metadata inside it), and structural metadata (how the parts of a resource relate). Gilliland, in the Getty book, lists administrative, descriptive, preservation, technical, and use metadata. Van Gils, writing for data management, distinguishes business, technical, and operational metadata.',
      use: 'Decide what a data set must carry for its users to find, trust, and use it, and record that description when the data are created rather than afterwards. Treat metadata as data in its own right: give it an owner, keep it current, and control changes to it, as NIST SP 1500-1r2 advises.',
      example:
        'A city publishes a file of bicycle counts. Its metadata state the title, the publisher, the counting method, the date range, the column meanings and units, the file format, the licence, and when it was last updated. Without them, an analyst cannot tell whether a count is per hour or per day.',
      watchOut:
        'Fact: the types of metadata are not agreed. The NISO primer and NIST use structural metadata for different things: the relations between the parts of a resource, and the format and syntax of data. NISO says the line between metadata and data is solely one of semantics. Fact: ISO/IEC 11179 deals only with metadata that describe data, not a general treatment. Inference: state which typology a policy or tool uses before comparing metadata coverage. Opinion: describe data for the people who will use it, not only for the system that stores it.',
      authority: 'standard',
      roles: [],
      foundation: true,
      lifecycle: ['plan', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['iso-iec-11179-3-2023', 'Characteristics of data known as metadata, "data that describes data"', 'Introduction', 'after:iso-iec-11179-1-2023'],
        ['iso-iec-11179-1-2023', 'Descriptive data are known as metadata; the series covers metadata that describe data, not a general treatment', 'cl. 1 and Introduction', 'defines'],
        ['nist-pf-1-0-2020', 'Metadata as information describing the characteristics of data; structural and descriptive metadata', 'Appendix B, Glossary: Metadata', 'after:nist-sp-800-53r5-2020'],
        ['nist-sp-1500-1r2-2019', 'Metadata as data that annotate other data; metadata to be tracked and managed as data', '§2; §5.4.6', 'defines'],
        ['niso-um-2017', 'Descriptive, administrative, and structural metadata; the metadata and data distinction is one of semantics', 'Introduction; Metadata in Everyday Life; Types of Metadata', 'defines'],
        ['getty-intrometadata-2016', 'Administrative, descriptive, preservation, technical, and use metadata', 'Gilliland, Setting the Stage, Table 2'],
        ['van-gils-2023', 'Business, technical, and operational metadata', 'ch. 16, abstract', 'defines'],
      ],
    },
    {
      id: 'application-profile',
      title: 'application profile',
      type: 'design',
      aliases: [{ term: 'metadata application profile', type: 'synonym' }],
      definition: 'A specification that selects metadata elements from one or more schemas and adds constraints and guidance on their use for a particular application or community.',
      scopeNote:
        'A profile constrains existing schemas; a metadata schema defines elements. W3C DCAT calls such a specification a DCAT profile, which the Dublin Core community would call an application profile.',
      explanation:
        'Few applications need a whole schema, and many need terms from several. W3C DCAT defines a DCAT profile as a specification for a data catalogue that adds constraints to DCAT: minimum required fields, sub-classes and sub-properties, extra fields, controlled vocabularies as allowed values, and access mechanisms. A catalogue that conforms to the profile also conforms to DCAT. The Dublin Core guidelines describe an application profile as a document, or set of documents, that specifies and describes the metadata used in a particular application. The Getty glossary adds that its elements may come from several element sets, including locally defined ones.',
      use: 'Write a profile when a community must exchange metadata reliably: state which elements are required, which vocabularies supply their values, and how each element is used. Publish it with examples and, where possible, with machine-readable validation rules.',
      example:
        'A group of national data portals agrees a profile of a catalogue vocabulary: every dataset must have a title, a description, a publisher, a licence from an agreed list, and a theme from an agreed taxonomy. Records that pass the profile can be harvested into a shared portal without manual clean-up.',
      watchOut:
        'Fact: DCAT states that the notion of profile it uses is what the Dublin Core community calls an application profile, so the same idea appears under both names. Fact: under DCAT, a profile only adds constraints; a catalogue that conforms to the profile must still conform to DCAT. Inference: a profile that redefines the meaning of borrowed elements breaks that rule and defeats exchange.',
      authority: 'emerging',
      status: 'draft',
      history: 'held: withdrawal proposed, value 8 at emerging, below admission 10, maintainer decision',
      roles: [
        { role: 'information-records-manager', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-11-25',
      sources: [
        ['w3c-dcat-3-2024', 'A DCAT profile adds constraints to DCAT; the Dublin Core community calls these application profiles', '§4 (DCAT profile definition)'],
        ['dcmi-dcap-2009', 'A DCAP specifies and describes the metadata used in a particular application', 'What is a Dublin Core Application Profile', 'defines'],
        ['getty-intrometadata-2016', 'Elements, policies, and guidelines for an application, drawn from one or more element sets', 'Glossary: application profile', 'defines'],
        ['heery-patel-2000', 'Defines application profiles as schemas of data elements drawn from one or more namespaces, combined by implementors, and optimised for a particular local application', 'Background; What is an application profile?', 'defines'],
        ['dcmi-singapore-2008', 'An application profile describes the guidelines, description rules, and constraints used in creating a specific set of metadata records', '§1 The notion of a Dublin Core Application Profile', 'defines'],
      ],
    },
    {
      id: 'metadata-registry',
      title: 'metadata registry',
      type: 'design',
      aliases: [{ term: 'MDR', type: 'abbreviation' }],
      definition: 'An information system that maintains a database of metadata, chiefly about data elements and their meaning, in which each item can be registered with an identifier, a record of its source, and a quality status.',
      scopeNote:
        'A registry administers descriptions of data elements and their meaning; a data catalogue describes data resources so that people can find them. A schema registry for serialisation formats is DM.SE. A store of trained machine learning models and their versions is a model registry (ML.OP). The physical store that holds metadata harvested from tools is a metadata repository; a registry administers element descriptions with identifiers and registration status.',
      explanation:
        'ISO/IEC 11179-1 describes a metadata registry as a system for maintaining a database of metadata. Registration is one possible function, with three goals: identification (a unique identifier for each registered object), provenance (the source of the metadata and of the object described), and monitoring quality. ISO/IEC 11179-3 says the registry keeps information about data elements and associated concepts, such as data element concepts, conceptual domains, and value domains, and specifies its metamodel for identification, designation and definition, registration, classification, and mapping of registry items. A registry lets designers check whether a suitable data element already exists before creating a new one.',
      use: 'Use a registry where many systems or organisations must share the same data elements, such as statistical, health, or government reporting. Register each element once with its definition and representation, reuse it by reference, and record its registration status.',
      example:
        'A health ministry registers the data element "date of hospital admission" with one definition, the ISO 8601 date format, and a status of "standard". Hospitals building new reporting systems look it up and reuse it, so national figures add up across hospitals.',
      watchOut:
        'Fact: ISO/IEC 11179-1 notes that names and definitions convey limited meaning, and that a registry helps find items with similar names that differ significantly. Fact: the standard does not define metadata layers or levels, so a registry can describe itself. Inference: a registry without stewards who approve registrations becomes a list of near-duplicates. The definition here follows the Introduction of ISO/IEC 11179-1:2023; its terms clause was not open in the preview read. Inference: it is often confused with a model registry, which stores trained machine learning models and their versions.',
      authority: 'standard',
      roles: [
        { role: 'data-steward', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'information-records-manager', level: 'core' },
        { role: 'data-governance-lead', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'store'],
      reviewed: '2026-11-25',
      sources: [
        ['iso-iec-11179-1-2023', 'A system for maintaining a database of metadata; registration for identification, provenance, and monitoring quality', 'Introduction', 'defines'],
        ['iso-iec-11179-3-2023', 'Registry items for data elements and value domains; metamodel clauses for identification, registration, classification, mapping', 'Introduction; cl. 1.1'],
        ['getty-intrometadata-2016', 'A schema registry as an authoritative source of names, semantics, and syntaxes for schemas', 'Glossary: schema registry'],
      ],
    },
    {
      id: 'persistent-identifier',
      title: 'persistent identifier',
      type: 'concept',
      aliases: [{ term: 'PID', type: 'abbreviation' }],
      definition: 'An identifier that gives a long-lasting reference to an object, or to information about it, kept resolvable by an organisation committed to maintaining it.',
      scopeNote:
        'DOI, Handle, ARK, and ORCID are identifier schemes, examples rather than aliases. A surrogate key inside one database is DM.RD.',
      explanation:
        'Web addresses break when content moves. The DOI Foundation describes a persistent identifier as a long-lasting reference to an object or to information about an object, and stresses that persistence is a function of organisations, not of technology: it needs a persistent organisation, agreed policies, and defined processes. The FAIR principles make a globally unique and persistent identifier the first requirement for findable data. W3C DCAT relies on persistent HTTP IRIs, and notes that schemes such as DOIs and ORCIDs can be encoded as dereferenceable IRIs that return machine-readable metadata.',
      use: 'Assign a persistent identifier to anything others will cite or link to: published datasets, reports, and the people and organisations behind them. Cite the identifier, not the current address, and keep the metadata it resolves to up to date when the content moves.',
      example:
        'A research team publishes a dataset and registers an identifier for it. Two years later the repository migrates to a new platform and every web address changes, but the identifier still resolves to the dataset’s landing page, so citations in published papers keep working.',
      watchOut:
        'Fact: the DOI Foundation says persistence comes from the organisation, not the technology. Inference: an identifier with no maintaining organisation, such as an ordinary web address, is not persistent, however stable it looks. Fact: FAIR principle A2 asks that metadata stay accessible even when the data are no longer available, so an identifier can outlive what it identifies. This entry is emerging: only one defining source was read; ISO 26324 defines the DOI system specifically and was not read.',
      authority: 'emerging',
      roles: [
        { role: 'information-records-manager', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['use', 'retire'],
      reviewed: '2026-11-25',
      sources: [
        ['doi-foundation-2026', 'A long-lasting reference to an object or to information about it; persistence is a function of organisations', 'What is a DOI?', 'defines'],
        ['wilkinson-2016', 'Principle F1: a globally unique and persistent identifier; A2: metadata accessible when data are not', 'Box 2'],
        ['w3c-dcat-3-2024', 'DCAT relies on persistent HTTP IRIs; DOIs and ORCIDs as dereferenceable identifiers', '§8'],
        ['openaire-pid-2017', 'A persistent identifier is a long-lasting reference to a resource', 'Page opening', 'defines'],
      ],
    },
    // MS.VO Vocabularies and definitions
    {
      id: 'controlled-vocabulary',
      title: 'controlled vocabulary',
      type: 'design',
      aliases: [],
      definition: 'A list of explicitly enumerated terms, each with an unambiguous, non-redundant meaning, that is maintained by a registration authority and used to describe and retrieve content consistently.',
      scopeNote:
        'Covers every structure of this kind. A taxonomy and a thesaurus are kinds of it; a synonym ring and a simple list (pick list) are the others named in Z39.19. An ontology is not technically one, although it uses them. Proper names may instead be controlled in a separate authority file (Z39.19 §6.6.7).',
      explanation:
        'Free text lets the same thing be named in many ways. ANSI/NISO Z39.19 defines a controlled vocabulary as a list of terms that have been enumerated explicitly, controlled by and available from a registration authority, each with an unambiguous, non-redundant definition. It gives five purposes: translation of natural language into indexing terms, consistency, indication of relationships, labelling and browsing, and retrieval. It names four types of increasing structure: a list, a synonym ring (equivalent terms used only in retrieval), a taxonomy (hierarchy), and a thesaurus (hierarchy plus associative and equivalence relationships). W3C SKOS gives a common data model for sharing such knowledge organisation systems on the Web.',
      use: 'Use one wherever a field records a category that people will filter, count, or search on: subjects, product types, countries, document types. Supply the allowed terms at entry, keep one authority for changes, and record a definition and a scope for each term.',
      example:
        'A help desk lets agents type a free-text problem category and finds "login", "log-in", "sign in issue", and "password" all meaning the same thing. It replaces the field with 25 defined categories, and reports by category become comparable from month to month.',
      watchOut:
        'Fact: Z39.19 itself notes that unambiguous, non-redundant definitions are a design goal that may not be true in practice, depending on how strict the registration authority is. Fact: a synonym ring is used only during retrieval, not to index. Inference: a list without an owner who decides additions drifts back into free text. Opinion: a short vocabulary that people apply consistently is worth more than a large one they do not. A controlled vocabulary is often confused with reference data: the vocabulary fixes the terms used to describe and retrieve content, while reference data are managed code sets that records in data systems take their values from. A code list can serve as both, and the EU Publications Office calls such lists controlled vocabularies.',
      authority: 'standard',
      roles: [
        { role: 'data-steward', level: 'core' },
        { role: 'information-records-manager', level: 'core' },
        { role: 'information-analyst', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['niso-z39-19-2005', 'Definition; five purposes; list, synonym ring, taxonomy, and thesaurus as types', '§4.1; §5.1; §5.4', 'defines'],
        ['getty-intrometadata-2016', 'An organised arrangement of words and phrases used to index and retrieve content; ontology uses controlled vocabularies', 'Glossary: controlled vocabulary; ontology', 'defines'],
        ['w3c-skos-2009', 'Thesauri, taxonomies, classification schemes, and subject heading systems as knowledge organisation systems', 'Abstract'],
      ],
    },
    {
      id: 'taxonomy',
      title: 'taxonomy',
      type: 'design',
      aliases: [],
      definition: 'A controlled vocabulary whose preferred terms are all connected in a hierarchy or polyhierarchy of broader and narrower relationships.',
      scopeNote:
        'A taxonomy has only hierarchical relationships; a thesaurus adds associative and equivalence relationships. Sensitivity classification is data classification (security), SP.CL; a business classification scheme for records is GV.RR. A taxonomy is a kind of controlled vocabulary. An ontology also defines properties and constraints beyond the hierarchy. A subtype link between entities in a data model is generalization (data modeling), DM.CL.',
      explanation:
        'A taxonomy arranges terms from general to specific so that people can browse down to what they need and so that anything filed under a narrow term is also found under its broader terms. ANSI/NISO Z39.19 defines it as a collection of controlled vocabulary terms organised into a hierarchical structure, each in one or more parent and child relationships, and allows polyhierarchy, where a term has more than one parent. The Getty glossary describes it as an orderly classification that expresses the relationships, usually hierarchical, between the things classified, such as genus and species or whole and part.',
      use: 'Use a taxonomy to organise navigation, faceted filters, and roll-up reporting. Keep each level to one principle of division, give every term a scope, and decide early whether a term may sit under more than one parent.',
      example:
        'An online shop files "trail running shoes" under "running shoes", under "shoes", under "footwear". A customer who clicks "footwear" sees trail running shoes too, and the monthly report can sum sales at any level.',
      watchOut:
        'Fact: authorities disagree on exclusivity. Z39.19 allows polyhierarchy, while the UK Government Data Architecture Community glossary says objects are placed in one and only one category of a taxonomy. Fact: authorities also disagree on hierarchy. Z39.19 defines a taxonomy as hierarchical, while the UK glossary lists “always a hierarchical structure” as a common misunderstanding and defines flat and network taxonomies. Fact: the same glossary lists ontology among the concepts commonly confused with taxonomy. Inference: a hierarchy says that one term is narrower than another, not how, so it cannot express "used with" or "made of". The word is also used loosely for any classification.',
      authority: 'standard',
      roles: [
        { role: 'information-analyst', level: 'core' },
        { role: 'information-records-manager', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['niso-z39-19-2005', 'Taxonomy as controlled vocabulary terms in a hierarchy or polyhierarchy', '§4.1', 'defines'],
        ['getty-intrometadata-2016', 'An orderly classification expressing usually hierarchical relationships', 'Glossary: taxonomy'],
        ['uk-gdac-glossary-2020', 'Objects placed in one and only one category; commonly confused with ontology', 'Taxonomy', 'defines'],
        ['nist-sp-1500-1r2-2019', 'Uses taxonomy in another, partitive sense: a data element broken down into smaller component parts', '§5.4.6'],
      ],
    },
    {
      id: 'thesaurus',
      title: 'thesaurus',
      type: 'design',
      aliases: [{ term: 'thesauri', type: 'variant' }],
      definition: 'A controlled vocabulary arranged in a known order whose terms are linked by equivalence, hierarchical, and associative relationships, each shown by a standard indicator used reciprocally.',
      scopeNote: 'A thesaurus adds associative and equivalence relationships to the hierarchy of a taxonomy. A dictionary of synonyms for writers is a homonym. A thesaurus is a kind of controlled vocabulary.',
      explanation:
        'A thesaurus helps both indexers and searchers move between related ideas. ANSI/NISO Z39.19 defines it as a controlled vocabulary arranged in a known order and structured so that the relationships among terms are displayed clearly and identified by standardised relationship indicators, employed reciprocally. Its three relationship types are equivalence (USE and its reciprocal UF, used for), hierarchical (broader term BT and narrower term NT), and associative (related term RT). Z39.19 places it as the most structured of its four vocabulary types. W3C SKOS lets thesauri be published and linked on the Web.',
      use: 'Build or adopt a thesaurus when searchers use many different words for the same concepts and need to be led to related ones, as in research, legal, or technical collections. Link every non-preferred term to its preferred term and every relationship in both directions.',
      example:
        'In an engineering library thesaurus, "corrosion" is the preferred term, with "rust" as a non-preferred entry, "oxidation" as a broader term, "pitting corrosion" as a narrower term, and "protective coatings" as a related term. A search on "rust" retrieves everything indexed as "corrosion".',
      watchOut:
        'Fact: Z39.19 requires reciprocity: every relationship stated from one term must be stated back from the other. Inference: associative links are the hardest to keep consistent, and unchecked they grow until every term relates to every other. Opinion: adopt an established thesaurus for the subject before building one.',
      authority: 'standard',
      roles: [
        { role: 'information-records-manager', level: 'core' },
        { role: 'information-analyst', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['niso-z39-19-2005', 'Definition; reciprocal relationship indicators; equivalence, hierarchical, and associative relationships', '§4.1; §8', 'defines'],
        ['w3c-skos-2009', 'Thesauri as knowledge organisation systems shared through SKOS', 'Abstract'],
      ],
    },
    {
      id: 'ontology',
      title: 'ontology',
      type: 'design',
      aliases: [],
      definition: 'A formal, machine-readable specification of the concepts of a domain and of the relationships, properties, and constraints among them, shared by a community so that people and systems interpret data alike.',
      scopeNote:
        'An ontology is shared beyond one system; a conceptual data model describes one system’s subject (DM.CL). A taxonomy holds only hierarchy. Ontology in philosophy, the study of what exists, is a homonym. OWL is one language for writing ontologies, not an alias. An ontology is not itself a controlled vocabulary, although it uses them. Ontologies are often written in the RDF data model (DM.NR).',
      explanation:
        'Gruber’s classic definition is an explicit specification of a conceptualisation, where a conceptualisation is the objects, concepts, and other entities presumed to exist in an area of interest and the relationships that hold among them. The W3C OWL 2 overview describes ontologies as formalised vocabularies of terms, often covering a specific domain and shared by a community of users, which specify the meaning of terms by their relationships with other terms. The Getty glossary adds that concepts, properties, relationships, functions, constraints, and axioms are all explicitly defined, and that an ontology is not technically a controlled vocabulary although it uses them. OWL 2 gives ontologies formally defined meaning, which is what lets software process them.',
      use: 'Use an ontology when several systems or organisations must interpret the same data the same way, or when software must reason over it, as in life sciences, linked open data, or integrating many sources. Reuse established ontologies and extend them rather than starting from nothing.',
      example:
        'Several hospitals share research data. A shared ontology states that every "myocardial infarction" is a "heart disease", and that a "diagnosis" is made by exactly one "clinician" for one "patient". A query for heart disease cases then also returns records coded with the narrower term, whichever hospital supplied them.',
      watchOut:
        'Fact: the UK Government Data Architecture Community glossary lists ontology among the concepts commonly confused with taxonomy. Fact: the Getty glossary says an ontology is not technically a controlled vocabulary. Inference: an ontology is a commitment that others will build on, so changing its definitions is costly. Opinion: start from the questions it must answer and stop when it answers them; ontologies are easy to over-build. Fact: it is often confused with a knowledge graph; the ontology specifies concepts and relations, the knowledge graph is the graph of data about entities that an ontology may describe.',
      authority: 'standard',
      roles: [
        { role: 'information-analyst', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-11-25',
      sources: [
        ['w3c-owl2-2012', 'Ontologies as formalised vocabularies of terms shared by a community, defining terms by their relationships', '§1 Introduction', 'defines'],
        ['gruber-1993', 'An ontology is an explicit specification of a conceptualisation', '§1', 'defines'],
        ['getty-intrometadata-2016', 'Formal, machine-readable specification of a conceptual model; uses controlled vocabularies', 'Glossary: ontology', 'defines'],
        ['uk-gdac-glossary-2020', 'Ontology listed as commonly confused with taxonomy', 'Taxonomy: common misunderstandings'],
      ],
    },
    {
      id: 'business-glossary',
      title: 'business glossary',
      type: 'design',
      aliases: [],
      definition: 'A governed repository of the approved names and definitions of an organisation’s business terms, optionally with their relationships, that is the authoritative source of what each term means.',
      scopeNote:
        'A glossary records business meaning; a data dictionary records the structure and content of data sets; a data catalogue describes data resources so they can be found. Metric definitions computed by tools (semantic layers) are AB.MS. A glossary is one store of business metadata (MS.MF), which also include business rules, valid values, and ownership. Definitions encoded as logic that query tools execute to compute metrics belong to the semantic layer; the glossary holds the definitions written for people.',
      explanation:
        'People in one organisation often use the same word for different things, such as "customer" in sales and in billing. The UK Government Data Architecture Community defines a business glossary as a repository of approved, governed, and maintained business term names, their definitions, and optionally their relationships, which identifies, approves, and promotes a consistent vocabulary within an organisation. The OMG standard SBVR gives the underlying idea: a business vocabulary is a vocabulary under business jurisdiction, that is, one the business itself can change.',
      use: 'Start a glossary with the terms that cause disputes in reports and decisions. Give each term an owner, a definition written in business language, and a status, and link the terms to the data elements and reports that use them.',
      example:
        'Two departments report different numbers of "active customers". The glossary entry, approved by the commercial director, defines an active customer as one with a paid order in the last 12 months. Both reports adopt the definition, and the numbers agree.',
      watchOut:
        'Fact: the UK Government Data Architecture Community lists taxonomy, data dictionary, ontology, and data catalogue as concepts commonly confused with a business glossary. Inference: a glossary that is not linked to data and reports becomes a document nobody consults. This entry is emerging: one non-standard source defines the term.',
      authority: 'emerging',
      status: 'draft',
      history: 'held: withdrawal proposed, maintainer decision',
      roles: [
        { role: 'data-steward', level: 'core' },
        { role: 'data-governance-lead', level: 'core' },
        { role: 'information-analyst', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['uk-gdac-glossary-2020', 'Definition; purpose; commonly confused concepts', 'Business Glossary', 'defines'],
        ['omg-sbvr-1-5-2019', 'Business vocabulary as a vocabulary under business jurisdiction; jurisdiction as authority to change', '§19.2.1; §16.1.2 note'],
      ],
    },
    {
      id: 'data-dictionary',
      title: 'data dictionary',
      type: 'design',
      aliases: [],
      definition: 'A repository that records the structure and content of data sets, such as the name, meaning, data type, format, permitted values, and relationships of each data element.',
      scopeNote:
        'A data dictionary describes how data sets are built; a business glossary defines business terms. The catalogue tables a database system keeps about its own objects are AS.',
      explanation:
        'Using data correctly needs more than its column names. The UK Government Data Architecture Community defines a data dictionary as a centralised repository used to define and communicate the structure and content of data sets. It extends to the technology-relevant, machine-readable articulation of data: data types, structure, default values, uniqueness, and other attributes of every data element in a model. Its content is often extracted from the database or modelling tool. ISO/IEC 25024 defines it more broadly, as a collection of information about data such as name, description, creator, owner, provenance, translation, and usage.',
      use: 'Consult or publish a data dictionary whenever data move between teams: it tells a user whether a field is a number or text, what its codes mean, and whether it may be empty. Generate the technical parts from the systems themselves, and add the meanings that only people can supply.',
      example:
        'A data analyst receives an extract with a column "STAT_CD". The data dictionary shows it is a two-character code, never empty, with values "AC" (active), "SU" (suspended), and "CL" (closed), and that it is set by the billing system. The analyst can now filter correctly.',
      watchOut:
        'Fact: authorities differ on scope. The UK Government Data Architecture Community stresses structure and content of data sets; ISO/IEC 25024, as given in SEVOCAB, includes creator, owner, provenance, and usage. Fact: the community glossary lists business glossary and data catalogue as commonly confused with it. Inference: a dictionary that is not regenerated when schemas change soon describes data that no longer exist. A data dictionary is often confused with a data catalogue: the dictionary describes the structure and content of a data set, the catalogue describes which data resources exist so people can find them.',
      authority: 'standard',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['uk-gdac-glossary-2020', 'Definition; technical articulation of data; commonly confused concepts', 'Data Dictionary', 'defines'],
        ['ieee-sevocab', 'ISO/IEC 25024:2015 definition of data dictionary as a collection of information about data', 'data dictionary (ISO/IEC 25024:2015, 4.7)', 'after:iso-iec-25024-2015'],
      ],
    },
    {
      id: 'data-element',
      title: 'data element',
      type: 'concept',
      aliases: [],
      definition: 'The smallest named unit of data that conveys meaningful information, described by a definition, an identifier, and a representation such as a data type and its permitted values.',
      scopeNote:
        'A data element is defined once and can be used in many data sets. An attribute of an entity in a data model is DM.CL; a column of a table is DM.RD. The set of permitted values of a data element (its value domain) is covered here; reference data maintained as shared code sets is MS.MR. The set of values and representations alone, without registered meaning, is a data type (DM.SE).',
      explanation:
        'The NIST Privacy Framework defines a data element as the smallest named item of data that conveys meaningful information. ISO/IEC 11179 builds its metadata registries around data elements: the registry keeps the data element, the data element concept it represents, and the value domain that states its permitted values and representation. ISO/IEC 25024, as given in SEVOCAB, describes a data item as the smallest identifiable unit of data within a context for which the definition, identification, permissible values, and other information are specified. Defining an element once, with its meaning and representation, lets many systems record the same fact the same way.',
      use: 'Define data elements before building forms, tables, or interfaces that exchange data. For each, state the meaning, the data type, the format, the unit, and the permitted values, and reuse the registered element instead of creating a near-copy.',
      example:
        'A tax authority defines the data element "country of residence": the country where a person is resident for tax purposes, coded with two-letter ISO 3166-1 codes. Every form and system that records it uses that definition and code list, so totals by country can be combined.',
      watchOut:
        'Fact: ISO/IEC 11179-1 notes that names and definitions convey limited information about an object, which is why a registry also records datatype and related attributes. Inference: two fields with the same name are not the same data element unless meaning and representation agree, and two fields with different names may be. Fact: SEVOCAB also lists a narrower software sense, a field in a functional component (ISO/IEC 29881), which is not this one.',
      authority: 'standard',
      roles: [
        { role: 'data-steward', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'acquire'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-pf-1-0-2020', 'The smallest named item of data that conveys meaningful information', 'Appendix B, Glossary: Data Element', 'defines'],
        ['iso-iec-11179-3-2023', 'Registry keeps data elements, data element concepts, conceptual domains, and value domains', 'Introduction'],
        ['iso-iec-11179-1-2023', 'Names and definitions convey limited information about an object', 'Introduction'],
        ['iso-iec-11179-31-2023', 'Value domain metamodel region for data specification registration', 'Contents, §7.4'],
        ['ieee-sevocab', 'ISO/IEC 25024 data item with definition, identification, and permissible values; ISO/IEC 29881 field sense', 'data item; data element'],
      ],
    },
    {
      id: 'business-rule',
      title: 'business rule',
      type: 'concept',
      aliases: [],
      definition: 'A statement that defines or constrains some aspect of a business and that the business itself has the authority to change.',
      scopeNote:
        'A business rule states policy or meaning in business terms. A testable check that detects defects in data is a data quality rule (DQ.VM); a constraint declared in a schema and enforced by the system is an integrity constraint (DM.RD).',
      explanation:
        'The Business Rules Group defines a business rule as a statement that defines or constrains some aspect of the business, intended to assert business structure or to control or influence its behaviour. From the information system perspective, it expresses constraints on the creation, updating, and removal of persistent data. The OMG standard SBVR defines a business rule as a rule that is practicable and under business jurisdiction: laws, regulations, and laws of nature are not business rules for a company, because it cannot change them, though it adopts business rules to comply with them. SBVR divides rules into definitional (structural) rules, which say what is necessarily so, and behavioural rules, which say what is obligatory.',
      use: 'Write business rules in business terms, one rule per statement, and record who owns each. Then decide how each is enforced: in a process, as an integrity constraint, as a data quality check, or not at all.',
      example:
        'A car rental company states: "Each rental must be guaranteed by a credit card held by the renter." The rule is owned by operations and enforced at booking. A related data quality check counts rentals in the database with no card recorded.',
      watchOut:
        'Fact: the Business Rules Group calls a business rule a statement, while SBVR treats the rule as a proposition and its wording as a separate statement. Fact: the Business Rules Group notes that the definition of a business term is itself a business rule, so rules rest on the glossary. Fact: SBVR is an OMG specification. Fact: authorities disagree on jurisdiction (S2). The Business Rules Group includes constraints that the business has placed upon it, while SBVR excludes laws and regulations because the business cannot change them; this entry follows SBVR. Inference: a rule buried in application code cannot be reviewed by the people who own it. A business rule is often confused with a data quality rule: the business rule states policy or meaning in business terms, the data quality rule is a testable condition on data.',
      authority: 'standard',
      roles: [
        { role: 'information-analyst', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-governance-lead', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-11-25',
      sources: [
        ['omg-sbvr-1-5-2019', 'Rule that is practicable and under business jurisdiction; definitional and behavioural rules', '§16.1.2', 'defines'],
        ['brg-2000', 'A statement that defines or constrains some aspect of the business; term definitions are business rules', 'Definition of a business rule; Categories of business rule', 'defines'],
      ],
    },
    {
      id: 'vocabulary-mapping',
      title: 'vocabulary mapping',
      type: 'technique',
      aliases: [{ term: 'vocabulary alignment', type: 'synonym' }],
      definition: 'A process that states correspondences between the concepts of two vocabularies, as exact, close, broader, narrower, or related matches, so that content described with one can be found or used with the other.',
      scopeNote:
        'Vocabulary mapping links concepts or terms; a crosswalk links metadata elements (fields) between schemas.',
      explanation:
        'Organisations rarely share one vocabulary, but they can link theirs. W3C SKOS gives five mapping properties for stating mapping, or alignment, links between concepts in different concept schemes: exactMatch (interchangeable across a wide range of retrieval applications), closeMatch (interchangeable in some), broadMatch and narrowMatch (hierarchical), and relatedMatch (associative). ANSI/NISO Z39.19 defines mapping as a set of correspondences used to transform data or queries from one vocabulary for use with another, and sets out the interoperability goal: searches drawn from one vocabulary should be effective in another.',
      use: 'Map vocabularies when merging collections, searching across sources, or translating codes between partners. Record the type of each match, not only a pairing, and review partial matches with someone who knows both vocabularies.',
      example:
        'A national library maps its subject headings to an international thesaurus. "Football (soccer)" is an exact match, its local "sports equipment" is a narrower match to the broader "sports goods", and "match fixing" is related to "sports ethics". A search in either vocabulary now reaches records indexed with the other.',
      watchOut:
        'Fact: SKOS declares closeMatch not transitive, to avoid compound errors when mappings are combined across more than two schemes; exactMatch is transitive. Inference: treating close matches as exact and chaining them silently changes meaning. Fact: Z39.19 and the Getty glossary define mapping as the set of correspondences, an artefact; this entry defines the process that produces it (S2). Opinion: publish the mappings with their match types so others can judge them.',
      authority: 'standard',
      roles: [
        { role: 'information-records-manager', level: 'core' },
        { role: 'information-analyst', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-11-25',
      status: 'draft',
      history: 'held: source unread: defining source to read (verify 2026-12-10)',
      sources: [
        ['w3c-skos-2009', 'Mapping properties link concepts in different concept schemes; closeMatch not transitive', '§10 Mapping Properties'],
        ['niso-z39-19-2005', 'Mapping as correspondences between controlled terms; the interoperability goal', 'Glossary: mapping; §10.1', 'defines'],
        ['getty-intrometadata-2016', 'Mapping as correspondences between terms used to translate from one vocabulary to another', 'Glossary: mapping'],
      ],
    },
    // MS.CD Catalogue and discovery
    {
      id: 'data-catalogue',
      title: 'data catalogue',
      type: 'design',
      aliases: [{ term: 'data catalog', type: 'variant' }],
      definition: 'A curated collection of metadata about an organisation’s or publisher’s data resources, such as datasets and data services, that lets people and machines find and evaluate them.',
      scopeNote:
        'A catalogue describes resources for discovery; a metadata registry administers data element definitions; a business glossary defines terms. How a search ranks results is ML.RS. Access interfaces to data (data services, data APIs) are IP.SS. The store beneath a catalog, holding the harvested metadata, is a metadata repository (MS.MF).',
      explanation:
        'People cannot use data they do not know exists. W3C DCAT defines a catalogue as a curated collection of metadata about resources, with datasets and data services as examples, and describes it as a dataset in which each item is a metadata record describing some resource. It may keep a separate catalogue record for each entry, so that the date a dataset was published can differ from the date it was listed. The UK Government Data Architecture Community calls it an inventory of available data assets, supported by metadata, that lets data users search for and find data.',
      use: 'Use a catalogue as the first stop for anyone looking for data. Describe each resource with enough to judge fitness without opening it: what it contains, who owns it, how current it is, its licence or access rules, and how to get it. Harvest technical metadata automatically and ask owners for the rest.',
      example:
        'An analyst needs data on hospital waiting times. The catalogue returns three datasets with that theme, each showing its owner, its coverage, its update frequency, and its access rules, and one is flagged as superseded. The analyst requests access to the current one without emailing around.',
      watchOut:
        'Fact: DCAT distinguishes metadata about a dataset from metadata about its entry in the catalogue. Fact: the UK community glossary lists business glossary and data dictionary as commonly confused with a data catalogue. A data catalogue is often confused with a data dictionary: the catalogue describes which data resources exist so people can find them, the dictionary describes the structure and content of a data set. Inference: a catalogue is only as good as its descriptions; entries harvested without owners, meanings, or currency mislead. Products sold as data catalogues often combine a catalogue, a glossary, and lineage, which are separate concepts here. Fact: a catalog is often confused with an information asset register; the register lists an organization\'s holdings to govern their ownership, risk, and disposal, the catalog describes data for finding and evaluating them.',
      authority: 'standard',
      roles: [
        { role: 'data-steward', level: 'core' },
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-product-manager', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['w3c-dcat-3-2024', 'A curated collection of metadata about resources; a dataset of metadata records; catalogue records', '§5; §6.3; §6.5; §6.5.3', 'defines'],
        ['uk-gdac-glossary-2020', 'An inventory of available data assets supported by metadata; commonly confused concepts', 'Data Catalogue', 'defines'],
      ],
    },
    {
      id: 'dataset',
      title: 'dataset',
      type: 'concept',
      aliases: [{ term: 'data set', type: 'variant' }],
      definition: 'A collection of data, published or curated by a single agent, that is available for access or download in one or more representations.',
      scopeNote:
        'A dataset is the conceptual collection; a distribution is one representation of it, such as a file. A group of datasets published separately but sharing characteristics is a dataset series (DCAT), a section here. A data product, with its owner and agreements, is GV.OA; training data for a model is ML.FR. A grouping of data managed as one unit, which may hold several datasets, is a data asset.',
      explanation:
        'A dataset is the unit in which data are described, published, and found. W3C DCAT defines it as a collection of data, published or curated by a single agent, and available for access or download in one or more representations. The notion is deliberately broad: data may be numbers, text, images, sound, or other media. DCAT describes the conceptual dataset, which may be available in several distributions with different layouts and formats. It notes that budget data for different years would usually be separate datasets, and defines a dataset series as datasets published separately that share characteristics, such as periodically released subsets.',
      use: 'Decide what counts as one dataset before cataloguing or publishing: a set of data that one agent is responsible for and that users would want together. Describe it once, then list each of its distributions.',
      example:
        'A transport authority publishes "bus stop locations" as one dataset, available as a CSV file and through an API. The budget for each year is a separate dataset, and the yearly budgets together form a dataset series.',
      watchOut:
        'Fact: DCAT notes that all distributions of one dataset should broadly contain the same data, and that budget data for different years would usually be different datasets. Inference: splitting or lumping data inconsistently makes a catalogue hard to search and its statistics meaningless. The word is used loosely for any table or file; here it means the published or curated collection. a data product is often confused with it; a data product packages data with an owner, an interface, and service commitments.',
      authority: 'standard',
      roles: [],
      foundation: true,
      lifecycle: ['store', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['w3c-dcat-3-2024', 'Definition and usage notes; dataset series; distributions should contain the same data', '§6.6; §6.7; §6.8', 'defines'],
      ],
    },
    {
      id: 'distribution-dataset',
      title: 'distribution (dataset)',
      type: 'concept',
      aliases: [{ term: 'dataset distribution', type: 'synonym' }],
      definition: 'A specific representation of a dataset, which can differ from other representations of the same data in format, media type, schema, language, resolution, or level of detail.',
      scopeNote:
        'A distribution is one representation; the dataset is the conceptual collection behind all of them. A probability distribution is ST.PD. Serialisation formats are DM.SE.',
      explanation:
        'The same data can be offered in many forms. W3C DCAT defines a distribution as a specific representation of a dataset, and says a dataset might be available in multiple serialisations that differ in natural language, media type or format, schematic organisation, temporal and spatial resolution, level of detail, or profile. Examples include a CSV file, a JSON document, or a data cube. A distribution may be downloadable directly or accessible through a data service. Some distributions are informationally equivalent; others, such as a chart drawn from a CSV file, hold less.',
      use: 'Describe each distribution separately from its dataset: its format, media type, access or download address, size, and licence. Users choose the representation that suits their tools without having to guess whether two files hold the same data.',
      example:
        'The dataset "air quality readings" has three distributions: a daily CSV file, a JSON feed through an API, and a monthly summary chart. The chart is a distribution of the same dataset, but it holds less detail than the CSV file.',
      watchOut:
        'Fact: DCAT 1 treated a dataset as an abstract idea and a distribution as its manifestation, and DCAT 3 keeps the distinction: a dataset is conceptual and can be represented by one or more distributions. Inference: describing a file as if it were the dataset leads to duplicate catalogue entries when the same data appear in a second format. The bare word distribution is a homonym, so qualify it.',
      authority: 'standard',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'information-records-manager', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['w3c-dcat-3-2024', 'Definition; ways distributions differ; examples; equivalence and fidelity; dataset as conceptual entity', '§2; §6.8', 'defines'],
      ],
    },
    {
      id: 'fair-principles',
      title: 'FAIR principles',
      type: 'concept',
      aliases: [
        { term: 'FAIR Guiding Principles', type: 'synonym' },
        { term: 'FAIR', type: 'abbreviation' },
      ],
      definition: 'A set of guiding principles that data and their metadata should be findable, accessible, interoperable, and reusable, by machines as well as by people.',
      scopeNote: 'The principles describe properties to aim for; they are not a standard or a specification, and they do not require data to be open.',
      explanation:
        'Wilkinson and colleagues set out four foundational principles to guide data producers and publishers, with an emphasis on machines finding and using data without human help. Findable: data and metadata have a globally unique and persistent identifier, rich metadata, and are registered or indexed in a searchable resource. Accessible: they are retrievable by identifier through a standard, open protocol, and metadata stay accessible when the data are gone. Interoperable: they use a formal, shared language and vocabularies that are themselves FAIR. Reusable: they carry a clear licence, detailed provenance, and meet community standards. The principles apply to algorithms, tools, and workflows as well as data.',
      use: 'Use the principles as a checklist when publishing or cataloguing data meant for reuse: assign persistent identifiers, describe the data with rich metadata in a catalogue, use shared vocabularies, and state the licence and provenance. Assess current datasets against each principle to find the cheapest improvements.',
      example:
        'A research group deposits survey data in a repository. The dataset gets a persistent identifier, a metadata record in the repository catalogue, column codes from a published vocabulary, a licence, and a description of how the survey was run. A team abroad finds, reads, and reuses it without contacting the authors.',
      watchOut:
        'Fact: the authors state that the principles precede implementation and are not themselves a standard or a specification. Fact: the European Commission expert group report notes that making data FAIR needs changed practices and new infrastructure, not only a label. Inference: data can be FAIR and access-controlled at once; FAIR is not a synonym for open. This entry is emerging: one paper defines the principles.',
      authority: 'emerging',
      status: 'draft',
      history: 'held: source unread: a definer independent of Wilkinson 2016 (Mons 2017 and Jacobsen 2020 share its authors)',
      roles: [
        { role: 'data-steward', level: 'core' },
        { role: 'information-records-manager', level: 'core' },
        { role: 'data-governance-lead', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['wilkinson-2016', 'Four foundational principles; F1 to R1.3; not a standard or specification; apply to tools and workflows', 'Box 2', 'defines'],
        ['ec-turning-fair-2018', 'Making data FAIR requires changed practices and infrastructure; FAIR applies to other digital objects', 'Executive summary', 'after:wilkinson-2016'],
      ],
    },
    // MS.LP Lineage and provenance
    {
      id: 'provenance',
      title: 'provenance',
      type: 'concept',
      aliases: [{ term: 'data provenance', type: 'synonym' }],
      definition: 'Metadata about the entities, activities, and agents involved in producing, influencing, or delivering a piece of data or a thing, used to judge its quality, reliability, or trustworthiness.',
      scopeNote:
        'Provenance covers origin, responsibility, and history. It is a kind of metadata. Data lineage is a separate entry: it records how data were processed through flows and operations, while provenance also records where data came from and who was responsible. Records of who accessed data are audit trails (SP.AC). Credibility and traceability as quality characteristics are DQ.DM.',
      explanation:
        'W3C PROV-DM defines provenance as information about entities, activities, and people involved in producing a piece of data or thing, which can be used to form assessments about its quality, reliability, or trustworthiness. Its core model has three parts: an entity (a thing with fixed aspects, such as a file), an activity (something that occurs over time and acts on entities, such as a calculation), and an agent (something that bears responsibility, such as a person or an organisation). Derivation links one entity to another made from it. The NIST Privacy Framework defines provenance as metadata about the origination or source of specified data. In databases, Buneman and colleagues frame it as where a piece of data came from and the process by which it arrived.',
      use: 'Record provenance wherever someone will need to trust, reproduce, or credit data: published statistics, research results, model training sets, and data bought from others. Capture at least the source, the process, the responsible party, and the time, as data are created and changed.',
      example:
        'A published unemployment rate carries provenance: it was derived from a labour force survey, by a named seasonal adjustment method, run by the statistics office on a given date, from survey version 3. An economist can see why the figure changed after a revision.',
      watchOut:
        'Fact: definitions differ in breadth. PROV-DM covers any piece of data or thing and the agents responsible; the NIST Privacy Framework limits provenance to origination or source; Cheney and colleagues say provenance is also called lineage. Fact: PROV-DM says provenance helps users decide whether to trust information. Inference: provenance that is not captured when data are produced is costly or impossible to reconstruct later.',
      authority: 'standard',
      roles: [
        { role: 'data-steward', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'information-records-manager', level: 'core' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'transform'],
      reviewed: '2026-11-25',
      sources: [
        ['w3c-prov-dm-2013', 'Definition; entity, activity, agent; derivation; provenance as a record for trust judgements', 'Abstract; §1; §2.1', 'defines'],
        ['nist-pf-1-0-2020', 'Metadata pertaining to the origination or source of specified data', 'Appendix B, Glossary: Provenance', 'after:nist-ir-8112-2018'],
        ['buneman-2001', 'Where a piece of data came from and the process by which it arrived in the database', '§1 Introduction (also Abstract)', 'defines'],
        ['cheney-2009', 'Provenance describes the origins and history of data; also called lineage', '§1', 'defines'],
        ['nist-sp-1500-1r2-2019', 'Provenance as a type of metadata that provides the history of the data', '§5.4.6'],
      ],
    },
    {
      id: 'data-lineage',
      title: 'data lineage',
      type: 'concept',
      aliases: [{ term: 'lineage', type: 'synonym' }],
      definition: 'The history of the processing of data, made up of the flows that carried it from point to point and the operations performed on it along the way.',
      scopeNote:
        'Lineage traces the processing path of data; provenance is the wider record of origin, responsibility, and history. Records of who accessed or changed data for accountability are audit trails (SP.AC). Lineage used to recompute lost partitions in distributed processing is IP.PM.',
      explanation:
        'When a figure in a report looks wrong, the first question is where it came from and what was done to it. The NIST Privacy Framework defines lineage as the history of processing of a data element, which may include point-to-point data flows and the data actions performed on it. In database research, Cui and colleagues, as described by Cheney and colleagues, defined the lineage of an output row as the input rows that contributed to it. Van Gils distinguishes horizontal and vertical lineage. Lineage can be recorded at different granularities, such as per table or per column.',
      use: 'Use lineage to trace an error back to its source, to show auditors how a reported figure was produced, and, followed forwards, to find what a change would affect. Capture it automatically from pipelines and queries where possible, at the granularity the questions need.',
      example:
        'A revenue figure on a dashboard drops by 8% overnight. Column-level lineage shows it is computed from an orders table, which is loaded nightly from the shop system and joined to a currency table. The currency table was not refreshed, and the error is found in minutes.',
      watchOut:
        'Fact: authorities differ. Cheney and colleagues treat lineage as another name for provenance; the NIST Privacy Framework defines the two separately, lineage as processing history and provenance as origination or source. Inference: lineage that covers only the systems a tool can scan stops at spreadsheets and manual steps, which is often where errors enter. The bare word lineage has other senses in distributed computing.',
      authority: 'standard',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-governance-lead', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['transform', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-pf-1-0-2020', 'The history of processing of a data element, including data flows and data actions', 'Appendix B, Glossary: Lineage', 'defines'],
        ['cheney-2009', 'Provenance also called lineage; Cui and colleagues’ lineage of an output tuple', '§1'],
        ['van-gils-2023', 'Horizontal and vertical lineage', 'ch. 16, abstract'],
      ],
    },
    {
      id: 'impact-analysis',
      title: 'impact analysis',
      type: 'technique',
      aliases: [],
      definition: 'An analysis that identifies everything a requested change would affect and estimates the resources needed to make the change.',
      scopeNote:
        'Here the change is to data, their structure, or their processing, and the affected items are found by following lineage forwards. A privacy impact assessment (SP.PR) and a business impact analysis for continuity are different concepts.',
      explanation:
        'Changing one table or field can break reports, pipelines, models, and files downstream that nobody remembers depend on it. ISO/IEC/IEEE 24765 defines impact analysis as the identification of all system and software products that a change request affects and the development of an estimate of the resources needed to accomplish the change, including the scope of changes, the effort, and the costs and benefits. Applied to data, the products affected are found by following data lineage forwards from the item to be changed to everything that consumes it.',
      use: 'Run an impact analysis before renaming, retyping, or removing a field, changing a calculation, or retiring a data source. List the affected consumers and their owners, notify them, and estimate the work, then decide whether and when to make the change.',
      example:
        'A team plans to change "customer region" from five regions to seven. Following lineage forwards shows two dashboards, a churn model, and a monthly export to a partner that use the field. The owners are told, the model is scheduled for retraining, and the export mapping is updated before the switch.',
      watchOut:
        'Fact: the ISO/IEC/IEEE 24765 definition comes from software change management; its data use is an application of it, not a separate definition. Inference: an impact analysis is only as complete as the lineage it follows, so consumers outside the scanned systems, such as spreadsheets and partner extracts, are missed unless they are registered.',
      authority: 'standard',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'transform'],
      reviewed: '2026-11-25',
      sources: [
        ['ieee-sevocab', 'ISO/IEC/IEEE 24765:2017 definition of impact analysis and its note', 'impact analysis (ISO/IEC/IEEE 24765:2017)', 'defines'],
        ['nist-pf-1-0-2020', 'Lineage as the history of processing, which impact analysis follows forwards', 'Appendix B, Glossary: Lineage'],
      ],
    },
    // MS.MR Master and reference data
    {
      id: 'master-data',
      title: 'master data',
      type: 'concept',
      aliases: [],
      definition: 'Data held by an organisation that describe the entities that are independent and fundamental to it, such as customers, products, and locations, and that it must reference to carry out its transactions.',
      scopeNote:
        'Master data describe core entities; reference data are the code sets used to classify data; transaction data record business events and refer to master data. A conformed dimension shared across fact tables is DM.AM. The party model pattern is DM.CL. Finding which records match is DQ.CR. An analytical dimension table shared across fact tables, often loaded from master data, is a conformed dimension (DM.AM).',
      explanation:
        'Every order, invoice, and shipment refers to a customer, a product, or a place. Gualo and colleagues quote ISO/IEC 25024: master data is the data held by an organisation that describes the key entities that are independent and fundamental for it, that it needs to reference to perform its transactions. They group the key entities as parties (customers, organisations), places (locations, offices), and things (products, services), and give its features: independent existence, low change frequency, and fairly constant volume, in contrast to transaction data. Smith and McKeen describe the problem it addresses: the same core entities are defined and coded inconsistently across systems built in silos.',
      use: 'Identify which entities your transactions depend on and which systems create and change them. For each, agree one definition, one identifier, the attributes everyone needs, and who may change them, before integrating systems or building reports across them.',
      example:
        'A manufacturer finds the same supplier under three names and three identifiers in purchasing, finance, and quality systems. Spending with that supplier is understated in every report, and a quality recall misses one of the records.',
      watchOut:
        'Fact: as given in SEVOCAB, ISO/IEC 25024:2015 records this definition under the term "primary data" and notes that "master data" is deprecated there, while practice and the literature read keep "master data". Inference: use the common term, but expect standards to differ. Fact: Smith and McKeen report that organisations face inconsistent definitions, formats, and values for their key data.',
      authority: 'standard',
      roles: [
        { role: 'data-steward', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'store'],
      reviewed: '2026-11-25',
      sources: [
        ['gualo-2023', 'ISO/IEC 25024 definition of master data; parties, places, things; features against transaction data', '§2.1', 'after:iso-iec-25024-2015'],
        ['ieee-sevocab', 'ISO/IEC 25024:2015 definition under "primary data"; "master data" deprecated', 'primary data (ISO/IEC 25024:2015, 4.25)', 'after:iso-iec-25024-2015'],
        ['smith-mckeen-2008', 'Core data entities such as customer and product; inconsistent definitions, formats, and values', 'Abstract'],
      ],
    },
    {
      id: 'reference-data',
      title: 'reference data',
      type: 'concept',
      aliases: [],
      definition: 'Data that are used to classify, characterise, or relate other data and that set the values other data may take.',
      scopeNote:
        'Reference data are shared, managed code sets; master data describe core entities. The permitted values of one data element are its value domain (MS.VO, data element). Reference data in cryptography, such as a PIN, is a homonym.',
      explanation:
        'Country codes, currency codes, units of measure, and product categories are used by many systems and must mean the same in all of them. Van Gils loosely defines reference data as data that helps to make sense of other data, typically lists or hierarchies of codes with a well-defined meaning. Gualo and colleagues describe it as a list of acceptable values for attributes, such as ISO 4217 currency codes or ISO 3166 country codes, or a procedure that produces valid values. The EU Publications Office describes reference data, such as code lists and authority tables, as data used to characterise or relate to other data. Many code sets, like these two, are published by standards bodies.',
      use: 'Keep one managed copy of each code set, with its source, version, and validity dates, and have every system use it rather than its own list. Use external standard code sets where they exist, and record mappings where internal codes must differ.',
      example:
        'A bank holds currency codes in five systems, and one still lists a currency that was replaced years ago. After moving to one managed list taken from ISO 4217, with start and end dates for each code, payments are validated the same way everywhere.',
      watchOut:
        'Fact: van Gils notes that DAMA-DMBOK treats reference and master data as one functional area. Inference: code sets change too, as when countries or currencies are replaced, so they need versions and validity dates, not only a list. Reference data are often confused with a controlled vocabulary: reference data are managed code sets that records take their values from, while a controlled vocabulary fixes the terms used to describe and retrieve content. A code list can serve as both.',
      authority: 'established',
      roles: [
        { role: 'data-steward', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'transform'],
      reviewed: '2026-11-25',
      sources: [
        ['van-gils-2023', 'Reference data as data that helps make sense of other data; lists or hierarchies of codes', 'ch. 13, abstract', 'defines'],
        ['gualo-2023', 'Reference data as a list of acceptable values or a procedure to build them', '§2.1', 'defines'],
        ['eu-op-reference-data', 'Reference data such as code lists and authority tables, used to characterise or relate to other data', 'About reference data', 'defines'],
      ],
    },
    {
      id: 'master-data-management',
      title: 'master data management',
      type: 'practice',
      aliases: [{ term: 'MDM', type: 'abbreviation' }],
      definition: 'A discipline, combining processes, governance, and technology, for maintaining one consistent and agreed set of identifiers and attributes for an organisation’s core entities across its systems.',
      scopeNote:
        'The practice that produces and keeps golden records. Finding which records refer to the same entity is DQ.CR; who is accountable for the data is GV.OA. Reference data management is a section here.',
      explanation:
        'Smith and McKeen describe master data management as a discipline and technologies for developing a consistent set of identifiers and attributes that describe the core data entities of an organisation, such as customer and product. Hikmawati and colleagues define it as a method of maintaining, integrating, and harmonising master data to ensure consistent information across systems, and list its main processes: profiling master data in the sources, consolidating it into a repository linked to applications, cleansing and enriching it, and synchronising it with business processes. Van Gils frames it as organising a golden copy, a source believed to be the single version of the truth.',
      use: 'Start with the entity whose inconsistency costs most, often customers or products. Agree definitions and owners, match and merge the existing records into golden records, then decide where changes are made and how they reach every system that uses them.',
      example:
        'A retailer’s online shop, stores, and loyalty scheme each hold their own customer records. A master data programme matches them, merges duplicates into one record per customer with one identifier, and sends updates back to each channel, so a change of address is made once.',
      watchOut:
        'Fact: Smith and McKeen report that vendors have yet to agree on what master data management means, and call it one of the most overused IT buzzwords. Fact: Smith and McKeen discuss prerequisites to put in place before a programme starts, and Gualo and colleagues, citing others, say it needs processes, data governance, and technology together. Inference: a central hub without agreed definitions and owners only centralises the inconsistency. Inference: often confused with reference data management, which controls permitted value sets and their definitions and, per DMBOK, does not include entity resolution.',
      authority: 'established',
      status: 'draft',
      history: 'held: source unread: Loshin, Master Data Management (2009), or Berson and Dubov, Master Data Management and Data Governance (2011)',
      roles: [
        { role: 'data-steward', level: 'core' },
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
      ],
      lifecycle: ['transform', 'store'],
      reviewed: '2026-11-25',
      sources: [
        ['smith-mckeen-2008', 'A discipline and technologies for a consistent set of identifiers and attributes of core entities; vague use by vendors', 'Abstract'],
        ['hikmawati-2021', 'Maintaining, integrating, and harmonising master data; profiling, consolidation, cleansing, synchronisation', 'Abstract; §II.B', 'defines'],
        ['van-gils-2023', 'Organising a golden copy, the single version of the truth', 'ch. 13, abstract'],
        ['gualo-2023', 'Master data management needs processes, data governance, and technology together', '§2.1'],
      ],
    },
    {
      id: 'golden-record',
      title: 'golden record',
      type: 'concept',
      aliases: [{ term: 'golden copy', type: 'synonym' }],
      definition: 'A record that holds the single agreed version of the data about one real-world entity, integrated from all the sources that describe it.',
      scopeNote:
        'The golden record is the result; deciding which source records match is entity resolution (DQ.CR). Choosing which value survives when sources disagree (survivorship) is part of building it.',
      explanation:
        'Once records from several systems are known to describe the same customer or product, they must be combined into one that everyone uses. Gualo and colleagues, following Loshin, describe a golden record as a superset of all master data attributes whose values have been integrated from all available data sources for the same real-world entity, and the master data repository as the shared representation of the single version of the truth populated with golden records. Van Gils calls it a golden copy, a source believed to be the single version of the truth. Hikmawati and colleagues give the single customer view as an example.',
      use: 'Build a golden record after matching: for each attribute, set a rule for which source wins, such as the most recent, the most trusted, or the most complete, and keep links back to the source records. Publish the golden record and its identifier for other systems to use.',
      example:
        'Three systems hold a supplier with different addresses and bank details. The golden record takes the legal name from the company register, the bank details from finance, and the latest address from purchasing, and keeps the three source identifiers linked to it.',
      watchOut:
        'Inference: a golden record is agreed, not true: it is as good as the matching and the rules that built it, and the phrase "single version of the truth" can hide that. Fact: the sources describe it as integrating values from all sources for one entity, so a wrong match merges two entities into one record. Opinion: keep the source values and the rule that chose each attribute, so decisions can be reviewed. Inference: a golden record is often confused with a system of record (MS.MR). The system of record is where data are created and maintained; the golden record is the merged best version of one entity, assembled from several such systems.',
      authority: 'established',
      status: 'draft',
      history: 'held: source unread: Loshin, Master Data Management (2009), and one definer independent of it',
      roles: [
        { role: 'data-steward', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['transform', 'store'],
      reviewed: '2026-11-25',
      sources: [
        ['gualo-2023', 'Golden record as a superset of master data attributes integrated from all sources for one entity, after Loshin', '§2.1', 'after:loshin-2009'],
        ['van-gils-2023', 'Golden copy, a source believed to be the single version of the truth', 'ch. 13, abstract'],
        ['hikmawati-2021', 'Single truth or single customer view of customer records', '§II.B'],
      ],
    },
    // MS.CM Content and unstructured data
    {
      id: 'content-management',
      title: 'content management',
      type: 'practice',
      aliases: [
        { term: 'enterprise content management', type: 'synonym' },
        { term: 'ECM', type: 'abbreviation' },
      ],
      definition: 'The organisation-wide management of documents and other recorded information, with their metadata, across their life cycle, through strategies, methods, and tools to capture, manage, store, preserve, and deliver them.',
      scopeNote:
        'Covers documents, images, and other content as managed items. Keeping content as evidence, with retention and disposal, is records management (GV.RR). Searching and ranking content is ML.RS. How structured data are is DM.SE.',
      explanation:
        'Much of an organisation’s information lives in documents, emails, scans, and media rather than in tables. AIIM describes enterprise content management as the systematic collection and organisation of information to be used by a designated audience: neither a single technology nor a method, but a combination of strategies, methods, and tools to capture, manage, store, preserve, and deliver information through its life cycle. Munkvold and colleagues define it as integrated enterprise-wide management of the life cycles of all forms of recorded content and their metadata, organised by corporate taxonomies and supported by technical and administrative infrastructure. AIIM notes that document management was subsumed into content management.',
      use: 'Use content management where documents drive work, such as contracts, claims, case files, or technical manuals. Decide how content is captured, which metadata and taxonomy describe it, where the authoritative version lives, who may change it, and how it is preserved or handed to records management.',
      example:
        'An insurer scans incoming claim letters, tags each with the claim number, document type, and date, and stores them in one repository with version control. A claims handler sees every document for a claim in one place instead of searching shared drives and email.',
      watchOut:
        'Fact: AIIM says content management is not a single technology, method, or process. Fact: Munkvold and colleagues found that it integrates and extends information resource management, document management, and knowledge management. Inference: buying a repository without agreed metadata and ownership recreates the shared-drive problem in a new tool. Fact: CMIS speaks of commercial ECM repositories, so the name also labels products. This entry is emerging: DAMA-DMBOK was not read. Fact: digital asset management is often confused with it; it centers on media files and their reuse, where content management covers all documents and records across their life cycle.',
      authority: 'emerging',
      roles: [
        { role: 'information-records-manager', level: 'core' },
        { role: 'information-analyst', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['store', 'retire'],
      reviewed: '2026-11-25',
      sources: [
        ['aiim-ecm', 'Systematic collection and organisation of information; capture, manage, store, preserve, deliver; document management subsumed', 'What is ECM', 'defines'],
        ['munkvold-2006', 'Integrated enterprise-wide management of the life cycles of recorded content and their metadata', 'Abstract', 'defines'],
        ['oasis-cmis-1-1-2013', 'Content management systems and commercial ECM repositories', '§1; §2.1.1.1'],
      ],
    },
    {
      id: 'document-content',
      title: 'document (content)',
      type: 'concept',
      aliases: [],
      definition: 'A content object, printed or otherwise, that is amenable to cataloguing and indexing, such as a report, a map, an image, a recording, or a museum object.',
      scopeNote:
        'This sense is an item of content managed and described as a whole. A self-contained, nested record in a document database is the document model (DM.NR). A document kept as evidence of business activity is a record (records management), GV.RR.',
      explanation:
        'ANSI/NISO Z39.19 defines a document as any item, printed or otherwise, that is amenable to cataloguing and indexing: written and printed materials, non-print media such as machine-readable records and recordings, and by extension three-dimensional objects. A document is a content object, an entity that contains data or information, which can itself be made of other content objects, as a journal is made of articles. The OASIS CMIS standard calls document objects the elementary information entities that a content repository manages, each with properties and, if its type is versionable, versions.',
      use: 'Treat a document as the unit that is described, indexed, versioned, and retrieved. Decide what counts as one document, a whole report or each chapter, before designing metadata, permissions, and search.',
      example:
        'A city archive digitises a planning file. The file is one content object made of 40 documents: letters, maps, and photographs. Each document gets its own description and subject terms, and the file as a whole gets a summary record.',
      watchOut:
        'Fact: Z39.19 notes that the metadata for a content object can itself be a content object. Inference: the granularity chosen for a document fixes what can be found and versioned; too coarse and users cannot reach the part they need. The word is a homonym in data work, where it often means a JSON record.',
      authority: 'standard',
      roles: [
        { role: 'information-records-manager', level: 'core' },
        { role: 'information-analyst', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'store'],
      reviewed: '2026-11-25',
      sources: [
        ['niso-z39-19-2005', 'Document as any item amenable to cataloguing and indexing; content object', '§4.1', 'defines'],
        ['oasis-cmis-1-1-2013', 'Document objects as the elementary information entities managed by a repository', '§2.1.4'],
      ],
    },
    {
      id: 'subject-indexing',
      title: 'subject indexing',
      type: 'technique',
      aliases: [],
      definition: 'A process in which a person or a program selects terms from a controlled vocabulary to represent the concepts in, or the attributes of, a document or other content object.',
      scopeNote:
        'This is describing content with vocabulary terms. An index as a data structure for fast lookup is AS.SE; building a search index and ranking results is ML.RS.',
      explanation:
        'ANSI/NISO Z39.19 defines indexing as a method by which terms or subject headings from a controlled vocabulary are selected by a human or computer to represent the concepts in or attributes of a content object; the terms may or may not occur in the content itself. It describes the process as assigning preferred terms or headings to describe the concepts and other metadata associated with a content object, with human intellectual decisions at some point. The Getty glossary distinguishes automatic indexing, done by algorithms that analyse text or other content.',
      use: 'Index content with a controlled vocabulary wherever people need to find it by topic rather than by exact words: reports, case files, images, and research. Write indexing rules, such as how many terms and how specific, check consistency between indexers, and review automatic suggestions.',
      example:
        'A policy library receives a report titled "Getting people back to work". The indexer assigns the thesaurus terms "unemployment" and "labour market programmes", neither of which appears in the title, so searches on either term find it.',
      watchOut:
        'Fact: Z39.19 says the assigned terms need not occur in the content, which is what separates indexing from keyword search. Inference: different indexers, and programs, choose different terms for the same item, so consistency needs rules and review. The word indexing is a homonym in data systems, so qualify it.',
      authority: 'standard',
      roles: [
        { role: 'information-records-manager', level: 'core' },
        { role: 'information-analyst', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['acquire'],
      reviewed: '2026-11-25',
      sources: [
        ['niso-z39-19-2005', 'Indexing as selecting controlled vocabulary terms to represent a content object; terms need not occur in it; human intellectual decisions at some point', '§4.1; §5.2.3', 'defines'],
        ['getty-intrometadata-2016', 'Automatic indexing by algorithms that analyse text or other content', 'Glossary: automatic indexing'],
      ],
    },
    {
      id: 'document-version',
      title: 'document version',
      type: 'concept',
      aliases: [],
      definition: 'A document that is an explicit copy of another document, preserving its state at a point in time, and that belongs to the series of versions created from one original.',
      scopeNote:
        'Covers versions of content items in a repository. Version control of pipeline code and data is version control (IP.DO); schema versioning is DM.SE; a record kept as evidence is GV.RR.',
      explanation:
        'Documents change, and people need both the latest version and the history. The OASIS CMIS standard defines a version of a document object as an explicit, deep copy of the object, preserving its state at a certain point in time; each version is itself a document object with its own identifier and properties. All versions created from one original form a version series with a fixed identifier, ordered by creation date, and may carry labels such as 1.0. The most recently modified version is the latest version; some may be marked major versions. Editing works by check-out, which creates a private working copy that is not yet a version, and check-in, which creates the new version.',
      use: 'Version documents that are revised and relied upon, such as contracts, procedures, and specifications. Make the latest version the default, keep earlier versions retrievable, use major versions for approved releases, and record who changed what.',
      example:
        'A procedure is checked out, edited, and checked in as version 2.1 while version 2.0 remains the approved major version shown to staff. When the change is approved, it is published as version 3.0, and auditors can still open 2.0 to see what applied last month.',
      watchOut:
        'Fact: CMIS does not define any semantic difference between major and minor versions; repositories may add their own rules. Fact: in CMIS, folders, relationships, and policies cannot be versioned. Inference: copies saved outside the repository fall outside the version series and soon contradict it. Fact: CMIS is an OASIS Standard.',
      authority: 'standard',
      roles: [
        { role: 'information-records-manager', level: 'core' },
        { role: 'information-analyst', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-11-25',
      sources: [
        ['oasis-cmis-1-1-2013', 'Version as a deep copy preserving state; version series; latest and major versions; check-out', '§2.1.13 to §2.1.13.5.1; §2.1.4', 'defines'],
      ],
    },
    // Top-up (model 1.2): MS.LP, MS.MR, MS.CD. Sidecar: data/pipeline/batch/metadata-semantics-topup.json.
    // MS.LP Lineage and provenance
    {
      id: 'derivation-provenance',
      title: 'derivation (provenance)',
      type: 'concept',
      aliases: [],
      definition: 'A provenance relation in which one entity is transformed into another, updated into a new one, or used to construct a new one, so that what results was influenced by what was used.',
      scopeNote:
        'Covers the link from an entity to an earlier entity it was made from. Revision and quotation are kinds of it, sections here; the link from secondary material to its primary source is another kind. Carrying out the transformation itself is IP.TR.',
      explanation:
        'W3C PROV-DM defines a derivation as a transformation of an entity into another, an update of an entity resulting in a new one, or the construction of a new entity based on a pre-existing entity. Its examples include turning a relational table into a linked data set. The focus is on connecting a generated entity to a used entity, with the claim that the first was affected in some way by the second. A derivation can be stated simply, as one entity derived from another, or in full, naming the activity, how it used the input, and how it generated the output; PROV-DM says the fuller form aids analysis of provenance and reproducibility. It defines three kinds: revision, where the result is a revised version of an original; quotation, the repeat of some or all of an entity; and primary source.',
      use: 'Record derivations wherever someone will ask what a figure, table, or file was made from: published statistics, model training sets, extracts sent to partners. State them at the granularity the questions need, and add the activity that performed each one when results must be reproduced or checked.',
      example:
        'One nightly job reads an orders table and a product table and writes two outputs: a sales summary built from the orders, and a product list built from the product table. Both inputs were used and both outputs generated by the same run, but the sales summary is derived only from the orders. Recording that, rather than linking every input to every output, stops a later trace of a wrong sales figure from leading to the product table.',
      watchOut:
        'Fact: PROV-DM says a chain of usage and generation is necessary for a derivation but not sufficient; some influence during the activity is also needed, as with paint an artist mixed but never applied. Fact: PROV does not specify the conditions under which a derivation exists; it treats it as determined by unspecified means. Inference: lineage collected only from which jobs read and wrote which tables over-links outputs to inputs, so treat such links as candidate derivations until checked. The bare word derivation has other senses, as in mathematics, so qualify it.',
      authority: 'standard',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'information-records-manager', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-11-25',
      sources: [
        ['w3c-prov-dm-2013', 'Definition; examples; usage and generation necessary but not sufficient; levels of precision; revision, quotation, and primary source as kinds', '§2.1.2; §5.2.1', 'defines'],
      ],
    },
    {
      id: 'primary-source',
      title: 'primary source',
      type: 'concept',
      aliases: [],
      definition: 'A resource produced by an agent with direct experience and knowledge of a topic, at the time the topic was studied and without the benefit of hindsight.',
      scopeNote:
        'A resource is a primary source for a topic, not in itself: the same item can be primary for one topic and secondary for another. In PROV-DM the link from secondary material to its primary source is a kind of derivation (provenance).',
      explanation:
        'W3C PROV-DM defines a primary source for a topic as something produced by some agent with direct experience and knowledge about the topic, at the time of the topic’s study, without benefit from hindsight. Because primary sources speak for themselves in ways the filter of secondary sources cannot capture, it says, secondary sources should reference the primary sources they were derived from, so that their reliability can be investigated. PROV-DM records the link as a relation, a kind of derivation from secondary material to its primary source, because one entity can be a primary source for one entity but not another. The SAA Dictionary of Archives Terminology defines primary sources as material that contains firsthand accounts of events, created at the time or later recalled by an eyewitness, such as letters, diaries, government and business records, photographs, and maps; a secondary source relies on other sources rather than direct observation.',
      use: 'When a figure, claim, or dataset matters, trace it back to its primary source and cite that, not the report that repeated it. Record which primary sources a derived dataset or report rests on, so that others can check them and can tell when apparently separate reports share one origin.',
      example:
        'Three news reports give the same casualty figure for a flood. Following their citations shows that all three repeat one press release, which quotes the regional emergency service’s incident log. The log is the primary source: the analyst cites it and treats the three reports as one piece of evidence, not three.',
      watchOut:
        'Fact: PROV-DM says that deciding what is a primary source can be up to interpretation and should follow the conventions of the application’s domain. Fact: the SAA dictionary notes that newspaper articles written at the time are traditionally treated as primary sources even when the reporter relied on witnesses, and quotes Robyns that primary sources are subjective interpretations of another person’s observation. Inference: primary means closest to the event, not true; a primary source still needs its own assessment.',
      authority: 'standard',
      roles: [
        { role: 'information-analyst', level: 'core' },
        { role: 'information-records-manager', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['w3c-prov-dm-2013', 'Definition; secondary sources should reference primary sources; a relation, not an entity subtype; a kind of derivation; interpretation by domain convention', '§5.2.4', 'defines'],
        ['saa-dictionary', 'Material containing firsthand accounts created at the time or recalled by an eyewitness; examples; secondary source', 'primary source; secondary source', 'defines'],
      ],
    },
    // MS.MR Master and reference data
    {
      id: 'data-fusion-integration',
      title: 'data fusion (integration)',
      type: 'technique',
      aliases: [],
      definition: 'A process that combines several records known to describe the same real-world entity into one consistent representation, resolving the conflicts between their values.',
      scopeNote:
        'Covers combining matched records and resolving their conflicting values. Deciding which records match is DQ.CR. Combining readings from several sensors about one situation is a different sense of the phrase. Checking that moved data still match their source, also called reconciliation, is data reconciliation (DQ.VM).',
      explanation:
        'Once records from several sources are known to describe the same customer, product, or person, their values still disagree or have gaps. Bleiholder and Naumann define data fusion as the process of fusing multiple records representing the same real-world object into a single, consistent, and clean representation. Dong, Berti-Equille, and Srivastava describe it as resolving conflicts between the values that sources provide and discovering the values that reflect the real world. Dong and Naumann place it third in data integration, after schema mapping and duplicate detection, and classify its strategies: ignoring conflicts, avoiding them with one rule for all (such as always trusting one source), or resolving each one. Resolving strategies decide from the values or from metadata such as freshness or source reliability, and either choose an existing value or produce a new one, such as an average.',
      use: 'After matching, set fusion rules attribute by attribute: which source is trusted for which attribute, when the most recent value wins, and when a conflict goes to a person. Keep the source values and the rule that chose each result, and test the rules on records whose true values are known.',
      example:
        'Five sources give a researcher’s affiliation. Two give one university and three give another, but those three copy a single out-of-date source. Majority voting picks the stale value; a rule that weights each source by its measured accuracy and discounts copies picks the current one.',
      watchOut:
        'Fact: Dong and Naumann note that no simple strategy is perfect: sources differ in accuracy, true values change over time, so the most common value can be out of date and the most recent can be wrong, and sources copy from each other, which spreads errors. Fact: Dong, Berti-Equille, and Srivastava show that naive voting fails when some sources copy others. Fact: Bleiholder and Naumann stress one clean representation, Dong and colleagues the true value; both concern conflicting values about one real-world object. Inference: fusing records of two different entities yields a plausible record that describes neither.',
      authority: 'emerging',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-11-25',
      sources: [
        ['bleiholder-naumann-2009', 'Data fusion as fusing multiple records representing the same real-world object into one consistent, clean representation', 'Abstract', 'defines'],
        ['dong-2013', 'Data fusion as resolving conflicts and discovering values that reflect the real world; naive voting fails when sources copy', 'Abstract; §1', 'defines'],
        ['dong-naumann-2009', 'Fusion as the third integration task; uncertainty and contradiction; ignoring, avoiding, and resolving strategies; limits of simple strategies', '§2.1; §2.2, Fig. 2, Table 2; §2.3', 'after:bleiholder-naumann-2009'],
      ],
    },
    // MS.CD Catalogue and discovery
    {
      id: 'dataset-discovery',
      title: 'dataset discovery',
      type: 'technique',
      aliases: [
        { term: 'dataset search', type: 'synonym' },
        { term: 'data discovery', type: 'synonym' },
      ],
      definition: 'A process that finds, within a collection of datasets, those that meet a user’s data need, either by matching a query against their descriptions or by relating their contents to an example table.',
      scopeNote:
        'Covers finding whole datasets for a need. How any search ranks its results is ML.RS; locating sensitive data in order to protect it is SP.CL; exploring data visually is AB.ED.',
      explanation:
        'Data that cannot be found is not reused. Chapman and colleagues describe dataset search as matching a user’s data need against a collection of datasets and returning datasets, not tuples, documents, or corpora. They separate basic search, for a dataset already organised for a purpose, as in data portals and repositories, from constructive search, in which users assemble the dataset they need from several, as in data lakes. Basic search is largely keyword-based over published metadata. Bogatu and colleagues treat the constructive case: given a target table, find the datasets in a lake most related to it, those that can be unioned with it or joined to it, where little metadata beyond column names exists.',
      use: 'Before building or buying data, search for what already exists: in the catalogue by keyword and theme, and, where a lake has thin metadata, by example, with a sample of the table you need. Judge each result on what its metadata say about coverage, currency, provenance, licence, and quality, not on its title.',
      example:
        'An analyst needs the opening hours of family doctors’ practices. A keyword search of the open data portal finds nothing under that phrase. Searching by example with a small table of practice names returns a list of practices that joins on name to a separate opening hours table, and the two together give the data needed.',
      watchOut:
        'Fact: Chapman and colleagues report that available metadata may not hold what a user needs to judge whether a dataset is fit for a task, and that result filters designed for web content do not always transfer well to datasets. Fact: Bogatu and colleagues assume a data lake holds little metadata beyond attribute names. Inference: discovery is only as good as the descriptions and content it works from, so poorly described data stay invisible however good the search. The phrase data discovery is also used for finding sensitive data and for visual exploration; those senses are not this one.',
      authority: 'established',
      status: 'draft',
      history: 'held: withdrawal proposed, maintainer decision',
      roles: [
        { role: 'data-analyst', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-11-25',
      sources: [
        ['chapman-2020', 'Dataset search matches a data need against a collection of datasets and returns datasets; basic and constructive search; keyword search over metadata and its limits', 'Abstract; §1', 'defines'],
        ['bogatu-2020', 'Dataset discovery as finding the datasets in a lake most related to a target table, by unionability and joinability; little metadata assumed', 'Abstract; §I; §III'],
      ],
    },
    // MS.CD Catalogs and discovery
    {
      id: 'data-asset',
      title: 'data asset',
      type: 'concept',
      aliases: [],
      definition: 'A collection of data, such as a group of data elements, one or more data sets, or a database, that are grouped together and treated as one unit.',
      scopeNote:
        'Covers data managed as a unit. A register of an organization’s information holdings, records and documents included, is an information asset register.',
      explanation:
        'United States federal law gives the term a legal meaning: 44 U.S.C. 3502(17) defines a data asset as "a collection of data elements or data sets that may be grouped together", where data means recorded information in any form. The same section builds on it, defining an open Government data asset as a public data asset that is machine-readable, in an open format, and not encumbered by restrictions on reuse. The CNSSI 4009 glossary, as given in the NIST CSRC glossary, defines a data asset as any entity that is comprised of data, and lists a database, an output file, a document, a web page, and a service that returns records from a database as examples. Naming the unit matters because ownership, protection, quality targets, and publication decisions are made per asset, not per table or per value.',
      use: 'Decide what the units of management are before assigning owners, classifications, or quality targets. List each asset with what it contains, who is accountable for it, and where it is held, so that decisions such as release, retention, or access can be made for the whole unit.',
      example:
        'A transport agency treats its bus timetable as one data asset: the stop list, the route table, and the schedule file are grouped together, have one owner, and are published together as open data under one licence.',
      watchOut:
        'Fact: the legal definition is United States federal law and applies to federal agencies; other jurisdictions and frameworks use the term without a binding definition. Fact: the CNSSI definition counts a service that returns data as a data asset, which is wider than a stored collection. Inference: because any grouping can be called an asset, an inventory is only useful when the organization states its rule for drawing the boundary. Opinion: calling data an asset helps argue for investment, but does not by itself say who manages it or how.',
      authority: 'standard',
      roles: [
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'information-records-manager', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-12-10',
      sources: [
        ['uscode-44-3502-2023', 'Defines data and data asset; open Government data asset built on public data asset (US federal law)', '§3502(16), (17), (20)', 'defines'],
        ['nist-csrc-glossary', 'Data asset as any entity comprised of data; database, file, document, web page, and data service as examples (CNSSI 4009-2022)', 'Term: data asset, second definition', 'after:cnssi-4009-2022'],
      ],
    },
    // MS.CM Content
    {
      id: 'optical-character-recognition',
      title: 'optical character recognition',
      type: 'technique',
      aliases: [{ term: 'OCR', type: 'abbreviation' }],
      definition: 'A recognition technique that converts images of printed or handwritten text, such as scanned pages, into machine-encoded characters that software can search and edit.',
      explanation:
        'Borovikov defines OCR as the process of converting scanned images of machine-printed or handwritten text into machine-readable character streams, plain or formatted. He describes three stages: digitizing the document, recognizing characters or words, and passing on the output. Recognition can include image analysis, image enhancement such as removing speckle, recognition by shape and other features, and contextual processing. Memon, Sami, and Khan define OCR as a system that converts input text into machine-encoded format, and note its use in digitizing manuscripts and typewritten documents so that the information can be searched. OCR is what turns a scanned archive into text that can be indexed or mined.',
      use: 'Run it when scanned documents must be searched, indexed, or processed as text. Scan at a resolution the engine needs, measure accuracy on a sample against a correct transcription, and keep the page images alongside the text so that errors can be checked.',
      example:
        'An insurer scans 20,000 paper claim forms. OCR turns each page into text, so that staff can search for a policy number; a check on 200 pages finds that most errors occur in handwritten fields.',
      watchOut:
        'Fact: the two sources differ on the genus: Borovikov calls OCR a process, Memon and colleagues a system, and their abstract a science; the delimiting characteristic, converting images of text into machine-encoded text, is the same. Fact: Borovikov notes that OCR systems are still far from perfect in accuracy, and that accuracy is measured by comparing output with a ground truth through correct, inserted, deleted, and substituted characters or words. Fact: he gives at least 200 dots per inch as the resolution modern feature-based methods need. Inference: text produced by OCR carries errors into every search and extraction built on it.',
      authority: 'emerging',
      roles: [
        { role: 'information-records-manager', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
      ],
      lifecycle: ['acquire'],
      reviewed: '2026-12-10',
      sources: [
        ['borovikov-2004', 'OCR as the process of converting scanned images of text into machine-readable character streams; three stages; accuracy against ground truth', '§1 Introduction; §2.10 Accuracy', 'defines'],
        ['memon-2020', 'OCR as a system that converts input text into machine-encoded format; uses in digitization', '§1 Introduction', 'defines'],
      ],
    },
    {
      id: 'markup-language',
      title: 'markup language',
      type: 'design',
      aliases: [],
      definition: 'A specification language that annotates content by inserting marks, often called tags, into the content itself, to make its structure, meaning, or presentation explicit.',
      explanation:
        'Munson, in the Encyclopedia of Database Systems, defines a markup language as a specification language that annotates content through the insertion of marks into the content itself. Unlike programming languages, markup languages treat data, not commands, as the primary element, and have little computational meaning. The term comes from publishing, where editors marked up drafts with corrections. The TEI Guidelines define markup as any means of making explicit an interpretation of a text, and a markup language as a set of markup conventions used together for encoding texts; such a language must specify how markup is told apart from text and what markup is allowed. The NISO metadata primer counts markup languages as a category of metadata that mixes metadata and content together.',
      use: 'Use one when documents must carry their own structure or meaning, such as headings, names, and dates, so that software can process them. Choose a published vocabulary for the documents, such as the TEI for scholarly texts, and validate files against its schema.',
      example:
        'A publisher encodes a book in XML: each chapter, heading, footnote, and person’s name is wrapped in a tag. The same file then produces a printed page, an e-book, and an index of every person named.',
      watchOut:
        'Fact: TEI notes that XML itself is a metalanguage, a language used to describe other languages; the specific markup language is the set of tags and rules defined with it. Fact: TEI separates descriptive markup, which categorizes parts of a document, from procedural markup, which gives processing instructions. Inference: mixing presentation marks into descriptive markup ties content to one output format. Opinion: in a data team, a markup format is often read as a serialization format; the two overlap but serve different purposes.',
      authority: 'emerging',
      roles: [
        { role: 'information-records-manager', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-12-10',
      sources: [
        ['munson-2018-edbs', 'A specification language that annotates content by inserting marks into it; data, not commands, as the primary element; origin in publishing', 'Definition; Key Points', 'defines'],
        ['tei-p5-2026', 'Markup as making explicit an interpretation of a text; a markup language as a set of conventions used together for encoding texts; XML as a metalanguage', 'ch. v, A Gentle Introduction to XML, introduction and v.1', 'defines'],
        ['niso-um-2017', 'Markup languages as a category of metadata that mixes metadata and content', 'p. 6, Types of Metadata'],
      ],
    },
    {
      id: 'information-extraction',
      title: 'information extraction',
      type: 'technique',
      aliases: [{ term: 'IE', type: 'abbreviation' }],
      definition: 'A language-processing technique that turns unstructured text into structured data by finding specified kinds of content in it, such as named entities, the relations between them, and events.',
      explanation:
        'Croft, Metzler, and Strohman define information extraction as a language technology that focuses on extracting structure from text. In a search engine its main use is to find features, such as named entities, that improve ranking. Jurafsky and Martin describe it as the process that turns the unstructured information embedded in texts into structured data, for example to populate a relational database. They break it into tasks: relation extraction, which finds and classifies relations among entities; event extraction, which finds the events the entities take part in; and the recognition and normalization of times and dates. The output can fill a database or a knowledge graph, so that facts in documents can be queried.',
      use: 'Use it when facts needed for analysis sit in documents, such as contracts, reports, or news, rather than in tables. Define the target structure first, the entity types and relations you need, then measure extraction quality on a hand-labeled sample before loading the results.',
      example:
        'A procurement team extracts the supplier, contract value, start date, and end date from 5,000 contract documents into a table, then checks a sample of 100 against the documents before using the table to find contracts that expire next quarter.',
      watchOut:
        'Fact: the sources differ on genus: Croft and colleagues call it a language technology, Jurafsky and Martin a process. Fact: Croft and colleagues note that the idea of turning text search into a database problem by extracting all important information remains a long way from being achieved. Inference: extracted facts carry errors and lose context, so keep a link from each extracted value to the passage it came from. Opinion: treat extraction output as derived data with its own quality checks.',
      authority: 'established',
      roles: [
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'information-records-manager', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-12-10',
      sources: [
        ['croft-2015', 'Information extraction as a language technology that extracts structure from text; features for ranking; limits', '§4.6 Information Extraction', 'defines'],
        ['jurafsky-martin-2026', 'Information extraction turns unstructured information in texts into structured data; relation and event extraction; temporal expressions', 'ch. 21, opening', 'defines'],
      ],
    },
    // MS.MF Metadata schemes
    {
      id: 'technical-metadata',
      title: 'technical metadata',
      type: 'concept',
      aliases: [],
      definition: 'Metadata that describe how data or digital files are formatted, structured, and stored, so that systems can read, decode, render, and process them.',
      scopeNote:
        'Descriptions of data in business terms, such as definitions, rules, and owners, are business metadata.',
      explanation:
        'Two communities use the term for related things. In the NISO metadata primer, from the cultural heritage tradition, technical metadata is information about digital files necessary to decode and render them, such as file type, file size, and compression scheme. In data warehousing, Sarda writes that technical metadata specifies how exactly the data is structured and stored in files or databases, and lets applications and tools access and manipulate the data; he contrasts it with business metadata, which helps people understand the data and their use. Both describe the form of data rather than what the data mean, and both are mostly produced by systems rather than written by people.',
      use: 'Capture it automatically wherever the system already knows it: file formats and sizes at ingest, and table and column structures from the database catalog. Publish it next to the business description, so that users see both what the data mean and how to read them.',
      example:
        'A data platform records, for each table, its columns, data types, partitioning, file format, row count, and last update time. An engineer uses the data types and the file format to read the table from a new tool without asking its owner.',
      watchOut:
        'Fact: the typologies disagree (S2). NISO places technical metadata inside administrative metadata; Gilliland, in the Getty book, lists technical metadata as its own category, related to how a system functions or metadata behave; Sarda pairs it with business metadata. Inference: before comparing metadata coverage across teams, agree which typology is in use. Opinion: technical metadata is easy to collect and often mistaken for a complete description.',
      authority: 'emerging',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'information-records-manager', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-12-10',
      sources: [
        ['niso-um-2017', 'Technical metadata as information about digital files needed to decode and render them, within administrative metadata', 'p. 6, Types of Metadata', 'defines'],
        ['sarda-2001', 'Technical metadata specifies how data are structured and stored in files or databases; contrasted with business metadata', '§1 Introduction', 'defines'],
        ['getty-intrometadata-2016', 'Technical metadata as a separate category: metadata related to how a system functions or metadata behave', 'Gilliland, Setting the Stage, Table 2'],
      ],
    },
    {
      id: 'descriptive-metadata',
      title: 'descriptive metadata',
      type: 'concept',
      aliases: [],
      definition: 'Metadata about the content of a resource, such as its title, creator, subject, and date, that identify and describe it so that people can find and understand it.',
      explanation:
        'The NISO metadata primer defines descriptive metadata as information about the content of a resource that aids in finding or understanding it, with title, author, subject, genre, and publication date as examples and discovery and display as its main uses. Gilliland, in the Getty book, defines it as metadata used to identify, authenticate, and describe collections and related trusted information resources, with catalog records, finding aids, specialized indexes, and annotations as examples. It is the kind of metadata most people mean by the word: what a search box matches and what a result list shows.',
      use: 'Write it for the people who will search: use the terms they use, fill the fields a catalog shows, and take subject terms from a controlled vocabulary. Agree a minimum set of fields that every resource must have.',
      example:
        'A research repository describes each dataset with a title, creators, a plain-language abstract, keywords from a subject vocabulary, a temporal coverage, and a publication date, so that a search for "river flooding 2010s" finds it.',
      watchOut:
        'Fact: the primer says the line between metadata and data is solely one of semantics, and the Getty table counts version control and system-generated metadata among descriptive examples, so category edges differ between sources. Inference: descriptive metadata written once and never revised drifts from the resource as it changes. Opinion: a short accurate description beats a long one that nobody maintains.',
      authority: 'emerging',
      roles: [
        { role: 'information-records-manager', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'information-analyst', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['use'],
      reviewed: '2026-12-10',
      sources: [
        ['niso-um-2017', 'Descriptive metadata as information about the content of a resource that aids in finding or understanding it; example properties and uses', 'p. 6, Types of Metadata', 'defines'],
        ['getty-intrometadata-2016', 'Descriptive metadata used to identify, authenticate, and describe collections and resources; examples', 'Gilliland, Setting the Stage, Table 2', 'defines'],
      ],
    },
    {
      id: 'administrative-metadata',
      title: 'administrative metadata',
      type: 'concept',
      aliases: [],
      definition: 'Metadata needed to manage and administer a resource, or recording how it was created, such as its acquisition, rights, location, and preservation history.',
      explanation:
        'The NISO metadata primer calls administrative metadata an umbrella term for the information needed to manage a resource or that relates to its creation. Inside it the primer places technical metadata for decoding and rendering files, preservation metadata such as checksums for long-term management, and rights metadata such as a licence. Gilliland, in the Getty book, defines it as metadata used in managing and administering collections and information resources, with acquisition and appraisal information, rights and reproduction tracking, location information, and selection criteria for digitization as examples. It is the metadata that lets an organization look after a resource, rather than find it.',
      use: 'Record it when a resource is acquired or created, and update it at each management event: a move, a rights change, a format migration. Decide which administrative fields each resource type must carry before ingest.',
      example:
        'An archive records, for each digitized letter, who donated it and when, the copyright status, the shelf location of the original, the scanner settings, and a checksum of the image file.',
      watchOut:
        'Fact: the typologies disagree (S2). NISO treats technical, preservation, and rights metadata as parts of administrative metadata; Gilliland lists preservation, technical, and use metadata as categories of their own beside it. Inference: a requirement such as "capture administrative metadata" means different fields in different communities, so list the fields. Opinion: this is the metadata most often skipped, and the most costly to reconstruct later.',
      authority: 'emerging',
      roles: [
        { role: 'information-records-manager', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-12-10',
      sources: [
        ['niso-um-2017', 'Administrative metadata as an umbrella term for information needed to manage a resource or relating to its creation; technical, preservation, and rights metadata within it', 'p. 6, Types of Metadata', 'defines'],
        ['getty-intrometadata-2016', 'Administrative metadata used in managing and administering collections and information resources; examples', 'Gilliland, Setting the Stage, Table 2', 'defines'],
      ],
    },
    // MS.VO Vocabularies
    {
      id: 'knowledge-graph',
      title: 'knowledge graph',
      type: 'design',
      aliases: [{ term: 'KG', type: 'abbreviation' }],
      definition: 'A graph of data whose nodes represent real-world entities and whose edges represent the relations between them, built to accumulate and convey knowledge, often with an ontology or rules from which further facts can be derived.',
      scopeNote:
        'Covers the graph of knowledge. The data model a graph follows, such as the property graph model, is DM.NR; the system that stores it is AS.DT.',
      explanation:
        'Hogan and colleagues note that the definition remains contentious and adopt an inclusive one: a graph of data intended to accumulate and convey knowledge of the real world, whose nodes represent entities of interest and whose edges represent relations between them. The graph conforms to a graph data model, such as a directed edge-labeled graph or a property graph. Simple statements are edges; quantified statements, such as "all capitals are cities", need an ontology or rules, from which deductive methods derive further knowledge. Ehrlinger and Wöß define it more narrowly: a knowledge graph acquires and integrates information into an ontology and applies a reasoner to derive new knowledge, which for them separates it from a knowledge base.',
      use: 'Use one when the value lies in connections between entities drawn from many sources, such as people, organizations, products, and places, and when users need to follow or infer relations. Define the entity types and relations in a shared schema or ontology first, and give every entity a stable identifier.',
      example:
        'A publisher links its authors, articles, institutions, funders, and subjects in one graph. An editor can ask which institutions have authors publishing on a topic with a given funder, a question that spans five separate systems.',
      watchOut:
        'Fact: definitions conflict (S2). Hogan and colleagues define a graph of data; Ehrlinger and Wöß define a system that integrates information into an ontology and applies a reasoner. Fact: Hogan and colleagues record that some definitions require reasoning, others size, others only a graph of entities. Inference: when a project says knowledge graph, ask whether it means a data graph, an ontology with instances, or a reasoning system. Opinion: the label adds little unless entities are identified and linked consistently.',
      authority: 'emerging',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'information-analyst', level: 'core' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['store', 'use'],
      reviewed: '2026-12-10',
      status: 'draft',
      history:
        'held: definitions disagree on genus: hogan-2021 (a graph of data) and ehrlinger-woss-2016 (a system with a reasoner) are not consistent (MODEL.md §3.4); hogan-2021 is read as a preprint. Needs a second defining source that agrees with one of them.',
      sources: [
        ['hogan-2021', 'Contentious definition; inclusive definition as a graph of data whose nodes are entities and edges relations; ontologies and rules for quantified statements', '§1 Introduction; Appendix A', 'defines'],
        ['ehrlinger-woss-2016', 'A knowledge graph acquires and integrates information into an ontology and applies a reasoner to derive new knowledge', '§4 Terminological Analysis and Definition', 'defines'],
      ],
    },
    // MS.MR Master data
    {
      id: 'system-of-record',
      title: 'system of record',
      type: 'design',
      aliases: [{ term: 'SOR', type: 'abbreviation' }],
      definition:
        'An information system designated as the authoritative source for a given body of data, where those data are created, captured, or maintained under defined rules.',
      scopeNote:
        'Covers the system designated as authoritative for the data it creates or maintains. A system from which consumers obtain reliable data that did not originate there is a system of reference, a section of this entry. The merged best version of one entity, assembled from several systems, is a golden record. A design in which the stored events are the system of record is event sourcing (AS.AA).',
      explanation:
        'DAMA-DMBOK2 defines a system of record as an authoritative system where data are created or captured, and maintained, through a defined set of rules and expectations; an ERP system, for example, may be the system of record for the customers it sells to. It sets beside it the system of reference: an authoritative system where data consumers obtain reliable data for transactions and analysis, even if the data did not originate there, a role that master data hubs, data sharing hubs, and data warehouses often play. The Society of American Archivists defines a system of record as the information storehouse for authoritative data as designated by an individual or organization. Being the system of record is a designation, not a technology: it is decided for each body of data, and one organization usually has several.',
      use: 'Name the system of record for each important body of data in the catalog or the master data design. When values conflict, the system of record wins for the data it owns. Correct errors there, not in downstream copies, so that the fix reaches every consumer.',
      example:
        'At a bank, the core banking platform is the system of record for account balances, the HR system for employees, and the customer relationship system for marketing consent. The data warehouse is a system of reference: analysts trust its figures, but corrections are made in the source systems.',
      watchOut:
        'Fact: the SAA dictionary tells readers to distinguish the term from "records system" and from "system of records". Fact: DMBOK quotes a definition of the golden record as all the data in every system of record, and doubts that data from several such systems align into one version of the truth. Inference: when two systems both claim to be the system of record for the same field, the conflict is a gap in ownership, not a technical fault; settle it by deciding who owns the data.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-governance-lead', level: 'adjacent' },
        { role: 'information-records-manager', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'store'],
      reviewed: '2026-12-10',
      sources: [
        ['dama-dmbok2-2017', 'System of record and system of reference defined; doubts about the golden record as all data in every system of record', 'ch. 10, 1.3.3.1 System of Record, System of Reference, pp. 358-359', 'defines'],
        ['saa-dictionary', 'System of record as the information storehouse for authoritative data as designated by an individual or organization; distinguish from records system and system of records', 'system of record (entry)', 'defines'],
      ],
    },
    // MS.MF Metadata schemes
    {
      id: 'metadata-management',
      title: 'metadata management',
      type: 'practice',
      aliases: [],
      definition:
        'A set of planning, implementation, and control activities that collects, integrates, and maintains an organization’s metadata so that people and systems can reach metadata of high quality.',
      scopeNote:
        'Covers the discipline as a whole: requirements, architecture, standards, stores, and stewardship of metadata. The kinds of metadata it manages, such as business and technical metadata, are their own entries. Finding data through a catalog is MS.CD.',
      explanation:
        'DAMA-DMBOK2 defines metadata management as planning, implementation, and control activities to enable access to high quality, integrated metadata. Its goals include a shared understanding of business terms and their use, collecting and integrating metadata from many sources, and a standard way to access it. The work runs from defining metadata requirements and a metadata architecture, through a metamodel and metadata standards, to managing the stores where metadata are kept and querying and reporting on them. Without it, each tool keeps its own partial description of the data, and lineage, impact analysis, and governance have nothing reliable to stand on.',
      use: 'Start metadata management when people cannot find data, disagree about what it means, or cannot trace a figure to its source. Decide which metadata matter most, where each kind is captured, who maintains it, and how it is integrated, then measure its coverage and quality.',
      example:
        'A bank harvests technical metadata from its databases and pipelines each night, links it to business definitions maintained by data stewards, and publishes the result in one catalog. Analysts can now see what a column means, who owns it, and which reports use it.',
      watchOut:
        'Fact: DMBOK treats metadata management as a knowledge area of data management with its own goals, activities, and deliverables. Inference: buying a catalog tool is not metadata management; without owners and standards the tool fills with stale, inconsistent descriptions. Opinion: start with the metadata needed for a few high-value decisions rather than trying to describe everything.',
      authority: 'standard',
      roles: [
        { role: 'data-steward', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'store'],
      reviewed: '2026-12-11',
      status: 'draft',
      history: 'held: source unread: second independent definer',
      sources: [
        ['dama-dmbok2-2017', 'Metadata management as planning, implementation, and control activities to enable access to high quality, integrated metadata; goals and activities', 'ch. 12, Metadata Management, context diagram, p. 419', 'defines'],
      ],
    },
    {
      id: 'business-metadata',
      title: 'business metadata',
      type: 'concept',
      aliases: [],
      definition:
        'Metadata that describe the content and condition of data in business terms, such as the non-technical names and definitions of concepts and attributes, business rules, valid values, and ownership.',
      scopeNote:
        'Covers descriptions written for people who use the data. How data are formatted, structured, and stored is technical metadata. The governed list of business terms and their definitions is a business glossary, one place where business metadata are kept.',
      explanation:
        'DAMA-DMBOK2 says business metadata focus largely on the content and condition of the data and include details related to data governance, such as non-technical names and definitions of concepts, subject areas, entities, and attributes, calculations, business rules, and valid domain values with their definitions. Reis and Housley describe them as relating to the way data are used in the business, including business and data definitions, data rules and logic, how and where data are used, and the data owners. Business metadata answer the questions who, what, where, and how that technical metadata cannot: what a "customer" or an "active account" means, and who decides.',
      use: 'Capture business metadata as part of project work, when meanings are discussed anyway, and assign stewards to approve them. Link each definition to the tables and columns that implement it, so that a reader of a report can find what each field means and who owns it.',
      example:
        'A data engineer building a sales pipeline looks up "customer" in the catalog and finds the approved definition: anyone who has bought in the last 24 months. The definition, its owner, and the rule for computing it are business metadata.',
      watchOut:
        'Fact: DMBOK warns that definitions harvested from existing systems may be underdeveloped or ambiguous, and that developing them takes time and needs stewardship. Fact: Reis and Housley take their categories of metadata from DMBOK, though their wording differs. Inference: business metadata decay fastest of all metadata, since business meanings change without any system change to signal it. Opinion: an undefined term with an owner is better than a defined one without.',
      authority: 'standard',
      roles: [
        { role: 'data-steward', level: 'core' },
        { role: 'information-analyst', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'use'],
      reviewed: '2026-12-11',
      sources: [
        ['dama-dmbok2-2017', 'Business metadata focus on the content and condition of data and include governance details: names, definitions, rules, valid values; developing them needs stewardship', 'ch. 12, 1.3.2.1 Business Metadata, pp. 422-423; harvesting definitions, p. 426', 'defines'],
        ['reis-housley-2022', 'Business metadata relate to how data are used in the business: definitions, rules and logic, where data are used, and owners', 'ch. 2, Data Management: Metadata, p. 53', 'defines'],
        ['sarda-2001', 'Traditional split of metadata into technical and business metadata; business metadata help in understanding data and their usage', '§1 Introduction'],
      ],
    },
    {
      id: 'metadata-repository',
      title: 'metadata repository',
      type: 'design',
      aliases: [],
      definition:
        'A data store that holds metadata gathered from tools and processes, such as modeling, integration, and reporting tools, so that the metadata can be integrated, shared, and queried in one place.',
      scopeNote:
        'Covers the physical store of metadata. A metadata registry administers descriptions of data elements and their meaning, with identifiers and registration status. A data catalog is the interface through which people find and evaluate data, and it may sit on a repository.',
      explanation:
        'DAMA-DMBOK2 says a metadata repository refers to the physical tables in which metadata are stored, often built into modeling tools, BI tools, and other applications, and that a maturing organization integrates metadata from these repositories so that people can look across the breadth of information. Chaudhuri and Dayal (1997) describe a metadata repository as the store used to manage all the metadata associated with a data warehouse, which lets tools and processes share metadata for designing, setting up, operating, and administering it. DMBOK distinguishes centralized architectures, with one repository holding copies of metadata from many sources, from distributed ones that query the sources in place.',
      use: 'Use a repository when metadata from many tools must be combined, for example to trace lineage from source systems through pipelines to reports. Define a metamodel first, decide which sources are harvested and how often, and decide whether the repository copies metadata or queries them where they live.',
      example:
        'A retailer’s repository collects table definitions from its databases, mappings from its integration tool, and report definitions from its BI tool each night. Because all three sit in one model, an analyst can ask which reports use a column that is about to change.',
      watchOut:
        'Fact: DMBOK uses the term both for the stores inside individual tools and for the integrated enterprise store. Fact: the two sources describe different scopes, the enterprise (DMBOK) and the data warehouse (Chaudhuri and Dayal) (S2). Inference: a repository without a metamodel becomes a dump of incompatible tool exports. Opinion: a copied repository is only as current as its last harvest; say how fresh it is.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-12-11',
      sources: [
        ['dama-dmbok2-2017', 'Metadata repository as the physical tables in which metadata are stored, often inside tools; integrating them; centralized and distributed architectures', 'ch. 12, 1.3.5.1 Application Metadata Repositories, p. 426; 1.3.6.1 Centralized Metadata Architecture, p. 431', 'defines'],
        ['chaudhuri-dayal-1997', 'A metadata repository stores and manages all the metadata associated with the warehouse and enables sharing of metadata among tools and processes', '§7 Metadata and Warehouse Management', 'defines'],
      ],
    },
    // MS.MR Master data
    {
      id: 'reference-data-management',
      title: 'reference data management',
      type: 'practice',
      aliases: [{ term: 'RDM', type: 'abbreviation' }],
      definition:
        'A discipline that controls defined sets of domain values and their definitions, assigning responsibility for them, so that an organization has complete, accurate, and current values for each concept it represents.',
      scopeNote:
        'Covers the management of code sets and other permitted values. Keeping one agreed set of identifiers and attributes for core entities, such as customers and products, is master data management. Matching records that describe the same entity is DQ.CR.',
      explanation:
        'DAMA-DMBOK2 says reference data management entails control over defined domain values and their definitions, with the goal that the organization has a complete set of accurate and current values for each concept represented. Reference data sets, such as country codes, currency codes, and product categories, are small but used everywhere, so an inconsistent or out-of-date list spreads errors across many systems. DMBOK names ownership as a central challenge: some reference data come from outside bodies, some cross departmental boundaries, and some are made in one department but needed elsewhere. The work is to agree each list’s owner and source, version it, map local codes to the agreed ones, and distribute changes.',
      use: 'Use it when the same code list is kept separately in several systems, or when external lists such as ISO country or currency codes must be adopted and updated. For each list, name an owner, record its source and version, map local codes to it, and publish changes to every consuming system.',
      example:
        'A manufacturer finds five versions of its product category list across ERP, e-commerce, and BI. It appoints an owner, publishes one versioned list with mappings from each local code, and pushes changes to all three systems from a central store.',
      watchOut:
        'Fact: DMBOK says entity resolution is not part of reference data management, which distinguishes it from master data management. Fact: DMBOK notes that lack of accountability for reference data introduces risk. Inference: reference data are often treated as static configuration, so changes to external lists go unnoticed. Opinion: start with the lists that appear in regulatory or financial reports.',
      authority: 'standard',
      roles: [
        { role: 'data-steward', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'store'],
      reviewed: '2026-12-11',
      status: 'draft',
      history: 'held: source unread: second independent definer',
      sources: [
        ['dama-dmbok2-2017', 'Reference data management entails control over defined domain values and their definitions; ownership challenges; entity resolution not part of it', 'ch. 10, 1.3.1 Differences Between Master and Reference Data, p. 352', 'defines'],
      ],
    },
    // MS.CD Catalogues
    {
      id: 'critical-data-element',
      title: 'critical data element',
      type: 'concept',
      aliases: [{ term: 'CDE', type: 'abbreviation' }],
      definition:
        'A data element that an organization designates for priority governance and quality control because errors in it would cause significant regulatory, financial, operational, or reputational harm.',
      scopeNote:
        'Covers the designation of individual data elements as critical. The general prioritization of data sets for quality work is part of data quality management (DQ).',
      explanation:
        'DAMA-DMBOK2 notes that not all data are of equal importance and that data quality management should focus first on the most critical data. It names common drivers of criticality: data required for regulatory reporting, financial reporting, business policy, ongoing operations, and business strategy. Data sets or individual data elements can be assessed for criticality by the processes that consume them, the reports they appear in, or the financial, regulatory, or reputational risk if they go wrong. A critical data element is an individual element that passes that test and is then given an owner, a documented definition, lineage, quality rules, and monitoring ahead of other data.',
      use: 'Identify critical data elements when quality, lineage, and ownership work must be focused on a manageable set. Start from the key reports and decisions, trace back to the elements that feed them, and give each one an owner, a definition, quality rules with thresholds, and documented lineage.',
      example:
        'A bank traces its capital adequacy report back to 120 source fields, such as exposure amount and counterparty rating. These are designated critical data elements, each with a steward, a definition, completeness and validity rules, and daily monitoring.',
      watchOut:
        'Fact: DMBOK describes critical data and its drivers but gives no explicit definition of critical data element, and no second independent defining source has yet been read. Inference: a list of critical elements that keeps growing stops focusing anything. Opinion: tie each element to a named report or decision; if none exists, it is not critical.',
      authority: 'emerging',
      roles: [
        { role: 'data-steward', level: 'core' },
        { role: 'data-governance-lead', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-12-11',
      status: 'draft',
      history: 'held: source unread: first and second independent definers (DMBOK describes critical data without defining the term; Jugulum 2014 not read)',
      sources: [
        ['dama-dmbok2-2017', 'Critical data and its drivers; data sets or individual data elements assessed for criticality by consuming processes, reports, and risk', 'ch. 13, 1.3.2 Critical Data, p. 455; 2.3 Identify Critical Data and Business Rules, p. 474'],
      ],
    },
  ],
  relations: [
    // MS.MF
    ['metadata-registry', 'requires', 'data-element', 'A registry exists to register data elements with their meaning and representation.'],
    [
      'metadata-registry',
      'confused_with',
      'data-catalogue',
      'A registry administers registered definitions of data elements and their meaning; a catalogue describes data resources such as datasets so people can find them.',
    ],
    // MS.VO
    ['taxonomy', 'kind_of', 'controlled-vocabulary', 'A taxonomy is the controlled vocabulary whose terms are arranged in a hierarchy.'],
    ['thesaurus', 'kind_of', 'controlled-vocabulary', 'A thesaurus is the most structured controlled vocabulary, with three kinds of relationship.'],
    [
      'thesaurus',
      'contrasts_with',
      'taxonomy',
      'Both organise a vocabulary; a builder chooses between hierarchy alone (taxonomy) and hierarchy plus associative and equivalence links (thesaurus).',
    ],
    [
      'ontology',
      'confused_with',
      'taxonomy',
      'A taxonomy arranges terms only by broader and narrower; an ontology formally defines concepts with any relationships, properties, and constraints that machines can reason over.',
    ],
    ['ontology', 'requires', 'controlled-vocabulary', 'The Getty glossary notes that an ontology uses one or more controlled vocabularies for its domain.'],
    [
      'business-glossary',
      'confused_with',
      'data-dictionary',
      'A business glossary defines business terms in business language; a data dictionary describes the structure and content of data sets, such as data types and permitted values.',
    ],
    [
      'business-glossary',
      'confused_with',
      'data-catalogue',
      'A glossary defines what business terms mean; a catalogue describes which data resources exist and how to find and evaluate them.',
    ],
    ['data-dictionary', 'requires', 'data-element', 'A data dictionary is organised as descriptions of data elements: their names, meanings, types, and permitted values.'],
    ['business-rule', 'requires', 'business-glossary', 'A business rule is stated in business terms, and the Business Rules Group treats defining those terms as the most basic rule.'],
    ['vocabulary-mapping', 'requires', 'controlled-vocabulary', 'A mapping links the concepts of two vocabularies, so each must be a controlled vocabulary with stable concepts.'],
    // MS.CD
    ['data-catalogue', 'requires', 'metadata', 'A catalogue is made of metadata records, one for each resource it lists.'],
    ['data-catalogue', 'requires', 'dataset', 'Datasets are the main resources a catalogue describes, so the unit of a dataset must be settled first.'],
    [
      'distribution-dataset',
      'confused_with',
      'dataset',
      'A dataset is the conceptual collection of data; a distribution is one representation of it, such as a CSV file, and one dataset can have several.',
    ],
    ['fair-principles', 'requires', 'persistent-identifier', 'Principle F1 asks for a globally unique and persistent identifier, so FAIR data cannot be had without one.'],
    ['fair-principles', 'requires', 'metadata', 'Principles F2 and R1 ask for rich metadata, so applying them depends on describing the data.'],
    // MS.LP
    ['provenance', 'kind_of', 'metadata', 'Provenance is the metadata about how data or a thing came to be and who was responsible.'],
    [
      'data-lineage',
      'confused_with',
      'provenance',
      'Lineage traces the processing path of data through flows and operations; provenance is the wider record of origin, the agents responsible, and history, used to judge trust.',
    ],
    ['impact-analysis', 'requires', 'data-lineage', 'Impact analysis finds affected consumers by following lineage forwards from the item to be changed.'],
    // MS.MR
    [
      'master-data',
      'confused_with',
      'reference-data',
      'Both are shared and governed, but master data describe core entities such as customers and products, while reference data are code sets used to classify other data.',
    ],
    ['master-data-management', 'requires', 'master-data', 'The practice exists to keep master data consistent, so it presumes knowing which data are master data.'],
    ['master-data-management', 'implements', 'golden-record', 'Master data management is the practice that builds and keeps golden records.'],
    ['golden-record', 'requires', 'master-data', 'A golden record is the agreed version of one entity’s master data, integrated from its sources.'],
    [
      'reference-data',
      'confused_with',
      'data-element',
      'A data element’s value domain lists the values that one element may take; reference data are a shared, managed code set that many elements draw their values from.',
    ],
    // MS.CM
    ['content-management', 'requires', 'document-content', 'Content management works on documents and other content objects as the items it captures, stores, and delivers.'],
    ['subject-indexing', 'requires', 'controlled-vocabulary', 'Subject indexing assigns terms taken from a controlled vocabulary.'],
    ['subject-indexing', 'requires', 'document-content', 'Indexing describes a document or other content object, the unit it is applied to.'],
    ['document-version', 'kind_of', 'document-content', 'In CMIS each version of a document is itself a document object with its own identifier.'],
    ['content-management', 'requires', 'metadata', 'Content is managed through its metadata: Munkvold and colleagues define the practice as managing content and their metadata.'],
    // Cross-domain links (scripts/link-batch.ts)
    ['data-element', 'confused_with', 'attribute', 'A data element is defined once with meaning and representation for reuse across data sets; an attribute is a property of an entity type in one model.'],
    ['ontology', 'confused_with', 'conceptual-data-model', 'An ontology is a formal specification shared beyond one system; a conceptual data model describes one system\'s subject independent of technology (C-MS3).'],
    ['business-rule', 'confused_with', 'integrity-constraint', 'A business rule is owned and changeable by the business; an integrity constraint is declared in a schema and enforced by the database (C-DQ9).'],
    ['master-data', 'confused_with', 'dimension-table', 'Master data are the agreed core entity data across operational systems; a conformed dimension table is a warehouse structure shared across fact tables (C-DM10).'],
    ['master-data', 'related_to', 'consistency-data-quality', 'That entry says resolving a consistency failure needs a rule for which source is authoritative, which is a master data question.'],
    ['golden-record', 'requires', 'entity-resolution', 'A golden record merges records already found to refer to the same entity (C-MS13).'],
    ['data-catalogue', 'related_to', 'data-service', 'DCAT lists data services in catalogues; the access interface itself is IP.SS (C-MS8).'],
    ['document-content', 'confused_with', 'document-model', 'A document here is an item of content amenable to cataloguing; the document model stores self-contained nested records such as JSON (C-MS17).'],
    ['content-management', 'related_to', 'records-management', 'Content becomes a record when kept as evidence; retention and disposal are GV.RR.'],
    ['content-management', 'related_to', 'unstructured-data', 'Content management handles much of the data that DM.SE describes as unstructured (C-MS1).'],
    ['subject-indexing', 'confused_with', 'index-data-structure', 'Subject indexing assigns vocabulary terms to content; an index is a data structure for fast lookup (C-MS16).'],
    ['taxonomy', 'confused_with', 'data-classification-security', 'A taxonomy organises terms by meaning; security classification assigns sensitivity labels that trigger handling rules (C-MS18).'],
    ['fair-principles', 'related_to', 'policy-organisational', 'Organisations adopt the FAIR principles through their data policies (C-MS20).'],
    ['master-data-management', 'related_to', 'data-stewardship', 'Master data management depends on stewards who own definitions and approve changes to core entity data.'],
    ['persistent-identifier', 'related_to', 'digital-preservation', 'Persistent identifiers keep preserved objects citable after their storage location changes.'],
    // Top-up (model 1.2)
    ['derivation-provenance', 'part_of', 'provenance', 'Derivation is one of the three core structures of the PROV model, with entities, activities, and agents.'],
    ['primary-source', 'requires', 'derivation-provenance', 'PROV-DM models the link from secondary material to its primary source as a kind of derivation, so recording or reading that link needs the derivation relation first.'],
    ['data-fusion-integration', 'implements', 'golden-record', 'Fusing the matched records and resolving their conflicting values is how the golden record is built.'],
    ['data-fusion-integration', 'requires', 'entity-resolution', 'Fusion combines records already known to describe the same real-world entity, so entity resolution must decide the matches first.'],
    ['data-fusion-integration', 'part_of', 'data-integration', 'Dong and Naumann place data fusion as the third task of data integration, after schema mapping and duplicate detection.'],
    ['controlled-vocabulary', 'confused_with', 'reference-data', 'A controlled vocabulary fixes the terms used to describe and retrieve content; reference data are managed code sets that records take their values from. A code list can serve as both.'],
    ['data-catalogue', 'confused_with', 'data-dictionary', 'A data catalogue describes which data resources exist so people can find them; a data dictionary describes the structure and content of a data set.'],
    ['dataset-discovery', 'requires', 'dataset', 'Discovery returns whole datasets, not rows or documents, so what counts as one dataset must be settled first.'],
    ['dataset-discovery', 'requires', 'metadata', 'Basic dataset search matches queries against the metadata published about each dataset.'],
  ['data-asset', 'confused_with', 'dataset', 'A dataset is one collection published or curated by a single agent; a data asset is any grouping managed as one unit, which may be several data sets, a database, or a data service.'],
  ['optical-character-recognition', 'related_to', 'information-extraction', 'OCR turns images of text into text; information extraction then finds structured facts in that text. Croft and colleagues note that OCR input carries no markup.'],
  ['markup-language', 'related_to', 'metadata', 'The NISO primer counts markup languages as a category of metadata, because the inserted marks describe the structure or meaning of the content.'],
  ['technical-metadata', 'kind_of', 'metadata', 'Technical metadata is metadata about the form of data or files rather than their meaning.'],
  ['descriptive-metadata', 'kind_of', 'metadata', 'Descriptive metadata is metadata about the content of a resource, for finding and understanding it.'],
  ['administrative-metadata', 'kind_of', 'metadata', 'Administrative metadata is metadata for managing a resource rather than finding it.'],
  ['knowledge-graph', 'confused_with', 'ontology', 'An ontology specifies the concepts and relations of a domain; a knowledge graph is the graph of data about entities, which an ontology may describe. Ehrlinger and Wöß separate them by reasoning.'],
    // Cross-domain links (scripts/link-batch.ts)
    ['information-extraction', 'related_to', 'unstructured-data', 'Information extraction turns unstructured text into structured data (Jurafsky and Martin).'],
    // Cross-domain links (scripts/link-batch.ts)
    ['knowledge-graph', 'confused_with', 'graph-database', 'A graph database is a system that stores and queries graph data; a knowledge graph is the graph of entities and relations itself, which may be held in one.'],
  // MS.MR
  ['system-of-record', 'confused_with', 'golden-record', 'A system of record is where data are created and maintained; a golden record is the merged best version of one entity, assembled from several such systems.'],
    // Cross-domain links (scripts/link-batch.ts)
    ['information-extraction', 'part_of', 'natural-language-processing', 'Extracting information from texts is one of the goals Eisenstein lists for the field; its genus is a language-processing technique.'],
    ['application-profile', 'related_to', 'metadata', 'An application profile selects and constrains metadata elements for one community or use.'],
  // MS.MF
  ['metadata-management', 'requires', 'metadata', 'Managing metadata presupposes knowing what metadata are and which kinds exist.'],
  ['business-metadata', 'kind_of', 'metadata', 'Business metadata are the metadata that describe data in business terms.'],
  ['business-metadata', 'contrasts_with', 'technical-metadata', 'Both describe the same data: business metadata say what they mean and who owns them, technical metadata how they are formatted, structured, and stored.'],
  ['metadata-repository', 'confused_with', 'metadata-registry', 'A metadata repository physically stores metadata gathered from tools; a metadata registry administers descriptions of data elements and their meaning, each registered with an identifier and a status.'],
  ['metadata-repository', 'part_of', 'metadata-management', 'The repository is the store that metadata management collects into and maintains.'],
  // MS.MR
  ['reference-data-management', 'requires', 'reference-data', 'The discipline manages reference data, so what reference data are must be understood first.'],
  ['reference-data-management', 'confused_with', 'master-data-management', 'Reference data management controls permitted value sets and their definitions; master data management keeps one agreed set of identifiers and attributes for core entities and, unlike it, resolves which records describe the same entity.'],
  // MS.CD
  ['critical-data-element', 'kind_of', 'data-element', 'A critical data element is a data element singled out for priority governance.'],
    // Cross-domain links (scripts/link-batch.ts)
    ['metadata-management', 'part_of', 'data-management', 'DAMA-DMBOK2 treats metadata management as one knowledge area of data management.'],
    ['critical-data-element', 'related_to', 'data-quality-management', 'Critical data elements are where data quality management focuses its rules, measurement, and monitoring first.'],
  ],
};
