# Findings

**The single register of findings against the standard.** Every entries batch appends here (`prompts/ENTITIES.md` §4 and §6); only the lead author of a run writes. Gate C2 (`npm run check`) checks its form.

**Format.** One row per finding, columns in this order:

- *ID:* `F-001` upwards, in order, never reused.
- *Date:* ISO date raised.
- *Source:* `ENTITIES <date> verify`, `ENTITIES <date> author`, or `maintainer`.
- *Ref:* the entry references, nodes, or files it concerns (a candidate not yet admitted: its slug).
- *Rule:* the `STANDARD.md` rule IDs broken, comma-separated, or `Value` (value score) or `Process`. No finding without a rule.
- *Severity:* `major` (fails an admission gate E1 to E6, is factually wrong, or misrepresents a source), `minor` (breaks a content or relation rule), or `note` (an improvement, or a risk to watch).
- *Finding:* what is wrong, in one or two sentences.
- *Evidence:* where it shows: the field, the file and line, or the source and section read.
- *Action:* the smallest change that clears it.
- *Status:* `open`, `accepted`, `rejected`, `fixed`, `verified`, or `deferred`, optionally followed by a short note in parentheses (what changed, or why not).

This file holds one table and nothing else in table form. Cells never contain a pipe.

| ID | Date | Source | Ref | Rule | Severity | Finding | Evidence | Action | Status |
|---|---|---|---|---|---|---|---|---|---|
