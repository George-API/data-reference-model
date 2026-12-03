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
        ['nist-sp-1500-1r2-2019', 'Metadata as data that annotate other data; metadata to be tracked and managed as data', '§2 (definition list)', 'defines'],
        ['niso-um-2017', 'Descriptive, administrative, and structural metadata; the metadata and data distinction is one of semantics', 'Introduction; Metadata in Everyday Life; Types of Metadata', 'defines'],
        ['getty-intrometadata-2016', 'Administrative, descriptive, preservation, technical, and use metadata', 'Gilliland, Setting the Stage, Table 2'],
        ['van-gils-2023', 'Business, technical, and operational metadata', 'ch. 16, abstract', 'defines'],
      ],
    },
    {
      id: 'metadata-schema',
      title: 'metadata schema',
      type: 'design',
      aliases: [{ term: 'metadata scheme', type: 'synonym' }],
      definition: 'A defined set of elements for describing resources, together with rules for their meaning, syntax, structure, and encoding, that a community adopts so that descriptions are made consistently.',
      scopeNote:
        'The schema of a database or a serialisation format is DM.SE. A specification that selects and constrains elements from one or more schemas for one application is an application profile. A crosswalk maps the elements of one schema to another.',
      explanation:
        'ANSI/NISO Z39.19 describes metadata element sets as collections of predefined properties for describing a resource, each element with semantic rules, and metadata schemas as element sets extended with rules for syntax, form, structure, and often encoding. The Getty glossary defines a schema, also called a scheme, as the organisation, structure, and rules for encoding information that supports specific communities of users. Examples include the Dublin Core element set for general resources and MARC for library records. A shared schema is what lets records from many sources be read, searched, and exchanged together.',
      use: 'Adopt an existing community schema before inventing elements, so that others can read your metadata. Record which schema and version each record follows. Where no schema fits, extend one in a documented way, or define an application profile on top of it.',
      example:
        'A university repository describes every thesis with the same elements: creator, title, date, subject, type, rights, and identifier. Because these follow a published element set, a national search service can collect and display the records of many universities without custom code for each.',
      watchOut:
        'Fact: usage varies. Z39.19 separates element sets from schemas, while the NISO primer says XML metadata vocabularies are known as schemas, element sets, or formats. Fact: Z39.19 notes that an element can require a controlled vocabulary for its values; the schema fixes the element, the vocabulary fixes the values. Inference: the word schema is a homonym; in a data team it usually means a database or file structure, so qualify it.',
      authority: 'emerging',
      roles: [
        { role: 'information-records-manager', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'acquire'],
      reviewed: '2026-11-25',
      sources: [
        ['niso-z39-19-2005', 'Metadata element sets as collections of predefined properties; schemas add rules for syntax, form, structure, and encoding', '§5.5'],
        ['getty-intrometadata-2016', 'Schema, also called scheme: organisation, structure, and encoding rules for a community', 'Glossary: schema', 'defines'],
        ['niso-um-2017', 'XML metadata vocabularies are known as schemas, element sets, or formats', '§Standardizing Metadata'],
        ['chan-zeng-2006', 'A metadata schema consists of a set of elements designed for a specific purpose, with semantics (meanings) and content rules', '§2.1 Metadata Schema', 'defines'],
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
        'A registry administers descriptions of data elements and their meaning; a data catalogue describes data resources so that people can find them. A schema registry for serialisation formats is DM.SE.',
      explanation:
        'ISO/IEC 11179-1 describes a metadata registry as a system for maintaining a database of metadata. Registration is one possible function, with three goals: identification (a unique identifier for each registered object), provenance (the source of the metadata and of the object described), and monitoring quality. ISO/IEC 11179-3 says the registry keeps information about data elements and associated concepts, such as data element concepts, conceptual domains, and value domains, and specifies its metamodel for identification, designation and definition, registration, classification, and mapping of registry items. A registry lets designers check whether a suitable data element already exists before creating a new one.',
      use: 'Use a registry where many systems or organisations must share the same data elements, such as statistical, health, or government reporting. Register each element once with its definition and representation, reuse it by reference, and record its registration status.',
      example:
        'A health ministry registers the data element "date of hospital admission" with one definition, the ISO 8601 date format, and a status of "standard". Hospitals building new reporting systems look it up and reuse it, so national figures add up across hospitals.',
      watchOut:
        'Fact: ISO/IEC 11179-1 notes that names and definitions convey limited meaning, and that a registry helps find items with similar names that differ significantly. Fact: the standard does not define metadata layers or levels, so a registry can describe itself. Inference: a registry without stewards who approve registrations becomes a list of near-duplicates. The definition here follows the Introduction of ISO/IEC 11179-1:2023; its terms clause was not open in the preview read.',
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
        ['iso-iec-11179-3-2023', 'Registry items for data elements and value domains; metamodel clauses for identification, registration, classification, mapping', 'Introduction'],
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
    {
      id: 'crosswalk',
      title: 'crosswalk',
      type: 'design',
      aliases: [
        { term: 'metadata crosswalk', type: 'synonym' },
        { term: 'field mapping', type: 'synonym' },
        { term: 'metadata mapping', type: 'synonym' },
      ],
      definition: 'A table or specification that maps the elements of one metadata schema to the elements of equivalent or similar meaning in another, so that records can be converted or searched together.',
      scopeNote:
        'A crosswalk maps elements (fields) between schemas; vocabulary mapping maps concepts or terms between vocabularies. Aligning database schemas for integration is schema mapping, IP.TR.',
      explanation:
        'When two communities describe the same things with different schemas, their records cannot be combined until someone states which element corresponds to which. The Getty glossary defines a crosswalk, also called field mapping, as a chart or table that represents the semantic or technical mapping of fields or data elements from one data standard to those of another with a similar function or meaning; it makes it possible to convert data between databases and to search them with a single query. Metadata mapping, in the same glossary, is the formal identification of equivalent or nearly equivalent elements in different schemas. ANSI/NISO Z39.19 defines mapping more broadly, as a set of correspondences between categories, schema element names, or controlled terms.',
      use: 'Build a crosswalk before merging, migrating, or jointly searching records described with different schemas. For each element, record the target, whether the match is exact or partial, and any transformation of the value, and test it on real records.',
      example:
        'A museum moves its catalogue from an in-house schema to a community schema. The crosswalk maps "artist" to "creator" and "date made" to "date created", and splits the old "dimensions" text into separate height and width elements. Records that do not fit are listed for manual review.',
      watchOut:
        'Fact: the Getty glossary speaks of equivalent or nearly equivalent elements, so many mappings are partial. Inference: converting through a partial match loses or distorts meaning, and chaining crosswalks across several schemas compounds the loss. Opinion: keep the original record alongside the converted one. This entry is emerging: one book defines the term; Z39.19 defines only the broader mapping.',
      authority: 'emerging',
      roles: [
        { role: 'information-records-manager', level: 'core' },
        { role: 'data-steward', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-architect', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-11-25',
      sources: [
        ['getty-intrometadata-2016', 'Crosswalk, also called field mapping; metadata mapping as identification of equivalent elements', 'Glossary: crosswalk; metadata mapping', 'defines'],
        ['niso-z39-19-2005', 'Mapping as a set of correspondences between categories, schema element names, or controlled terms', 'Glossary: mapping'],
        ['chan-zeng-2006', 'A crosswalk is a mapping of the elements, semantics, and syntax from one metadata scheme to another, usually a chart or table', '§4.3 Crosswalks', 'defines'],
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
        'Covers every structure of this kind. Taxonomies and thesauri are kinds of it; a synonym ring and a simple list (pick list) are the others named in Z39.19. An ontology is not technically one, although it uses them.',
      explanation:
        'Free text lets the same thing be named in many ways. ANSI/NISO Z39.19 defines a controlled vocabulary as a list of terms that have been enumerated explicitly, controlled by and available from a registration authority, each with an unambiguous, non-redundant definition. It gives five purposes: translation of natural language into indexing terms, consistency, indication of relationships, labelling and browsing, and retrieval. It names four types of increasing structure: a list, a synonym ring (equivalent terms used only in retrieval), a taxonomy (hierarchy), and a thesaurus (hierarchy plus associative and equivalence relationships). W3C SKOS gives a common data model for sharing such knowledge organisation systems on the Web.',
      use: 'Use one wherever a field records a category that people will filter, count, or search on: subjects, product types, countries, document types. Supply the allowed terms at entry, keep one authority for changes, and record a definition and a scope for each term.',
      example:
        'A help desk lets agents type a free-text problem category and finds "login", "log-in", "sign in issue", and "password" all meaning the same thing. It replaces the field with 25 defined categories, and reports by category become comparable from month to month.',
      watchOut:
        'Fact: Z39.19 itself notes that unambiguous, non-redundant definitions are a design goal that may not be true in practice, depending on how strict the registration authority is. Fact: a synonym ring is used only during retrieval, not to index. Inference: a list without an owner who decides additions drifts back into free text. Opinion: a short vocabulary that people apply consistently is worth more than a large one they do not.',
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
        'A taxonomy has only hierarchical relationships; a thesaurus adds associative and equivalence relationships. Sensitivity classification is SP.CL; a business classification scheme for records is GV.RR.',
      explanation:
        'A taxonomy arranges terms from general to specific so that people can browse down to what they need and so that anything filed under a narrow term is also found under its broader terms. ANSI/NISO Z39.19 defines it as a collection of controlled vocabulary terms organised into a hierarchical structure, each in one or more parent and child relationships, and allows polyhierarchy, where a term has more than one parent. The Getty glossary describes it as an orderly classification that expresses the relationships, usually hierarchical, between the things classified, such as genus and species or whole and part.',
      use: 'Use a taxonomy to organise navigation, faceted filters, and roll-up reporting. Keep each level to one principle of division, give every term a scope, and decide early whether a term may sit under more than one parent.',
      example:
        'An online shop files "trail running shoes" under "running shoes", under "shoes", under "footwear". A customer who clicks "footwear" sees trail running shoes too, and the monthly report can sum sales at any level.',
      watchOut:
        'Fact: authorities disagree on exclusivity. Z39.19 allows polyhierarchy, while the UK Government Data Architecture Community glossary says objects are placed in one and only one category of a taxonomy. Fact: the same glossary lists ontology among the concepts commonly confused with taxonomy. Inference: a hierarchy says that one term is narrower than another, not how, so it cannot express "used with" or "made of". The word is also used loosely for any classification.',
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
        ['nist-sp-1500-1r2-2019', 'Taxonomy as a hierarchical relationship between entities', '§5.4.6'],
      ],
    },
    {
      id: 'thesaurus',
      title: 'thesaurus',
      type: 'design',
      aliases: [{ term: 'thesauri', type: 'variant' }],
      definition: 'A controlled vocabulary arranged in a known order whose terms are linked by equivalence, hierarchical, and associative relationships, each shown by a standard indicator used reciprocally.',
      scopeNote: 'A thesaurus adds associative and equivalence relationships to the hierarchy of a taxonomy. A dictionary of synonyms for writers is a homonym.',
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
        'An ontology is shared beyond one system; a conceptual data model describes one system’s subject (DM.CL). A taxonomy holds only hierarchy. Ontology in philosophy, the study of what exists, is a homonym. OWL is one language for writing ontologies, not an alias.',
      explanation:
        'Gruber’s classic definition is an explicit specification of a conceptualisation, where a conceptualisation is the objects, concepts, and other entities presumed to exist in an area of interest and the relationships that hold among them. The W3C OWL 2 overview describes ontologies as formalised vocabularies of terms, often covering a specific domain and shared by a community of users, which specify the meaning of terms by their relationships with other terms. The Getty glossary adds that concepts, properties, relationships, functions, constraints, and axioms are all explicitly defined, and that an ontology is not technically a controlled vocabulary although it uses them. OWL 2 gives ontologies formally defined meaning, which is what lets software process them.',
      use: 'Use an ontology when several systems or organisations must interpret the same data the same way, or when software must reason over it, as in life sciences, linked open data, or integrating many sources. Reuse established ontologies and extend them rather than starting from nothing.',
      example:
        'Several hospitals share research data. A shared ontology states that every "myocardial infarction" is a "heart disease", and that a "diagnosis" is made by exactly one "clinician" for one "patient". A query for heart disease cases then also returns records coded with the narrower term, whichever hospital supplied them.',
      watchOut:
        'Fact: the UK Government Data Architecture Community glossary lists ontology among the concepts commonly confused with taxonomy. Fact: the Getty glossary says an ontology is not technically a controlled vocabulary. Inference: an ontology is a commitment that others will build on, so changing its definitions is costly. Opinion: start from the questions it must answer and stop when it answers them; ontologies are easy to over-build.',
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
        'A glossary records business meaning; a data dictionary records the structure and content of data sets; a data catalogue describes data resources so they can be found. Metric definitions computed by tools (semantic layers) are AB.MS.',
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
        'Fact: authorities differ on scope. The UK Government Data Architecture Community stresses structure and content of data sets; ISO/IEC 25024, as given in SEVOCAB, includes creator, owner, provenance, and usage. Fact: the community glossary lists business glossary and data catalogue as commonly confused with it. Inference: a dictionary that is not regenerated when schemas change soon describes data that no longer exist. This entry is emerging: the standard definition was read only as relayed in SEVOCAB.',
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
        'A data element is defined once and can be used in many data sets. An attribute of an entity in a data model is DM.CL; a column of a table is DM.RD. The set of permitted values of a data element (its value domain) is covered here; reference data maintained as shared code sets is MS.MR.',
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
        'Fact: the Business Rules Group calls a business rule a statement, while SBVR treats the rule as a proposition and its wording as a separate statement. Fact: the Business Rules Group notes that the definition of a business term is itself a business rule, so rules rest on the glossary. Fact: SBVR is an OMG specification. Inference: a rule buried in application code cannot be reviewed by the people who own it.',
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
        'Fact: SKOS declares closeMatch not transitive, to avoid compound errors when mappings are combined across more than two schemes; exactMatch is transitive. Inference: treating close matches as exact and chaining them silently changes meaning. Opinion: publish the mappings with their match types so others can judge them.',
      authority: 'standard',
      roles: [
        { role: 'information-records-manager', level: 'core' },
        { role: 'information-analyst', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['transform'],
      reviewed: '2026-11-25',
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
        'A catalogue describes resources for discovery; a metadata registry administers data element definitions; a business glossary defines terms. How a search ranks results is ML.RS. Access interfaces to data (data services, data APIs) are IP.SS.',
      explanation:
        'People cannot use data they do not know exists. W3C DCAT defines a catalogue as a curated collection of metadata about resources, with datasets and data services as examples, and describes it as a dataset in which each item is a metadata record describing some resource. It may keep a separate catalogue record for each entry, so that the date a dataset was published can differ from the date it was listed. The UK Government Data Architecture Community calls it an inventory of available data assets, supported by metadata, that lets data users search for and find data.',
      use: 'Use a catalogue as the first stop for anyone looking for data. Describe each resource with enough to judge fitness without opening it: what it contains, who owns it, how current it is, its licence or access rules, and how to get it. Harvest technical metadata automatically and ask owners for the rest.',
      example:
        'An analyst needs data on hospital waiting times. The catalogue returns three datasets with that theme, each showing its owner, its coverage, its update frequency, and its access rules, and one is flagged as superseded. The analyst requests access to the current one without emailing around.',
      watchOut:
        'Fact: DCAT distinguishes metadata about a dataset from metadata about its entry in the catalogue. Fact: the UK community glossary lists business glossary and data dictionary as commonly confused with a data catalogue. Inference: a catalogue is only as good as its descriptions; entries harvested without owners, meanings, or currency mislead. Products sold as data catalogues often combine a catalogue, a glossary, and lineage, which are separate concepts here.',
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
        ['w3c-dcat-3-2024', 'A curated collection of metadata about resources; catalogue records', '§6.3 dcat:Catalog', 'defines'],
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
        'A dataset is the conceptual collection; a distribution is one representation of it, such as a file. A group of datasets published separately but sharing characteristics is a dataset series (DCAT), a section here. A data product, with its owner and agreements, is GV.OA; training data for a model is ML.FR.',
      explanation:
        'A dataset is the unit in which data are described, published, and found. W3C DCAT defines it as a collection of data, published or curated by a single agent, and available for access or download in one or more representations. The notion is deliberately broad: data may be numbers, text, images, sound, or other media. DCAT describes the conceptual dataset, which may be available in several distributions with different layouts and formats. It notes that budget data for different years would usually be separate datasets, and defines a dataset series as datasets published separately that share characteristics, such as periodically released subsets.',
      use: 'Decide what counts as one dataset before cataloguing or publishing: a set of data that one agent is responsible for and that users would want together. Describe it once, then list each of its distributions.',
      example:
        'A transport authority publishes "bus stop locations" as one dataset, available as a CSV file and through an API. The budget for each year is a separate dataset, and the yearly budgets together form a dataset series.',
      watchOut:
        'Fact: DCAT notes that all distributions of one dataset should broadly contain the same data, and that budget data for different years would usually be different datasets. Inference: splitting or lumping data inconsistently makes a catalogue hard to search and its statistics meaningless. The word is used loosely for any table or file; here it means the published or curated collection.',
      authority: 'standard',
      roles: [],
      foundation: true,
      lifecycle: ['store', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['w3c-dcat-3-2024', 'Definition and usage notes; dataset series; distributions should contain the same data', '§6.6 dcat:Dataset', 'defines'],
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
        ['w3c-dcat-3-2024', 'Definition; ways distributions differ; examples; equivalence and fidelity; dataset as conceptual entity', '§6.8 dcat:Distribution', 'defines'],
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
        'Provenance covers origin, responsibility, and history. Data lineage, the processing path of data through flows and operations, is the part data teams usually trace. Records of who accessed data are audit trails (SP.AC). Credibility and traceability as quality characteristics are DQ.DM.',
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
        ['w3c-prov-dm-2013', 'Definition; entity, activity, agent; derivation; provenance as a record for trust judgements', '§1; §2.1', 'defines'],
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
        'Fact: the ISO/IEC/IEEE 24765 definition comes from software change management; its data use is an application of it, not a separate definition. Inference: an impact analysis is only as complete as the lineage it follows, so consumers outside the scanned systems, such as spreadsheets and partner extracts, are missed unless they are registered. This entry is emerging: the standard was read only as given in SEVOCAB.',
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
        'Master data describe core entities; reference data are the code sets used to classify data; transaction data record business events and refer to master data. A conformed dimension shared across fact tables is DM.AM. The party model pattern is DM.CL. Finding which records match is DQ.CR.',
      explanation:
        'Every order, invoice, and shipment refers to a customer, a product, or a place. Gualo and colleagues quote ISO/IEC 25024: master data is the data held by an organisation that describes the key entities that are independent and fundamental for it, that it needs to reference to perform its transactions. They group the key entities as parties (customers, organisations), places (locations, offices), and things (products, services), and give its features: independent existence, low change frequency, and fairly constant volume, in contrast to transaction data. Smith and McKeen describe the problem it addresses: the same core entities are defined and coded inconsistently across systems built in silos.',
      use: 'Identify which entities your transactions depend on and which systems create and change them. For each, agree one definition, one identifier, the attributes everyone needs, and who may change them, before integrating systems or building reports across them.',
      example:
        'A manufacturer finds the same supplier under three names and three identifiers in purchasing, finance, and quality systems. Spending with that supplier is understated in every report, and a quality recall misses one of the records.',
      watchOut:
        'Fact: as given in SEVOCAB, ISO/IEC 25024:2015 records this definition under the term "primary data" and notes that "master data" is deprecated there, while practice and the literature read keep "master data". Inference: use the common term, but expect standards to differ. Fact: Smith and McKeen report that organisations face inconsistent definitions, formats, and values for their key data. This entry is emerging: ISO 8000-2 §3.11 and ISO/IEC 25024 were not opened at their terms clauses.',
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
      definition: 'Data, typically lists or hierarchies of codes with defined meanings, that are used to classify, characterise, or relate other data and that set the values other data may take.',
      scopeNote:
        'Reference data are shared, managed code sets; master data describe core entities. The permitted values of one data element are its value domain (MS.VO, data element). Reference data in cryptography, such as a PIN, is a homonym.',
      explanation:
        'Country codes, currency codes, units of measure, and product categories are used by many systems and must mean the same in all of them. Van Gils loosely defines reference data as data that helps to make sense of other data, typically lists or hierarchies of codes with a well-defined meaning. Gualo and colleagues describe it as a list of acceptable values for attributes, such as ISO 4217 currency codes or ISO 3166 country codes, or a procedure that produces valid values. The EU Publications Office describes reference data, such as code lists and authority tables, as data used to characterise or relate to other data. Many code sets, like these two, are published by standards bodies.',
      use: 'Keep one managed copy of each code set, with its source, version, and validity dates, and have every system use it rather than its own list. Use external standard code sets where they exist, and record mappings where internal codes must differ.',
      example:
        'A bank holds currency codes in five systems, and one still lists a currency that was replaced years ago. After moving to one managed list taken from ISO 4217, with start and end dates for each code, payments are validated the same way everywhere.',
      watchOut:
        'Fact: van Gils notes that DAMA-DMBOK treats reference and master data as one functional area. Inference: code sets change too, as when countries or currencies are replaced, so they need versions and validity dates, not only a list.',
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
        'Fact: Smith and McKeen report that vendors have yet to agree on what master data management means, and call it one of the most overused IT buzzwords. Fact: Smith and McKeen discuss prerequisites to put in place before a programme starts, and Gualo and colleagues, citing others, say it needs processes, data governance, and technology together. Inference: a central hub without agreed definitions and owners only centralises the inconsistency.',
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
        'Inference: a golden record is agreed, not true: it is as good as the matching and the rules that built it, and the phrase "single version of the truth" can hide that. Fact: the sources describe it as integrating values from all sources for one entity, so a wrong match merges two entities into one record. Opinion: keep the source values and the rule that chose each attribute, so decisions can be reviewed.',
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
        'Fact: AIIM says content management is not a single technology, method, or process. Fact: Munkvold and colleagues found that it integrates and extends information resource management, document management, and knowledge management. Inference: buying a repository without agreed metadata and ownership recreates the shared-drive problem in a new tool. Fact: CMIS speaks of commercial ECM repositories, so the name also labels products. This entry is emerging: DAMA-DMBOK was not read.',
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
        'This sense is an item of content managed and described as a whole. A self-contained, nested record in a document database is the document model (DM.NR). A document kept as evidence of business activity is a record (GV.RR).',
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
        ['niso-z39-19-2005', 'Indexing as selecting controlled vocabulary terms to represent a content object; terms need not occur in it', '§4.1', 'defines'],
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
        'Covers versions of content items in a repository. Version control of pipeline code and data is IP.DO; schema versioning is DM.SE; a record kept as evidence is GV.RR.',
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
      definition: 'A resource produced by an agent with direct experience and knowledge of a topic, at the time the topic was studied and without the benefit of hindsight, from which secondary accounts of the topic are drawn.',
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
      aliases: [{ term: 'survivorship', type: 'synonym' }],
      definition: 'A process that combines several records known to describe the same real-world entity into one consistent representation, resolving the conflicts between their values.',
      scopeNote:
        'Covers combining matched records and resolving their conflicting values. Deciding which records match is DQ.CR. Combining readings from several sensors about one situation is a different sense of the phrase.',
      explanation:
        'Once records from several sources are known to describe the same customer, product, or person, their values still disagree or have gaps. Bleiholder and Naumann define data fusion as the process of fusing multiple records representing the same real-world object into a single, consistent, and clean representation. Dong, Berti-Equille, and Srivastava describe it as resolving conflicts between the values that sources provide and discovering the values that reflect the real world. Dong and Naumann place it third in data integration, after schema mapping and duplicate detection, and classify its strategies: ignoring conflicts, avoiding them with one rule for all (such as always trusting one source), or resolving each one. Resolving strategies decide from the values or from metadata such as freshness or source reliability, and either choose an existing value or produce a new one, such as an average. Master data management calls the rules that choose each value survivorship rules.',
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
  ],
  relations: [
    // MS.MF
    ['metadata-schema', 'requires', 'metadata', 'A schema fixes the elements in which metadata are written, so it presumes the idea of metadata.'],
    ['application-profile', 'requires', 'metadata-schema', 'A profile selects and constrains elements from existing schemas, so the schemas come first.'],
    ['metadata-registry', 'requires', 'data-element', 'A registry exists to register data elements with their meaning and representation.'],
    ['crosswalk', 'requires', 'metadata-schema', 'A crosswalk maps the elements of one schema to another, so both schemas must be known.'],
    [
      'crosswalk',
      'confused_with',
      'vocabulary-mapping',
      'A crosswalk maps metadata elements (fields) between schemas; vocabulary mapping maps concepts or terms between vocabularies, the values that fill those fields.',
    ],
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
    ['metadata-schema', 'confused_with', 'schema', 'A metadata schema fixes the elements for describing resources; a database or serialisation schema fixes the structure of the data themselves.'],
    ['data-element', 'confused_with', 'attribute', 'A data element is defined once with meaning and representation for reuse across data sets; an attribute is a property of an entity type in one model.'],
    ['ontology', 'confused_with', 'conceptual-data-model', 'An ontology is a formal specification shared beyond one system; a conceptual data model describes one system\'s subject independent of technology (C-MS3).'],
    ['business-rule', 'confused_with', 'integrity-constraint', 'A business rule is owned and changeable by the business; an integrity constraint is declared in a schema and enforced by the database (C-DQ9).'],
    ['crosswalk', 'confused_with', 'schema-mapping', 'A crosswalk maps metadata elements between description schemas; schema mapping aligns database schemas for data integration (C-MS7).'],
    ['data-lineage', 'related_to', 'checkpointing-processing', 'Lineage-based recovery in distributed processing uses the word lineage in a recomputation sense (C-IP10).'],
    ['provenance', 'related_to', 'data-quality-dimension', 'Provenance supports the credibility and traceability characteristics described in the dimension entry (C-MS12).'],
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
    ['taxonomy', 'confused_with', 'business-classification-scheme', 'A taxonomy organises terms by meaning for retrieval; a business classification scheme classifies records by the business activity that produced them (C-MS18).'],
    ['persistent-identifier', 'related_to', 'digital-preservation', 'Persistent identifiers keep preserved objects citable after their storage location changes.'],
    // Top-up (model 1.2)
    ['derivation-provenance', 'part_of', 'provenance', 'Derivation is one of the three core structures of the PROV model, with entities, activities, and agents.'],
    ['primary-source', 'requires', 'derivation-provenance', 'PROV-DM records the link from secondary material to its primary source as a kind of derivation.'],
    ['data-fusion-integration', 'implements', 'golden-record', 'Fusing the matched records and resolving their conflicting values is how the golden record is built.'],
    ['dataset-discovery', 'requires', 'dataset', 'Discovery returns whole datasets, not rows or documents, so what counts as one dataset must be settled first.'],
    ['dataset-discovery', 'requires', 'metadata', 'Basic dataset search matches queries against the metadata published about each dataset.'],
  ],
};
