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
        'Fact: the term has two senses in the literature. FIPS PUB 184 uses it for a model of one organisation’s data; Codd, Chen, and Abiteboul, Hull, and Vianu use it for a general way of structuring data, such as the relational or network model. Inference: say which sense you mean, because a request for “the data model” can mean either the subject model or the database technology. Fact: FIPS PUB 184 was withdrawn as a federal standard on 2 September 2008, with other FIPS judged obsolete; its definitions remain a NIST publication’s. Opinion: keep data model and schema apart, since one model can yield several schemas.',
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
        'A property or characteristic common to some or all instances of an entity or relationship, which maps each instance to a value drawn from a defined set of values.',
      scopeNote:
        'Covers a property of an entity type in a model. A column is how an attribute is often stored in a table. A data element with registered meaning and representation (MS.VO) and a feature used by a learning model (ML.FR) are different concepts.',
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
        'A limit on how many instances of one entity can be associated with an instance of another through a given association in a model.',
      scopeNote:
        'Covers the limit on a relationship in a data model. The number of distinct values in a column, used by query planners and in dimension design, is a different concept (AS.QP).',
      explanation:
        'Cardinality states how many of one thing can go with one of another. FIPS PUB 184 defines relationship cardinality as the number of entity instances that can be associated with each other in a relationship, and a cardinality constraint as a limit on that number. In a specific connection relationship, a number of child instances can be related to zero or one parent instance. Chen expresses the same idea as mappings: 1:n, where a department may have any number of employees and each employee works for one department, and m:n, where each project may have any number of employees and each employee any number of projects. A minimum of zero makes the relationship optional; a minimum of one makes it mandatory.',
      use: 'State both the maximum and the minimum for each side of every relationship, and check them with the people who know the subject. Use them to place keys: in a one-to-many relationship the key of the one side is carried by the many side, and a many-to-many relationship usually needs an entity of its own between the two.',
      example:
        'An order has one or more order lines, and each line belongs to exactly one order. A product can appear on many order lines, and an order line refers to exactly one product.',
      watchOut:
        'Fact: Chen’s entity-relationship diagram distinguishes 1:1, 1:n, and m:n mappings; other notations draw the same limits differently. Inference: a many-to-many relationship left unresolved in a model becomes a problem at design time, since a relational design cannot store it without an extra table. Opinion: record why a limit holds, because a rule such as “one manager per team” often changes. Fact: FIPS 184 (IDEF1X) was withdrawn as a US federal standard in 2008 and is cited here for its definitions.',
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
        'Covers the model of one organisation’s or system’s subject. A formal ontology shared beyond one system is MS.VO. More detailed models that add keys and attributes for a database design are logical and physical data models, which have no entry yet.',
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
        'Fact: Codd’s relations hold distinct tuples. Inference: SQL tables can contain duplicate rows and nulls, so results that are correct over relations can differ over tables. Fact: Codd separates relations from relationships, their domain-unordered counterparts. Inference: the word is easily confused with relationship in an entity-relationship model, which is an association between entities, not a set of tuples.',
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
        'Covers rules declared in a schema and checked by the system. A testable rule used to find defects in data (data quality rule, DQ.VM) and a statement of business policy or meaning (business rule, MS.VO) are different concepts. Integrity in the security sense, protection from unauthorised change, is SP.CL.',
      explanation:
        'Constraints let a schema say what valid data look like, so the system can guard it. FIPS PUB 184 defines a constraint as a rule that specifies a valid condition of data, and names several kinds: cardinality constraints, existence dependencies (a child cannot exist without its parent), identifier dependencies, and functional dependencies, which it calls a special kind of integrity constraint. Codd attaches to a collection of relations a set of constraint statements, and calls a state of the data consistent when its values satisfy them.',
      use: 'Declare every rule the data must always obey as a constraint in the schema, rather than in application code alone: keys, foreign keys, mandatory attributes, allowed values. Keep rules that can be broken for a while, such as data that arrive late, as quality checks instead.',
      example:
        'A payroll schema states that every employee has exactly one department, that salary is positive, and that the end date of a contract is not before its start date. An insert that breaks any of them is rejected.',
      watchOut:
        'Fact: Codd notes that a system lacking detailed semantic information about each relation cannot deduce the redundancies the constraint statements define; they must be stated. Fact: he also notes that an inconsistent state may be a correct input that is waiting for related inserts, so a check at the wrong moment can reject valid work. Inference: a constraint the database does not enforce documents intent but protects nothing. Opinion: prefer declared constraints to code checks, since every application then obeys the same rule. Fact: FIPS 184 (IDEF1X) was withdrawn as a US federal standard in 2008 and is cited here for its definitions.',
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
        'Fact: Abiteboul, Hull, and Vianu note that redundancy caused by dependencies leads to insertion, deletion, and modification anomalies. Inference: a dependency that happens to hold in today’s data is not a rule; designing on it fails when an exception arrives. Fact: FIPS PUB 184 states the dependency “at any one time”, so a rule that changes over time, such as a product’s price, needs history modelled separately. Fact: FIPS 184 (IDEF1X) was withdrawn as a US federal standard in 2008 and is cited here for its definitions.',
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
        'A condition on the structure of a relation, stated in terms of its keys and dependencies, that rules out particular kinds of redundancy and the update anomalies they cause.',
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
        'A procedure that decomposes and regroups the attributes of relations until each one meets a chosen normal form, removing redundancy without losing information.',
      scopeNote:
        'Covers the relational design procedure. Rescaling numeric features to a common range (ML.FR) and bringing values into a standard format (DQ.CR) are different techniques that share the word.',
      explanation:
        'Normalisation reorganises a design so each fact is stored once. Codd introduced it as a simple elimination procedure that removes nonsimple domains, such as a salary history held inside an employee record, by moving them into relations of their own keyed by the parent’s key plus their own. FIPS PUB 184 defines it as the process of refining and regrouping attributes in entities according to the normal forms. Kent states its purpose: the rules are designed to prevent update anomalies and data inconsistencies. Abiteboul, Hull, and Vianu show why a split is safe: if a functional dependency holds, a relation can be stored as two projections and rebuilt exactly by joining them.',
      use: 'Normalise operational designs to third or Boyce-Codd normal form so updates touch one place. Work from the functional dependencies, split each relation that breaks the target form, and check that a join of the parts gives back the original. Record any deliberate step back for performance.',
      example:
        'A course table repeats the lecturer’s name and office on every course row. Normalisation moves lecturer details into a lecturer table referenced by a foreign key, so an office move is one update.',
      watchOut:
        'Fact: Kent says there is no obligation to normalise fully when performance is taken into account, and that normalised designs tend to penalise retrieval. Fact: Chaudhuri and Dayal note that entity-relationship diagrams and normalisation are the usual design tools for transaction processing, but that the designs they recommend are inappropriate for decision support, where query and load efficiency matter; most warehouses use star schemas. Inference: normalisation is a tool for update-heavy data, not a goal in itself. The word is a homonym: in machine learning it means rescaling values, so qualify it. Fact: FIPS 184 (IDEF1X) was withdrawn as a US federal standard in 2008 and is cited here for its definitions.',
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
        ['chaudhuri-dayal-1997', 'Normalisation inappropriate for decision support designs', '§5'],
      ],
    },

    // DM.AM Analytical modelling
    {
      id: 'dimensional-model',
      title: 'dimensional model',
      type: 'design',
      aliases: [{ term: 'multidimensional data model', type: 'synonym' }],
      definition:
        'A model of data for analysis that divides data about business process events into numeric measurements and the descriptive context by which those measurements are filtered and grouped.',
      scopeNote:
        'Covers the model. The data warehouse that holds it is AS.AA, metric definitions are AB.MS, and pre-aggregated cubes for interactive slicing are AB.RB.',
      explanation:
        'A dimensional model is shaped around how people analyse a process, not around how a system records it. The Kimball Group says dimensional models focus on process measurement events, dividing data into measurements or the “who, what, where, when, why, and how” context. Chaudhuri and Dayal describe the same multidimensional view: numeric measures, such as sales, are the objects of analysis, and each depends on a set of dimensions, such as city, product, and date, that together determine it; each dimension is described by attributes, which may form hierarchies. The parts are fact tables, which hold the measurements, and dimension tables, which hold the context. In a relational database the model becomes a star schema; in a multidimensional database, an OLAP cube. The Kimball Group designs one in four steps: choose the business process, declare the grain, identify the dimensions, identify the facts.',
      use: 'Use it for data that people will slice, filter, and total, such as sales, orders, or visits. Start from one business process, declare exactly what one fact row means, then add the dimensions and facts consistent with it. Reuse the same dimensions across processes so results line up.',
      example:
        'For retail sales, the process is a sale at a till. Each fact records quantity and amount for one product on one receipt, and the dimensions are date, store, product, and customer.',
      watchOut:
        'Fact: the Kimball Group notes that Ralph Kimball did not invent the basic ideas of facts and dimensions, but established much of the vocabulary. Fact: Chaudhuri and Dayal note that the model is implemented directly by multidimensional servers, but must be mapped to relations for relational servers. Inference: a dimensional model built around one report rather than a process tends to break when the next question arrives. The word dimension is a homonym; in data quality it means an aspect of quality.',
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
        'A relational design for a dimensional model in which a central fact table holds a foreign key to each of a set of dimension tables, each kept as one flat table.',
      explanation:
        'A star schema is the usual way to hold a dimensional model in a relational database. Chaudhuri and Dayal describe it as a single fact table and a single table for each dimension: each fact tuple holds a foreign key, often a generated one, to each dimension that gives its coordinates, and stores the numeric measures for them. The Kimball Group says star schemas characteristically consist of fact tables linked to dimension tables by primary and foreign key relationships. Drawn out, the fact table sits in the middle with the dimensions around it. Two variants are common. A snowflake schema normalises each dimension’s hierarchy into separate tables; a fact constellation has several fact tables sharing dimensions.',
      use: 'Use a star schema for analytical tables that many people query directly. Keep each dimension in one wide table, so a query joins the fact table to each dimension once. Snowflake a dimension only when its hierarchy is large or shared and the extra joins are acceptable.',
      example:
        'An order fact table holds quantity and total price, with keys to customer, salesperson, product, date, and city tables. Total sales by product category and month needs two joins and a group by.',
      watchOut:
        'Fact: Chaudhuri and Dayal say star schemas do not explicitly support attribute hierarchies; snowflake schemas represent them by normalising dimension tables, which eases maintenance, while the denormalised star dimensions suit browsing. Fact: the Kimball Group advises avoiding snowflakes because business users find them hard to navigate and they can slow queries. Inference: the redundancy in star dimensions is deliberate; normalising them is not a fix unless updates are the problem.',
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
        'A table in a dimensional model that records measurement events at a declared grain, each row holding numeric measures and a foreign key to every dimension that describes the event.',
      explanation:
        'The fact table holds what was measured. The Kimball Group defines it as containing the numeric measures produced by an operational measurement event in the real world; at the lowest grain, one row is one event. It always holds a foreign key for each associated dimension, and may hold degenerate dimension keys, such as an order number, and time stamps. Chaudhuri and Dayal describe each fact tuple the same way: keys to the dimensions that give its coordinates, plus the measures. The grain says exactly what one row represents, and must be declared before dimensions or facts are chosen; only facts consistent with it belong in the table. The Kimball Group lists transaction, periodic snapshot, accumulating snapshot, and factless fact tables as kinds.',
      use: 'Declare the grain in one sentence before adding any column, and prefer the atomic grain, the lowest level a process captures. Add only measures true at that grain, and one foreign key per dimension. Build a separate fact table for each grain rather than mixing them.',
      example:
        'A sales fact table has one row per product per receipt line. Its measures are quantity and extended price; the store manager’s salary is not a fact at that grain and does not belong.',
      watchOut:
        'Fact: the Kimball Group says different grains must not be mixed in one fact table, and that atomic grain withstands unpredictable queries while summary grains presuppose the common questions. Inference: most errors in totals come from rows of different grain added together. Measure definitions for reporting, such as how a margin is calculated, are AB.MS.',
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
      status: 'draft',
      history: 'held: source unread: Golfarelli and Rizzi, Data Warehouse Design (a definer independent of Kimball)',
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
      status: 'draft',
      history: 'held: source unread: Golfarelli and Rizzi, Data Warehouse Design (a definer independent of Kimball)',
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
        'A table that records for each row both its valid time, when the fact was true in the modelled reality, and its transaction time, when the fact was current in the database.',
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
      status: 'draft',
      history: 'held: source unread: ISO/IEC 39075 clause 3, or Angles and colleagues 2017 (ACM Computing Surveys)',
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
        'A graph data model in which data are a set of triples, each linking a subject to an object through a predicate, with the parts identified by IRIs, literals, or blank nodes.',
      scopeNote:
        'Covers the abstract data model of the W3C standard. Linked data, a practice for publishing data with it, is MS.MF; ontologies and vocabularies built on it are MS.VO.',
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
        'Covers the data model. A document database, the kind of system that implements it, is AS.DT. A document in the content sense, such as a report or contract managed as an item (MS.CM), is a different concept.',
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
        'Covers the data model. A key-value store, the kind of system that implements it, is AS.DT. A document model is a variant whose values can also be searched.',
      explanation:
        'The key-value model is the simplest way to store data: give a key, get a value. NIST SP 1500-1r2 describes a record consisting of a key and a string of data together in the value; the data is retrieved through the key, and the database software handles access to the value. Cattell describes key-value stores as holding values and an index to find them, based on a programmer-defined key, with insert, delete, and lookup operations. DeCandia and colleagues give the query model of one such store: simple reads and writes of a data item identified by a key, values stored as opaque blobs, no operations that span several items, and no relational schema. Cattell notes that these systems scale by distributing keys over nodes.',
      use: 'Use it for data always fetched by one identifier: sessions, shopping baskets, user preferences, caches, feature lookups. Design the key so it carries everything needed to find the value, and keep values small. Anything that must be found by another attribute needs a second structure.',
      example:
        'A web shop stores each shopping basket under the key basket:<session id>. Adding an item reads the basket, changes it, and writes it back; the store never looks inside.',
      watchOut:
        'Fact: Cattell notes that the key-value stores he surveyed offered no secondary indexes. Fact: DeCandia and colleagues chose this model because many services needed only primary-key access, and a relational database there would limit scale and availability. Inference: once questions need ranges or filters on values, the model pushes that work into the application.',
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
        'Fact: Buneman notes that semi-structured data were also called unstructured data, which NIST now uses for data with no predefined structure; read older texts with care. Fact: Buneman notes that even structured data can usefully be viewed as semi-structured, for browsing. Inference: self-describing data still need an agreed meaning for each field; the names alone do not supply it.',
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
      aliases: [{ term: 'database schema', type: 'synonym' }],
      definition:
        'A definition of the structure of a body of data, such as its record types, fields, data types, and constraints, kept apart from the data values it describes.',
      scopeNote:
        'Covers the structure of a data set or database. A metadata schema, a set of elements for describing resources, is MS.MF. A data model of a subject (DM.CL) may be turned into one or more schemas.',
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
        'Covers when structure is imposed. The opposite approach, enforcing a schema when data are written, has no entry yet. The data lake, an architecture that relies on it, is AS.AA.',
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
      id: 'schema-evolution',
      title: 'schema evolution',
      type: 'technique',
      aliases: [],
      definition:
        'The modification of the structure defined for a database or data set while the data already stored are kept and remain usable under the new structure.',
      scopeNote:
        'Covers planned change to a structure. Detecting unannounced changes in incoming data (schema drift) is DQ.VM; executing and deploying a change as part of delivery (schema migration) is IP.DO.',
      explanation:
        'Schemas change as needs change, and the data already held must survive. The consensus glossary of temporal database concepts says a database system supports schema evolution if it permits modification of the database schema without the loss of extant data; no support for previous schemas is required. Keeping and querying earlier versions is the stricter concept of schema versioning, which allows all data to be queried, retrospectively and prospectively, through user-definable version interfaces; versioning implies evolution, but not the reverse. Curino, Moon, and Zaniolo describe what each change involves: predicting and evaluating its effects, rewriting queries and applications to work on the new schema, and migrating the data. They express changes as schema modification operators, such as merging two tables, so that each step can be checked and old queries translated.',
      use: 'Plan each change as a small, reversible step: add before you remove, give new fields defaults, and keep old readers working until they have moved. Record every version of the schema. Where data are exchanged between systems, agree which changes count as compatible before making them.',
      example:
        'A customer table gains a preferred-name column with an empty default; applications start writing it; a month later the old nickname column is dropped once no query uses it.',
      watchOut:
        'Fact: Curino, Moon, and Zaniolo report that Wikipedia’s database went through more than 170 schema versions in four and a half years, and call schema evolution error-prone and time-consuming. Fact: the glossary notes some confusion over the term’s exact definition. Inference: a change that is safe for the database can still break a downstream reader that was not told. The only defining source read is the glossary, so the authority is emerging.',
      authority: 'established',
      status: 'draft',
      history: 'held: source unread: Hartung, Terwilliger and Rahm 2011, or another definer independent of Roddick',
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
  ],
  relations: [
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
    ['attribute', 'related_to', 'null', 'FIPS PUB 184 §2.45 defines null as an attribute value that is not applicable or not known for an instance, a second defining source for the DQ.DM entry.'],
    ['foreign-key', 'related_to', 'consistency-data-quality', 'Checking that every foreign key value matches an existing key is one consistency check (DQ.DM).'],
    ['normalisation-relational', 'confused_with', 'data-standardisation', 'Relational normalisation restructures tables; standardisation brings values into a common format (DQ.CR).'],
    ['dimension-table', 'confused_with', 'data-quality-dimension', 'A dimension table holds descriptive context in a dimensional model; a data quality dimension is an aspect of data quality. The DQ.DM entry\'s scope note already states the difference.'],
    ['dimensional-model', 'related_to', 'data-warehouse', 'Data warehouses commonly hold dimensional models (AS.AA).'],
    ['wide-column-model', 'confused_with', 'column-oriented-storage', 'The wide-column model groups data by row key into column families; columnar storage lays data out on disk column by column (AS.SE, C-DM16).'],
    ['schema-on-read', 'related_to', 'data-lake', 'A data lake is an architecture that relies on schema-on-read (AS.AA, C-AS17).'],
    ['schema-evolution', 'related_to', 'data-contract', 'A data contract between producer and consumers may fix which schema changes are allowed (GV.OA, C-DM23).'],
    // Cross-domain links (scripts/link-batch.ts)
  ],
};
