# Prompt: set up (Phase 0)

**Use:** run once, in this folder, with `../Atlas` present.

---

You are setting up the Data Reference Model (`data-reference-model`), an open reference for modern data work, on the ATLAS engine.

**Read first:** `docs/VISION.md`, `docs/APPROACH.md`, `../Atlas/docs/product/REUSE.md`, and `../Atlas/CLAUDE.md`.

**Goal:** the ATLAS engine running here with no ATLAS content or ATLAS docs, ready for Phase 1. Make no model decisions: no domains, facets, or entries.

**Steps.**
1. **Snapshot.**
   - In `../Atlas`, confirm the tree is clean and record `git rev-parse HEAD`.
   - Extract `git archive HEAD` into a temporary folder, then copy it in here. Never overwrite `docs/` or `prompts/` in this folder.
   - `git init`.
2. **Docs.**
   - Keep only `docs/product/ARCHITECTURE.md` and `docs/product/DESIGN.md`, moved to `docs/`, with ATLAS-specific lines generalised.
   - Drop the rest of ATLAS's `docs/`: foundation, prompts, records, and the other product docs. Our four docs in `docs/` replace them (`APPROACH.md` §6).
3. **Strip the content; keep the shapes.**
   - `server/content/`: one placeholder domain, sub-domain, job, two entries, one relation, one source, and one path, all marked placeholder.
   - `shared/framework.ts`: cut to match. Set `FRAMEWORK` to the name `Data Reference Model`, a one-line placeholder thesis, and `exampleEntry`. Empty the reference maps and retirements.
   - `src/lib/entryIcons.ts`: the placeholders only.
4. **Rename the package and storage keys.** Set `package.json` `name` to `data-reference-model`. Rename the storage keys in `REUSE.md` §3 to `drm.db`, `DRM_DB`, `drm-library`, and `drm:prefs`, and bump the export format version, so ATLAS and this project's data can never mix.
5. **Identity.**
   - Write `CLAUDE.md`: the mission from `VISION.md`, the doc map from `APPROACH.md` §6, and the method, priorities, engineering, and output sections from ATLAS's `CLAUDE.md`, made generic.
   - Write `README.md`: what this is, how to run it, and the ATLAS snapshot commit.
6. **Tests.**
   - Point the content-count tests and the e2e journeys at the placeholders.
   - Remove ATLAS-content tests, such as the standard and blind-placement fixtures, and list them in `README.md` for Phase 2 to rebuild against `STANDARD.md`.
   - Never weaken an engine test.
7. **Prove it.**
   - Run `npm install`, `npm run check`, `npm run build`, and `npm run e2e`.
   - Run `npm run dev` and look at Library, Reference, Explorer, and Paths.

**Done when:**
- check and e2e pass;
- `grep -ri "atlas\|intelligence"` finds only `README.md`'s provenance line and deliberate mentions;
- the first commit names the ATLAS snapshot.

**Return:**
- the snapshot commit;
- what was removed;
- the tests left for Phase 2;
- anything ATLAS-specific in the engine that `REUSE.md` §3 does not list. Add it to that list in ATLAS as well.
