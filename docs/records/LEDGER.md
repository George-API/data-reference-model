# Ledger

**The assurance record for every entry:** one row per live real entry, in framework order (`shared/framework.ts` PLACEMENTS), so anyone can see what was admitted, on what score, when it was last checked, and what the independent verifier found. Gate C2 (`npm run check`) keeps it in step with the content.

**Who writes.** The lead author of an entries batch (`prompts/ENTITIES.md` §6) adds, changes, and removes rows. A verifier never edits it; its verdict is copied here by the author.

**Columns.**
- *Ref, ID, Entry, Kind, Authority, Reviewed:* the entry's reference, persistent identifier, preferred term, kind, authority, and reviewed date, exactly as the content holds them.
- *Value:* the value score (`STANDARD.md` §3) as `total (breadth consequence frequency authority distinctness)`, each 1 to 3; admission needs 10 or more and distinctness above 1.
- *Verdict:* the verifier's verdict at the last review: `pass` (no finding left open) or `notes` (only minor or note findings left open, each with a recorded reason). An entry with an open major finding is not live.
- *Findings:* the finding IDs (`FINDINGS.md`) raised on the entry, comma-separated, or empty.

This file holds one table and nothing else in table form. Cells never contain a pipe.

| Ref | ID | Entry | Kind | Authority | Value | Reviewed | Verdict | Findings |
|---|---|---|---|---|---|---|---|---|
