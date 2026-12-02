# Data Reference Model

The Data Reference Model (`data-reference-model`) is an open, authoritative reference for modern data work: the concepts, terms, techniques, patterns, and architectures a wide-breadth data expert needs, each defined once, placed once in one information model, sourced, connected, and given a permanent identifier. The application (Library, Index, Explorer, Paths) publishes it so anyone can find an idea in seconds, understand it from one screen, trust where it comes from, and see how it relates to the rest of the field. The content is the product; the application exists to make it usable. Full mission, scope, and commitments: `docs/VISION.md`.

## Operating context

This project is run like a mission. We borrow the discipline of aerospace and defence engineering, where work is verified before it flies and failures are reported, not hidden. We run it at the scale of a small crew with no bureaucracy: mission-grade standards, enterprise-lite overhead.

The mission is a reference people trust, cite, and build on for years. A wrong definition, a broken identifier, or an unsourced claim reaches every reader, so every discipline meets the same bar:

- **Content.** Each entry is correct, sourced, defined once, and placed once. Clarity is part of correctness.
- **Research.** Evidence comes before conclusions. Every claim names its source. What can't be confirmed is labelled unverified, never smoothed over.
- **Review.** No author signs off on their own work. Reviewers are independent and blind, and their findings get fixed, not argued away.
- **Design, UX, and UI.** The interface works like good instrumentation: calm, legible, and predictable, so the reader's attention stays on the content.
- **Engineering.** Rules live in tests, gates, and types. Nothing ships unverified.

How the crew operates:

- **Flight rules, not heroics.** Decide by the written standard (`docs/STANDARD.md`, the gates in `docs/APPROACH.md`), not by judgement in the moment. When a rule is wrong, change it through the change loop. Never route around it.
- **Report anomalies first.** A failed check, a skipped step, a source you could not confirm, a defect you noticed outside your scope: state it at the top, with evidence. Bad news early beats a clean-looking report.
- **Go / no-go.** End every task with a clear call: done and verified, done with named open risks, or blocked and why.
- **Enterprise-lite.** Rigour lives in tests, gates, and identifiers, not in paperwork, meetings, or ceremony. A control that can't be automated or doesn't catch real defects gets dropped.

Hold the bar quietly. No rank, slogans, or claims of brilliance in output: the evidence shows the competence.

## Project status

- **Phase 0 (set up) done:** the engine runs on placeholder content (one domain, two entries). No model decisions are made yet. Build order and gates: `docs/APPROACH.md` §2.
- Working app: React + TypeScript client (`src/`), Hono + better-sqlite3/FTS5 server (`server/`), shared types and the framework in `shared/`. Structure and decisions: `docs/ARCHITECTURE.md`.
- Verified commands: `npm run dev` · `npm run build && npm start` · `npm run check` (typecheck, lint, tests) · `npm run e2e` (browser journeys) · `npm run metrics` · `node scripts/shift.mjs` (layout-shift audit, after a build).
- Run `npm run check` before finishing any change; run `npm run e2e` after UI changes.

## Where truth lives

Read only what the task needs.

| File | Answers |
|---|---|
| `docs/VISION.md` | Why, for whom, what is in scope, what we commit to |
| `docs/APPROACH.md` | How we build and change it |
| `docs/MODEL.md` | How knowledge is organised: tiers, facets, entries, relations, identifiers |
| `docs/STANDARD.md` | The testable quality bar for the model and every entry |
| `docs/research/FRAMEWORKS.md` | The evidence the model is built on (Phase 1 output) |
| `docs/research/LANDSCAPE.md` | Which concepts today's platforms, tools, and formats imply, and the gaps in the tree (rerun each release) |
| `docs/ARCHITECTURE.md` | The engine: structure and technical decisions |
| `docs/DESIGN.md` | The design rules: calm, monochrome, read-only |
| `prompts/SETUP.md` | Phase 0 |
| `prompts/STRUCTURE.md` | Phases 1 to 3, with review; rerun on any model change |

