# Design rules

The front end of an authoritative reference. Every visual item earns its place or goes.

## 1. Principles

1. **Content first.** The record is the interface. Chrome stays out of its way.
2. **Remove before adding.** If a line, label, colour, or control can go without loss, it goes.
3. **One signal per meaning.** Mark a state once, in one way.
4. **Calm.** No motion, tint, or weight change that does not carry information.

## 2. Colour

- **Greyscale only.** USWDS base greys and ink. Light: page `#ececea`, surface `#f8f8f6`, ink `#1b1b1b`. Dark mirrors it.
- **Three text tones:** `--text` (primary), `--text-2` (secondary), `--text-3` (metadata). Nothing else.
- **No hue anywhere**, including links, focus, selection, success, warning, and error. Tell states apart by wording, weight, or line.
- **Two exceptions:** the Explorer graph, where `--d1`…`--d7` separate domains (defined for `.explorer` only); and the landing page's *Open the Library* button, in NASA red (`--cta`, `#fc3d21`) with ink text for contrast.
- **Low contrast surfaces.** No pure white. Cards sit one step above the page.
- Colour lives in tokens in `src/styles.css`. Never a one-off value in a rule or component.

## 3. Space and structure

- **White space separates.** Not lines. No divider lines between page sections.
- **Lines only inside a card or table**, as hairlines (`--border`).
- **Align to the grid.** Consistent gaps (4, 8, 12, 16, 24px). No decorative padding.
- **Progressive disclosure.** Show the name; reveal detail on open, hover, or select.

## 4. Type

- IBM Plex Sans for text, Mono for codes and metadata, Serif for long reading only.
- **Page titles:** uppercase mono, small, tracked.
- **Weight:** 500 for body and labels, 600 for names. Weight never changes to show state.
- **Truncate** long names with an ellipsis. Never wrap metadata.

## 5. Metadata

- **Codes are the metadata.** Show the permanent reference (IN.TA-01) in mono `--text-3`, on one line.
- **No counts, versions, or subtitles** unless the user acts on them. One exception: the model version, once, in grey beside the header icons, because every citation names it.
- **No restating.** If the heading says it, the subtext goes.

## 6. Icons

- **Bare glyphs.** Transparent background, no tile, no fill, in every state.
- **Grey:** `--text-3` at rest, `--text` when active.
- **Only on end items** (entries) and a few actions. Section titles get none. Never decoration.
- **No dots or circles** as markers.

## 7. Controls

- **Square.** One small corner (`--r-sm`). No pills, no circles.
- **Current state:** a light grey tint and hairline. In the header, a thin underline. One treatment everywhere.
- **One primary action per page**, solid ink. Everything else is quiet and outlined.
- **On/off layers** mark only what is off (faded, struck through).
- **Dropdowns** use the grey `<Select>` from `ui.tsx`, never a native `<select>`.
- **Tooltips:** one site tooltip; anything with a `title` attribute gets it. Never an SVG `<title>`, which shows the browser's own box.
- **Scrollbars** thin, on a clear track.

## 8. Words

- **Brevity.** Labels in one or two words. Sentences only where they teach.
- **One search:** the Library's search, and no other. No per-page search boxes, filter rows, or view toggles unless absolutely warranted. It says "Search".
- **Plain British English.** No em dashes. No jargon the user did not bring.
- **Empty states** say what happened and one next step.

## 9. Read-only

The catalogue is authoritative. The interface offers no create, edit, or delete. Personal state (saved, recent) is the only write.

## 10. Check

Before shipping a UI change: `npm run build`, then `SHOOT_PORT=4401 node scripts/shoot.mjs <dir> / /library /index /explore ...` and look at light and dark (`SHOOT_FULL=1` for the whole page; in Git Bash, drop the leading slashes). `tests/design.test.ts` enforces the colour rule.
