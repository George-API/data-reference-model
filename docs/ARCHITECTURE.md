# Architecture

A local-first modular monolith: one Node process serves a JSON API over SQLite and the built React client. Data lives in `data/drm.db` (override with `DRM_DB`).

```
shared/   vocab.ts (vocabulary + API types, no deps) · schema.ts (zod validators, server-side)
server/   db.ts (connection, versioned migrations, daily backup) · assets.ts (CRUD, search, recent/saved)
          relations.ts · catalog.ts (domains, sources, meta, model) · paths.ts (learning paths)
          library.ts (import/export/seed/sync/integrity)
          app.ts (Hono routes + request guard) · main.ts (entry) · cli.ts (reset/check/export)
          content/ (starter library, typed, validated on load: entries/<domain-id>.ts holds each domain's entries
          and their side-A relations; sources.ts is the source registry; paths.ts the learning paths)
shared/   framework.ts: the hierarchy, facets, placements, references, and retirements (the information model's code form)
          identifiers.ts: persistent identifiers (DRM-NNNN) and the rules for them and the references
src/      lib/ (router, api cache, actions, toast, prefs) · components/ (AssetCard, Connections, RelationMap, ui) · views/ (Library, Inspector, AssetPage, Reference, FrameworkReference, Redirect, Landing, Explorer, Paths, About, Evidence, Help)
tests/    library.test.ts (data invariants, search) · curation.test.ts (references, retirement; fixture framework)
          api.test.ts (HTTP + request guard) · icons · design · blind · standard and model (the STANDARD.md gates)
          records.test.ts (identifiers on the real maps, mint, content layout, docs/records/)
scripts/  dev.mjs (API + Vite) · e2e.mjs (browser journeys on a throwaway DB) · shift.mjs (layout-shift audit)
          shoot.mjs (screenshots) · metrics.ts (model and entry metrics) · blind.ts (blind-placement inputs)
          mint.ts (next identifiers for admitted or moved entries)
```

## Data model