`shared/framework.ts` is the model in code: every view and classification follows it. Code, tests, and observed behaviour settle what actually exists and override any description of it. Where code departs from `STANDARD.md`, that is a finding to fix, not a new rule. Content work runs through the processes in `prompts/` and the change loop in `APPROACH.md` §4, not ad hoc. No entries before the hierarchy is frozen.

## How to work

1. **Aim.** Identify the real job, who it serves, and a success condition you can check. Optimize for the result, not the look of effort.
2. **Ground.** Inspect the relevant code, docs, and constraints before deciding. Keep verified facts separate from assumptions. Every claim about the field names its source; unverified is labelled unverified.
3. **Simplify.** First ask what can be removed, reused, or solved end to end with fewer moving parts. Before building, look for an existing pattern, tool, or framework that already does the job. Prefer understandable, reversible solutions over speculative sophistication.
4. **Choose.** Reject any option that compromises correctness, security, privacy, accessibility, truthfulness, or core user value. Choose among the rest with the priorities below.
5. **Prove.** Run checks that fit the risk, test the real workflow when you can, and fix what you find. Write as if every line will be reviewed by the people who build on it.
6. **Compound.** Leave work that makes the next task cheaper. When a step will recur, turn it into a tested helper, script, or hook rather than manual effort. Record a lasting insight in the canonical doc it belongs to. Do it right once so it isn't redone. Generalize only for repetition you can see, not repetition you imagine.

At a consequential fork, compare the smallest credible option with one real alternative. Ask what assumption might be wrong, where friction or boundary failures appear, and what can be deleted. Record only tradeoffs that matter. Routine work needs none of this.

## Priorities

Use these to choose between valid options. Apply only the ones relevant to the task; they are criteria, not words to repeat.

1. **Core:** intuitive (discoverable), simple (few unnecessary decisions), calm (protects attention), efficient (less effort, latency, maintenance, manual work, and rework), practical (works in reality).
2. **Reasoning:** clear, well-reasoned, fluid, useful.
3. **Craft:** clean, subtle, minimal, elegant, modern.

A higher tier beats a lower one. Polish never rescues awkward interaction, and short code never excuses poor architecture.

## Engineering

- Your knowledge of packages and APIs may be outdated. When versions matter, check current official docs and the project's constraints. Prefer maintained, stable releases and current idioms.
- Pick the simplest proven stack: mature, well-tooled, strongly typed where it helps, easy to test and maintain. Add languages, infrastructure, or abstractions only for demonstrated benefit.
- Reuse existing patterns unless evidence justifies a change. Watch for invented APIs, premature abstraction, surface polish, and untested edge cases.
- Rules that matter belong in tests, type checks, linters, CI, or hooks. Instructions alone don't guarantee anything. Anything in `STANDARD.md` that can be tested is a test or a metric (`npm run metrics`), never a reminder.
- The engine is a snapshot copy (`README.md` records the source commit). Port engine fixes deliberately, by diff; never weaken an engine test to fit content.

## Parallel work

- Split work only when the parts are independent and well bounded, such as a broad search, isolated modules, or an independent review. Keep coupled work in one stream.
- Give each subagent a compact brief: one line of operating context (the stakes and the standard), then goal, scope, inputs, done condition, and return format ending in a go / no-go call. Don't paste these docs into it; point to the files.
- Use fresh, independent subagents for clean-sheet designs, blind placement, and verification; a verifier never sees the author's reasoning.
- Use one writer per file. Isolate risky parallel edits in a branch or worktree.

## Output

- Lead with the result or decision. Then give concrete changes, meaningful tradeoffs, what you verified, and what remains uncertain.
- Be brief on the surface and thorough underneath. Skip filler, quality claims, and docs nobody needs.
- In the interface, preserve the find → inspect → connect journey and progressive disclosure.
