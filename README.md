<a href="https://www.datareferencemodel.org">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/banner-dark.png">
    <img alt="The Index: all 300 entries of the Data Reference Model on one screen, by sub-domain and lifecycle stage, with personal data pinned and its six connections lit." src="docs/media/banner-light.png">
  </picture>
</a>

<p align="center">
  <a href="https://www.datareferencemodel.org"><b>datareferencemodel.org</b></a> ·
  <a href="https://www.datareferencemodel.org/library">Library</a> ·
  <a href="https://www.datareferencemodel.org/index">Index</a> ·
  <a href="https://www.datareferencemodel.org/explore">Explorer</a> ·
  <a href="https://www.datareferencemodel.org/evidence">Evidence</a>
</p>

<p align="center">
  <a href="LICENSE"><img alt="Code: MIT" src="https://img.shields.io/badge/code-MIT-11171c"></a>
  <a href="LICENSE-CONTENT.md"><img alt="Content: CC BY 4.0" src="https://img.shields.io/badge/content-CC%20BY%204.0-11171c"></a>
  <img alt="Model version 1.0" src="https://img.shields.io/badge/model-v1.0-5f7281">
</p>

# <img src="public/favicon.svg" alt="" height="30" align="top"> Data Reference Model

**One open reference for the core concepts of data work.** Governance, quality, modelling, architecture, integration, analytics, statistics, and machine learning are all in one model. Each concept is defined once, placed once, cited to its sources, linked to related ideas, and given a permanent identifier.

The same term often means different things in different frameworks, vendors, and teams. Definitions drift, and sources go missing. This project gives each idea one home, one definition you can trace to a source, and a reference you can cite.

## What's inside

Ten domains, each a question about data, divided into 56 sub-domains:

| | Domain | The question it answers |
|---|---|---|
| `GV` | Governance | Who decides about data, by what rules, to what end, and for how long is it kept? |
| `SP` | Security and privacy | How is data protected from misuse, and how are the rights of people in the data upheld? |
| `MS` | Metadata | What data exists, what does it mean, and where did it come from? |
| `DQ` | Data quality | Is data fit for its purpose, how do we know, and how is it made so? |
| `DM` | Data modelling | How should data be structured to represent a subject and serve its workload? |
| `AS` | Architecture | How are data systems arranged, and how do they store, query, and keep data consistent? |
| `IP` | Integration | How does data move and change between systems? |
| `AB` | Analytics | How is data turned into measures, analyses, and displays that people act on? |
| `ST` | Statistics | How are reliable conclusions drawn from data under uncertainty? |
| `ML` | Machine learning | How do systems learn from data to predict, find structure, retrieve, generate, or act, and how are they kept reliable? |

Every entry follows the same template:
- a one-sentence definition;
- an explanation, how to use it, an example, and what to watch out for;
- its lifecycle stages and kind;
- the **authority** behind the definition: *standard*, *established*, or *emerging*;
- the sources it cites, with edition and section;
- typed relations to other entries, such as "kind of", "part of", "requires", or "often confused with".

## Why trust it

- **Sourced.** Every definition cites its sources, with edition, year, and section. The standard requires sources that back each entry's authority level: a *standard* entry needs a defining standard, and *established* or *emerging* entries need two independent sources. Where authorities disagree, the entry says so.
- **Mapped to what the field already uses.** Each domain and sub-domain records how it corresponds to 17 frameworks, including DAMA-DMBOK, the EDM Council's DCAM and CDMC, SFIA, ISO/IEC standards, NIST frameworks, and the W3C data vocabularies.
- **Tested blind.** Fresh readers placed unseen terms using only the published rules, reaching 91.7% to 98.3% agreement on domains across five rounds. The caveats are on the Evidence page.
- **Checked by code.** The written quality bar ([`docs/STANDARD.md`](docs/STANDARD.md)) runs as tests and gates, so a broken rule fails the build.

The numbers, the frameworks, and the method are on the [Evidence](https://www.datareferencemodel.org/evidence) page.

## Use it

- **Read it** at [datareferencemodel.org](https://www.datareferencemodel.org). Search the [Library](https://www.datareferencemodel.org/library), see every entry on one screen in the [Index](https://www.datareferencemodel.org/index), follow connections in the [Explorer](https://www.datareferencemodel.org/explore), or follow a guided [Path](https://www.datareferencemodel.org/paths) for your role.
- **Take the data.** The whole catalogue is plain JSON: [`/api/export.json`](https://www.datareferencemodel.org/api/export.json), or one file per entry under `/api/assets/`.
- **Cite it.** Cite the entry and the model version, for example *Data Reference Model v1.0, data quality*. The Index gives each entry's citation with a copy button.

## Status

**Version 1.0, before the first public release.** The hierarchy is frozen. 300 entries are written, and independent blind reviewers are verifying them. A few dozen entries still need a defining source that matches their stated authority; the gate that checks this (A1 in [`docs/STANDARD.md`](docs/STANDARD.md)) must reach zero before release. Each entry receives its permanent identifier (for example `DQ.DM-01`) only after it passes review, so identifiers are not yet issued. Progress and open findings are tracked in [`docs/records/`](docs/records/).

## Run it locally

Needs Node 22.13 or later.

```sh
npm install
npm run dev              # the app with its local server, at http://localhost:5173
npm run build:static     # the public website as static files, in dist
npm run check            # typecheck, lint, and tests
```

The website has no server: every page reads static JSON built from the content in `server/content/`, and search runs in the browser. Locally, a Node server with SQLite adds saved entries and recently viewed. See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## Contribute

Corrections with a source are the most valuable contribution: a definition that is wrong, a missing authority, or a better example. Open an issue that names the entry and cites the source. Code and content changes go through [`CONTRIBUTING.md`](CONTRIBUTING.md). The scope and commitments are set out in [`docs/VISION.md`](docs/VISION.md), and the model itself in [`docs/MODEL.md`](docs/MODEL.md).

Security issues: please report them privately, as [`SECURITY.md`](SECURITY.md) explains.

## Licence

- **Code:** MIT ([`LICENSE`](LICENSE)).
- **Content** (entries, sources, the model documentation, and the published data): CC BY 4.0 ([`LICENSE-CONTENT.md`](LICENSE-CONTENT.md)). Reuse it freely with credit.
