# Data Reference Model

**An open, authoritative reference for modern data work.** The concepts, terms, techniques, patterns, and architectures a wide-breadth data expert needs, each defined once, placed once in one information model, sourced, connected, and given a permanent identifier. The application publishes it in four views: Library, Reference, Explorer, and Paths.

Why it exists and what it covers: [`docs/VISION.md`](docs/VISION.md). How it is built: [`docs/APPROACH.md`](docs/APPROACH.md).

## Status

**Phase 0 (set up) is done.** The engine runs on placeholder content: one domain, one sub-domain, one need and job, two entries, one link, one source, and one path. Every item is marked placeholder. No model decisions have been made. Next: Phase 1, the frameworks study (`prompts/STRUCTURE.md`).

## Run it

Needs Node 22.13 or later. The e2e and shift scripts drive a locally installed Chrome or Edge (or set `CHROME_PATH`).

```sh
npm install
npm run dev            # API + Vite dev server
npm run build && npm start   # production build on http://localhost:4317
npm run build:static         # the public website as static files in dist (what Vercel deploys)
npm run preview:static       # serve it locally as vercel.json says, on http://localhost:4330
DRM_PUBLIC=1 npm start       # self-hosting: the server read-only on all interfaces, strict headers
npm run check          # typecheck, lint, unit tests
npm run e2e            # build, then browser journeys on a throwaway database
npm run metrics        # model and entry metrics from the starter content
npm run mint -- GV.SM some-slug   # next identifiers for newly admitted entries (prompts/ENTITIES.md §5)
node scripts/shift.mjs # layout-shift audit (after a build)
```

Data lives in `data/drm.db` (override with `DRM_DB`). `npm run db:reset`, `db:check`, and `db:export` manage it.

## Provenance

The engine is a snapshot copy of ATLAS (`../Atlas`) at commit **`c1b886d4ca396d55976df25c4a94c591fbac54b5`**, taken 2026-11-25. It is not a fork or a shared package (`docs/APPROACH.md` §1). To port an engine fix, diff ATLAS from this commit (`git diff c1b886d -- server src scripts shared tests`), apply what applies, and update the commit here.

## Removed in Phase 0, for Phase 2 to rebuild against `docs/STANDARD.md`

These tests checked ATLAS content or ATLAS's own standard, so they were removed, not repointed:

| Removed | What it checked | Rebuild as |
|---|---|---|
| `tests/standard.test.ts` | ATLAS `STANDARD.md` §8 gates (L1 to L4, X1 to X5, X11) on the content; one ledger row per live entry in `docs/records/LEDGER.md`; every title and alias owned by one entry | **Rebuilt** (model 1.0): `tests/standard.test.ts` and `tests/model.test.ts` enforce the gates `STANDARD.md` §7 names, including title and alias uniqueness (E8). The ledger check is gate C2 (`tests/records.test.ts`, Phase 5): one row per live real entry in `docs/records/LEDGER.md`, in framework order |
| `tests/blind.test.ts`: "samples 30 entries from 30 distinct sub-domains" | Blind-placement sample size and reproducibility | The same, once entry references are minted (the sample's answer key names them); `scripts/blind.ts` `sample` must then skip sub-domains that hold no entries |
| `tests/library.test.ts` content counts | At least 30 and at most 300 entries, 7 domains with at least 5 entries each, at least 20 cross-domain links, at least 8 paths of at least 5 steps, at least 12 sub-domains, at least 6 jobs | The thresholds `STANDARD.md` sets. Today gate M4c bounds each written sub-domain (3 to 15 entries) and M4d reports unwritten ones; no library-wide count is tested yet |
| `tests/library.test.ts`: merged entry keeps the retired name as an alias | That a merged idea stays findable through its successor | An entry rule in `STANDARD.md`, tested on real retirements |
| Reference consistency on the real maps | Every entry has a reference matching its place; retired references resolve | **Rebuilt on the frozen hierarchy**: `tests/curation.test.ts` runs on the real domain and sub-domain references, with fixture entry references (minted in placement order inside the test) until real ones are issued after independent review. The real entry maps are checked by gate C1c (`tests/records.test.ts`), which fails until then |
| `scripts/metrics.ts` L3 "Share in Data, Software, AI" | ATLAS's STEM emphasis (`FRAMEWORK.emphasis`) | Whatever share rule `STANDARD.md` adopts, if any |

Also removed: ATLAS's release pipeline (`.claude/workflows/atlas-release.js`, `scripts/record.ts`, `tests/record.test.ts`), which saves records produced by ATLAS's review prompts. Phase 5 adds one entries prompt (`docs/APPROACH.md` §6). Port the pipeline then, if that prompt needs it.

The Phase 0 placeholder entries, link, source, and path are retired (`RETIRED_ENTRIES`); tests and journeys run on real entries. Two journey checks loosened for the placeholders are restored: Explorer "1 hop" shows fewer nodes than the whole graph, and the stage lens lights exactly the entries that act at that stage and dims the rest.

Journey checks still loosened, because entry references are not minted yet (they are issued after independent review). Each is marked `LOOSENED until minting` in `scripts/e2e.mjs`:
- Rows and cards show the permanent reference (`AB.CD-01`) rather than the record code, and `ENT-001` leads to a row showing it.
- The citation names the reference rather than the slug.

## Licence

- **Code:** MIT ([LICENSE](LICENSE)).
- **Content** (entries, sources, model documentation, and the published data): CC BY 4.0 ([LICENSE-CONTENT.md](LICENSE-CONTENT.md)). Cite the entry and version, for example "Data Reference Model v1.0, DQ.DM-01".

Security issues: see [SECURITY.md](SECURITY.md).
