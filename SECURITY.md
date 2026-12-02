# Security

## Reporting a vulnerability

Please report it privately through GitHub's **Report a vulnerability** button on this repository's Security tab, not in a public issue. Say what you found, how to reproduce it, and what it affects. We aim to reply within a week.

## Security model

The Data Reference Model ships in two editions. Each has its own perimeter.

### The website (datareferencemodel.org)

The public site is **static files only**: no server code, no database, and no accounts run in production.

| Layer | What it does | Where |
|---|---|---|
| Build | Every API answer is computed once from the checked-in content and written as JSON. The content is seeded fresh in memory, so nothing local reaches the site. Only slug-named paths are written. | `scripts/build-static.ts`, `server/static.ts` |
| Hosting | Vercel serves files from `dist`. Unknown page paths serve the app shell. `/api` and `/assets` are never rewritten, so a missing data file is a real 404. | `vercel.json` |
| Data in the browser | Requests map to files by slug only, so a crafted id cannot name another path. Every write is refused before any network call. Search runs locally over a downloaded index. | `src/lib/staticApi.ts`, `shared/search.ts` |
| Response headers | Strict CSP with no inline script, no third-party origins, no framing, `base-uri` and `form-action` closed. HSTS, `nosniff`, a strict referrer policy, a permissions policy that denies every device feature, and cross-origin isolation of opener and resources. | `server/security.ts`, mirrored in `vercel.json` |
| Content | Source links must be `http(s)://`, enforced when content is validated. The interface renders no HTML from content: no `dangerouslySetInnerHTML`. | `shared/schema.ts` |
| Privacy | No cookies, analytics, third-party scripts or fonts. Visitors leave no state: Save and recently viewed exist only in the local edition. | |

Visitors send nothing the site keeps. The remaining surface is the hosting provider and the integrity of the repository and build.

### The local edition (`npm start`)

A Node server with SQLite, for authoring and personal use.

- It binds to loopback (127.0.0.1) only.
- It refuses requests whose `Host` is not loopback, which defends against DNS rebinding.
- Writes need a JSON content type, so a cross-site request needs a CORS preflight, which is never granted. A cross-site `Origin` is refused.
- The only writes are personal state: saved entries and recent views. Content changes go through the CLI and the starter bundle.
- The integrity check runs in the CLI (`npm run db:check`) and on import. It is not served over HTTP.

`DRM_PUBLIC=1 npm start` runs the same server as a read-only public site (every write returns 405) for self-hosting. The website does not use it.

## What the tests pin

- `tests/security.test.ts`:
  - read-only mode refuses every write;
  - the local perimeter refuses foreign hosts;
  - the integrity route is gone;
  - the headers are on every response, including errors;
  - the CSP has no `unsafe-*` or remote origin;
  - `vercel.json` serves exactly the same headers.
- `tests/search.test.ts`:
  - browser search finds the same entries with the same bm25 scores as SQLite on the real catalogue;
  - static files are slug-named only.
- `npm run e2e:static`:
  - every browser journey passes against the built static site, served under `vercel.json`'s rules (`scripts/serve-static.mjs`);
  - no console errors, which includes no CSP violations.

## Not covered

- **Volumetric abuse and DDoS** are left to the host (Vercel's platform mitigation and firewall). Nothing in the site has a per-request cost beyond serving a file.
- **Supply chain:**
  - Dependencies are pinned by `package-lock.json` and installed with `npm ci`.
  - Run `npm audit` before each release.
  - Enabling Dependabot alerts on the repository is recommended.
