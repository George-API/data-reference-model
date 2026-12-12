import type { DomainContent } from '../types.ts';

// DM Data modelling. Wave 1: DM.CL, DM.RD, DM.AM, DM.NR, DM.SE (prompts/ENTITIES.md, 2026-11-25).
// Placement and why-lines: data/pipeline/batch/data-modelling.json (merged into shared/framework.ts PLACEMENTS).
// Sources: the sidecar's sources, merged into server/content/sources.ts.
export const content: DomainContent = {
  domainId: 'data-modelling',
  entries: [
    // DM.CL Conceptual and logical modelling
    {
      id: 'data-model',
      title: 'data model',
      type: 'concept',
      aliases: [],
      definition:
        'A graphical and textual representation of the data a subject area needs, identifying its entities, their attributes, and the relationships among them.',
      scopeNote:
        'Covers a model of one subject’s data. The same words also name a formalism for structuring any data, such as the relational model or the property graph model; those formalisms are separate entries named for themselves. A schema is the definition of a data structure that a model may be turned into.',
      explanation:
        'A data model says what an organisation needs to hold data about, before anyone decides how to store it. FIPS PUB 184 defines it as a representation of analysis that identifies the data an organisation needs for its mission and goals: the entities, their attributes, and their relationships with other data. It gives the conceptual view of the data and how the data relate. Chen built his entity-relationship model on the same view, that the real world consists of entities and relationships. Models are drawn at more than one level: a conceptual model that is independent of any application and of storage, and more detailed models that move towards a database design. The model is then turned into a schema.',
      use: 'Model before you build. Name the things the subject is about, what you need to know about each, and how they relate, and agree the result with the people who own the subject. Keep the model as the reference when designing tables, documents, or messages, so that each design can be traced back to an agreed meaning.',
      example:
        'A library models members, books, copies, and loans. A member can hold many loans, each loan is of one copy, and each copy is of one book. The model says nothing yet about tables, keys, or files.',
      watchOut:
        'Fact: the term has two senses in the literature. FIPS PUB 184 uses it for a model of one organisation’s data; Codd, Chen, and Abiteboul, Hull, and Vianu use it for a general way of structuring data, such as the relational or network model. Inference: say which sense you mean, because a request for “the data model” can mean either the subject model or the database technology. Fact: FIPS PUB 184 was withdrawn as a federal standard on 2 September 2008, with other FIPS judged obsolete; its definitions remain a NIST publication’s. Opinion: keep data model and schema apart, since one model can yield several schemas. Inference: a data model is often taken for the data architecture. The model represents one subject area’s data; data architecture (AS.AP) designs the whole landscape of data, systems, and flows, and uses models as one of its artifacts.',
      authority: 'standard',
      roles: [],
      foundation: true,
      lifecycle: ['plan'],
      reviewed: '2026-11-25',
      sources: [
        ['fips-184-1993', 'Data model as a representation that identifies the entities, attributes, and relationships an organisation needs', '§2.17', 'defines'],
        ['chen-1976', 'The entity-relationship model and the view that the real world consists of entities and relationships; levels of logical views of data', 'Abstract; §1; §2.1'],
        ['abiteboul-hull-vianu-1995', 'A database model as the means for specifying data structures, constraints, and manipulation; the relational model as one such model', 'ch. 3, introduction'],
        ['codd-1970', 'The relational model contrasted with the tree and network models of data', '§1.1'],
        ['fips-withdrawal-2008', 'FIPS 184 among ten FIPS withdrawn, effective 2 September 2008', 'Summary; list of withdrawn FIPS'],
        ['ieee-sevocab', 'Data model as a graphical or lexical representation of data, specifying their properties, structures, and interrelationships', 'data model (1) (ISO/IEC 16350:2015, 4.15)', 'defines'],
      ],
    },
    {
      id: 'entity',
      title: 'entity',
      type: 'concept',
      aliases: [
        { term: 'entity type', type: 'synonym' },
        { term: 'entity set', type: 'synonym' },
      ],
      definition:
        'A set of real or abstract things, such as people, places, or events, that a model treats as one type because they share the same characteristics and can take part in the same relationships.',
      scopeNote:
        'Covers the type in a data model. One member of the set is an entity instance. Entity in the provenance sense (a thing whose origin is recorded) and entity resolution (matching records that describe the same thing) are different concepts in other domains.',
      explanation:
        'An entity is a kind of thing the business needs data about: customer, product, order. FIPS PUB 184 defines it as the representation of a set of real or abstract things recognised as the same type, because they share characteristics and can take part in the same relationships; each member is an entity instance, identified by the values of its key attributes. Chen starts from the individual thing that can be distinctly identified, and groups such things into entity sets with a test for membership. Entity sets may overlap: in Chen’s example, every member of MALE-PERSON is also a member of PERSON.',
      use: 'List the entities of a subject before anything else, and write a one-line definition of each: what counts as one instance, and how one instance is told apart from another. If two candidate entities share every characteristic and relationship, they are probably one entity.',
      example:
        'In a hospital model, Patient is an entity. Each person admitted is an instance, told apart by a patient number. Ward is another entity, and admission relates a patient to a ward.',
      watchOut:
        'Fact: the authorities differ on what the word names. Chen calls the individual thing an entity and the group an entity set; FIPS PUB 184 calls the group the entity and the individual an entity instance. State which you mean. Inference: confusing an entity with a table leads to designs that copy today’s storage rather than the subject, since one entity can map to several tables and one table can hold several entities. Opinion: an entity without a clear rule for telling instances apart is not ready to model. Fact: FIPS 184 (IDEF1X) was withdrawn as a US federal standard in 2008 and is cited here for its definitions.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'information-analyst', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-11-25',
      sources: [
        ['fips-184-1993', 'Entity as the representation of a set of things of the same type; entity instance', '§2.21; §2.25', 'defines'],
        ['chen-1976', 'An entity is a thing which can be distinctly identified; entity sets, which may overlap', '§2.2; §2.2.1'],
      ],
    },
    {
      id: 'attribute',
      title: 'attribute',
      type: 'concept',
      aliases: [],
      definition:
        'A property or characteristic common to some or all instances of an entity or relationship, which maps each instance that has it to a value drawn from a defined set of values.',
      scopeNote:
        'Covers a property of an entity type in a model. A column is how an attribute is often stored in a table. A data element with registered meaning and representation (MS.VO) and a feature used by a learning model (ML.FR) are different concepts. The set of values and representations an attribute draws on is its data type.',
      explanation:
        'Attributes say what is known about each instance of an entity: a customer’s name, date of birth, and postcode. FIPS PUB 184 defines an attribute as a property or characteristic common to some or all instances of an entity, and says each attribute represents the use of a domain in the context of that entity: every attribute is defined on exactly one domain. Chen defines it more formally, as a function that maps an entity set or relationship set into a value set, so each instance has a single value (or a single tuple of values) for it. That is why Chen keeps attribute and value set apart: two attributes, such as name and alternative name, can draw on the same value set.',
      use: 'For each entity, list the attributes the subject needs, define each in a sentence, and name the set of values it can take. Check that each attribute describes the entity it sits on, not a related one. Mark which attributes are mandatory and which may be missing for some instances.',
      example:
        'A Patient entity has the attributes patient number, family name, date of birth, and blood group. Blood group draws its values from a fixed set of eight codes.',
      watchOut:
        'Fact: FIPS PUB 184 lets an optional attribute be null in an instance, and defines null as an attribute value that is not applicable or not known. Inference: treating attributes as columns too early hides attributes that belong to a relationship rather than an entity, such as the date a patient was admitted to a ward. Fact: Codd describes attribute and repeating group in older database usage as only roughly analogous to his simple and nonsimple domains, so the word does not carry one exact meaning across authors. Fact: FIPS 184 (IDEF1X) was withdrawn as a US federal standard in 2008 and is cited here for its definitions.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'information-analyst', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'database-administrator', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-11-25',
      sources: [
        ['fips-184-1993', 'Attribute as a property common to some or all instances of an entity; defined on one domain; optional attributes and null', '§2.3; §2.7; §2.19; §2.45', 'defines'],
        ['chen-1976', 'Attribute as a function from an entity set or relationship set into a value set', '§2.2.3', 'defines'],
        ['codd-1970', 'Attribute and repeating group roughly analogous to simple and nonsimple domain', '§1.3'],
      ],
    },
    {
      id: 'relationship',
      title: 'relationship',
      type: 'concept',
      aliases: [
        { term: 'association', type: 'synonym' },
        { term: 'relationship set', type: 'synonym' },
      ],
      definition: 'A meaningful connection among entities, or among instances of one entity, that a model records because it matters to the subject.',
      scopeNote:
        'Covers the link between entities in a model. A relation in the relational model is a different concept: a set of tuples, which is how both entities and relationships are stored there.',
      explanation:
        'Relationships say how the things in a model connect: a customer places an order, an employee reports to a manager. FIPS PUB 184 defines a relationship as an association between two entities or between instances of the same entity, and names it with a verb phrase. Chen defines a relationship set as a mathematical relation among entities taken from entity sets, where each entity plays a role, such as husband and wife in a marriage between two members of PERSON. Every relationship has a cardinality, which limits how many instances can be associated. FIPS PUB 184 also distinguishes kinds of relationship by what they do to keys, such as identifying relationships, where the child’s primary key contains the parent’s.',
      use: 'Name each relationship with a verb phrase that reads both ways, state its cardinality, and decide whether it is mandatory. Where a relationship carries facts of its own, such as the date of a loan, consider whether it should become an entity in its own right.',
      example:
        'In a library model, a member borrows copies. One member can borrow many copies over time, and the relationship carries a loan date and a due date.',
      watchOut:
        'Fact: Codd used relation for a table-like set of tuples, and relationship for its domain-unordered counterpart, which is not the modelling sense. Inference: people read “relational” as being about relationships between entities, but the relational model is named for mathematical relations; keep the two words apart. Fact: FIPS PUB 184 lets a relationship link instances of the same entity; an employee who manages other employees is an example.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'information-analyst', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-11-25',
      sources: [
        ['fips-184-1993', 'Relationship as an association between entities or instances of one entity; relationship name; identifying relationship', '§2.46; §2.50; §2.52'],
        ['chen-1976', 'A relationship is an association among entities; relationship sets and roles', '§2', 'defines'],
        ['codd-1970', 'Relations and their domain-unordered counterparts, relationships', '§1.3'],
        ['watt-eng-2014', 'Glossary entry: relationships are the associations or interactions between entities, used to connect related information between tables; chapter 4 also says a relationship represents an association among entities', 'Ch. 8 Key Terms (written by A. Watt); Ch. 4, High-level Conceptual Data Models', 'defines'],
        ['ieee-sevocab', 'Defines relationship as a real-world association among one or more entities (ISO/IEC 15474-1); other senses: association between two or more entities (ISO/IEC 10746-2), semantic connection between model elements (ISO/IEC/IEEE 24765)', 'term \'relationship\', senses (1), (3), (4); accessed 2026-12-03', 'after:iso-iec-15474-1-2002'],
      ],
    },
    {
      id: 'cardinality-relationship',
      title: 'cardinality (relationship)',
      type: 'concept',
      aliases: [
        { term: 'relationship cardinality', type: 'synonym' },
        { term: 'cardinality constraint', type: 'synonym' },
      ],
      definition:
        'A limit on how many entity instances can be associated with each other through a given association in a model.',
      scopeNote:
        'Covers the limit on a relationship in a data model. The number of distinct values in a column, used by query planners and in dimension design, is a different concept (AS.QP).',
      explanation:
        'Cardinality states how many of one thing can go with one of another. FIPS PUB 184 defines relationship cardinality as the number of entity instances that can be associated with each other in a relationship, and a cardinality constraint as a limit on that number. In a specific connection relationship, a number of child instances can be related to zero or one parent instance. Chen expresses the same idea as mappings: 1:n, where a department may have any number of employees and each employee works for one department, and m:n, where each project may have any number of employees and each employee any number of projects. A minimum of zero makes the relationship optional; a minimum of one makes it mandatory.',
      use: 'State both the maximum and the minimum for each side of every relationship, and check them with the people who know the subject. Use them to place keys: in a one-to-many relationship the key of the one side is carried by the many side, and a many-to-many relationship usually needs an entity of its own between the two.',
      example:
        'An order has one or more order lines, and each line belongs to exactly one order. A product can appear on many order lines, and an order line refers to exactly one product.',
      watchOut:
        'Fact: Chen’s entity-relationship diagram distinguishes 1:1, 1:n, and m:n mappings; other notations draw the same limits differently. Inference: a many-to-many relationship left unresolved in a model becomes a problem at design time, since a relational design cannot store it without an extra table. Opinion: record why a limit holds, because a rule such as “one manager per team” often changes. Fact: FIPS 184 (IDEF1X) was withdrawn as a US federal standard in 2008 and is cited here for its definitions. Inference: cardinality estimation in query optimization, predicting how many rows a query operator returns, is a different idea that shares the word.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-11-25',
      sources: [
        ['fips-184-1993', 'Cardinality constraint and relationship cardinality; specific connection relationships between child and parent', '§2.14; §2.23; §2.26; §2.47', 'defines'],
        ['chen-1976', '1:n and m:n mappings between entity sets', '§3.1 (4); §3.2'],
      ],
    },
    {
      id: 'conceptual-data-model',
      title: 'conceptual data model',
      type: 'design',
      aliases: [
        { term: 'conceptual model', type: 'synonym' },
        { term: 'conceptual schema', type: 'synonym' },
      ],
      definition:
        'A data model that gives a single integrated definition of a subject’s data, unbiased towards any one application and independent of how the data are physically stored or accessed.',
      scopeNote:
        'Covers the model of one organisation’s or system’s subject. A formal ontology shared beyond one system is MS.VO. More detailed models that add keys and attributes for a database design are logical and physical data models (DM.CL).',
      explanation:
        'A conceptual model fixes the meaning of the data before any technology is chosen. FIPS PUB 184 describes the conceptual schema as a single integrated definition of the data within an enterprise, unbiased towards any single application and independent of how the data are physically stored or accessed; its aim is a consistent definition of the meanings and interrelationships of data, used to integrate, share, and manage data. It must be consistent with the business, extendible without changing what is already defined, and transformable into users’ views and into storage structures. FIPS PUB 184 places it in the ANSI/SPARC three-schema architecture, beside external schemas for users’ views and an internal schema for physical storage. Chen’s first level of view, entities and relationships as they exist in our minds, is the same idea.',
      use: 'Build one when several systems or teams must agree on what the data mean, or before choosing a database. Keep it to entities, relationships, and the main attributes; leave keys, data types, and tables to later design. Use it to check each new system’s design against the shared meaning.',
      example:
        'A university draws one conceptual model of students, courses, enrolments, and staff. The admissions system, the timetable, and the alumni database each map their own tables to it.',
      watchOut:
        'Fact: FIPS PUB 184 requires a conceptual schema to be extendible without altering what is already defined, and transformable into both user views and storage structures. Inference: a model that names tables or keys is no longer conceptual. Inference: the line between a conceptual model and an ontology is the boundary between DM.CL and MS.VO; an ontology is formal and shared beyond one system. Opinion: few organisations keep one enterprise-wide conceptual model current; a model per subject area is easier to sustain. Fact: FIPS 184 (IDEF1X) was withdrawn as a US federal standard in 2008 and is cited here for its definitions.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'information-analyst', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-11-25',
      sources: [
        ['fips-184-1993', 'The conceptual schema as a single integrated definition independent of storage and access; its three required characteristics; the ANSI/SPARC conceptual schema', '§2.59 a) conceptual schema', 'defines'],
        ['chen-1976', 'Levels of logical views of data; the first level of entities and relationships', '§2.1'],
        ['thalheim-2018-edbs', 'A conceptual model is based on abstract concepts and their interrelationships; a conceptual database model represents the structure and integrity constraints of a database', 'Definition section'],
      ],
    },

    // DM.RD Relational model and design
    {
      id: 'relational-model',
      title: 'relational model',
      type: 'concept',
      aliases: [{ term: 'relational data model', type: 'synonym' }],
      definition:
        'A formal model of data that represents all data as relations over domains and states queries and integrity constraints on those relations, independently of how the data are stored or accessed.',
      scopeNote:
        'Covers the formalism. A relational database management system, the kind of software that implements it, is AS.DT; relational algebra and query languages are AS.QP. A data model of one subject (DM.CL) is a different sense of “model”.',
      explanation:
        'Codd proposed the relational model so that users of large shared data banks would be protected from having to know how data are organised in the machine. Data are viewed as a collection of time-varying relations, each a set of tuples drawn from domains, with no ordering of rows and no access paths exposed to users. This removes the ordering, indexing, and access-path dependence of the tree and network systems of the time. Codd also introduced primary and foreign keys, normal form, and operations on whole relations. Abiteboul, Hull, and Vianu note that the term has broadened since: it now covers the class of database models that use relations as their data structure, with some or all of the query, update, and integrity constraint capabilities developed after Codd.',
      use: 'Reach for it when data have a stable structure, many users ask different questions of them, and integrity matters. Design the relations, keys, and constraints first, then let the database choose access paths. Compare it with a document or graph model when data are deeply nested or highly connected.',
      example:
        'A supplier, a part, and a project are each a relation, and shipments are a relation whose key combines the three. Moving the shipments from one disk layout to another changes no query.',
      watchOut:
        'Fact: Codd’s 1970 paper described relations, an algebra, keys, and normal form, but Abiteboul, Hull, and Vianu note it had no mechanism for updates or constraints; those came later. Fact: Codd’s relations have no duplicate rows. Inference: SQL tables can hold duplicates and nulls, so a SQL database is not a pure implementation of the model. Inference: “relational” refers to mathematical relations, not to relationships between entities.',
      authority: 'established',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'store'],
      reviewed: '2026-11-25',
      sources: [
        ['codd-1970', 'Users protected from internal representation; data dependencies removed; relations, keys, normal form; time-varying relations', 'Abstract; §1.2; §1.3; §1.4', 'defines'],
        ['abiteboul-hull-vianu-1995', 'The relational model narrowly in Codd’s sense and broadly as models with relations as the data structure', 'ch. 3, introduction; §3.1', 'defines'],
      ],
    },
    {
      id: 'relation-relational-model',
      title: 'relation (relational model)',
      type: 'concept',
      aliases: [],
      definition:
        'A set of tuples over a fixed list of domains, in which each tuple takes one value from each domain and no two tuples are the same.',
      scopeNote:
        'Covers the data structure of the relational model. A relationship in a data model (DM.CL) is a different concept: an association between entities. A table in a SQL database is close, but may hold duplicate rows.',
      explanation:
        'Codd uses the word in its mathematical sense: given sets S1 to Sn, R is a relation on them if it is a set of n-tuples, each with its first element from S1, its second from S2, and so on; Sj is the jth domain of R, and n is its degree. Shown as a table, each row is a tuple, the order of rows does not matter, and all rows are distinct. Codd asks users to work with domains named by role rather than by position, so that the order of columns does not matter either. Abiteboul, Hull, and Vianu give the informal vocabulary still in use: a relation has a name, its columns are attributes, each line is a tuple or record, and values come from domains. A relation’s schema is separate from its instance, the tuples it holds at a moment.',
      use: 'Think in relations when designing tables: one relation per kind of fact, a key that tells tuples apart, and no meaning carried by row or column order. When a query result could contain duplicates, decide whether the duplicates mean something before relying on them.',
      example:
        'The relation supply has the domains supplier, part, project, and quantity. The tuple (1, 2, 5, 17) says supplier 1 is shipping 17 units of part 2 to project 5.',
      watchOut:
        'Fact: Codd’s relations hold distinct tuples. Inference: SQL tables can contain duplicate rows and nulls, so results that are correct over relations can differ over tables. Fact: Codd separates relations from relationships, their domain-unordered counterparts. Inference: the word is easily confused with relationship in an entity-relationship model, which is an association between entities, not a set of tuples. Inference: a dataframe is often taken for a relation, but Petersohn and colleagues note that its rows and columns are ordered and labeled, and that its schema can be induced from the data.',
      authority: 'established',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'store'],
      reviewed: '2026-11-25',
      sources: [
        ['codd-1970', 'Relation in the mathematical sense; domains and degree; array properties; relationships as domain-unordered counterparts', '§1.3', 'defines'],
        ['abiteboul-hull-vianu-1995', 'Relations, attributes, tuples, domains; schema versus instance', '§3.1; §3.3', 'defines'],
      ],
    },
    {
      id: 'primary-key',
      title: 'primary key',
      type: 'concept',
      aliases: [{ term: 'PK', type: 'abbreviation' }],
      definition:
        'A candidate key chosen as the main identifier of a relation or entity, so that its values identify each tuple or instance uniquely.',
      scopeNote:
        'Covers the key that identifies each tuple of a relation. A cryptographic key (SP.CR) is a different concept. A generated key without business meaning that often serves as the primary key is a surrogate key.',
      explanation:
        'Every tuple in a relation must be distinguishable, and the primary key is the agreed way to do it. FIPS PUB 184 defines a candidate key as an attribute or combination of attributes whose values uniquely identify each instance, and the primary key as the candidate key selected as the unique identifier; the others are alternate keys, and a key of two or more attributes is composite. Codd calls a key nonredundant when no attribute in it is superfluous, and has one of several such keys arbitrarily selected as the primary key. Foreign keys in other relations refer to it. Chen allows an artificial attribute to be defined as the key when no natural one exists.',
      use: 'Choose a key whose values are unique, always present, and stable over time. Keep it minimal. Where no natural attribute qualifies, or natural values can change, use a system-assigned key and keep the natural one as an alternate key with its own uniqueness constraint.',
      example:
        'A patient table could use a national health number as its primary key, but some patients have none and numbers are sometimes reissued. The hospital assigns its own patient number as the primary key and keeps the national number as an alternate key.',
      watchOut:
        'Fact: Codd’s 1970 paper uses “primary key” for what FIPS PUB 184 calls a candidate key, and then selects one as “the” primary key; read older texts with care. Fact: FIPS PUB 184 identifies each entity instance by the values of its primary key. Inference: those values must always be present. Inference: a natural key that the business can change, such as an email address, breaks every reference to it when it changes. Fact: FIPS 184 (IDEF1X) was withdrawn as a US federal standard in 2008 and is cited here for its definitions.',
      authority: 'standard',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'store'],
      reviewed: '2026-11-25',
      sources: [
        ['fips-184-1993', 'Candidate, alternate, composite, and primary keys; instances identified by the primary key', '§2.34 to §2.36; §2.41', 'defines'],
        ['codd-1970', 'A domain or combination whose values uniquely identify each tuple; nonredundant primary keys', '§1.3', 'defines'],
        ['chen-1976', 'Entity keys, and an artificial attribute where no one-to-one mapping exists', '§2.3.1', 'defines'],
      ],
    },
    {
      id: 'foreign-key',
      title: 'foreign key',
      type: 'concept',
      aliases: [
        { term: 'FK', type: 'abbreviation' },
        { term: 'migrated key', type: 'synonym' },
      ],
      definition:
        'A set of one or more attributes of one relation whose values are values of the primary key of a related relation, so that a tuple can refer to another.',
      scopeNote:
        'Covers references between relations through key values. A cryptographic key (SP.CR) is a different concept. The rule that every foreign key value must match an existing key or be null is referential integrity.',
      explanation:
        'Foreign keys are how relations cross-reference each other. Codd defines a domain or combination of domains of a relation R as a foreign key if it is not R’s primary key but its elements are values of the primary key of some relation S, which may be R itself. FIPS PUB 184 defines it as the attributes of a child or category entity whose values match the primary key of a related parent or generic entity, created by migrating the parent’s key through a relationship; it calls this a migrated key. In a specific connection relationship, FIPS PUB 184 contributes the parent’s primary key to the child as a foreign key, which is how a one-to-many relationship is stored. Declared in a schema, a foreign key lets the database reject a value that matches no primary key.',
      use: 'Add a foreign key on the many side of each one-to-many relationship, and declare it so the database checks it. Decide what happens when the referenced row is deleted or its key changes.',
      example:
        'An order line has a foreign key, order number, that holds the primary key of its order. The database rejects a line whose order number matches no order.',
      watchOut:
        'Fact: Codd allows a foreign key to refer to its own relation; an employee row holding its manager’s employee number is an example. Fact: in Codd’s supply example each of supplier, part, and project is a foreign key while the three together are the primary key, so one attribute can be part of both. Inference: a foreign key that is not declared is only a naming convention; nothing stops orphan rows. Inference: checking that every value matches an existing key is also a consistency check on data quality. Fact: FIPS 184 (IDEF1X) was withdrawn as a US federal standard in 2008 and is cited here for its definitions.',
      authority: 'standard',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'store'],
      reviewed: '2026-11-25',
      sources: [
        ['codd-1970', 'Foreign key as a domain whose elements are values of the primary key of some relation', '§1.3', 'defines'],
        ['fips-184-1993', 'Foreign key from key migration; migrated key as a synonym; parent key contributed to the child', '§2.38; §2.39; §2.57', 'defines'],
      ],
    },
    {
      id: 'integrity-constraint',
      title: 'integrity constraint',
      type: 'concept',
      aliases: [{ term: 'constraint (database)', type: 'synonym' }],
      definition:
        'A rule, stated as part of a schema, that specifies a condition every valid state of the data must satisfy, so that a database can detect or reject data that break it.',
      scopeNote:
        'Covers rules declared in a schema and checked by the system. A testable rule used to find defects in data (data quality rule, DQ.VM) and a statement of business policy or meaning (business rule, MS.VO) are different concepts. Integrity in the security sense, protection from unauthorised change, is SP.CL. A constraint may serve as a control (risk), GV.RC, but is not defined as one. Referential integrity, which keeps references between relations valid, is one kind.',
      explanation:
        'Constraints let a schema say what valid data look like, so the system can guard it. FIPS PUB 184 defines a constraint as a rule that specifies a valid condition of data, and names several kinds: cardinality constraints, existence dependencies (a child cannot exist without its parent), identifier dependencies, and functional dependencies, which it calls a special kind of integrity constraint. Codd attaches to a collection of relations a set of constraint statements, and calls a state of the data consistent when its values satisfy them.',
      use: 'Declare every rule the data must always obey as a constraint in the schema, rather than in application code alone: keys, foreign keys, mandatory attributes, allowed values. Keep rules that can be broken for a while, such as data that arrive late, as quality checks instead.',
      example:
        'A payroll schema states that every employee has exactly one department, that salary is positive, and that the end date of a contract is not before its start date. An insert that breaks any of them is rejected.',
      watchOut:
        'Fact: Codd notes that a system lacking detailed semantic information about each relation cannot deduce the redundancies the constraint statements define; they must be stated. Fact: he also notes that an inconsistent state may be a correct input that is waiting for related inserts, so a check at the wrong moment can reject valid work. Inference: a constraint the database does not enforce documents intent but protects nothing. Opinion: prefer declared constraints to code checks, since every application then obeys the same rule. An integrity constraint is often confused with a data quality rule: the constraint is declared in a schema and the database rejects data that break it, while a data quality rule is a testable condition used to find defects in data that may already be stored. Fact: FIPS 184 (IDEF1X) was withdrawn as a US federal standard in 2008 and is cited here for its definitions.',
      authority: 'standard',
      roles: [
        { role: 'database-administrator', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'store'],
      reviewed: '2026-11-25',
      sources: [
        ['fips-184-1993', 'Constraint as a rule that specifies a valid condition of data; cardinality, existence, identifier, and functional dependency constraints', '§2.13 constraint', 'defines'],
        ['codd-1970', 'Constraint statements; a state is consistent when it satisfies them; inconsistency from omission', '§2.3'],
        ['deutsch-2018-edbs', 'Integrity constraints express properties that must be satisfied by all instances of a database schema in the intended application domain', 'Definition section', 'defines'],
      ],
    },
    {
      id: 'functional-dependency',
      title: 'functional dependency',
      type: 'concept',
      aliases: [{ term: 'FD', type: 'abbreviation' }],
      definition:
        'An integrity constraint within one relation under which each value of one set of attributes is associated with at most one value of another set of attributes.',
      explanation:
        'A functional dependency from X to Y says that knowing X fixes Y: an employee number determines one name and one department. FIPS PUB 184 defines it as a special kind of integrity constraint that applies within a single entity, where each X value has at most one Y value at any one time, and X and Y may be composite. Abiteboul, Hull, and Vianu define it formally: a relation satisfies X → Y if any two of its tuples that agree on X also agree on Y. A key dependency is the case where X determines every attribute, so X is a key. Functional dependencies are what normal forms are stated in: they show which attributes describe which, and so where redundancy can arise.',
      use: 'Write down the dependencies a subject implies before designing tables: what each identifier determines. Then check each table: every non-key attribute should depend on the whole key and nothing else. Profiling tools can propose dependencies that hold in current data, but only the subject’s rules say whether they must hold.',
      example:
        'In an order line table keyed by order number and line number, product code determines product name. Product name depends on a non-key attribute, so it belongs in the product table.',
      watchOut:
        'Fact: Abiteboul, Hull, and Vianu note that redundancy caused by dependencies leads to insertion, deletion, and modification anomalies. Inference: a dependency that happens to hold in today’s data is not a rule; designing on it fails when an exception arrives. Fact: FIPS PUB 184 states the dependency “at any one time”. Inference: a rule that changes over time, such as a product’s price, needs history modelled separately. Fact: FIPS 184 (IDEF1X) was withdrawn as a US federal standard in 2008 and is cited here for its definitions.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-11-25',
      sources: [
        ['fips-184-1993', 'Functional dependency as a special kind of integrity constraint within a single entity', '§2.29', 'defines'],
        ['abiteboul-hull-vianu-1995', 'Formal definition of a functional dependency and key dependency; anomalies from redundancy', '§8.1; Definition 8.2.1', 'defines'],
        ['kent-1983', 'A non-key field must provide a fact about the key, the whole key, and nothing but the key', '§3; §3.3', 'defines'],
      ],
    },
    {
      id: 'normal-form',
      title: 'normal form',
      type: 'concept',
      aliases: [],
      definition:
        'A condition on the attributes of a relation, such as atomic values or the dependencies allowed to hold, that rules out particular kinds of redundancy and the update anomalies they cause.',
      scopeNote:
        'Covers the condition a relation satisfies. The design procedure that brings relations into such a condition is normalisation (relational).',
      explanation:
        'Each normal form is a test a relation passes or fails. FIPS PUB 184 defines a normal form as the condition of an entity relative to a set of normalisation constraints on its attributes, and states the first three: first normal form, where every value is atomic; second, where every non-key attribute depends on the whole primary key; third, where non-key attributes do not depend on each other. Kent states them for record types: second normal form is violated when a non-key field is a fact about part of a key, third when it is a fact about another non-key field; fourth normal form forbids two or more independent multi-valued facts about an entity in one record type, and fifth holds when a record’s information content cannot be reconstructed from several smaller record types. Abiteboul, Hull, and Vianu define Boyce-Codd normal form, under which any set of attributes that determines another attribute must contain a key.',
      use: 'Check each relation against third normal form, or Boyce-Codd normal form, as the default for operational designs. Where a relation fails, decide whether to split it or to accept the redundancy knowingly, for example in an analytical table.',
      example:
        'An inventory record holds part, warehouse, quantity, and warehouse address. The address is a fact about the warehouse alone, part of the key, so the record breaks second normal form; moving the address to a warehouse record fixes it.',
      watchOut:
        'Fact: Kent notes that the rules assume all non-key fields are updated often, and that they tend to penalise retrieval; there is no obligation to normalise fully when performance requirements are counted. Fact: FIPS PUB 184 stops at third normal form; Boyce-Codd and higher forms come from other sources. Inference: a relation can meet a normal form and still be wrong, if the dependencies it was tested against were wrong. Fact: FIPS 184 (IDEF1X) was withdrawn as a US federal standard in 2008 and is cited here for its definitions.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-11-25',
      sources: [
        ['fips-184-1993', 'Normal form as the condition of an entity relative to normalisation constraints; 1NF to 3NF', '§2.43', 'defines'],
        ['kent-1983', 'Conditions for first to fifth normal form; purpose; retrieval trade-off; warehouse example', '§1; §2; §3.1; §3.2; §4'],
        ['abiteboul-hull-vianu-1995', 'A normal form restricts the dependencies allowed to hold; BCNF', '§11.2, opening; Definition 11.2.1', 'defines'],
        ['codd-1970', 'Normal form for relations with simple domains', '§1.4'],
      ],
    },
    {
      id: 'normalisation-relational',
      title: 'normalisation (relational)',
      type: 'technique',
      aliases: [{ term: 'normalization (relational)', type: 'variant' }],
      definition:
        'A schema transformation that decomposes and regroups the attributes of relations until each one meets a chosen normal form, removing redundancy without losing information.',
      scopeNote:
        'Covers the relational design procedure. Rescaling numeric features to a common range (ML.FR) and bringing values into a standard format (DQ.CR) are different techniques that share the word. The condition it reaches is a normal form.',
      explanation:
        'Normalisation reorganises a design so each fact is stored once. Codd introduced it as a simple elimination procedure that removes nonsimple domains, such as a salary history held inside an employee record, by moving them into relations of their own keyed by the parent’s key plus their own. FIPS PUB 184 defines it as the process of refining and regrouping attributes in entities according to the normal forms. Kent states its purpose: the rules are designed to prevent update anomalies and data inconsistencies. Abiteboul, Hull, and Vianu show why a split is safe: if a functional dependency holds, a relation can be stored as two projections and rebuilt exactly by joining them.',
      use: 'Normalise operational designs to third or Boyce-Codd normal form so updates touch one place. Work from the functional dependencies, split each relation that breaks the target form, and check that a join of the parts gives back the original. Record any deliberate step back for performance.',
      example:
        'A course table repeats the lecturer’s name and office on every course row. Normalisation moves lecturer details into a lecturer table referenced by a foreign key, so an office move is one update.',
      watchOut:
        'Fact: Kent says there is no obligation to normalise fully when performance is taken into account, and that normalised designs tend to penalise retrieval. Fact: Chaudhuri and Dayal note that entity-relationship diagrams and normalisation are the usual design tools for transaction processing, but that the designs entity-relationship diagrams recommend are inappropriate for decision support, where query and load efficiency matter; most warehouses use star schemas. Inference: normalisation is a tool for update-heavy data, not a goal in itself. The word is a homonym: in machine learning it means rescaling values, so qualify it. Fact: FIPS 184 (IDEF1X) was withdrawn as a US federal standard in 2008 and is cited here for its definitions.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-11-25',
      sources: [
        ['fips-184-1993', 'Normalisation as refining and regrouping attributes according to the normal forms', '§2.44', 'defines'],
        ['codd-1970', 'Normalisation as an elimination procedure for nonsimple domains', '§1.4'],
        ['kent-1983', 'Normalisation rules prevent update anomalies and inconsistencies; performance trade-off', '§1; §3.1', 'defines'],
        ['abiteboul-hull-vianu-1995', 'A relation satisfying a functional dependency can be stored as two projections and rebuilt by a join', 'ch. 8, §8.2'],
        ['chaudhuri-dayal-1997', 'Entity-relationship diagrams and normalisation as the usual OLTP design tools; designs recommended by entity-relationship diagrams inappropriate for decision support', '§5'],
      ],
    },

    // DM.AM Analytical modelling
    {
      id: 'dimensional-model',
      title: 'dimensional model',
      type: 'design',
      aliases: [],
      definition:
        'A data model for analysis that divides data about business process events into numeric measurements and the descriptive context by which those measurements are filtered and grouped.',
      scopeNote:
        'Covers the model. The data warehouse that holds it is AS.AA, metric definitions are AB.MS, and pre-aggregated cubes for interactive slicing are AB.RB. In quality assessment, dimension names an aspect of quality (DQ.DM), a different concept.',
      explanation:
        'A dimensional model is shaped around how people analyse a process, not around how a system records it. The Kimball Group says dimensional models focus on process measurement events, dividing data into measurements or the “who, what, where, when, why, and how” context. Chaudhuri and Dayal describe the same multidimensional view: numeric measures, such as sales, are the objects of analysis, and each depends on a set of dimensions, such as city, product, and date, that together determine it; each dimension is described by attributes, which may form hierarchies. The parts are fact tables, which hold the measurements, and dimension tables, which hold the context. In a relational database the model becomes a star schema; in a multidimensional database, an OLAP cube. The Kimball Group designs one in four steps: choose the business process, declare the grain, identify the dimensions, identify the facts.',
      use: 'Use it for data that people will slice, filter, and total, such as sales, orders, or visits. Start from one business process, declare exactly what one fact row means, then add the dimensions and facts consistent with it. Reuse the same dimensions across processes so results line up.',
      example:
        'For retail sales, the process is a sale at a till. Each fact records quantity and amount for one product on one receipt, and the dimensions are date, store, product, and customer.',
      watchOut:
        'Fact: the Kimball Group notes that Ralph Kimball did not invent the basic ideas of facts and dimensions, but established much of the vocabulary. Fact: Chaudhuri and Dayal note that the model is implemented directly by multidimensional servers, but must be mapped to relations for relational servers. Inference: a dimensional model built around one report rather than a process tends to break when the next question arrives. Fact: Chaudhuri and Dayal use multidimensional data model for the general view that multidimensional servers implement, a wider sense than the model of one subject’s data covered here.',
      authority: 'emerging',
      roles: [
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-11-25',
      sources: [
        ['kimball-group-techniques', 'Dimensional models divide data into measurements and descriptive context; instantiated as star schemas or OLAP cubes; four-step design', 'Star Schemas and OLAP Cubes; Four-Step Dimensional Design Process', 'after:kimball-ross-2013'],
        ['chaudhuri-dayal-1997', 'The multidimensional data model: numeric measures, dimensions, attributes, hierarchies; mapping to relations', '§4; §5', 'defines'],
      ],
    },
    {
      id: 'star-schema',
      title: 'star schema',
      type: 'design',
      aliases: [],
      definition:
        'A schema for a dimensional model, held in relational tables, in which a central fact table holds a foreign key to each of a set of dimension tables, each kept as one flat table.',
      scopeNote:
        'Covers the relational form. Snowflake variants, which normalise the dimensions, and fact constellations are covered here. The data cube, a pre-aggregated multidimensional structure often built from a star schema, is AB.RB.',
      explanation:
        'A star schema is the usual way to hold a dimensional model in a relational database. Chaudhuri and Dayal describe it as a single fact table and a single table for each dimension: each fact tuple holds a foreign key, often a generated one, to each dimension that gives its coordinates, and stores the numeric measures for them. The Kimball Group says star schemas characteristically consist of fact tables linked to dimension tables by primary and foreign key relationships. Drawn out, the fact table sits in the middle with the dimensions around it. Two variants are common. A snowflake schema normalises each dimension’s hierarchy into separate tables; a fact constellation has several fact tables sharing dimensions.',
      use: 'Use a star schema for analytical tables that many people query directly. Keep each dimension in one wide table, so a query joins the fact table to each dimension once. Snowflake a dimension only when its hierarchy is large or shared and the extra joins are acceptable.',
      example:
        'An order fact table holds quantity and total price, with keys to customer, salesperson, product, date, and city tables. Total sales by product category and month needs two joins and a group by.',
      watchOut:
        'Fact: Chaudhuri and Dayal say star schemas do not explicitly support attribute hierarchies; snowflake schemas represent them by normalising dimension tables, which eases maintenance, while the denormalised star dimensions suit browsing. Fact: the Kimball Group advises avoiding snowflakes because business users find them hard to navigate and they can slow queries. Inference: the redundancy in star dimensions is deliberate; normalising them is not a fix unless updates are the problem. Fact: the sources differ on the number of fact tables (S2). Chaudhuri and Dayal give a single fact table and call several fact tables that share dimensions a fact constellation; the Kimball Group describes star schemas as fact tables linked to dimension tables.',
      authority: 'emerging',
      roles: [
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-scientist', level: 'adjacent' },
      ],
      lifecycle: ['store', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['chaudhuri-dayal-1997', 'Star schema as one fact table and one table per dimension; snowflake schemas; fact constellations', '§5', 'defines'],
        ['kimball-group-techniques', 'Star schemas as fact tables linked to dimension tables by primary and foreign keys; snowflaked dimensions', 'Star Schemas and OLAP Cubes; Snowflaked Dimensions', 'after:kimball-ross-2013'],
      ],
    },
    {
      id: 'fact-table',
      title: 'fact table',
      type: 'design',
      aliases: [],
      definition:
        'A table in a dimensional model that records measurement events at a declared grain, each row holding a foreign key to every dimension that describes the event and, usually, numeric measures.',
      scopeNote:
        'Covers the table that stores measurements. A metric (analytics), the defined quantity computed from its facts, is AB.MS; how its facts may be summed is measure additivity (AB.MS).',
      explanation:
        'The fact table holds what was measured. The Kimball Group defines it as containing the numeric measures produced by an operational measurement event in the real world; at the lowest grain, one row is one event. It always holds a foreign key for each associated dimension, and may hold degenerate dimension keys, such as an order number, and time stamps. Chaudhuri and Dayal describe each fact tuple the same way: keys to the dimensions that give its coordinates, plus the measures. The grain says exactly what one row represents, and must be declared before dimensions or facts are chosen; only facts consistent with it belong in the table. The Kimball Group lists transaction, periodic snapshot, accumulating snapshot, and factless fact tables as kinds.',
      use: 'Declare the grain in one sentence before adding any column, and prefer the atomic grain, the lowest level a process captures. Add only measures true at that grain, and one foreign key per dimension. Build a separate fact table for each grain rather than mixing them.',
      example:
        'A sales fact table has one row per product per receipt line. Its measures are quantity and extended price; the store manager’s salary is not a fact at that grain and does not belong.',
      watchOut:
        'Fact: the Kimball Group says different grains must not be mixed in one fact table, and that atomic grain withstands unpredictable queries while summary grains presuppose the common questions. Inference: rows of different grain added together are a common source of wrong totals.',
      authority: 'emerging',
      roles: [
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-scientist', level: 'adjacent' },
      ],
      lifecycle: ['store', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['kimball-group-techniques', 'Fact table structure; grain and atomic grain; facts for measurement; kinds of fact table', 'Fact Table Structure; Grain; Facts for Measurements; techniques index', 'after:kimball-ross-2013'],
        ['chaudhuri-dayal-1997', 'Each fact tuple holds foreign keys to its dimensions and the numeric measures', '§5', 'defines'],
      ],
    },
    {
      id: 'dimension-table',
      title: 'dimension table',
      type: 'design',
      aliases: [{ term: 'dimension (dimensional model)', type: 'synonym' }],
      definition:
        'A table in a dimensional model that holds the descriptive attributes of one subject of analysis, such as product or customer, with a single-column primary key that fact tables reference.',
      scopeNote:
        'Covers the table in a dimensional model. A data quality dimension (DQ.DM), an aspect of data quality, is a different concept, as is dimensionality in machine learning.',
      explanation:
        'Dimension tables give facts their meaning. The Kimball Group says dimensions provide the “who, what, where, when, why, and how” context of a business process event, and hold the attributes used for filtering and grouping facts. Every dimension table has a single primary key column, embedded as a foreign key in each related fact table; dimension tables are usually wide, flat, denormalised tables with many low-cardinality text attributes, and their attribute values become the labels on reports. Chaudhuri and Dayal describe a dimension table as columns for the attributes of the dimension, which may form a hierarchy, such as product, category, and industry. The Kimball Group gives the key as a surrogate, an integer assigned by the warehouse, because one natural key can have several rows once changes are tracked.',
      use: 'Give each dimension one table with verbose, readable attributes rather than codes alone. Use a warehouse-assigned key, keep the source system’s key as an attribute, and decide for each attribute how changes are handled. Share dimensions across fact tables so reports from different processes line up.',
      example:
        'A product dimension has one row per product, with name, brand, category, department, and package size. Analysts group sales by department and filter by brand without touching the fact table’s columns.',
      watchOut:
        'Fact: the Kimball Group says a dimension’s primary key cannot be the operational system’s natural key when changes are tracked, and exempts the date dimension. Inference: dimension is a homonym; a data quality dimension is an aspect of quality, not a table. Inference: a dimension with only codes pushes the work of decoding onto every report.',
      authority: 'emerging',
      history: 'published on maintainer ruling F-516 (2026-12-12); open: source unread: Golfarelli and Rizzi, Data Warehouse Design (a definer independent of Kimball)',
      roles: [
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-analyst', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['store', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['kimball-group-techniques', 'Dimension table structure; dimensions for descriptive context; dimension surrogate keys', 'Dimension Table Structure; Dimensions for Descriptive Context; Dimension Surrogate Keys', 'defines'],
        ['chaudhuri-dayal-1997', 'Dimension tables as columns for a dimension’s attributes; attribute hierarchies', '§4; §5'],
      ],
    },
    {
      id: 'slowly-changing-dimension',
      title: 'slowly changing dimension',
      type: 'design',
      aliases: [{ term: 'SCD', type: 'abbreviation' }],
      definition:
        'A dimension table whose descriptive values change over time and which records each change by a declared method, such as keeping the original value, overwriting it, adding a row, or adding a column.',
      explanation:
        'Customers move and products change category, and a dimensional model must say what that does to history. The Kimball Group names the methods by type, chosen attribute by attribute. Type 0 keeps the original value, so facts are always grouped by it. Type 1 overwrites the old value, which destroys history. Type 2 adds a new dimension row with the new values and a new surrogate key, used by all facts from then on; the row carries an effective date, an expiry date, and a current-row flag. Type 3 adds a column that keeps the old value beside the new one, so users can group by either. The Kimball Group lists further types, 4 to 7, that build on these.',
      use: 'Decide the type for each attribute with the people who use the reports. Use type 2 where analysis must show facts as they were at the time, such as sales by the region a customer lived in then. Use type 1 for corrections and attributes whose history nobody needs.',
      example:
        'A customer moves from Leeds to York in March. With type 2, the dimension gains a second row for the customer; sales before March stay under Leeds and later sales fall under York.',
      watchOut:
        'Fact: the Kimball Group warns that type 1 changes require aggregate tables and cubes affected by them to be recomputed, and that type 2 needs a primary key beyond the natural key, because one member has several rows. Inference: a slowly changing dimension records when a change was loaded, not necessarily when it happened in reality, unless the load also carries the real date; a bitemporal table keeps both. Opinion: tracking history on every attribute by default makes dimensions large and slow for little benefit. The only defining source read is the Kimball Group’s, so the authority is emerging.',
      authority: 'emerging',
      history: 'published on maintainer ruling F-516 (2026-12-12); open: source unread: Golfarelli and Rizzi, Data Warehouse Design (a definer independent of Kimball)',
      roles: [
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
      ],
      lifecycle: ['transform', 'store'],
      reviewed: '2026-11-25',
      sources: [
        ['kimball-group-techniques', 'Slowly changing dimension types 0, 1, 2, and 3; further types listed; durable keys', 'Type 0; Type 1; Type 2; Type 3; techniques index; Natural, Durable, and Supernatural Keys', 'defines'],
      ],
    },
    {
      id: 'bitemporal-table',
      title: 'bitemporal table',
      type: 'design',
      aliases: [{ term: 'bitemporal relation', type: 'synonym' }],
      definition:
        'A table that records for each row exactly one system-supported valid time, when the fact was true in the modelled reality, and exactly one system-supported transaction time, when the fact was current in the database.',
      explanation:
        'Two kinds of time matter for history. The consensus glossary of temporal database concepts defines valid time as the time when a fact is true in the modelled reality, usually supplied by the user, and transaction time as the time when a fact is current in the database and can be retrieved, supplied by the system and never changed afterwards. A valid-time relation has one system-supported valid time, a transaction-time relation one transaction time, and a bitemporal relation exactly one of each. Kulkarni and Michels describe how SQL:2011 supports this: an application-time period gives valid time, a system-versioned table gives transaction time, and a table with both is what the literature calls bitemporal. Queries can then put conditions on both periods: what was true at one date, as recorded at another.',
      use: 'Use a bitemporal design where facts are corrected or recorded late and you must answer both “what was true then?” and “what did we believe then?”, as in insurance, finance, and regulated reporting. Let users set the valid period and the system set the transaction period, and keep old versions rather than overwriting them.',
      example:
        'An employee changes name on marriage in May, but the change reaches the database in June. The valid time records May; the transaction time records June, so a report rerun as of late May still shows the old name.',
      watchOut:
        'Fact: Kulkarni and Michels note that SQL:2011 defines no term for bitemporal tables; the name comes from the literature and from products. Fact: the glossary records an alternative definition of bitemporal that allows several valid and transaction times, and adopts the stricter one. Inference: a slowly changing dimension of type 2 records load time, not valid time, unless it also stores the real date. Inference: point-in-time correct training data in machine learning rely on the same distinction.',
      authority: 'emerging',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-11-25',
      sources: [
        ['jensen-1998', 'Valid time, transaction time, valid-time, transaction-time, and bitemporal relations', '§3.1; §3.2; §3.5; §3.6; §3.8', 'defines'],
        ['kulkarni-michels-2012', 'Application-time period and system-versioned tables in SQL:2011; bitemporal tables combine both; queries on both periods; no SQL:2011 term', '§2.1; §2.2; §2.4', 'defines'],
      ],
    },

    // DM.NR Non-relational models and design
    {
      id: 'property-graph-model',
      title: 'property graph model',
      type: 'concept',
      aliases: [
        { term: 'property graph', type: 'synonym' },
        { term: 'labelled property graph', type: 'synonym' },
        { term: 'LPG', type: 'abbreviation' },
        { term: 'labeled property graph', type: 'variant' },
      ],
      definition:
        'A graph data model in which data are nodes and directed edges, and each node or edge can carry labels and a set of named properties with values.',
      scopeNote:
        'Covers the data model. A graph database, the kind of system that stores it, is AS.DT; a knowledge graph, a graph built to convey shared knowledge, is MS.VO. The RDF data model is the other major graph data model.',
      explanation:
        'A property graph puts relationships first. ISO/IEC 39075 (GQL) describes property graphs as organising data as nodes, or vertices, and edges, or relationships, where each node or edge can have labels and properties; it names this model and the RDF model as the two major graph data models in use. Angles and colleagues define a property graph formally: a set of nodes, a set of edges disjoint from them, a function giving each edge its source and target node, a label for each node and edge, and a partial function giving values to properties of nodes and edges. They present it as an extension of an edge-labelled graph that lets new kinds of information be attached to nodes or edges. Queries select data mainly by matching path patterns rather than by joining tables.',
      use: 'Use it when the questions are about connections: paths, neighbours, and networks, as in fraud rings, supply chains, or access rights. Model the things as nodes, their connections as edges with a direction and a label, and put facts about a connection on its edge.',
      example:
        'A payments graph has Person and Account nodes and OWNS and PAID edges. Each PAID edge carries an amount and a date, so a query can find chains of payments of more than a set amount within a week.',
      watchOut:
        'Fact: ISO/IEC 39075 notes that SQL/PGQ (ISO/IEC 9075-16) gives the same graph pattern syntax over a relational database, so a property graph view does not require a graph database. Fact: Angles and colleagues define a single-valued variant and note that a multi-valued variant, with sets of labels and values, is also used, and that engines set their own policies. Inference: where data must be merged across organisations under shared identifiers, the RDF model’s global IRIs may fit better.',
      authority: 'standard',
      history: 'published on maintainer ruling F-516 (2026-12-12); open: source unread: ISO/IEC 39075 clause 3, or Angles and colleagues 2017 (ACM Computing Surveys)',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'information-analyst', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'store'],
      reviewed: '2026-11-25',
      sources: [
        ['iso-iec-39075-2024', 'Property graphs as nodes and edges with labels and properties; RDF and property graph as the two major graph data models; SQL/PGQ', 'Introduction'],
        ['angles-2017', 'Formal definition of a property graph as an extension of an edge-labelled graph; single- and multi-valued variants', '§2, Definitions 2.1 and 2.3', 'defines'],
      ],
    },
    {
      id: 'rdf-data-model',
      title: 'RDF data model',
      type: 'concept',
      aliases: [
        { term: 'RDF', type: 'abbreviation' },
        { term: 'Resource Description Framework', type: 'synonym' },
      ],
      definition:
        'A graph data model in which data are a set of triples, each linking a subject to an object through a predicate, whose parts are IRIs, literals, or blank nodes.',
      scopeNote:
        'Covers the abstract data model of the W3C standard. Linked data, a practice for publishing data with it, is MS.MF; an ontology or vocabulary built on it is MS.VO.',
      explanation:
        'RDF describes everything as statements of three parts. The W3C RDF 1.1 Concepts Recommendation defines the core structure as a set of triples, each with a subject, a predicate, and an object; a set of triples is an RDF graph, drawn as nodes joined by directed arcs. The subject is an IRI or a blank node, the predicate is an IRI, and the object is an IRI, a literal, or a blank node. IRIs and literals denote resources, the things described, and literals have datatypes that define their range of values, such as strings, numbers, and dates. Angles and colleagues treat an RDF graph as a special type of edge-labelled graph.',
      use: 'Use it when data must be shared and merged across systems or organisations under agreed identifiers, as in open government data, library catalogues, or life sciences. Mint stable IRIs for the things you describe, reuse existing vocabularies for predicates, and keep literals typed.',
      example:
        'A museum publishes the triple (painting 42, creator, artist 7) and (artist 7, name, "Rembrandt"). A partner that uses the same IRI for artist 7 can merge its own triples about the artist without a mapping step.',
      watchOut:
        'Fact: the W3C defines RDF as an abstract syntax; Turtle and JSON-LD are serialisations of it, not separate models. Fact: Angles and colleagues note that adding information about edges, such as where a fact came from, is cumbersome in an edge-labelled graph, which is why property graphs add properties to edges. Inference: data are only as reusable as their identifiers are stable.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'information-analyst', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
        { role: 'information-records-manager', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'store'],
      reviewed: '2026-11-25',
      sources: [
        ['w3c-rdf11-2014', 'Triples of subject, predicate, and object; RDF graph; IRIs, literals, and blank nodes; serialisation syntaxes', '§1; §1.1; §1.2; §3; §3.1; §3.3; §5', 'defines'],
        ['angles-2017', 'RDF graphs as a special type of edge-labelled graph; limits of edge-labelled graphs for edge information', '§2', 'after:w3c-rdf11-2014'],
        ['iso-iec-39075-2024', 'RDF and the property graph model as the two major graph data models', 'Introduction'],
      ],
    },
    {
      id: 'document-model',
      title: 'document model',
      type: 'concept',
      aliases: [{ term: 'document data model', type: 'synonym' }],
      definition:
        'A non-relational data model in which each record is a self-contained document of named fields, whose values may nest, stored under a key and searchable by its contents as well as by that key.',
      scopeNote:
        'Covers the data model. A document database, the kind of system that implements it, is AS.DT. A document in the content sense, such as a report or contract managed as an item (MS.CM), is a different concept. A pure key-value model, in which the value is opaque, is a separate entry.',
      explanation:
        'A document model keeps everything about one thing together in one record. NIST SP 1500-1r2 describes the document store as a variant of the key-value structure, in which the document in the value field can be indexed and searched, not just the key. Cattell defines a document as a record whose values can be scalars, lists, or nested documents, and whose attribute names are defined for each document at run time rather than in a global schema; document stores index documents and offer a simple query mechanism. Document formats such as JSON are semi-structured data in NIST’s terms.',
      use: 'Choose it when each record is read and written as a whole, its shape varies between records, and relationships between records are few. Design documents around the questions the application asks, embed data read together, and reference data shared by many documents.',
      example:
        'A product catalogue stores each product as one document with its name, price, a list of sizes, and a nested list of reviews. A product page needs one read; finding all reviews by one customer needs an index on a nested field.',
      watchOut:
        'Fact: Cattell notes that the document stores he surveyed were schema-less apart from collections and indexes, and did not provide ACID transactions. Inference: data repeated across documents must be kept in step by the application, which is the cost of avoiding joins. Inference: “schema-less” means the schema is implicit in the code that reads the data, not absent.',
      authority: 'established',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'store'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-sp-1500-1r2-2019', 'Document store as a key-value variant whose value can be indexed and searched; JSON and XML as semi-structured', '§4.2.2; §3.2.5'],
        ['cattell-2010', 'Document as nested values with per-document attribute names; document stores', '§1.3; §1.4; §3', 'defines'],
        ['gessert-2017', 'A document store is a key-value store that restricts values to semi-structured formats such as JSON, so parts of a document can be fetched and queried, including by full-text search', '§2.1.2 Document stores', 'defines'],
      ],
    },
    {
      id: 'key-value-model',
      title: 'key-value model',
      type: 'concept',
      aliases: [{ term: 'key-value data model', type: 'synonym' }],
      definition:
        'A non-relational data model in which each record is a value stored under a unique key and is read or written only through that key, with the value opaque to the store.',
      scopeNote:
        'Covers the data model. A key-value store, the kind of system that implements it, is AS.DT. A pure key-value model treats every value as opaque; the document model, whose values can also be searched, is a separate entry.',
      explanation:
        'The key-value model is the simplest way to store data: give a key, get a value. NIST SP 1500-1r2 describes a record consisting of a key and a string of data together in the value; the data is retrieved through the key, and the database software handles access to the value. Cattell describes key-value stores as holding values and an index to find them, based on a programmer-defined key, with insert, delete, and lookup operations. DeCandia and colleagues give the query model of one such store: simple reads and writes of a data item identified by a key, values stored as opaque blobs, no operations that span several items, and no relational schema. Cattell notes that these systems scale by distributing keys over nodes.',
      use: 'Use it for data always fetched by one identifier: sessions, shopping baskets, user preferences, caches, feature lookups. Design the key so it carries everything needed to find the value, and keep values small. Anything that must be found by another attribute needs a second structure.',
      example:
        'A web shop stores each shopping basket under the key basket:<session id>. Adding an item reads the basket, changes it, and writes it back; the store never looks inside.',
      watchOut:
        'Fact: Cattell notes that the key-value stores he surveyed offered no secondary indexes. Fact: DeCandia and colleagues chose this model because many services needed only primary-key access, and a relational database there would limit scale and availability. Inference: once questions need ranges or filters on values, the model pushes that work into the application. Fact: sources disagree on how this model relates to documents (S2). NIST SP 1500-1 (§4.2.2) and Gessert (§2.1.2) treat the document store as a variant or kind of key-value store; this entry follows DeCandia and Gessert §2.1.1, where the value is opaque, which excludes searchable documents.',
      authority: 'established',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'store'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-sp-1500-1r2-2019', 'Key-value structure: a record of a key and a value, retrieved through the key', '§4.2.2'],
        ['cattell-2010', 'Key-value stores hold values and an index on a programmer-defined key; no secondary indexes', '§1.3; §1.4; §2', 'defines'],
        ['decandia-2007', 'Query model: reads and writes of an item identified by a key; values as blobs; no relational schema', '§1; §2.1; §4.1'],
        ['gessert-2017', 'A key-value store consists of a set of key-value pairs with unique keys; it supports only get and put, and the value is transparent to the database', '§2.1.1 Key-value stores', 'defines'],
      ],
    },
    {
      id: 'wide-column-model',
      title: 'wide-column model',
      type: 'concept',
      aliases: [{ term: 'column-family model', type: 'synonym' }],
      definition:
        'A non-relational data model in which rows are identified by a key and hold a variable set of columns grouped into predefined column families, so rows of one table can have different columns.',
      scopeNote:
        'Covers the data model. A wide-column store, the kind of system that implements it, is AS.DT. Column-oriented storage, which lays data out on disk by column (AS.SE), is a different concept.',
      explanation:
        'The wide-column model sits between a relational table and a document. Chang and colleagues describe their system’s data as a sparse, distributed, persistent, multidimensional sorted map, indexed by a row key, a column key, and a timestamp, where each value is an uninterpreted array of bytes. Column keys are grouped into column families, which must be created before use and should be few, while a table may have an unbounded number of columns. Cattell calls this an extensible record: families of attributes are defined in a schema, but new attributes can be added within a family for each record; he notes that some papers call these stores wide-column stores. Rows are kept in key order, so related rows can be read together.',
      use: 'Use it for very large, sparse data written at high rates and read by key or key range, such as event histories, sensor readings, or messaging. Design the row key around the main read pattern, and group columns read together into one family.',
      example:
        'A web archive uses the reversed URL as the row key, a contents family holding each fetched page under its fetch time, and an anchor family with one column per site linking to the page.',
      watchOut:
        'Fact: Cattell notes that the stores he surveyed generally supported only scalar values, unlike document stores. Inference: the name invites confusion with column-oriented storage; a wide-column store groups data by row key, and its families are not the same as storing each column separately for analytics. Fact: Chang and colleagues make every read or write under a single row key atomic.',
      authority: 'established',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'database-administrator', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'store'],
      reviewed: '2026-11-25',
      sources: [
        ['chang-2006', 'Sparse, distributed, persistent multidimensional sorted map indexed by row key, column key, and timestamp; column families; row atomicity', '§2', 'defines'],
        ['cattell-2010', 'Extensible records with schema-defined attribute families; extensible record stores, also called wide column stores', '§1.3; §1.4; §4', 'defines'],
      ],
    },

    // DM.SE Structure, encoding, and evolution
    {
      id: 'structured-data',
      title: 'structured data',
      type: 'concept',
      aliases: [],
      definition:
        'Data that have a predefined data model or are organised in a predefined way, so that both the type of each value and the path to it are known in advance.',
      explanation:
        'Structured data fit a structure agreed before they arrive. NIST SP 1500-1r2 defines structured data as data that have a predefined data model or are organised in a predefined way, and places them on a scale by what is known in advance: for structured data both the datatyping and the navigation (the path to a value) are known, for semi-structured data one of them, for unstructured data neither. Records in a relational table are the usual case: each row has the same fields, each field has a type, and a value is found by table, key, and column. Most enterprise analytics has historically worked on structured data.',
      use: 'Recognise structured data as the cheapest to validate, query, and combine, because the schema can be checked on arrival. When data arrive with variable shape, decide whether to impose a structure on load or to keep them as they are and apply one when reading.',
      example:
        'A bank’s account table has an account number, an opening date, a currency code, and a balance in every row, each of a declared type. A query for accounts opened in 2024 needs no inspection of individual records.',
      watchOut:
        'Fact: NIST frames structure as knowledge held in advance of the datatype and the navigation path, not as a property of the storage system. Inference: JSON and XML are often called structured, but in NIST’s terms they are semi-structured unless both their types and paths are fixed in advance. Inference: structured does not mean correct; validity and accuracy still need checking.',
      authority: 'standard',
      roles: [],
      foundation: true,
      lifecycle: ['acquire', 'store'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-sp-1500-1r2-2019', 'Structured data defined; datatyping and navigation known in advance; records in a relational model; focus of enterprise analytics', '§2; §3.2.5; §3.3.1', 'defines'],
      ],
    },
    {
      id: 'semi-structured-data',
      title: 'semi-structured data',
      type: 'concept',
      aliases: [
        { term: 'semistructured data', type: 'variant' },
        { term: 'self-describing data', type: 'synonym' },
      ],
      definition:
        'Data with an overall structure but individual elements that are not fixed in advance, so that either the type of values or the path to them is known beforehand but not both, with structural information carried in the data.',
      explanation:
        'Semi-structured data bring part of their structure with them. NIST SP 1500-1r2 describes them as data sets in formats such as XML or JSON that have an overarching structure but individual elements that are unstructured, and places them between structured and unstructured data: either the datatyping or the navigation is known in advance, but not both. Buneman’s account comes from the schema side: in semi-structured data, the information normally held in a schema is contained in the data, which is why they are called self-describing; in some forms there is no separate schema, in others it exists but only loosely constrains the data. Field names travel with each record, so records of one kind can differ in shape.',
      use: 'Expect it from web APIs, event streams, logs, and configuration. Decide which fields you rely on, check them on arrival or when reading, and keep the raw record so fields added later can still be used. Flatten into tables only the parts that analysis needs.',
      example:
        'An order event arrives as JSON with an order number, a customer object, and a list of items. Some events carry a gift message and some do not, and a new field for delivery slot appears one month without notice.',
      watchOut:
        'Fact: Buneman notes that semi-structured data were also called unstructured data, which NIST now uses for data with no predefined structure; read older texts with care. Fact: Buneman notes that even structured data can usefully be viewed as semi-structured, for browsing. Inference: self-describing data still need an agreed meaning for each field; the names alone do not supply it. Inference: the label self-describing data is also used for structured formats that embed their schema in a header, which are not semi-structured.',
      authority: 'standard',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'store'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-sp-1500-1r2-2019', 'Semi-structured data in XML or JSON with an overarching structure; either datatyping or navigation known', '§3.2.5; §3.3.1', 'defines'],
        ['buneman-1997', 'Schema information contained within the data (self-describing); loose or absent schema; also called unstructured', 'Abstract; §1', 'defines'],
        ['abiteboul-1997', 'Semi-structured data is data that is neither raw nor strictly typed; its structure is irregular and implicit, and heterogeneous elements may be incomplete or differ in structure', '§1 Introduction; §2.2 Main aspects', 'defines'],
      ],
    },
    {
      id: 'unstructured-data',
      title: 'unstructured data',
      type: 'concept',
      aliases: [],
      definition:
        'Data that lack a predefined data model or a predefined organisation, so that neither the type of their elements nor the path to them is known in advance, as in free text, images, or video.',
      scopeNote:
        'Covers the degree of structure. Managing such data as content items, with capture, description, and retention, is MS.CM.',
      explanation:
        'Unstructured data have no structure agreed in advance that a program can rely on. NIST SP 1500-1r2 defines them as data that do not have a predefined data model or are not organised in a predefined way, with text, image, and video as examples, and places them at the end of its scale where neither datatyping nor navigation is known. They have grown in volume with web pages and video. NIST notes that relational databases can hold them as text or binary objects, but their ability to analyse, index, and process them directly has been limited.',
      use: 'Plan for extra steps before analysis: extract text, detect entities, generate descriptions, or compute embeddings, and record how each derived field was produced. Store the original alongside what was extracted, since extraction methods improve.',
      example:
        'A claims team receives photos of damaged cars and free-text descriptions. Before the claims can be counted by damage type, the text must be classified and the photos labelled.',
      watchOut:
        'Fact: Buneman used unstructured data as another name for semi-structured data, so the term has meant different things. Inference: most so-called unstructured data have some structure, such as a file’s metadata or a document’s headings; the term means the structure is not predefined, not that there is none. Inference: structured data extracted from unstructured sources carry the error rate of the extraction.',
      authority: 'standard',
      roles: [
        { role: 'information-records-manager', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-scientist', level: 'core' },
        { role: 'ml-engineer', level: 'core' },
        { role: 'data-architect', level: 'adjacent' },
        { role: 'data-governance-lead', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'store'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-sp-1500-1r2-2019', 'Unstructured data defined; neither datatyping nor navigation known; text, image, and video; limits of relational support', '§2; §3.2.5; §3.3.1', 'defines'],
        ['buneman-1997', 'Semistructured data also called unstructured data', '§1'],
      ],
    },
    {
      id: 'schema',
      title: 'schema',
      type: 'concept',
      aliases: [],
      definition:
        'A definition of the structure of a body of data, such as its record types, fields, data types, and constraints, kept apart from the data values it describes.',
      scopeNote:
        'Covers the structure of a data set or database. A metadata schema, a set of elements for describing resources, is MS.MF. A data model of a subject (DM.CL) may be turned into one or more schemas. A star schema (DM.AM) is one kind. A designed model for one database technology, from which a schema is often generated, is a physical data model.',
      explanation:
        'A schema says what shape data must have. FIPS PUB 184 defines a schema as a definition of data structure, and names the three schemas of the ANSI/SPARC architecture: one that represents structure independent of storage and presentation, external schemas that give users’ views, and an internal schema that describes physical storage. Abiteboul, Hull, and Vianu separate the database schema, which specifies the structure of the database, from the database instance, its actual content, as with type and value in programming. In a relational database the schema names the relations, their attributes and domains, and the integrity constraints. Formats for exchanging data, such as Avro, carry schemas too.',
      use: 'Write the schema down and version it, whether it lives in a database, a file format, or a message contract. Treat a change to it as a change to every consumer. Decide when it is enforced: when data are written, or when they are read.',
      example:
        'A school’s database schema declares a pupil table with a pupil number as key, a date of birth of type date, and a class that must exist in the class table. Inserting a pupil with a birth date of 31 February fails.',
      watchOut:
        'Fact: FIPS PUB 184 distinguishes the schema from the database, which it defines as a collection of interrelated data organised according to a schema. Inference: data with no declared schema still have one, implicit in the code that reads them; leaving it undeclared moves the checking to every reader. The word is a homonym: in metadata work it names a set of descriptive elements, so qualify it where both meet. Fact: FIPS 184 (IDEF1X) was withdrawn as a US federal standard in 2008 and is cited here for its definitions.',
      authority: 'standard',
      roles: [],
      foundation: true,
      lifecycle: ['plan', 'store'],
      reviewed: '2026-11-25',
      sources: [
        ['fips-184-1993', 'Schema as a definition of data structure; conceptual, external, and internal schemas; database organised according to a schema', '§2.59', 'defines'],
        ['abiteboul-hull-vianu-1995', 'Database schema versus database instance', '§3.1', 'defines'],
      ],
    },
    {
      id: 'schema-on-read',
      title: 'schema-on-read',
      type: 'concept',
      aliases: [],
      definition:
        'An approach to imposing structure in which data are stored as they arrive and a schema is applied through preparation steps, such as transformation, cleaning, and integration, at the time the data are read.',
      scopeNote:
        'Covers when structure is imposed. The opposite approach, enforcing a schema when data are written, is schema-on-write. The data lake, an architecture that relies on it, is AS.AA.',
      explanation:
        'Schema-on-read moves the work of structuring data from loading to use. NIST SP 1500-1r2 defines it as the application of a data schema through preparation steps such as transformations, cleaning, and integration at the time the data are read from the database. NIST contrasts it with a data warehouse, where data are stored after preparation: in a big data volume system, data are stored immediately in original form, and preparation occurs on read. Each use then applies the structure it needs.',
      use: 'Use it for data whose uses are not yet known, or whose shape changes often, such as logs and event streams kept for later analysis. Keep the raw data, record where each read-time schema is defined, and promote a structure to a declared schema once several users depend on it.',
      example:
        'A company lands application logs as raw JSON files. The security team reads them with one set of fields and types, and the product team with another, without either changing the stored files.',
      watchOut:
        'Fact: NIST places cleaning and integration at read time in this approach, so each reader repeats them. Inference: errors in incoming data surface late, at analysis, rather than at loading, and different readers can interpret the same field differently. Opinion: “schemaless” is a misleading name for it; the schema exists, but in every reader’s code.',
      authority: 'standard',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-scientist', level: 'adjacent' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['transform', 'use'],
      reviewed: '2026-11-25',
      sources: [
        ['nist-sp-1500-1r2-2019', 'Schema on read defined; data stored in original form and prepared on read, unlike a warehouse', '§2; §5.3.1', 'defines'],
      ],
    },
    {
      id: 'serialization',
      title: 'serialization',
      type: 'technique',
      aliases: [{ term: 'marshalling', type: 'synonym' }, { term: 'serialisation', type: 'variant' }],
      definition:
        'The translation of data from their in-memory representation into a self-contained sequence of bytes in a defined format, so that they can be stored or sent and decoded again by another reader.',
      scopeNote:
        'Covers encoding data structures into bytes and the reverse, deserialization. How text characters map to bytes is character encoding (DM.SE). The transaction property called serializability is unrelated.',
      explanation:
        'Programs hold data in memory as objects, structs, lists, hash tables, and trees, laid out for fast access by the processor and full of pointers that mean nothing outside the running process. Kleppmann describes the translation from that in-memory form to a byte sequence as encoding, also known as serialization or marshalling, and the reverse as decoding or deserialization. Reis and Housley define serialization as flattening and packing data into a standard format that a reader will be able to decode, and note that serialization formats provide a standard of data exchange, from row-based text formats such as CSV, JSON, and XML to columnar files. Kleppmann describes schema-based binary formats, such as Thrift, Protocol Buffers, and Avro, which are more compact and support schema evolution. A serialization algorithm handles types, imposes rules on structure, and lets data pass between programming languages and machines. The format chosen at a boundary decides who can read the data, how compact and fast they are, and which schema changes old and new readers can tolerate.',
      use: 'Choose a format for each boundary on purpose. Use a standard, language-neutral format wherever data cross a team, language, or storage boundary; a columnar file format for analytical files; and a schema-based binary format with a stated compatibility rule for high-volume messages. Avoid formats built into one programming language for anything stored or shared.',
      example:
        'An order service writes each order event as an Avro record whose schema is registered. A Python consumer decodes the same bytes without the Java classes that produced them, and a nightly job rewrites the day’s events as Parquet files for analysis.',
      watchOut:
        'Fact: Kleppmann notes that the word serialization is also used for transaction isolation with a completely different meaning, and uses encoding in his book to avoid the clash. Fact: he warns that encodings built into a programming language tie the data to that language, and that decoding which can instantiate arbitrary classes is a frequent source of security problems. Fact: Reis and Housley note that serialization decisions affect query performance across a network, CPU overhead, and latency. Inference: a format picked for one program’s convenience often outlives the program as a storage format, so the choice is an architectural one. Opinion: record which format and which compatibility rule each interface uses.',
      authority: 'established',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'ml-engineer', level: 'adjacent' },
        { role: 'database-administrator', level: 'adjacent' },
      ],
      lifecycle: ['store', 'acquire'],
      reviewed: '2026-12-12',
      sources: [
        ['reis-housley-2022', 'Serialization as flattening and packing data into a standard format that a reader will be able to decode; formats as a standard of data exchange; effect on network query performance, CPU overhead, and latency', 'ch. 6, Raw Ingredients of Data Storage > Serialization, pp. 195-196', 'defines'],
        ['kleppmann-2017', 'Translation from the in-memory representation to a byte sequence called encoding, also known as serialization or marshalling, and the reverse decoding; the clash with transaction serializability; risks of language-specific formats', 'ch. 4, Formats for Encoding Data, pp. 112-113; Thrift and Protocol Buffers and Avro, pp. 117-127', 'defines'],
      ],
    },
    {
      id: 'schema-evolution',
      title: 'schema evolution',
      type: 'technique',
      aliases: [],
      definition:
        'The modification of the structure defined for a database or data set while the data already stored are kept and remain usable under the new structure.',
      scopeNote:
        'Covers planned change to a structure. Detecting unannounced changes in incoming data (schema drift) is DQ.VM; executing and deploying a change as part of delivery (schema migration) is IP.DO. When structure is imposed, on write or on read, is schema-on-write and schema-on-read.',
      explanation:
        'Schemas change as needs change, and the data already held must survive. The consensus glossary of temporal database concepts says a database system supports schema evolution if it permits modification of the database schema without the loss of extant data; no support for previous schemas is required. Keeping and querying earlier versions is the stricter concept of schema versioning, which allows all data to be queried, retrospectively and prospectively, through user-definable version interfaces; versioning implies evolution, but not the reverse. Curino, Moon, and Zaniolo describe what each change involves: predicting and evaluating its effects, rewriting queries and applications to work on the new schema, and migrating the data. They express changes as schema modification operators, such as merging two tables, so that each step can be checked and old queries translated.',
      use: 'Plan each change as a small, reversible step: add before you remove, give new fields defaults, and keep old readers working until they have moved. Record every version of the schema. Where data are exchanged between systems, agree which changes count as compatible before making them.',
      example:
        'A customer table gains a preferred-name column with an empty default; applications start writing it; a month later the old nickname column is dropped once no query uses it.',
      watchOut:
        'Fact: Curino, Moon, and Zaniolo report that Wikipedia’s database went through more than 170 schema versions in four and a half years, and call schema evolution error-prone and time-consuming. Fact: the glossary notes some confusion over the term’s exact definition. Inference: a change that is safe for the database can still break a downstream reader that was not told. The only defining source read is the glossary, so the authority is emerging.',
      authority: 'established',
      history: 'published on maintainer ruling F-516 (2026-12-12); open: source unread: Hartung, Terwilliger and Rahm 2011, or another definer independent of Roddick',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-product-manager', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'store'],
      reviewed: '2026-11-25',
      sources: [
        ['jensen-1998', 'Schema evolution and schema versioning defined and distinguished', '§3.23', 'after:roddick-1995'],
        ['curino-2008', 'What schema evolution involves; schema modification operators; Wikipedia’s schema history', 'Abstract; §1; §3'],
        ['roddick-1995', 'Schema evolution is accommodated when a database system facilitates modification of the database schema without loss of existing data; distinguished from schema versioning', '§2.1', 'defines'],
      ],
    },
    // DM.AM Analytical modeling
    {
      id: 'grain',
      title: 'grain',
      type: 'concept',
      aliases: [{ term: 'fact table grain', type: 'synonym' }],
      definition:
        'A statement of exactly what one row of a fact table represents, and so of the finest level of detail at which its measurements are recorded.',
      scopeNote:
        'Covers the declared meaning of a fact row. Granularity in general, the level of detail of any data set, is wider.',
      explanation:
        'The Kimball Group calls declaring the grain the pivotal step in a dimensional design: the grain establishes exactly what a single fact table row represents, and it must be declared before dimensions or facts are chosen, because every candidate must be consistent with it. DAMA-DMBOK2 defines grain as the meaning or description of a single row of data in a fact table, the most detail any row will have. Atomic grain is the lowest level at which a business process captures data; coarser grains are summaries. Each grain needs its own fact table.',
      use: 'Write the grain as one sentence before designing a fact table, in business terms: “one row per order line”, “one row per account per day”. Then test every proposed dimension and measure against it, and reject any that would take more than one value per row.',
      example:
        'A retailer declares the grain of its sales fact table as one row per product per receipt. Store, date, product, and promotion fit that grain; a monthly sales target does not, so it goes into a separate fact table at the grain of store per month.',
      watchOut:
        'Fact: the Kimball Group warns that different grains must not be mixed in the same fact table. Fact: it recommends starting from atomic-grained data, because summaries presuppose the business’s common questions. Inference: an undeclared grain shows up later as double counting when facts are summed across rows of different detail.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-12-10',
      sources: [
        ['kimball-group-techniques', 'The grain establishes exactly what a single fact table row represents; declare it first; atomic grain; do not mix grains', 'Grain', 'defines'],
        ['dama-dmbok2-2017', 'Grain as the meaning or description of a single row of data in a fact table, the most detail any row will have', 'ch. 5, §1.3.4.2.4 Grain, p. 139', 'defines'],
      ],
    },
    {
      id: 'conformed-dimension',
      title: 'conformed dimension',
      type: 'design',
      aliases: [],
      definition:
        'A dimension table that is defined once and shared, with the same column names and domain contents, by several fact tables, so that their measures can be combined and compared.',
      scopeNote:
        'Covers a dimension shared across fact tables in analytical models. The agreed operational version of a core business entity is master data (MS.MR), which often feeds a conformed dimension.',
      explanation:
        'The Kimball Group says dimension tables conform when attributes in separate dimension tables have the same column names and domain contents. Results from separate fact tables can then be aligned on the same rows of a drill-across report by grouping on a conformed attribute, which it calls the essence of integration in an enterprise data warehouse. TDWI’s Data 101 article defines a conformed dimension as a dimension built once and shared, identically, across multiple parts of the warehouse. Conformed dimensions are agreed with the business’s data governance representatives and reused, which gives consistent analysis and avoids rebuilding the same dimension.',
      use: 'Use conformed dimensions for every subject, such as date, customer, or product, that more than one business process is analyzed by. Agree their attributes and values once with the owners of those processes, and make every new fact table reference the shared dimension instead of building its own copy.',
      example:
        'Sales and support both reference one customer dimension with the same customer key, segment, and region values. An analyst can then compare revenue and ticket counts by segment in one report, because both fact tables group by identical rows.',
      watchOut:
        'Fact: TDWI notes that when each team builds its own customer table with different definitions, joined results do not reconcile. Fact: the Kimball Group ties conformed dimensions to agreement with data governance representatives. Inference: conformance is an organizational agreement as much as a table design; without an owner, shared dimensions drift apart. Fact: both defining sources are practitioner works.',
      authority: 'emerging',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-12-10',
      sources: [
        ['kimball-group-techniques', 'Dimension tables conform when attributes have the same column names and domain contents; drill-across; integration', 'Conformed Dimensions', 'defines'],
        ['tdwi-2026-conformed', 'A conformed dimension is a dimension built once and shared, identically, across multiple parts of the warehouse', 'opening definition', 'defines'],
      ],
    },
    {
      id: 'dimension-hierarchy',
      title: 'dimension hierarchy',
      type: 'concept',
      aliases: [{ term: 'OLAP hierarchy', type: 'synonym' }],
      definition:
        'An ordered set of levels within a dimension, such as day, month, and year, in which members of each level are grouped into members of the next coarser level, so that data can be selected and aggregated at each level of detail.',
      scopeNote:
        'Covers the levels of a dimension used for aggregation. The OLAP operations that move along it are AB.RB; whether totals can be reused across its levels is AB.MS.',
      explanation:
        'Pedersen and Jensen describe dimensions as used for selecting and aggregating data at the desired level of detail, organized into a containment-like hierarchy of levels, each a level of detail some analysis needs; a dimension may have several hierarchies, such as fiscal and calendar years over shared days. Malinowski and Zimányi define a hierarchy as a set of binary relationships between dimension levels: the first level of a path is the leaf, the last the root, and the cardinality says how many members of one level relate to a member of the next. They classify hierarchy types, including non-strict hierarchies with a many-to-many cardinality between parent and child levels.',
      use: 'List the hierarchies of each dimension when designing it, and store each level as an attribute (or a snowflaked table). Check that every member of a level rolls up to exactly one parent; where it does not, record the hierarchy type and decide how totals are allocated.',
      example:
        'A product dimension has the hierarchy product, brand, category. A sales total by category is computed by grouping products into brands and brands into categories.',
      watchOut:
        'Fact: Malinowski and Zimányi note that hierarchies are usually presented as a flat table or as a normalized snowflake structure. Fact: Pedersen and Jensen allow several hierarchies on one dimension, sharing their lowest levels. Inference: a member that belongs to two parents, such as a product in two categories, double counts in totals unless the hierarchy type is handled.',
      authority: 'established',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'data-analyst', level: 'adjacent' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-12-10',
      sources: [
        ['pedersen-jensen-2001', 'A dimension organized into a containment-like hierarchy of levels, each a level of detail; multiple hierarchies', 'Dimensions', 'defines'],
        ['malinowski-zimanyi-2004', 'A hierarchy as a set of binary relationships between dimension levels; leaf, root, cardinality; hierarchy types', '§2 Hierarchies and Their Categorization; §2.2', 'defines'],
      ],
    },
    // DM.CL Conceptual models
    {
      id: 'logical-data-model',
      title: 'logical data model',
      type: 'design',
      aliases: [{ term: 'LDM', type: 'abbreviation' }],
      definition:
        'A data model that translates a conceptual model into structures, such as entities, attributes, keys, and relationships, that database management software can implement, but that is not tied to any particular database product.',
      scopeNote:
        'Covers the middle of the three common model levels: after the level that is independent of any implementation, and before the level built for one database product.',
      explanation:
        'Data models are commonly drawn at three levels. The GIS&T Body of Knowledge, after Simsion and Witt, defines the logical data model as a translation of the conceptual data model into structures implementable by database management software, but not dependent on a particular database software. Its details include primary and foreign keys, and it is the starting point for the physical data model.',
      use: 'Build a logical model once the conceptual model is agreed and the family of database (relational, document, graph) is chosen. Resolve many-to-many relationships, assign keys, and normalize, then hand the model to the physical design for one product.',
      example:
        'A library’s conceptual model has members, books, and loans. The logical model gives each entity a key, adds a loan date and due date to loans, and splits book into title and copy, without choosing a database product or column types.',
      watchOut:
        'Fact: the GIS&T Body of Knowledge takes its definition from Simsion and Witt (2005), which was not read here. Inference: “logical” is used loosely; some teams call any detailed diagram logical even when it already depends on one product’s features. Opinion: keep the logical model even after the physical design exists, since it records decisions independent of any product.',
      authority: 'standard',
      history: 'published on maintainer ruling F-516 (2026-12-12); open: source unread: ieee-sevocab (data model, Note); the SEVOCAB site returned 504 on 2026-12-10',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'information-analyst', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-12-10',
      sources: [
        ['nyerges-2017-logical', 'Logical data model as a translation of the conceptual model into structures implementable by DBMS software, not dependent on a particular product', '§1 Definitions', 'after:simsion-witt-2005'],
      ],
    },
    {
      id: 'generalization-data-modeling',
      title: 'generalization (data modeling)',
      type: 'concept',
      aliases: [
        { term: 'generalisation (data modelling)', type: 'synonym' },
        { term: 'categorization relationship', type: 'synonym' },
      ],
      definition:
        'A relationship between a more general entity and a more specific one in which every instance of the specific entity is also an instance of the general entity and has its characteristics.',
      scopeNote:
        'Covers subtype and supertype links between entities in a data model. Generalization in machine learning, a model’s performance on unseen data, is ML.EV; a hierarchy of terms in a vocabulary is a taxonomy (MS.VO).',
      explanation:
        'Generalization lets a model say that some things of one kind are also things of a more specific kind, with extra characteristics or relationships of their own. FIPS PUB 184 (IDEF1X) calls it a categorization relationship: instances of both entities represent the same real or abstract thing, the generic entity represents the complete set, and each category entity a sub-type; every instance of a category entity is at the same time an instance of the generic entity. The UML 2.5.1 specification defines a generalization as a taxonomic relationship between a more general and a more specific classifier: each instance of the specific classifier is also an instance of the general one and inherits its features.',
      use: 'Use it when some instances of an entity have attributes or relationships that others lack. Put the shared attributes on the general entity, the specific ones on each subtype, and state whether the subtypes are complete and whether an instance can belong to more than one.',
      example:
        'Party is the general entity, with person and organization as subtypes. Both have an address; only a person has a date of birth, and only an organization has a registration number.',
      watchOut:
        'Fact: IDEF1X and UML name it differently (categorization relationship, generalization) and are written for different notations. Fact: FIPS 184 (IDEF1X) was withdrawn as a US federal standard on 2 September 2008. Inference: a relational database has no direct construct for it, so subtypes must be mapped to one table, one table per subtype, or a mix, each with costs.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'information-analyst', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-12-10',
      sources: [
        ['fips-184-1993', 'Categorization relationship: instances of both entities represent the same thing; generic and category entities', '§2.48 Relationship, Categorization (Category)', 'defines'],
        ['omg-uml-2-5-1-2017', 'Generalization as a taxonomic relationship between a more general and a more specific classifier; inheritance of features', '§9.9.7.1 Generalization [Class], Description', 'defines'],
        ['fips-withdrawal-2008', 'FIPS 184 among the FIPS withdrawn, effective 2 September 2008', 'Summary; list of withdrawn FIPS'],
      ],
    },
    {
      id: 'physical-data-model',
      title: 'physical data model',
      type: 'design',
      aliases: [{ term: 'PDM', type: 'abbreviation' }],
      definition:
        'A data model that adapts a logical model to the storage structures, access mechanisms, and capabilities of a particular database technology.',
      scopeNote:
        'Covers the model built for one technology. The schema is the definition the database itself holds, often generated from this model; on-disk layouts such as indexes and storage formats are AS.SE.',
      explanation:
        'The physical data model is the last of the three common model levels. The GIS&T Body of Knowledge, after Simsion and Witt, defines it as a translation of the logical model into physical storage structures and access mechanisms that achieve performance within particular database management software. DAMA-DMBOK2 says it represents a detailed technical solution, often starting from the logical model and adapted to a set of hardware, software, and network tools, and is built for a particular technology. It adds column types, indexes, partitions, and any deliberate denormalization.',
      use: 'Derive it from the logical model once the database product is chosen. Record each departure from the logical model, such as a denormalized column or a merged table, with the performance reason, and generate the schema from it.',
      example:
        'The logical model of a library has separate member and school entities. The physical model for its relational database stores the school name on the member table as well, because almost every query reads both, and adds an index on the loan due date.',
      watchOut:
        'Fact: DMBOK2 gives an example in which an entity is denormalized into another to suit a particular technology. Fact: the GIS&T definition is taken from Simsion and Witt (2005), not read here. Inference: a physical model that is edited directly, with the logical model left behind, loses the record of why each structure exists.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-12-10',
      sources: [
        ['nyerges-2017-physical', 'Physical data model as a translation of the logical model into storage structures and access mechanisms within particular DBMS software', '§1 Definitions', 'after:simsion-witt-2005'],
        ['dama-dmbok2-2017', 'Physical data model as a detailed technical solution adapted to a set of tools and built for a particular technology; denormalization example', 'ch. 5, §1.3.5.3 Physical, p. 148', 'defines'],
      ],
    },
    {
      id: 'associative-entity',
      title: 'associative entity',
      type: 'concept',
      aliases: [{ term: 'intersection entity', type: 'synonym' }],
      definition:
        'An entity introduced to resolve a many-to-many relationship, which takes the identifying attributes of the entities it connects and can hold attributes of the relationship itself.',
      scopeNote:
        'Covers the model construct. The table that implements it in a relational database is often called a junction or bridge table.',
      explanation:
        'A many-to-many relationship cannot be stored directly in a relational table, and it often has facts of its own. FIPS PUB 184 (IDEF1X) resolves a non-specific (many-to-many) relationship by introducing a third entity that is the child of both, and notes such entities are sometimes called intersection or associative entities. DAMA-DMBOK2 says an associative entity takes the identifying attributes from the entities in the relationship and puts them into a new entity that describes the relationship, so attributes such as effective and expiration dates can be added. It may have more than two parents.',
      use: 'Introduce one whenever a relationship is many-to-many, or whenever the relationship itself has attributes. Name it for the business event or fact it records (enrollment, assignment), not just by joining the two entity names.',
      example:
        'Students take many courses and courses have many students. An enrollment entity holds a student key and a course key, plus the enrollment date and the grade, and each row records one student in one course.',
      watchOut:
        'Fact: DMBOK2 notes that associative entities usually become fact tables in dimensional modeling and may become nodes in graph databases. Fact: FIPS 184 (IDEF1X) was withdrawn as a US federal standard in 2008 and is cited for its definitions. Inference: a name like Student_Course hides what the rows mean; a business name exposes it.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'information-analyst', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'analytics-engineer', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-12-10',
      sources: [
        ['fips-184-1993', 'Entities introduced to resolve non-specific relationships are called intersection or associative entities', '§3.7.1 Non-Specific Relationship Semantics', 'defines'],
        ['dama-dmbok2-2017', 'An associative entity takes the identifying attributes of related entities into a new entity describing the relationship; more than two parents', 'ch. 5, §2.2.1.2.3 Add Associative Entities, p. 155', 'defines'],
        ['fips-withdrawal-2008', 'FIPS 184 among the FIPS withdrawn, effective 2 September 2008', 'Summary; list of withdrawn FIPS'],
      ],
    },
    // DM.NR Non-relational
    // DM.RD Relational design
    {
      id: 'surrogate-key',
      title: 'surrogate key',
      type: 'concept',
      aliases: [],
      definition:
        'A system-generated identifier with no business meaning, usually a sequential integer, that substitutes for a natural key as the unique identifier of the rows of a table.',
      scopeNote:
        'Covers keys generated by the system. A natural or business key is drawn from the data itself; which candidate key a table uses as its main identifier is the primary key, and a surrogate key is often chosen for that role.',
      explanation:
        'Kimball defines a surrogate key as an artificial or synthetic key that is used as a substitute for a natural key, and holds that every join between dimension and fact tables in a data warehouse should use surrogate keys, assigned by the loading process, not the keys of source systems. DAMA-DMBOK2 defines a surrogate key as a unique identifier for a table, often a counter, always system-generated, with no meaning in its value. It keeps rows unique, makes navigation across structures efficient, and helps integration across applications.',
      use: 'Use one when the natural key can change, is reused, is composite, comes from several sources that may collide, or when a table must keep several versions of the same business entity. Keep the natural key as an attribute, with a uniqueness rule where it applies, so that duplicates are still caught.',
      example:
        'A customer dimension keeps history: when a customer moves, a new row is added. Each row gets its own surrogate key (1047, 2210) while the source customer number C-889 stays the same, so sales facts point at the version that was current when they happened.',
      watchOut:
        'Fact: DMBOK2 says surrogate keys serve technical functions and should not be visible to end users. Fact: Kimball argues against smart keys that encode meaning and against keys glued together from natural keys. Inference: a surrogate key alone does not stop duplicate business records; the natural key still needs its own check.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'database-administrator', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'store'],
      reviewed: '2026-12-10',
      sources: [
        ['kimball-1998-surrogate', 'A surrogate key is an artificial or synthetic key used as a substitute for a natural key; joins in the warehouse on surrogate keys; no smart keys', 'Article body', 'defines'],
        ['dama-dmbok2-2017', 'A surrogate key is a unique identifier for a table, system-generated and without meaning; technical functions; hidden from users', 'ch. 5, §1.3.3.3.2.1 Construction-type Keys, p. 133', 'defines'],
      ],
    },
    {
      id: 'denormalization',
      title: 'denormalization',
      type: 'technique',
      aliases: [{ term: 'denormalisation', type: 'synonym' }],
      definition:
        'A schema transformation that lowers the degree of normalization of relations, for example by merging tables or repeating attributes, to make queries faster at the cost of redundancy.',
      scopeNote:
        'Covers deliberately reducing normalization in a design. Data that were never normalized are simply unnormalized.',
      explanation:
        'Sanders and Shin describe denormalization as a process for reducing the degree of normalization with the aim of improving query processing performance, mainly by reducing the number of tables, and so of joins, a query must read. Bhattacharyya’s lecture notes define it as converting a normalized schema to a non-normalized one, and note that designers use it to tune performance for time-critical operations after weighing cost, benefit, and risk. The price is redundancy: the same fact is stored in more than one place, so updates must change every copy.',
      use: 'Normalize first, then denormalize only where measured query performance requires it. Record each denormalized column and how its copies are kept consistent, by the application, by triggers, or by rebuilding from the normalized source.',
      example:
        'An order screen shows the customer’s name with each order. Instead of joining the customer table every time, the designer stores the customer name on the order table and refreshes it when the customer record changes.',
      watchOut:
        'Fact: Sanders and Shin note that designers trade off the aesthetics of normalization against system performance. Inference: every redundant copy is an update anomaly waiting to happen, the problem normalization was meant to remove. Inference: in analytical stores loaded in batch, the update risk is lower, which is why flat dimension tables are common there.',
      authority: 'emerging',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
      ],
      lifecycle: ['plan', 'store'],
      reviewed: '2026-12-10',
      sources: [
        ['sanders-shin-2001', 'Denormalization as a process for reducing the degree of normalization to improve query performance; fewer joins', '§1 Normalization vs. Denormalization', 'defines'],
        ['bhattacharyya-2026-dbms', 'Denormalization as converting a normalized schema to a non-normalized one; used to tune performance', 'Class V, slide Denormalization, PDF p. 11', 'defines'],
      ],
    },
    {
      id: 'referential-integrity',
      title: 'referential integrity',
      type: 'concept',
      aliases: [{ term: 'referential integrity constraint', type: 'synonym' }],
      definition:
        'An integrity constraint requiring that every foreign key value in one relation match an existing key value in the relation it refers to, or else be null.',
      scopeNote:
        'Covers the rule that references between relations must be valid. The attributes that carry the reference are the foreign key; integrity in the security sense is SP.CL.',
      explanation:
        'Watt and Eng state that referential integrity requires a foreign key to have a matching primary key or be null; it is specified between a parent and a child table and keeps the reference from a row in one table to another valid. Silberschatz, Korth, and Sudarshan state it more generally: it ensures that a value that appears in one relation for a given set of attributes also appears for a certain set of attributes in another relation. A database that enforces it rejects inserts and updates that would create orphan rows, and can cascade or block deletes of referenced rows.',
      use: 'Declare it on every foreign key in transactional databases, and choose what happens when a referenced row is deleted or its key changed: reject, cascade, or set to null. In analytical stores that do not enforce it, test it in the load process instead.',
      example:
        'An order table has a customer ID column referring to the customer table. With referential integrity enforced, an order for customer 5120 is rejected if no customer 5120 exists, and deleting a customer who has orders is blocked.',
      watchOut:
        'Fact: Watt and Eng call a row whose foreign key value has no match an orphan record. Fact: Silberschatz and colleagues note that SQL can cascade actions when the constraint would be violated. Inference: many analytical databases accept foreign key declarations without enforcing them, so a declared constraint is not proof that the data satisfy it.',
      authority: 'established',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['store'],
      reviewed: '2026-12-10',
      sources: [
        ['watt-eng-2014', 'Referential integrity requires a foreign key to have a matching primary key or be null; parent and child; orphan records', 'ch. 9 Integrity Rules and Constraints, Referential integrity, p. 51', 'defines'],
        ['silberschatz-korth-sudarshan-2019-slides', 'Referential integrity ensures a value in one relation for a set of attributes also appears in another; cascading actions', 'ch. 4 slides 4.40 Referential Integrity; 4.42', 'defines'],
      ],
    },
    {
      id: 'data-independence',
      title: 'data independence',
      type: 'concept',
      aliases: [],
      definition:
        'A property of a database system whereby application programs are unaffected by changes in how data are stored and by growth in the structure of the data.',
      scopeNote:
        'Covers the separation of programs from data representation. Its two forms, physical and logical data independence, are sections of this entry; the three-level schema architecture that provides it belongs to database systems (AS).',
      explanation:
        'Codd opened his 1970 paper on the relational model by naming its aim: data independence, the independence of application programs and terminal activities from growth in data types and changes in data representation. He showed how programs written against tree-structured and network files break when ordering, indexing, or access paths change. Zaïane’s course notes define data independence as the ability to modify a schema definition in one level without affecting a schema definition in a higher level, and distinguish physical data independence (changing storage without rewriting programs) from logical data independence (changing the conceptual schema without rewriting programs), the harder of the two.',
      use: 'Use it as a design test: if adding an index, moving a table, or adding a column forces application changes, the system lacks data independence at that level. Put views or a stable interface between programs and the stored structure where change is expected.',
      example:
        'A database administrator adds an index and splits a large table into partitions. Because programs query through SQL and not through access paths, none of them changes, and they simply run faster.',
      watchOut:
        'Fact: Zaïane notes that logical data independence is harder to achieve than physical, because programs depend heavily on the logical structure. Fact: the defining sources differ in framing: Codd speaks of programs and representation, Zaïane of schema levels. Inference: queries that select every column (SELECT *) give up some logical data independence, since adding a column changes their results.',
      authority: 'emerging',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'database-administrator', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-12-10',
      sources: [
        ['codd-1970', 'Data independence as the independence of application programs from growth in data types and changes in representation; dependencies in tree and network files', '§1.1 Introduction; §1.2', 'defines'],
        ['zaiane-1995-cmpt354', 'Data independence as the ability to modify a schema at one level without affecting a higher level; physical and logical', 'ch. 1 Introduction, Data Independence', 'defines'],
      ],
    },
    // DM.SE Schemas and formats
    {
      id: 'data-type',
      title: 'data type',
      type: 'concept',
      aliases: [{ term: 'datatype', type: 'variant' }],
      definition:
        'A specification of a set of permitted values, together with how they are represented and which operations or properties apply to them, to which an item of data can be declared to belong.',
      scopeNote:
        'Covers the type of a value as a schema or language declares it. The property of an entity that takes such values is an attribute; a data element registered with its meaning is MS.VO; the type of a variable in statistics (categorical, numeric) is a related but separate classification.',
      explanation:
        'Declaring a type says which values an item can take and what can be done with them. The W3C XML Schema datatypes specification defines a datatype as a 3-tuple of a value space (the set of distinct values), a lexical space (their representations), and facets that characterize properties of the values. Weik’s dictionary defines it, in a given data structure and set of operations, as the specification of a set of data objects so that they can serve as operands of those operations, for example an integer type whose values are whole numbers and which can be added and multiplied. Types can be primitive, such as integer and date, or derived by restricting another type.',
      use: 'Choose the narrowest type that holds every valid value: a date for dates, a fixed-point decimal for money, an integer for counts. Declare it in the schema so invalid values are rejected at the boundary, and check type conversions when data move between systems.',
      example:
        'A price field declared as text accepts “12,50”, “12.50”, and “twelve”; declared as a decimal with two places, only valid amounts are accepted, and sums are computed correctly.',
      watchOut:
        'Fact: the W3C definition is stated “in this specification” and separates a value from its lexical forms: “100” and “1.0E2” are two literals of the float type with the same value. Fact: Weik lists several senses, including one as a characteristic of data such as length or precision. Inference: floating-point types store many decimal amounts only approximately, so they are a poor choice for money. Often confused with level of measurement: the data type fixes how values are stored and which operations the system allows, while the level of measurement fixes which comparisons are meaningful, so an integer column of postal codes is still nominal.',
      authority: 'standard',
      roles: [],
      foundation: true,
      lifecycle: ['plan', 'store'],
      reviewed: '2026-12-10',
      sources: [
        ['w3c-xmlschema2-2004', 'Datatype as a 3-tuple of value space, lexical space, and facets; primitive and derived types', '§2.1 Datatype; §2.2; §2.5', 'defines'],
        ['weik-2000', 'Data type as the specification of a set of data objects that may serve as operands of operations; integer example; other senses', 'data type, sense 2; sense 1', 'defines'],
      ],
    },
    {
      id: 'schema-on-write',
      title: 'schema-on-write',
      type: 'concept',
      aliases: [],
      definition:
        'An approach to imposing structure in which data are transformed to fit a predefined schema before they are stored, so that the schema must be known before any data are written.',
      scopeNote:
        'Covers enforcing structure when data are written. Storing data as they arrive and applying structure when they are read is schema-on-read; changing a schema while keeping existing data usable is schema evolution.',
      explanation:
        'Relational databases and data warehouses check every row against a declared schema as it is written. DAMA-DMBOK2 puts it plainly: in a relational database, to write data the structure has to be known in advance (schema on write). Wieder and Nolte contrast it with data lakes: the schema-on-write approach of data warehouses transforms data prior to storage to fit a predefined schema, whereas a lake keeps data in their native format. The result is clean, typed data at read time, paid for with design and transformation work up front.',
      use: 'Prefer it when the data’s structure is known and stable and many consumers need the same validated form, as in transactional systems and curated warehouse layers. Combine it with schema-on-read where raw data must be kept before their uses are known.',
      example:
        'A billing system’s invoice table declares each column’s type and which may not be null. A load file with a missing invoice date or a text value in the amount column is rejected before anything is stored.',
      watchOut:
        'Fact: Wieder and Nolte note that keeping data in native form, rather than transforming them on write, improves reusability. Inference: data rejected or reshaped on write are lost for uses the schema did not foresee, unless the raw input is also kept. Opinion: most platforms need both approaches, at different layers.',
      authority: 'standard',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'data-architect', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'database-administrator', level: 'adjacent' },
      ],
      lifecycle: ['transform', 'store'],
      reviewed: '2026-12-10',
      sources: [
        ['dama-dmbok2-2017', 'In a relational database the structure (schema) has to be known in advance to write data (schema on write)', 'ch. 6, §1.3.8.2 Relational, p. 185', 'defines'],
        ['wieder-nolte-2022', 'Schema-on-write in data warehouses: data transformed prior to storage to fit a predefined schema; contrast with data lakes', 'Abstract', 'defines'],
      ],
    },
    {
      id: 'character-encoding',
      title: 'character encoding',
      type: 'design',
      aliases: [],
      definition:
        'A mapping between the characters of one or more coded character sets and the sequences of code units or bytes that represent them, so that text stored as bytes can be decoded back into the same characters.',
      scopeNote:
        'Covers how characters become bytes and back. Making data unreadable without a key is encryption (SP.CR); serialization formats such as JSON or CSV sit on top of a character encoding.',
      explanation:
        'Text is stored and sent as bytes, and the bytes mean nothing without the encoding. The W3C Character Model defines a character encoding as a character encoding scheme together with the coded character sets it is used with, identified by a unique identifier such as an IANA charset name; given the bytes and that identifier, the characters can in principle be recovered unambiguously. The W3C User Agent Accessibility Guidelines define it as a mapping from a character set definition to the code units used to represent the data. UTF-8, UTF-16, and UTF-32 are the Unicode encodings; US-ASCII and ISO-8859-1 are older single-byte ones.',
      use: 'Declare the encoding of every text file and interface, prefer UTF-8, and convert (transcode) at the boundary when a source uses another one. When text shows garbled characters, check the declared encoding before changing the data.',
      example:
        'A supplier sends a CSV file in ISO-8859-1 and the pipeline reads it as UTF-8. The name “Müller” arrives as an invalid byte sequence. Reading the file with the declared encoding and transcoding it to UTF-8 fixes it.',
      watchOut:
        'Fact: the W3C Character Model notes the term is ambiguous, naming both the process of encoding and a particular way to do it. Fact: it notes that one encoding may not always turn the same characters into the same bytes. Inference: an encoding is not a security measure; encoded text is readable by anyone who knows the encoding.',
      authority: 'standard',
      roles: [
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'adjacent' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'data-scientist', level: 'adjacent' },
      ],
      lifecycle: ['acquire', 'store'],
      reviewed: '2026-12-10',
      sources: [
        ['w3c-charmod-2005', 'A character encoding scheme with the coded character sets it is used with is called a character encoding; identification; ambiguity of the term', '§4.1 Character Encoding', 'defines'],
        ['w3c-uaag10-2002', 'A character encoding as a mapping from a character set definition to the code units used to represent the data', 'Glossary: Character encoding', 'defines'],
      ],
    },
    // DM.CL Conceptual models
    {
      id: 'data-modeling',
      title: 'data modeling',
      type: 'technique',
      aliases: [{ term: 'data modelling', type: 'synonym' }],
      definition:
        'A process of data design that discovers, analyzes, and scopes the data requirements of a subject and represents them in a precise form that people can review and from which databases can be built.',
      explanation:
        'DAMA-DMBOK2 defines data modeling as discovering, analyzing, and scoping data requirements, then representing and communicating them in a precise form called the data model. The process documents how an organization’s data fit together, and its product is a model at one of three levels: conceptual (the things and how they relate), logical (structures such as keys and attributes that a database could implement), and physical (the structures of one database technology). Watt and Eng place it as the first step of database design: it describes the data, the relationships between data items, and the constraints on them before any implementation detail is chosen. Because the model is easy to read, it serves as the reference for checking that the users’ requirements are met.',
      use: 'Model before building any system whose data will outlive the first application that uses it. Start from the business questions and the things the business talks about, agree names and definitions with the people who own them, then derive the logical and physical models. Revisit the model when requirements change, rather than letting the database drift away from it.',
      example:
        'Before building a course enrollment system, a modeler interviews registrars and lecturers, identifies student, course, and enrollment as entities, records that a student may enroll in many courses and a course has many students, and notes that a student number has exactly eight digits. The resulting model is reviewed with the registrar before any table is created.',
      watchOut:
        'Fact: DMBOK treats data modeling as an ongoing data management activity across an organization; Watt and Eng present it as the first step of designing one database (S2). Inference: the process and its product are often confused; data modeling is the activity, a data model is the artifact it produces. Opinion: skipping modeling to "let the schema emerge" moves the cost of the decisions to later, when they are harder to change.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
        { role: 'information-analyst', level: 'core' },
        { role: 'database-administrator', level: 'adjacent' },
        { role: 'data-steward', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-12-10',
      sources: [
        ['dama-dmbok2-2017', 'Data modeling as discovering, analyzing, and scoping data requirements and representing and communicating them as a data model', 'ch. 5, 1 Introduction, p. 123', 'defines'],
        ['watt-eng-2014', 'Data modelling as the first step of database design; describes data, relationships, and constraints before implementation', 'ch. 5 Data Modelling, opening and Key Terms', 'defines'],
      ],
    },
    {
      id: 'entity-relationship-model',
      title: 'entity-relationship model',
      type: 'concept',
      aliases: [
        { term: 'ER model', type: 'abbreviation' },
        { term: 'E-R model', type: 'variant' },
      ],
      definition:
        'A high-level model of data that represents a subject as entities, the relationships among those entities, and the attributes that describe both, without fixing how the data are stored.',
      explanation:
        'Chen proposed the entity-relationship model in 1976 as a data model that keeps important semantic information about the real world, taking the natural view that the world consists of entities and relationships. He introduced a diagram technique with it, now called the entity-relationship diagram, and showed how the network, relational, and entity set models could be derived from it. Silberschatz, Korth, and Sudarshan describe it as a design approach that models an enterprise as a collection of entities and relationships, each entity described by a set of attributes. Its entities and relationships map directly onto tables, which is why it is widely used for conceptual and logical design.',
      use: 'Use it to draw and agree the structure of a subject with business experts before choosing a database: name the entities, connect them with relationships, state cardinalities, and list attributes. Then map each entity to a table and each many-to-many relationship to an associative table.',
      example:
        'A library model has the entities Member and Book and the relationship Borrows between them. Borrows is many-to-many and carries the attribute due date. In the relational design it becomes a Loan table holding a member key, a book key, and the due date.',
      watchOut:
        'Fact: Chen introduced the diagram technique as a tool alongside the model; the diagram is a notation for the model, not the model itself. Fact: the sources differ in genus (S2): Chen calls it a data model, Silberschatz and colleagues a design approach; this entry follows Chen. Inference: other notations draw the same constructs differently, so a team should agree one. Inference: an entity-relationship model is not a relational schema; tables, keys, and normal forms belong to the relational design derived from it.',
      authority: 'established',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'information-analyst', level: 'core' },
        { role: 'data-engineer', level: 'adjacent' },
        { role: 'database-administrator', level: 'adjacent' },
      ],
      lifecycle: ['plan'],
      reviewed: '2026-12-10',
      sources: [
        ['chen-1976', 'Entity-relationship model proposed as a data model that incorporates semantic information about the real world; diagram technique; unification of network, relational, and entity set views', 'Abstract; §1 Introduction', 'defines'],
        ['silberschatz-korth-sudarshan-2019-slides', 'Entity relationship model as a design approach that models an enterprise as a collection of entities and relationships; entities described by attributes', 'ch. 6 slides, slide 6.6 Design Approaches', 'defines'],
      ],
    },
    // DM.AM Analytical models
    {
      id: 'data-vault',
      title: 'Data Vault',
      type: 'design',
      aliases: [],
      definition:
        'A data model for enterprise data warehouses that keeps detailed, time-based history in normalized tables of three kinds: hubs of business keys, links that relate hubs, and satellites that hold descriptive context.',
      explanation:
        'Linstedt defined the Data Vault in 2002 as a detail-oriented, historical tracking, and uniquely linked set of normalized tables that support one or more functional areas of business. A hub is a table carrying at least a unique list of business keys; a link is the physical form of a many-to-many relationship between hubs; a satellite holds the descriptive context of a hub key. DAMA-DMBOK2, following Linstedt, calls it a time-based hybrid of third normal form and the star schema, designed for enterprise data warehouses. Reis and Housley note that it separates the structure of source data from its attributes and loads source data into these few table types in an insert-only manner, and that some teams add a star schema alongside it.',
      use: 'Use it for the integration layer of a warehouse that takes in many changing sources and must keep full, auditable history. Model business keys as hubs, relationships as links, and changing descriptions as satellites, then publish dimensional models from it for analysts.',
      example:
        'An insurer loads policies from two administration systems. The Policy hub holds each policy number once; a Policy-Customer link relates policies to customers; one satellite per source system holds premium and status with load dates. When a source adds a field, the team adds a new satellite without changing existing tables.',
      watchOut:
        'Fact: Reis and Housley note two versions, 1.0 and 2.0, and describe 2.0. Fact: most published descriptions trace to Linstedt’s own work, so independent definitions are scarce. Inference: the many joins between hubs, links, and satellites make it a poor direct source for reporting; it is usually paired with a dimensional layer. Opinion: for a few stable sources it can add more tables and rules than it saves.',
      authority: 'standard',
      roles: [
        { role: 'data-architect', level: 'core' },
        { role: 'data-engineer', level: 'core' },
        { role: 'analytics-engineer', level: 'core' },
      ],
      lifecycle: ['store', 'transform'],
      reviewed: '2026-12-10',
      history: 'published on maintainer ruling F-516 (2026-12-12); open: source unread: second independent definer (DMBOK p. 142 follows Linstedt)',
      sources: [
        ['linstedt-2002', 'Data Vault as a detail-oriented, historical tracking, uniquely linked set of normalized tables; hubs, links, satellites', '§2.0 Defining a Data Vault; §3.0', 'defines'],
        ['dama-dmbok2-2017', 'Data Vault as a detail-oriented, time-based, uniquely linked set of normalized tables; hybrid of 3NF and star schema; hubs, links, satellites (citing Linstedt)', 'ch. 5, 1.3.4.5.1 Data Vault, p. 142', 'after:linstedt-2002'],
        ['reis-housley-2022', 'Data Vault separates structure from attributes and loads source data insert-only into purpose-built tables; versions 1.0 and 2.0', 'ch. 8, Data Modeling > Data Vault, p. 301'],
      ],
    },
  ],
  relations: [
    ['serialization', 'contrasts_with', 'character-encoding', 'Character encoding maps text characters to bytes; serialization encodes whole data structures, whose text fields are themselves written under some character encoding.'],
    ['schema-evolution', 'requires', 'serialization', 'Which schema changes old and new readers can tolerate is set by how records are serialized, so compatible evolution depends on the format.'],
    // DM.CL
    ['entity', 'part_of', 'data-model', 'A data model identifies the entities a subject needs data about.'],
    ['attribute', 'part_of', 'data-model', 'A data model identifies the attributes of its entities.'],
    ['relationship', 'part_of', 'data-model', 'A data model identifies the relationships among its entities.'],
    ['attribute', 'requires', 'entity', 'An attribute is a characteristic of the instances of an entity, so the entity comes first.'],
    ['relationship', 'requires', 'entity', 'A relationship is an association among entities, so the entities come first.'],
    ['cardinality-relationship', 'requires', 'relationship', 'Cardinality limits how many instances a relationship can associate.'],
    ['conceptual-data-model', 'kind_of', 'data-model', 'A conceptual data model is a data model independent of any application and of storage.'],
    [
      'data-model',
      'confused_with',
      'schema',
      'A data model represents what a subject needs data about; a schema defines the structure of stored or exchanged data, and one model can yield several schemas.',
    ],
    [
      'relationship',
      'confused_with',
      'relation-relational-model',
      'A relationship is an association between entities in a model; a relation is a set of tuples in the relational model, which stores entities and relationships alike.',
    ],
    // DM.RD
    ['relation-relational-model', 'part_of', 'relational-model', 'Relations are the data structure of the relational model.'],
    [
      'relational-model',
      'confused_with',
      'data-model',
      'The relational model is a general formalism for structuring any data; a data model represents one subject’s data, and may be realised in that formalism or another.',
    ],
    ['primary-key', 'requires', 'relation-relational-model', 'A primary key identifies each tuple of a relation.'],
    ['foreign-key', 'requires', 'primary-key', 'A foreign key holds values of a primary key in a related relation.'],
    ['integrity-constraint', 'part_of', 'schema', 'Integrity constraints are stated as part of a schema, alongside the structure they constrain.'],
    ['functional-dependency', 'kind_of', 'integrity-constraint', 'A functional dependency is an integrity constraint within one relation.'],
    ['functional-dependency', 'requires', 'relation-relational-model', 'A functional dependency holds between attributes of one relation.'],
    ['normal-form', 'requires', 'functional-dependency', 'Normal forms are stated in terms of keys and functional dependencies.'],
    ['normalisation-relational', 'implements', 'normal-form', 'Normalisation is the procedure that brings relations into a chosen normal form.'],
    // DM.AM
    ['fact-table', 'part_of', 'dimensional-model', 'Fact tables hold the measurements of a dimensional model.'],
    ['dimension-table', 'part_of', 'dimensional-model', 'Dimension tables hold the descriptive context of a dimensional model.'],
    ['fact-table', 'requires', 'dimension-table', 'Each fact row refers to dimension rows that describe the event it records.'],
    ['star-schema', 'implements', 'dimensional-model', 'A star schema is how a dimensional model is held in a relational database.'],
    ['dimensional-model', 'kind_of', 'data-model', 'A dimensional model is a data model of business process events, divided into measurements and their context.'],
    ['star-schema', 'kind_of', 'schema', 'A star schema is a schema: it defines the tables, keys, and columns that hold a dimensional model.'],
    ['star-schema', 'requires', 'fact-table', 'A star schema is built around a central fact table, so the fact table comes first.'],
    ['fact-table', 'requires', 'foreign-key', 'Each fact row holds a foreign key to every dimension that describes it.'],
    [
      'star-schema',
      'contrasts_with',
      'normalisation-relational',
      'For analytical tables, a designer chooses between denormalised star dimensions that suit querying and normalised relations that suit updates.',
    ],
    ['slowly-changing-dimension', 'kind_of', 'dimension-table', 'A slowly changing dimension is a dimension table with a declared method for recording change.'],
    [
      'slowly-changing-dimension',
      'contrasts_with',
      'bitemporal-table',
      'Both keep history: a slowly changing dimension records changes to descriptive attributes by type, a bitemporal table records valid and transaction time for every row.',
    ],
    // DM.NR
    [
      'property-graph-model',
      'contrasts_with',
      'rdf-data-model',
      'The two major graph data models: property graphs put labels and properties on nodes and edges, RDF states everything as triples with global identifiers.',
    ],
    [
      'document-model',
      'contrasts_with',
      'key-value-model',
      'Both store records under a key; a document model can also index and search inside the value, a key-value model treats it as opaque.',
    ],
    [
      'wide-column-model',
      'contrasts_with',
      'document-model',
      'Both allow records of varying shape: wide-column rows group scalar columns into predefined families, documents nest values with names set per document.',
    ],
    [
      'document-model',
      'contrasts_with',
      'relational-model',
      'A designer chooses between relations joined at query time and self-contained documents read as a whole.',
    ],
    // DM.SE
    ['structured-data', 'requires', 'schema', 'Structured data are organised by a structure defined in advance.'],
    ['semi-structured-data', 'requires', 'schema', 'Semi-structured data carry the information a schema would hold within the data themselves.'],
    ['unstructured-data', 'requires', 'schema', 'Unstructured data are defined by lacking a predefined structure, which is what a schema gives.'],
    [
      'structured-data',
      'confused_with',
      'semi-structured-data',
      'Structured data have both value types and paths known in advance; semi-structured data, such as JSON or XML records, have only one, though they are often called structured.',
    ],
    [
      'semi-structured-data',
      'confused_with',
      'unstructured-data',
      'Semi-structured data have an overall structure carried in the data; unstructured data have no predefined structure, though older texts used the second name for the first.',
    ],
    [
      'unstructured-data',
      'related_to',
      'structured-data',
      'The two ends of one scale: structured data have value types and paths known in advance, unstructured data neither.',
    ],
    ['schema-on-read', 'requires', 'schema', 'Schema-on-read applies a schema when data are read rather than when they are stored.'],
    ['schema-evolution', 'requires', 'schema', 'Schema evolution changes a schema while keeping the data stored under it.'],
    // Cross-domain links (scripts/link-batch.ts)
    ['attribute', 'related_to', 'null', 'A null marks an attribute that has no value for an entity instance, because the value does not apply or is not known.'],
    ['normalisation-relational', 'confused_with', 'data-standardisation', 'Relational normalisation restructures tables; standardisation brings values into a common format (DQ.CR).'],
    ['dimension-table', 'confused_with', 'data-quality-dimension', 'A dimension table holds descriptive context in a dimensional model; a data quality dimension is an aspect of data quality. The DQ.DM entry\'s scope note already states the difference.'],
    ['wide-column-model', 'confused_with', 'column-oriented-storage', 'The wide-column model groups data by row key into column families; columnar storage lays data out on disk column by column (AS.SE, C-DM16).'],
    ['schema-on-read', 'related_to', 'data-lake', 'A data lake is an architecture that relies on schema-on-read (AS.AA, C-AS17).'],
    ['schema-evolution', 'related_to', 'data-contract', 'A data contract between producer and consumers may fix which schema changes are allowed (GV.OA, C-DM23).'],
    // Cross-domain links (scripts/link-batch.ts)
  // DM.AM
  ['grain', 'requires', 'fact-table', 'Grain is declared for a fact table and fixes what each of its rows records.'],
  ['conformed-dimension', 'kind_of', 'dimension-table', 'A conformed dimension is a dimension table shared identically by several fact tables.'],
  ['dimension-hierarchy', 'requires', 'dimension-table', 'The levels of a hierarchy are attributes of a dimension.'],
  // DM.CL
  ['logical-data-model', 'kind_of', 'data-model', 'A logical data model is a data model detailed for implementation but not tied to one product.'],
  ['logical-data-model', 'requires', 'conceptual-data-model', 'A logical model translates an agreed conceptual model, so that comes first.'],
  ['physical-data-model', 'kind_of', 'data-model', 'A physical data model is a data model built for one database technology.'],
  ['physical-data-model', 'requires', 'logical-data-model', 'A physical model adapts a logical model to one technology.'],
  [
    'physical-data-model',
    'confused_with',
    'schema',
    'A physical data model is a designed model, with diagrams and rationale, for one technology; a schema is the structure definition the database itself holds, often generated from it.',
  ],
  ['generalization-data-modeling', 'kind_of', 'relationship', 'Generalization is a relationship in which every instance of the specific entity is also an instance of the general one.'],
  ['associative-entity', 'kind_of', 'entity', 'An associative entity is an entity introduced to record a many-to-many relationship.'],
  ['associative-entity', 'requires', 'cardinality-relationship', 'An associative entity resolves a many-to-many cardinality, so that notion comes first.'],
  // DM.NR
  // DM.RD
  [
    'surrogate-key',
    'confused_with',
    'primary-key',
    'A primary key is the role of main identifier; a surrogate key is a meaningless generated value that often fills that role in place of a natural key.',
  ],
  ['surrogate-key', 'related_to', 'slowly-changing-dimension', 'A slowly changing dimension that adds a row per change relies on surrogate keys to tell the versions of one entity apart.'],
  [
    'denormalization',
    'contrasts_with',
    'normalisation-relational',
    'Normalization removes redundancy to protect updates; denormalization reintroduces it to speed queries, and designers choose a level between them.',
  ],
  ['referential-integrity', 'kind_of', 'integrity-constraint', 'Referential integrity is the integrity constraint that keeps references between relations valid.'],
  ['referential-integrity', 'requires', 'foreign-key', 'The constraint is stated on foreign key values.'],
  ['data-independence', 'requires', 'schema', 'Data independence is stated as change at one schema level not forcing change at the level above.'],
  // DM.SE
  [
    'data-type',
    'confused_with',
    'attribute',
    'An attribute is a property of an entity; a data type is the set of values and representations a property draws on, and several attributes can share one type.',
  ],
  ['schema-on-write', 'contrasts_with', 'schema-on-read', 'Two answers to when structure is imposed: before data are stored, or when they are read.'],
  ['schema-on-write', 'requires', 'schema', 'Data are checked against a schema declared before they are written.'],
  ['character-encoding', 'related_to', 'unstructured-data', 'Free text, the most common unstructured data, can be read only once its character encoding is known.'],
    // Cross-domain links (scripts/link-batch.ts)
    ['conformed-dimension', 'confused_with', 'master-data', 'Master data is the agreed operational version of core business entities shared across systems; a conformed dimension is an analytical table shared across fact tables, often loaded from master data.'],
    ['character-encoding', 'confused_with', 'encryption', 'Encoding maps characters to bytes by a public rule anyone can reverse; encryption transforms data so they cannot be read without a key.'],
    ['data-type', 'confused_with', 'data-element', 'A data element is a unit of data registered with its meaning and representation; a data type is only the set of values and representations an element can take.'],
    ['data-independence', 'related_to', 'database-management-system', 'A database management system provides data independence by separating schema levels from programs.'],
  // DM.CL
  ['data-modeling', 'requires', 'data-model', 'The process cannot be understood without the artifact it produces and the levels that artifact takes.'],
  ['entity-relationship-model', 'requires', 'entity', 'Entities are one of the two basic constructs of the model.'],
  ['entity-relationship-model', 'requires', 'relationship', 'Relationships among entities are the other basic construct, and the model is named for them.'],
  // DM.AM
  ['data-vault', 'kind_of', 'data-model', 'A Data Vault is a data model with a fixed set of table types for warehouse integration.'],
  ['data-vault', 'contrasts_with', 'dimensional-model', 'Both answer how to model a warehouse: the vault favors integration and full history, the dimensional model favors query and analysis.'],
  ],
};
