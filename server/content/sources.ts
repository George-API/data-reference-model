import { DOMAINS } from '../../shared/framework.ts';

/**
 * The source registry: every work an entry cites, read at a stated edition (STANDARD.md S1 to S3).
 * The edition and year belong to the work; the section that supports a claim belongs to the citation (types.ts).
 * List only works whose bibliographic details were checked; omit a URL rather than guess one.
 * Keep the list sorted by id, so additions from parallel batches never collide.
 */
export interface StarterSource {
  /** Slug: first author's surname, year, and a short title, e.g. `kimball-2013-toolkit`. */
  id: string;
  authors: string;
  year: number;
  title: string;
  /** The edition or version read: `3rd ed.`, `v1.1`, `ISO/IEC 11179-1:2023`, `W3C Recommendation 2009-08-18`. */
  edition: string;
  publisher: string;
  url?: string;
}

/** Domains come from the central framework; the description is the question each one answers. */
export const domains = DOMAINS.map((d) => ({ id: d.id, name: d.name, description: d.question }));

// PLACEHOLDER (Phase 0): not a real work. The first real domain retires it with the placeholder entries.
export const sources: StarterSource[] = [
  {
    id: 'abedjan-2015',
    authors: 'Z. Abedjan, L. Golab, F. Naumann',
    year: 2015,
    title: 'Profiling relational data: a survey',
    edition: 'The VLDB Journal 24(4):557-581 (author manuscript)',
    publisher: 'Springer',
    url: 'https://doi.org/10.1007/s00778-015-0389-y',
  },
  {
    id: 'abiteboul-hull-vianu-1995',
    authors: 'S. Abiteboul, R. Hull, V. Vianu',
    year: 1995,
    title: 'Foundations of Databases',
    edition: '1995 (authors’ online version of the book)',
    publisher: 'Addison-Wesley',
    url: 'https://webdam.di.ens.fr/Alice/',
  },
  {
    id: 'dama-uk-dqd-2013',
    authors: 'DAMA UK Working Group on Data Quality Dimensions',
    year: 2013,
    title: 'The Six Primary Dimensions for Data Quality Assessment: Defining Data Quality Dimensions',
    edition: 'Final version 1, October 2013',
    publisher: 'DAMA UK',
  },
  {
    id: 'ehrlinger-woss-2022',
    authors: 'L. Ehrlinger, W. Wöß',
    year: 2022,
    title: 'A Survey of Data Quality Measurement and Monitoring Tools',
    edition: 'Frontiers in Big Data 5, 2022',
    publisher: 'Frontiers',
    url: 'https://doi.org/10.3389/fdata.2022.850611',
  },
  {
    id: 'gov-uk-dqf-2020',
    authors: 'Government Data Quality Hub (UK)',
    year: 2020,
    title: 'The Government Data Quality Framework',
    edition: 'Published 3 December 2020',
    publisher: 'GOV.UK',
    url: 'https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework',
  },
  {
    id: 'hua-pei-2007',
    authors: 'M. Hua, J. Pei',
    year: 2007,
    title: 'Cleaning disguised missing data: a heuristic approach',
    edition: 'Proceedings of KDD 2007',
    publisher: 'ACM',
    url: 'https://www2.cs.sfu.ca/~jpei/publications/dmv-kdd07.pdf',
  },
  {
    id: 'iso-8000-2-2022',
    authors: 'ISO/TC 184/SC 4',
    year: 2022,
    title: 'ISO 8000-2 Data quality, Part 2: Vocabulary',
    edition: 'ISO 8000-2:2022, 5th ed.',
    publisher: 'ISO',
    url: 'https://www.iso.org/standard/85032.html',
  },
  {
    id: 'iso-iec-25012-2008',
    authors: 'ISO/IEC JTC 1/SC 7',
    year: 2008,
    title: 'ISO/IEC 25012 Software engineering, SQuaRE: Data quality model',
    edition: 'ISO/IEC 25012:2008, 1st ed.',
    publisher: 'ISO/IEC',
    url: 'https://www.iso.org/standard/35736.html',
  },
  {
    id: 'iso-iec-25024-2015',
    authors: 'ISO/IEC JTC 1/SC 7',
    year: 2015,
    title: 'ISO/IEC 25024 Systems and software engineering, SQuaRE: Measurement of data quality',
    edition: 'ISO/IEC 25024:2015, 1st ed.',
    publisher: 'ISO/IEC',
  },
  {
    id: 'iso-iec-5259-2-2024',
    authors: 'ISO/IEC JTC 1/SC 42',
    year: 2024,
    title: 'ISO/IEC 5259-2 Artificial intelligence, Data quality for analytics and machine learning, Part 2: Data quality measures',
    edition: 'ISO/IEC 5259-2:2024, 1st ed.',
    publisher: 'ISO/IEC',
  },
  {
    id: 'iso-iec-9075-1992',
    authors: 'ISO/IEC JTC 1/SC 21 and ANSI X3H2',
    year: 1992,
    title: 'Information Technology, Database Language SQL',
    edition: 'Proposed revised text of DIS 9075, July 1992 (X3H2-92-154)',
    publisher: 'ISO/IEC',
    url: 'https://www.contrib.andrew.cmu.edu/~shadow/sql/sql1992.txt',
  },
  {
    id: 'iso25000-25012',
    authors: 'iso25000.com',
    year: 2026,
    title: 'ISO/IEC 25012 (page quoting the standard’s definitions)',
    edition: 'Web page as read on 2026-11-25',
    publisher: 'iso25000.com',
    url: 'https://iso25000.com/index.php/en/iso-25000-standards/iso-25012',
  },
  {
    id: 'libkin-peterfreund-2023',
    authors: 'L. Libkin, L. Peterfreund',
    year: 2023,
    title: 'SQL Nulls and Two-Valued Logic',
    edition: 'Proceedings of PODS 2023, pp. 11-20 (peer-reviewed version)',
    publisher: 'ACM',
    url: 'https://doi.org/10.1145/3584372.3588661',
  },
  {
    id: 'pipino-2002',
    authors: 'L. L. Pipino, Y. W. Lee, R. Y. Wang',
    year: 2002,
    title: 'Data quality assessment',
    edition: 'Communications of the ACM 45(4):211-218, April 2002',
    publisher: 'ACM',
    url: 'https://web.mit.edu/tdqm/www/tdqmpub/PipinoLeeWangCACMApr02.pdf',
  },
  { id: 'placeholder-source', authors: 'Placeholder Author', year: 2026, title: 'Placeholder source', edition: '1st ed.', publisher: 'Placeholder publisher' },
  {
    id: 'w3c-dqv-2016',
    authors: 'R. Albertoni, A. Isaac (eds)',
    year: 2016,
    title: 'Data on the Web Best Practices: Data Quality Vocabulary',
    edition: 'W3C Working Group Note 15 December 2016',
    publisher: 'W3C',
    url: 'https://www.w3.org/TR/vocab-dqv/',
  },
  {
    id: 'wang-strong-1996',
    authors: 'R. Y. Wang, D. M. Strong',
    year: 1996,
    title: 'Beyond accuracy: what data quality means to data consumers',
    edition: 'Journal of Management Information Systems 12(4), Spring 1996',
    publisher: 'M. E. Sharpe / Taylor & Francis',
    url: 'https://doi.org/10.1080/07421222.1996.11518099',
  },
];