`domains`, `assets` (one primary domain, soft-delete via `deleted_at`), `asset_aliases`, `asset_domains` (secondary only), `sources`, `asset_sources` (with note), `relations` (typed, directional, `basis` direct/analogy, rationale required), `practice_items` / `practice_assets`, `subdomains` (each in one domain) and `purposes`, with `assets.subdomain_id` / `assets.purpose_id` (curated classification, synced from the starter; an entry's sub-domain must be in its home domain, enforced by integrity checks and cleared when the entry changes domain), `paths` / `path_steps` (curated, ordered, each step with a note), and personal state kept apart from content: `saved`, `recent` (capped at 30), `practice_attempts`.

**Record codes** (migration 3): `domains`, `assets`, `relations`, `sources`, `practice_items`, and `paths` each carry a unique `code` (`DOM-001`, `ENT-001`, `REL`, `SRC`, `PRC`, `PTH`). An `AFTER INSERT` trigger takes the next number from `code_seq`, so codes are never reused even after hard deletes. Export carries codes; import restores them and moves each sequence past the highest code. `assets_fts` is a derived FTS5 index rebuilt in the same transaction as each write; `checkIntegrity` verifies it.

**Invariants (enforced by schema + tests):** stable slug IDs that survive renames; unique live titles; no self-links or duplicate links (including reversed symmetric ones); cited sources can't be deleted (FK RESTRICT); practice items have exactly one correct option; import is all-or-nothing and re-runs integrity checks.

## Key decisions

| Decision | Why | Revisit when |
|---|---|---|
| Local Node server + better-sqlite3 (not in-browser SQLite/WASM) | Real FTS5, real files, simple backups (`VACUUM INTO`) | Needs to run without Node, or sync across devices |
| better-sqlite3 **12.x** | v13.2.0's bundled Windows prebuild segfaulted on Node 22.13; Node's built-in `node:sqlite` lacks FTS5 | v13 fixes Windows, or `node:sqlite` ships FTS5 |
| TypeScript 6.0 (not 7) | typescript-eslint 8.x supports TS < 6.1 | typescript-eslint supports TS 7 |
| Unstemmed FTS + light suffix folding | Porter stemmed "bias"→"bia" but "biases"→"bias", breaking prefix search; folding is predictable | Users need fuzzy/typo matching |
| URL is the only navigation state; ~60-line router | Search, filters, selection survive back/forward, reload, and deep links | Routes grow beyond a handful |
| Read-only HTTP API: only Save and recorded views write; content changes go through the starter bundle and the CLI (`db:reset`, import) | A reference catalogue has no editors in the app; less surface to secure and test | People edit entries in the app |
| Own storage keys and export format: `drm.db`, `DRM_DB`, `drm:prefs`, bundle `drm-library` version 2 | Libraries and exports from the source engine and this project can never be confused or imported into each other | — |
| Starter content is TS seed → same bundle format as import/export | One validated path; deterministic export (fixed timestamps, sorted) | Content is authored outside the repo |
| Starter sync at startup (`syncStarter`), skipped when the bundle hash is unchanged | New starter content reaches existing libraries without a reset; only items never edited (`updated_at = created_at`) are refreshed, deletions stay deleted | Users need to opt out of starter updates |
| `vocab.ts` / `schema.ts` split | Client bundle excludes zod (110 → 86 KB gzip); compile-time checks keep types and validators aligned | — |
| Connection map is one-hop, lineage-style (not a whole-library graph) | Shows meaning (builds on / foundation for / related) without a hairball; nodes are buttons, edges are measured SVG; narrow widths switch to an indented tree so lines never cross nodes | Users need multi-hop exploration |
| Explorer graph uses `d3-force`, laid out once and drawn still | Mature physics; a static layout avoids jitter and respects reduced motion; layout is deterministic for a given view (`src/lib/graphLayout.ts`, pinned by `tests/performance.test.ts`); labels are placed greedily to avoid overlaps. Views over 120 entries lay out in a Web Worker (the whole map froze a slow phone for 1.4 s), smaller ones inline; layouts are cached per view | Graph exceeds ~1,000 nodes (move to canvas rendering) |
| "How it works" leads with a conceptual model; storage schema is a disclosure | Readers need to know how to interpret entries, trust, and links, not how tables relate | — |
| Library-wide structure shown as matrices with visible counts (About, Information model) | Domain × domain and domain × type answer real questions and drill into entries; one-hue sequential shading, never colour alone | A question needs a different form |
| Domain colours from a validated categorical palette | Earlier hand-picked hues failed colour-blind and normal-vision separation checks | Domains exceed seven (the palette has eight validated slots) |
| UI noun is "entry"; code/schema keep `asset` | Consistent catalog language for users without a risky rename of tables, routes, and stable URLs | A larger refactor is needed anyway |
| Codes are a display key; slugs stay the primary key | Readable, sortable, database-like identifiers without breaking URLs, relations, or existing libraries | Codes need to be user-editable |
| Codes assigned by SQLite triggers + a sequence table | One rule for every insert path (seed, sync, editor, import); `max()+1` would reuse codes after hard deletes | — |
| Learning paths are curated content | Paths follow the starter version like other content | Users want to author paths |
| One design package in `src/styles.css` (tokens for colour, shape, depth; rules in `DESIGN.md`) | Earlier theme layers had drifted into ~30 one-off colours and 16 radii; one token set keeps the UI calm and consistent. Monochrome greys; hue only on the Explorer, where it encodes domains | A second theme is needed (extract tokens to a theme file) |
| Entry icons from Lucide, statically imported (`src/lib/entryIcons.ts`) | Every starter entry has a unique, meaningful icon (enforced by `tests/icons.test.ts`); anything else gets one neutral fallback. Static named imports bundle only these icons | Entries need user-chosen icons (store an icon name on the entry) |
| Migrations may run code (`run`) as well as SQL | Migration 4 repairs libraries that applied an early migration 3 by inspecting what exists; applied migrations are never edited | — |
| Request guard on the API | Any website can send "simple" POSTs to localhost; writes require JSON + loopback Origin; Host must be loopback (DNS rebinding) | Server is exposed beyond loopback (use the public perimeter) |
| The website is static files (`npm run build:static`, `vercel.json`) | Nothing runs on a server in production: every API answer is a JSON file built from the checked-in content (`server/static.ts`), and search runs in the browser (`shared/search.ts`), replicating FTS5 bm25 with the same weights. `tests/search.test.ts` checks scores against SQLite on the real catalogue; `npm run e2e:static` runs every journey on the build. Security model: `SECURITY.md` | Visitors need server-side features (accounts, live data) |
| Performance budgets checked by every build (`scripts/budget.mjs`) | Gzip limits on first-load JS, CSS, the largest lazy file, and the data a first visit to the static site fetches, with room for 500 entries. What keeps them: secondary views (About, Evidence, Explorer, Index, Help) load as their own files, fetched when the browser is idle; the static site's unfiltered Library reads a light `assets.json`, and the full-text `search.json` (about 6× larger) loads on the first search; fonts are preloaded from the HTML (`vite.config.ts`); off-screen Library rows skip layout (`content-visibility`). Raise a budget only with the reason recorded here. *Raised 2026-12-11:* first-load JS 170 to 175 KB at Release 1.0, because each of the 500 entries carries its own statically imported icon (171 KB measured); lazy icons would pop in and break the calm, shift-free first paint | A budget is exceeded by a change worth its cost |
| Public server mode (`DRM_PUBLIC=1`, self-hosting) | Any host may read; every write is refused with 405, so the site keeps no per-visitor state and nothing sent can change it; the client hides Save and records no views (`/api/meta` `readOnly`); no backups. Strict headers on every built response (`server/security.ts`: CSP with no inline script or third-party origin, no framing, HSTS, nosniff), mirrored in `vercel.json`; `tests/security.test.ts` pins both | Visitors need accounts or saved state |

## Deliberately not built

Drag-and-drop, collections, semantic search, user-authored paths, accounts/sync, scores or streaks. The connection list covers the core journey.

## Reuse

This engine is a snapshot copy of another catalogue's engine (source and commit in `README.md`). It is content-agnostic apart from the seams listed in that project's `docs/product/REUSE.md` §3; port engine fixes by diffing from the recorded commit (`docs/APPROACH.md` §1).
