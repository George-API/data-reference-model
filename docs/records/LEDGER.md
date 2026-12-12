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
| GV.SM-01 | DRM-0001 | data strategy | design | emerging | 11 (3 2 2 1 3) | 2026-11-25 | notes | F-453 |
| GV.SM-02 | DRM-0002 | maturity model | design | established | 10 (2 2 1 2 3) | 2026-11-25 | pass |  |
| GV.SM-03 | DRM-0003 | data literacy | concept | established | 11 (2 2 2 2 3) | 2026-11-25 | pass |  |
| GV.SM-04 | DRM-0004 | AI literacy (AI Act, EU) | concept | standard | 11 (2 3 1 3 2) | 2026-11-25 | pass |  |
| GV.SM-05 | DRM-0005 | data monetisation | practice | established | 10 (2 2 1 2 3) | 2026-11-25 | pass |  |
| GV.SM-06 | DRM-0006 | data lifecycle | concept | standard | 13 (3 2 2 3 3) | 2026-12-10 | pass |  |
| GV.SM-07 | DRM-0440 | data management | practice | emerging | 13 (3 2 3 3 2) | 2026-12-10 | notes | F-480 |
| GV.DR-01 | DRM-0007 | data governance | practice | standard | 15 (3 3 3 3 3) | 2026-11-25 | pass |  |
| GV.DR-02 | DRM-0008 | policy (organisational) | design | standard | 12 (3 2 2 3 2) | 2026-11-25 | notes | F-454 |
| GV.DR-03 | DRM-0009 | data standard | practice | emerging | 10 (3 2 2 1 2) | 2026-12-10 | pass |  |
| GV.DR-04 | DRM-0010 | policy as code | practice | standard | 11 (2 2 2 3 2) | 2026-12-10 | notes | F-434, F-479 |
| GV.DR-05 | DRM-0441 | AI governance | practice | standard | 12 (2 3 2 3 2) | 2026-11-25 | notes | F-576, F-589 |
| GV.DR-06 | DRM-0442 | information governance | practice | emerging | 11 (2 3 1 3 2) | 2026-12-11 | notes | F-587 |
| GV.DR-07 | DRM-0443 | data management operating model | concept | standard | 11 (2 2 1 3 3) | 2026-12-12 | notes | F-591, F-592, F-597 |
| GV.OA-01 | DRM-0011 | data mesh | practice | emerging | 11 (3 2 2 1 3) | 2026-11-25 | notes | F-436 |
| GV.OA-02 | DRM-0012 | data product | design | emerging | 12 (3 2 3 1 3) | 2026-12-10 | notes | F-487 |
| GV.OA-03 | DRM-0444 | data ownership | practice | standard | 12 (3 2 2 3 2) | 2026-11-25 | pass |  |
| GV.OA-04 | DRM-0445 | data stewardship | practice | emerging | 13 (3 2 3 3 2) | 2026-11-25 | notes | F-584, F-589 |
| GV.OA-05 | DRM-0446 | data sharing agreement | practice | standard | 12 (2 3 2 3 2) | 2026-11-25 | notes | F-582, F-589 |
| GV.OA-06 | DRM-0447 | data contract | practice | emerging | 10 (3 2 2 1 2) | 2026-11-25 | notes | F-580, F-589 |
| GV.ET-01 | DRM-0013 | transparency (AI) | concept | standard | 10 (2 2 1 3 2) | 2026-11-25 | pass |  |
| GV.ET-02 | DRM-0014 | AI system impact assessment | technique | standard | 11 (2 3 1 3 2) | 2026-11-25 | pass |  |
| GV.ET-03 | DRM-0015 | explainability | concept | standard | 12 (2 3 2 3 2) | 2026-12-10 | pass |  |
| GV.ET-04 | DRM-0016 | human oversight | practice | emerging | 11 (2 3 2 1 3) | 2026-12-10 | notes | F-487 |
| GV.ET-05 | DRM-0017 | disparate impact | concept | emerging | 10 (2 3 1 1 3) | 2026-12-10 | notes | F-487 |
| GV.ET-06 | DRM-0448 | trustworthy AI | concept | standard | 12 (2 3 2 3 2) | 2026-11-25 | notes | F-588 |
| GV.ET-07 | DRM-0449 | fairness (AI) | concept | standard | 12 (2 3 2 3 2) | 2026-11-25 | notes | F-586, F-589 |
| GV.ET-08 | DRM-0450 | algorithmic bias | concept | standard | 12 (2 3 2 3 2) | 2026-11-25 | notes | F-578, F-579, F-589 |
| GV.ET-09 | DRM-0451 | data ethics | concept | standard | 12 (2 3 2 3 2) | 2026-12-11 | notes | F-581 |
| GV.RC-01 | DRM-0018 | compliance obligation | concept | standard | 13 (2 3 2 3 3) | 2026-11-25 | pass |  |
| GV.RC-02 | DRM-0019 | management system | practice | standard | 11 (2 2 1 3 3) | 2026-11-25 | pass |  |
| GV.RC-03 | DRM-0020 | control (risk) | concept | standard | 11 (2 2 2 3 2) | 2026-11-25 | pass |  |
| GV.RC-04 | DRM-0021 | conformity assessment (AI Act, EU) | technique | standard | 12 (2 3 1 3 3) | 2026-11-25 | pass |  |
| GV.RC-05 | DRM-0022 | risk assessment | technique | standard | 14 (3 3 2 3 3) | 2026-12-10 | notes | F-487 |
| GV.RC-06 | DRM-0023 | compliance audit | practice | standard | 13 (2 3 2 3 3) | 2026-12-10 | pass |  |
| GV.RC-07 | DRM-0024 | supply chain risk | concept | standard | 13 (2 3 2 3 3) | 2026-12-10 | pass |  |
| GV.RC-08 | DRM-0452 | AI risk management | practice | standard | 12 (2 3 2 3 2) | 2026-11-25 | notes | F-577, F-589 |
| GV.RC-09 | DRM-0453 | data sovereignty | concept | established | 10 (2 3 1 2 2) | 2026-12-11 | notes | F-583 |
| GV.RR-01 | DRM-0025 | record (records management) | concept | standard | 11 (2 3 1 3 2) | 2026-11-25 | pass |  |
| GV.RR-02 | DRM-0026 | records management | practice | standard | 12 (2 3 2 3 2) | 2026-11-25 | pass |  |
| GV.RR-03 | DRM-0027 | retention schedule | design | standard | 12 (2 3 2 3 2) | 2026-11-25 | notes | F-440 |
| GV.RR-04 | DRM-0028 | disposition | technique | standard | 11 (2 3 1 3 2) | 2026-11-25 | notes | F-438 |
| GV.RR-05 | DRM-0029 | appraisal (records) | technique | emerging | 10 (1 3 2 1 3) | 2026-12-10 | pass |  |
| GV.RR-06 | DRM-0030 | electronic discovery | practice | standard | 13 (2 3 2 3 3) | 2026-12-10 | pass |  |
| GV.RR-07 | DRM-0031 | media sanitization | technique | standard | 13 (2 3 2 3 3) | 2026-12-10 | notes | F-492 |
| GV.RR-08 | DRM-0032 | archiving | technique | standard | 11 (2 2 2 3 2) | 2026-12-10 | pass |  |
| GV.RR-09 | DRM-0454 | digital preservation | practice | standard | 11 (2 3 1 3 2) | 2026-11-25 | notes | F-585, F-589 |
| SP.CL-01 | DRM-0033 | information security | concept | standard | 14 (3 3 3 3 2) | 2026-12-02 | pass |  |
| SP.CL-02 | DRM-0034 | confidentiality | concept | standard | 13 (3 3 2 3 2) | 2026-12-02 | pass |  |
| SP.CL-03 | DRM-0035 | integrity (security) | concept | standard | 13 (3 3 2 3 2) | 2026-12-02 | pass |  |
| SP.CL-04 | DRM-0036 | data classification (security) | technique | standard | 14 (3 3 2 3 3) | 2026-12-02 | pass |  |
| SP.CL-05 | DRM-0037 | security label | concept | standard | 12 (3 2 2 3 2) | 2026-12-02 | pass |  |
| SP.CL-06 | DRM-0038 | availability (security) | concept | standard | 13 (3 3 2 3 2) | 2026-12-10 | pass |  |
| SP.CL-07 | DRM-0039 | authenticity (security) | concept | standard | 11 (2 2 2 3 2) | 2026-12-10 | pass |  |
| SP.CL-08 | DRM-0040 | non-repudiation | concept | standard | 11 (2 2 1 3 3) | 2026-12-10 | pass |  |
| SP.CL-09 | DRM-0041 | threat | concept | standard | 14 (3 3 3 3 2) | 2026-12-10 | pass |  |
| SP.CL-10 | DRM-0042 | vulnerability | concept | standard | 14 (3 3 3 3 2) | 2026-12-10 | pass |  |
| SP.CL-11 | DRM-0043 | data loss prevention | design | emerging | 11 (2 3 2 1 3) | 2026-12-10 | pass |  |
| SP.CL-12 | DRM-0413 | data security | concept | standard | 14 (3 3 3 3 2) | 2026-12-11 | notes | F-505 |
| SP.AC-01 | DRM-0044 | access control | concept | standard | 15 (3 3 3 3 3) | 2026-12-02 | pass |  |
| SP.AC-02 | DRM-0045 | authentication | technique | standard | 14 (3 3 3 3 2) | 2026-12-02 | notes | F-437 |
| SP.AC-03 | DRM-0046 | authorisation | concept | standard | 14 (3 3 3 3 2) | 2026-12-02 | notes | F-430 |
| SP.AC-04 | DRM-0047 | least privilege | concept | established | 13 (3 3 2 2 3) | 2026-12-02 | notes | F-431, F-439 |
| SP.AC-05 | DRM-0048 | role-based access control | design | standard | 13 (3 2 3 3 2) | 2026-12-02 | pass |  |
| SP.AC-06 | DRM-0049 | attribute-based access control | design | standard | 11 (2 2 2 3 2) | 2026-12-02 | pass |  |
| SP.AC-07 | DRM-0050 | audit trail | concept | standard | 13 (3 3 2 3 2) | 2026-12-02 | pass |  |
| SP.AC-08 | DRM-0051 | separation of duties | concept | standard | 13 (3 3 2 3 2) | 2026-12-10 | pass |  |
| SP.AC-09 | DRM-0052 | multi-factor authentication | technique | standard | 15 (3 3 3 3 3) | 2026-12-10 | pass |  |
| SP.AC-10 | DRM-0053 | discretionary access control | design | standard | 11 (2 2 2 3 2) | 2026-12-10 | notes | F-490 |
| SP.AC-11 | DRM-0054 | mandatory access control | design | standard | 10 (2 2 1 3 2) | 2026-12-10 | notes | F-490 |
| SP.AC-12 | DRM-0055 | insider threat | concept | emerging | 11 (2 3 2 1 3) | 2026-12-10 | pass |  |
| SP.CR-01 | DRM-0056 | encryption | technique | standard | 13 (2 3 2 3 3) | 2026-12-02 | pass |  |
| SP.CR-02 | DRM-0057 | cryptographic key | concept | standard | 12 (2 3 2 3 2) | 2026-12-02 | pass |  |
| SP.CR-03 | DRM-0058 | key management | technique | standard | 12 (2 3 2 3 2) | 2026-12-02 | pass |  |
| SP.CR-04 | DRM-0059 | cryptographic hash function | concept | standard | 12 (3 2 2 3 2) | 2026-12-02 | pass |  |
| SP.CR-05 | DRM-0060 | cryptographic erase | technique | standard | 10 (1 3 1 3 2) | 2026-12-02 | notes | F-435 |
| SP.CR-06 | DRM-0061 | public-key cryptography | technique | standard | 13 (2 3 2 3 3) | 2026-12-10 | pass |  |
| SP.CR-07 | DRM-0062 | digital signature | concept | standard | 13 (2 3 2 3 3) | 2026-12-10 | pass |  |
| SP.CR-08 | DRM-0063 | block cipher | concept | standard | 10 (1 2 1 3 3) | 2026-12-10 | notes | F-491 |
| SP.DI-01 | DRM-0064 | de-identification | technique | standard | 14 (3 3 2 3 3) | 2026-12-02 | pass |  |
| SP.DI-02 | DRM-0065 | pseudonymisation | technique | standard | 13 (3 3 2 3 2) | 2026-12-02 | pass |  |
| SP.DI-03 | DRM-0066 | anonymisation | technique | standard | 13 (3 3 2 3 2) | 2026-12-02 | pass |  |
| SP.DI-04 | DRM-0067 | quasi-identifier | concept | standard | 13 (2 3 2 3 3) | 2026-12-02 | pass |  |
| SP.DI-05 | DRM-0068 | k-anonymity | concept | established | 10 (1 3 1 2 3) | 2026-12-02 | pass |  |
| SP.DI-06 | DRM-0069 | differential privacy | concept | standard | 12 (2 3 1 3 3) | 2026-12-02 | pass |  |
| SP.DI-07 | DRM-0070 | re-identification risk | concept | standard | 13 (2 3 2 3 3) | 2026-12-10 | pass |  |
| SP.DI-08 | DRM-0071 | data masking | technique | emerging | 12 (3 3 3 1 2) | 2026-12-10 | pass |  |
| SP.DI-09 | DRM-0072 | tokenization (data protection) | technique | emerging | 10 (2 3 2 1 2) | 2026-12-10 | pass |  |
| SP.DI-10 | DRM-0073 | synthetic data | concept | emerging | 10 (2 2 2 1 3) | 2026-12-10 | notes | F-487 |
| SP.DI-11 | DRM-0368 | federated learning | technique | standard | 10 (2 2 1 3 2) | 2026-12-10 | notes | F-467, F-475 |
| SP.PR-01 | DRM-0074 | personal data | concept | standard | 15 (3 3 3 3 3) | 2026-12-02 | pass |  |
| SP.PR-02 | DRM-0075 | data subject | concept | standard | 11 (2 2 2 3 2) | 2026-12-02 | pass |  |
| SP.PR-03 | DRM-0076 | consent | concept | standard | 13 (2 3 2 3 3) | 2026-12-02 | pass |  |
| SP.PR-04 | DRM-0077 | purpose limitation | concept | standard | 13 (3 3 2 3 2) | 2026-12-02 | pass |  |
| SP.PR-05 | DRM-0078 | data minimisation | concept | standard | 13 (3 3 2 3 2) | 2026-12-02 | pass |  |
| SP.PR-06 | DRM-0079 | privacy impact assessment | technique | standard | 13 (3 3 1 3 3) | 2026-12-02 | pass |  |
| SP.PR-07 | DRM-0080 | privacy risk | concept | standard | 13 (3 3 2 3 2) | 2026-12-10 | pass |  |
| SP.PR-08 | DRM-0081 | privacy by design | practice | emerging | 12 (3 3 2 1 3) | 2026-12-10 | pass |  |
| SP.PR-09 | DRM-0414 | data privacy | concept | standard | 13 (3 3 2 3 2) | 2026-12-11 | pass |  |
| SP.PR-10 | DRM-0415 | lawful basis (for processing) | concept | emerging | 10 (2 3 2 1 2) | 2026-12-11 | pass |  |
| SP.PR-11 | DRM-0416 | personal data breach | concept | standard | 11 (2 3 1 3 2) | 2026-12-11 | notes | F-513 |
| MS.MF-01 | DRM-0082 | metadata | concept | standard | 14 (3 2 3 3 3) | 2026-11-25 | pass |  |
| MS.MF-02 | DRM-0083 | metadata registry | design | standard | 10 (2 2 1 3 2) | 2026-11-25 | pass |  |
| MS.MF-03 | DRM-0084 | persistent identifier | concept | emerging | 10 (2 2 2 1 3) | 2026-11-25 | notes | F-429 |
| MS.MF-04 | DRM-0085 | descriptive metadata | concept | emerging | 11 (2 2 2 3 2) | 2026-12-10 | notes | F-459 |
| MS.MF-05 | DRM-0086 | administrative metadata | concept | emerging | 10 (2 2 1 3 2) | 2026-12-10 | notes | F-460, F-466, F-477 |
| MS.MF-06 | DRM-0087 | technical metadata | concept | emerging | 13 (3 2 3 3 2) | 2026-12-10 | notes | F-458 |
| MS.MF-07 | DRM-0417 | business metadata | concept | standard | 12 (3 2 2 3 2) | 2026-12-11 | pass |  |
| MS.MF-08 | DRM-0418 | metadata repository | design | standard | 10 (2 2 1 3 2) | 2026-12-11 | pass |  |
| MS.MF-09 | DRM-0455 | metadata management | practice | standard | 13 (3 2 2 3 3) | 2026-12-11 | pass |  |
| MS.VO-01 | DRM-0088 | controlled vocabulary | design | standard | 12 (3 2 2 3 2) | 2026-11-25 | pass |  |
| MS.VO-02 | DRM-0089 | taxonomy | design | standard | 11 (2 2 2 3 2) | 2026-11-25 | pass |  |
| MS.VO-03 | DRM-0090 | thesaurus | design | standard | 10 (2 2 1 3 2) | 2026-11-25 | pass |  |
| MS.VO-04 | DRM-0091 | ontology | design | standard | 10 (2 2 1 3 2) | 2026-11-25 | pass |  |
| MS.VO-05 | DRM-0092 | data dictionary | design | standard | 13 (3 2 3 3 2) | 2026-11-25 | notes | F-426 |
| MS.VO-06 | DRM-0093 | data element | concept | standard | 13 (3 2 3 3 2) | 2026-11-25 | pass |  |
| MS.VO-07 | DRM-0094 | business rule | concept | standard | 12 (3 2 2 3 2) | 2026-11-25 | pass |  |
| MS.VO-08 | DRM-0456 | business glossary | design | emerging | 10 (3 2 2 1 2) | 2026-11-25 | notes | F-532, F-533 |
| MS.VO-09 | DRM-0457 | vocabulary mapping | technique | standard | 10 (2 2 1 3 2) | 2026-11-25 | notes | F-445, F-543, F-544 |
| MS.VO-10 | DRM-0458 | knowledge graph | design | emerging | 10 (2 2 2 2 2) | 2026-12-10 | pass |  |
| MS.CD-01 | DRM-0095 | data catalogue | design | standard | 12 (3 2 2 3 2) | 2026-11-25 | pass |  |
| MS.CD-02 | DRM-0096 | dataset | concept | standard | 14 (3 2 3 3 3) | 2026-11-25 | pass |  |
| MS.CD-03 | DRM-0097 | distribution (dataset) | concept | standard | 12 (2 2 2 3 3) | 2026-11-25 | pass |  |
| MS.CD-04 | DRM-0098 | data asset | concept | standard | 12 (3 2 2 3 2) | 2026-12-10 | notes | F-464, F-466 |
| MS.CD-05 | DRM-0459 | FAIR principles | concept | emerging | 10 (3 2 1 1 3) | 2026-11-25 | notes | F-538, F-556 |
| MS.CD-06 | DRM-0460 | dataset discovery | technique | established | 11 (3 2 2 2 2) | 2026-11-25 | notes | F-536, F-537 |
| MS.CD-07 | DRM-0461 | critical data element | concept | emerging | 10 (2 3 2 1 2) | 2026-12-11 | notes | F-534, F-535 |
| MS.LP-01 | DRM-0099 | provenance | concept | standard | 12 (3 2 2 3 2) | 2026-11-25 | pass |  |
| MS.LP-02 | DRM-0100 | data lineage | concept | standard | 13 (3 2 3 3 2) | 2026-11-25 | pass |  |
| MS.LP-03 | DRM-0101 | impact analysis | technique | standard | 14 (3 3 2 3 3) | 2026-11-25 | notes | F-427 |
| MS.LP-04 | DRM-0102 | derivation (provenance) | concept | standard | 10 (2 2 1 3 2) | 2026-11-25 | pass |  |
| MS.LP-05 | DRM-0103 | primary source | concept | standard | 11 (2 2 1 3 3) | 2026-11-25 | pass |  |
| MS.MR-01 | DRM-0104 | master data | concept | standard | 14 (3 3 3 3 2) | 2026-11-25 | notes | F-428 |
| MS.MR-02 | DRM-0105 | reference data | concept | established | 11 (3 2 2 2 2) | 2026-11-25 | pass |  |
| MS.MR-03 | DRM-0106 | data fusion (integration) | technique | emerging | 10 (2 2 2 1 3) | 2026-11-25 | pass |  |
| MS.MR-04 | DRM-0107 | system of record | design | standard | 12 (3 2 2 3 2) | 2026-12-10 | pass |  |
| MS.MR-05 | DRM-0462 | master data management | practice | established | 13 (3 3 2 2 3) | 2026-11-25 | notes | F-540, F-541, F-542 |
| MS.MR-06 | DRM-0463 | golden record | concept | established | 11 (3 2 2 2 2) | 2026-11-25 | notes | F-495, F-539 |
| MS.MR-07 | DRM-0464 | reference data management | practice | standard | 11 (2 2 2 3 2) | 2026-12-11 | pass |  |
| MS.CM-01 | DRM-0108 | content management | practice | emerging | 10 (2 2 3 1 2) | 2026-11-25 | pass |  |
| MS.CM-02 | DRM-0109 | document (content) | concept | standard | 10 (2 1 2 3 2) | 2026-11-25 | pass |  |
| MS.CM-03 | DRM-0110 | subject indexing | technique | standard | 12 (2 2 2 3 3) | 2026-11-25 | pass |  |
| MS.CM-04 | DRM-0111 | document version | concept | standard | 11 (2 2 2 3 2) | 2026-11-25 | pass |  |
| MS.CM-05 | DRM-0112 | optical character recognition | technique | emerging | 11 (2 2 2 2 3) | 2026-12-10 | pass |  |
| MS.CM-06 | DRM-0113 | information extraction | technique | established | 11 (2 2 2 2 3) | 2026-12-10 | pass |  |
| MS.CM-07 | DRM-0114 | markup language | design | emerging | 10 (2 1 2 2 3) | 2026-12-10 | pass |  |
| DQ.DM-01 | DRM-0115 | data quality | concept | emerging | 13 (3 3 3 1 3) | 2026-11-25 | pass |  |
| DQ.DM-02 | DRM-0116 | data quality dimension | concept | emerging | 12 (3 2 3 1 3) | 2026-11-25 | pass |  |
| DQ.DM-03 | DRM-0117 | accuracy (data quality) | concept | emerging | 13 (3 3 3 2 2) | 2026-11-25 | pass |  |
| DQ.DM-04 | DRM-0118 | completeness | concept | emerging | 13 (3 2 3 2 3) | 2026-11-25 | pass |  |
| DQ.DM-05 | DRM-0119 | consistency (data quality) | concept | emerging | 10 (3 2 2 1 2) | 2026-11-25 | pass |  |
| DQ.DM-06 | DRM-0120 | timeliness | concept | emerging | 12 (3 2 3 1 3) | 2026-11-25 | pass |  |
| DQ.DM-07 | DRM-0121 | null | concept | standard | 15 (3 3 3 3 3) | 2026-11-25 | pass |  |
| DQ.DM-08 | DRM-0122 | data quality measure | concept | emerging | 10 (2 2 3 1 2) | 2026-11-25 | pass |  |
| DQ.DM-09 | DRM-0123 | disguised missing value | concept | established | 12 (3 2 2 2 3) | 2026-11-25 | pass |  |
| DQ.DM-10 | DRM-0124 | validity (data quality) | concept | emerging | 11 (3 2 3 1 2) | 2026-12-10 | pass |  |
| DQ.DM-11 | DRM-0125 | uniqueness (data quality) | concept | emerging | 12 (3 2 3 1 3) | 2026-12-10 | pass |  |
| DQ.PA-01 | DRM-0126 | data profiling | technique | established | 12 (3 2 3 2 2) | 2026-11-25 | pass |  |
| DQ.PA-02 | DRM-0127 | data quality assessment | technique | emerging | 10 (3 2 2 1 2) | 2026-11-25 | pass |  |
| DQ.PA-03 | DRM-0128 | root cause analysis | technique | standard | 12 (3 2 2 3 2) | 2026-11-25 | pass |  |
| DQ.PA-04 | DRM-0129 | data quality issue | concept | emerging | 10 (3 2 2 1 2) | 2026-11-25 | pass |  |
| DQ.PA-05 | DRM-0130 | data smell | concept | emerging | 10 (3 2 2 1 2) | 2026-11-25 | pass |  |
| DQ.PA-06 | DRM-0131 | data quality management | practice | emerging | 10 (3 2 2 1 2) | 2026-12-10 | notes | F-484 |
| DQ.PA-07 | DRM-0132 | Pareto chart | design | emerging | 10 (2 2 2 1 3) | 2026-12-10 | pass |  |
| DQ.VM-01 | DRM-0133 | data validation | technique | standard | 14 (3 3 3 3 2) | 2026-11-25 | pass |  |
| DQ.VM-02 | DRM-0134 | data quality monitoring | technique | established | 13 (3 3 3 2 2) | 2026-11-25 | pass |  |
| DQ.VM-03 | DRM-0135 | data drift | concept | emerging | 10 (2 3 2 1 2) | 2026-11-25 | pass |  |
| DQ.VM-04 | DRM-0136 | data quality rule | concept | established | 12 (3 2 3 2 2) | 2026-11-25 | pass |  |
| DQ.VM-05 | DRM-0465 | data observability | practice | emerging | 10 (2 2 3 1 2) | 2026-12-10 | notes | F-519, F-520 |
| DQ.VM-06 | DRM-0466 | data reconciliation | technique | emerging | 10 (2 2 3 1 2) | 2026-12-10 | notes | F-521 |
| DQ.VM-07 | DRM-0467 | statistical process control | technique | standard | 11 (2 2 1 3 3) | 2026-12-12 | notes | F-593 |
| DQ.CR-01 | DRM-0137 | data cleansing | technique | established | 13 (3 3 3 2 2) | 2026-11-25 | pass |  |
| DQ.CR-02 | DRM-0138 | data standardisation | technique | established | 12 (2 2 3 3 2) | 2026-11-25 | pass |  |
| DQ.CR-03 | DRM-0139 | entity resolution | technique | established | 14 (3 3 2 3 3) | 2026-11-25 | pass |  |
| DQ.CR-04 | DRM-0140 | blocking (record linkage) | technique | established | 12 (2 2 2 3 3) | 2026-11-25 | pass |  |
| DQ.CR-05 | DRM-0141 | deterministic record linkage | technique | emerging | 10 (2 2 2 1 3) | 2026-12-10 | pass |  |
| DQ.CR-06 | DRM-0468 | probabilistic record linkage | technique | emerging | 10 (3 2 2 1 2) | 2026-11-25 | notes | F-522, F-523 |
| DM.CL-01 | DRM-0142 | data model | concept | standard | 15 (3 3 3 3 3) | 2026-11-25 | notes | F-497 |
| DM.CL-02 | DRM-0143 | entity | concept | standard | 14 (3 2 3 3 3) | 2026-11-25 | pass |  |
| DM.CL-03 | DRM-0144 | attribute | concept | standard | 13 (3 2 3 3 2) | 2026-11-25 | pass |  |
| DM.CL-04 | DRM-0145 | relationship | concept | standard | 13 (3 2 3 3 2) | 2026-11-25 | notes | F-433 |
| DM.CL-05 | DRM-0146 | cardinality (relationship) | concept | standard | 13 (3 2 2 3 3) | 2026-11-25 | pass |  |
| DM.CL-06 | DRM-0147 | conceptual data model | design | standard | 12 (3 2 2 3 2) | 2026-11-25 | notes | F-432 |
| DM.CL-07 | DRM-0148 | generalization (data modeling) | concept | standard | 12 (2 2 2 3 3) | 2026-12-10 | pass |  |
| DM.CL-08 | DRM-0149 | associative entity | concept | standard | 12 (2 2 2 3 3) | 2026-12-10 | pass |  |
| DM.CL-09 | DRM-0150 | physical data model | design | standard | 11 (2 2 2 3 2) | 2026-12-10 | notes | F-463 |
| DM.CL-10 | DRM-0419 | data modeling | technique | standard | 14 (3 3 3 3 2) | 2026-12-10 | notes | F-515 |
| DM.CL-11 | DRM-0420 | entity-relationship model | concept | established | 11 (3 2 2 2 2) | 2026-12-10 | notes | F-508 |
| DM.CL-12 | DRM-0469 | logical data model | design | standard | 11 (2 2 2 3 2) | 2026-12-10 | notes | F-469 |
| DM.RD-01 | DRM-0151 | relational model | concept | established | 11 (3 2 2 2 2) | 2026-11-25 | pass |  |
| DM.RD-02 | DRM-0152 | relation (relational model) | concept | established | 10 (2 2 2 2 2) | 2026-11-25 | pass |  |
| DM.RD-03 | DRM-0153 | primary key | concept | standard | 14 (3 2 3 3 3) | 2026-11-25 | pass |  |
| DM.RD-04 | DRM-0154 | foreign key | concept | standard | 14 (3 2 3 3 3) | 2026-11-25 | pass |  |
| DM.RD-05 | DRM-0155 | integrity constraint | concept | standard | 14 (3 3 3 3 2) | 2026-11-25 | pass |  |
| DM.RD-06 | DRM-0156 | functional dependency | concept | standard | 12 (2 2 2 3 3) | 2026-11-25 | pass |  |
| DM.RD-07 | DRM-0157 | normal form | concept | standard | 11 (2 2 2 3 2) | 2026-11-25 | pass |  |
| DM.RD-08 | DRM-0158 | normalisation (relational) | technique | standard | 11 (2 2 2 3 2) | 2026-11-25 | pass |  |
| DM.RD-09 | DRM-0159 | referential integrity | concept | established | 14 (3 3 3 2 3) | 2026-12-10 | pass |  |
| DM.RD-10 | DRM-0160 | surrogate key | concept | standard | 13 (3 2 3 3 2) | 2026-12-10 | pass |  |
| DM.RD-11 | DRM-0161 | denormalization | technique | emerging | 11 (3 2 2 2 2) | 2026-12-10 | pass |  |
| DM.RD-12 | DRM-0162 | data independence | concept | emerging | 10 (2 2 1 2 3) | 2026-12-10 | pass |  |
| DM.AM-01 | DRM-0163 | dimensional model | design | emerging | 12 (3 2 3 1 3) | 2026-11-25 | pass |  |
| DM.AM-02 | DRM-0164 | fact table | design | emerging | 10 (2 2 3 1 2) | 2026-11-25 | pass |  |
| DM.AM-03 | DRM-0165 | star schema | design | emerging | 10 (2 2 3 1 2) | 2026-11-25 | pass |  |
| DM.AM-04 | DRM-0166 | bitemporal table | design | emerging | 11 (3 2 1 2 3) | 2026-11-25 | pass |  |
| DM.AM-05 | DRM-0167 | grain | concept | standard | 14 (2 3 3 3 3) | 2026-12-10 | pass |  |
| DM.AM-06 | DRM-0168 | conformed dimension | design | emerging | 10 (2 2 2 2 2) | 2026-12-10 | pass |  |
| DM.AM-07 | DRM-0169 | dimension hierarchy | concept | established | 10 (2 2 2 2 2) | 2026-12-10 | pass |  |
| DM.AM-08 | DRM-0470 | dimension table | design | emerging | 12 (3 2 3 1 3) | 2026-11-25 | notes | F-546 |
| DM.AM-09 | DRM-0471 | slowly changing dimension | design | emerging | 11 (3 2 3 1 2) | 2026-11-25 | notes | F-550 |
| DM.AM-10 | DRM-0472 | Data Vault | design | standard | 12 (2 2 2 3 3) | 2026-12-10 | notes | F-545 |
| DM.NR-01 | DRM-0170 | document model | concept | established | 10 (2 2 2 2 2) | 2026-11-25 | pass |  |
| DM.NR-02 | DRM-0171 | key-value model | concept | established | 10 (2 2 2 2 2) | 2026-11-25 | pass |  |
| DM.NR-03 | DRM-0172 | wide-column model | concept | established | 10 (2 2 1 2 3) | 2026-11-25 | pass |  |
| DM.NR-04 | DRM-0173 | RDF data model | concept | standard | 11 (2 2 1 3 3) | 2026-11-25 | pass |  |
| DM.NR-05 | DRM-0473 | property graph model | concept | standard | 11 (3 2 1 3 2) | 2026-11-25 | notes | F-547 |
| DM.SE-01 | DRM-0174 | schema | concept | standard | 14 (3 3 3 3 2) | 2026-11-25 | pass |  |
| DM.SE-02 | DRM-0175 | structured data | concept | standard | 13 (3 2 3 3 2) | 2026-11-25 | pass |  |
| DM.SE-03 | DRM-0176 | semi-structured data | concept | standard | 12 (3 2 3 2 2) | 2026-11-25 | pass |  |
| DM.SE-04 | DRM-0177 | unstructured data | concept | standard | 12 (3 2 2 3 2) | 2026-11-25 | pass |  |
| DM.SE-05 | DRM-0178 | schema-on-read | concept | standard | 11 (2 2 2 3 2) | 2026-11-25 | pass |  |
| DM.SE-06 | DRM-0179 | data type | concept | standard | 13 (3 2 3 3 2) | 2026-12-10 | pass |  |
| DM.SE-07 | DRM-0180 | schema-on-write | concept | standard | 12 (3 2 2 3 2) | 2026-12-10 | notes | F-471 |
| DM.SE-08 | DRM-0181 | character encoding | design | standard | 14 (3 2 3 3 3) | 2026-12-10 | pass |  |
| DM.SE-09 | DRM-0474 | schema evolution | technique | established | 12 (3 3 2 2 2) | 2026-11-25 | notes | F-548, F-549 |
| DM.SE-10 | DRM-0475 | serialization | technique | established | 13 (3 2 3 2 3) | 2026-12-12 | notes | F-590 |
| AS.AP-01 | DRM-0182 | fault tolerance | concept | standard | 12 (2 3 2 3 2) | 2026-11-25 | pass |  |
| AS.AP-02 | DRM-0183 | latency | concept | standard | 14 (3 2 3 3 3) | 2026-11-25 | pass |  |
| AS.AP-03 | DRM-0184 | horizontal scaling | concept | standard | 11 (2 2 2 3 2) | 2026-11-25 | pass |  |
| AS.AP-04 | DRM-0185 | vertical scaling | concept | standard | 11 (2 2 2 3 2) | 2026-11-25 | pass |  |
| AS.AP-05 | DRM-0186 | availability (system) | concept | emerging | 11 (2 3 3 1 2) | 2026-11-25 | pass |  |
| AS.AP-06 | DRM-0187 | scalability | concept | standard | 12 (3 2 2 3 2) | 2026-12-10 | pass |  |
| AS.AP-07 | DRM-0188 | reliability | concept | standard | 13 (3 3 2 3 2) | 2026-12-10 | notes | F-455 |
| AS.AP-08 | DRM-0189 | throughput | concept | standard | 13 (3 2 3 3 2) | 2026-12-10 | notes | F-456 |
| AS.AP-09 | DRM-0190 | elasticity | concept | standard | 11 (2 2 2 3 2) | 2026-12-10 | pass |  |
| AS.AP-10 | DRM-0191 | big data | concept | standard | 13 (3 2 2 3 3) | 2026-12-10 | pass |  |
| AS.AP-11 | DRM-0192 | data architecture | design | standard | 11 (2 2 2 3 2) | 2026-12-10 | pass |  |
| AS.AP-12 | DRM-0421 | enterprise architecture | design | standard | 10 (2 2 1 3 2) | 2026-12-10 | pass |  |
| AS.AA-01 | DRM-0193 | data warehouse | design | established | 14 (3 3 3 2 3) | 2026-11-25 | notes | F-379 |
| AS.AA-02 | DRM-0194 | data lake | design | emerging | 12 (3 2 3 1 3) | 2026-11-25 | notes | F-385 |
| AS.AA-03 | DRM-0195 | data mart | design | emerging | 10 (2 2 3 1 2) | 2026-11-25 | pass |  |
| AS.AA-04 | DRM-0196 | data federation | design | standard | 11 (2 2 2 3 2) | 2026-11-25 | notes | F-396 |
| AS.AA-05 | DRM-0197 | lakehouse | design | established | 12 (3 2 3 2 2) | 2026-11-25 | pass |  |
| AS.AA-06 | DRM-0198 | cloud computing | design | standard | 14 (3 2 3 3 3) | 2026-12-10 | notes | F-474 |
| AS.AA-07 | DRM-0199 | event sourcing | design | emerging | 10 (2 2 2 2 2) | 2026-12-10 | notes | F-467 |
| AS.AA-08 | DRM-0200 | lambda architecture | design | emerging | 10 (2 2 1 2 3) | 2026-12-10 | notes | F-467 |
| AS.AA-09 | DRM-0422 | data virtualization | design | standard | 11 (2 2 2 3 2) | 2026-12-10 | pass |  |
| AS.AA-10 | DRM-0476 | operational data store | design | standard | 11 (2 2 2 3 2) | 2026-12-10 | pass |  |
| AS.DT-01 | DRM-0201 | NoSQL database | design | standard | 13 (3 2 3 3 2) | 2026-11-25 | pass |  |
| AS.DT-02 | DRM-0202 | database management system | design | established | 14 (3 3 3 2 3) | 2026-12-10 | pass |  |
| AS.DT-03 | DRM-0203 | relational database | design | emerging | 11 (3 2 3 1 2) | 2026-12-10 | pass |  |
| AS.DT-04 | DRM-0204 | document database | design | standard | 12 (3 2 2 3 2) | 2026-12-10 | notes | F-470 |
| AS.DT-05 | DRM-0205 | graph database | design | standard | 11 (2 2 2 3 2) | 2026-12-10 | pass |  |
| AS.DT-06 | DRM-0206 | search engine (data system) | design | established | 10 (2 2 2 2 2) | 2026-12-10 | pass |  |
| AS.DT-07 | DRM-0207 | in-memory database | design | established | 11 (2 2 2 2 3) | 2026-12-10 | notes | F-468 |
| AS.DT-08 | DRM-0423 | vector database | design | emerging | 10 (2 2 2 1 3) | 2026-12-10 | pass |  |
| AS.DT-09 | DRM-0424 | time-series database | design | established | 11 (2 2 2 2 3) | 2026-12-10 | pass |  |
| AS.DT-10 | DRM-0477 | transactional database | design | established | 11 (2 2 3 2 2) | 2026-11-25 | notes | F-572, F-573, F-589 |
| AS.DT-11 | DRM-0478 | analytical database | design | established | 12 (3 2 3 2 2) | 2026-11-25 | notes | F-572, F-573, F-589 |
| AS.DT-12 | DRM-0479 | key-value store | design | standard | 11 (2 2 2 3 2) | 2026-11-25 | notes | F-371, F-574 |
| AS.SE-01 | DRM-0208 | index (data structure) | design | established | 13 (3 2 3 2 3) | 2026-11-25 | pass |  |
| AS.SE-02 | DRM-0209 | B-tree | design | emerging | 10 (2 2 2 1 3) | 2026-11-25 | pass |  |
| AS.SE-03 | DRM-0210 | log-structured merge-tree | design | established | 11 (2 2 2 2 3) | 2026-11-25 | pass |  |
| AS.SE-04 | DRM-0211 | column-oriented storage | design | established | 12 (3 2 3 2 2) | 2026-11-25 | pass |  |
| AS.SE-05 | DRM-0212 | inverted index | design | established | 11 (2 2 2 2 3) | 2026-12-10 | pass |  |
| AS.SE-06 | DRM-0213 | data skipping | technique | emerging | 10 (2 2 2 2 2) | 2026-12-10 | pass |  |
| AS.SE-07 | DRM-0425 | object storage | design | standard | 14 (3 2 3 3 3) | 2026-12-10 | notes | F-512 |
| AS.TC-01 | DRM-0214 | transaction | concept | established | 14 (3 3 3 2 3) | 2026-11-25 | pass |  |
| AS.TC-02 | DRM-0215 | ACID | concept | established | 12 (3 3 2 2 2) | 2026-11-25 | pass |  |
| AS.TC-03 | DRM-0216 | isolation level | concept | standard | 12 (2 3 2 3 2) | 2026-11-25 | pass |  |
| AS.TC-04 | DRM-0217 | write-ahead logging | technique | established | 10 (2 2 1 2 3) | 2026-11-25 | pass |  |
| AS.TC-05 | DRM-0218 | eventual consistency | concept | standard | 12 (2 2 2 3 3) | 2026-11-25 | pass |  |
| AS.TC-06 | DRM-0219 | concurrency control | technique | emerging | 11 (2 3 2 2 2) | 2026-12-10 | pass |  |
| AS.TC-07 | DRM-0220 | consistency model | concept | emerging | 11 (2 3 2 2 2) | 2026-12-10 | pass |  |
| AS.TC-08 | DRM-0221 | CAP theorem | concept | established | 11 (3 2 2 2 2) | 2026-12-10 | pass |  |
| AS.TC-09 | DRM-0222 | multi-version concurrency control | technique | emerging | 10 (2 2 2 2 2) | 2026-12-10 | pass |  |
| AS.TC-10 | DRM-0223 | snapshot isolation | concept | established | 11 (2 3 2 2 2) | 2026-12-10 | pass |  |
| AS.TC-11 | DRM-0224 | two-phase commit | technique | emerging | 10 (2 3 1 2 2) | 2026-12-10 | pass |  |
| AS.QP-01 | DRM-0225 | query plan | design | established | 12 (3 2 3 2 2) | 2026-11-25 | pass |  |
| AS.QP-02 | DRM-0226 | query optimisation | technique | established | 11 (3 2 2 2 2) | 2026-11-25 | notes | F-395 |
| AS.QP-03 | DRM-0227 | materialised view | design | established | 13 (3 2 3 2 3) | 2026-11-25 | notes | F-395 |
| AS.QP-04 | DRM-0228 | declarative query language | design | established | 13 (3 2 3 2 3) | 2026-11-25 | pass |  |
| AS.QP-05 | DRM-0229 | join | technique | established | 14 (3 3 3 2 3) | 2026-11-25 | pass |  |
| AS.QP-06 | DRM-0230 | relational algebra | design | established | 10 (2 2 2 2 2) | 2026-12-10 | notes | F-467 |
| AS.QP-07 | DRM-0231 | cardinality estimation | technique | emerging | 10 (2 2 2 1 3) | 2026-12-10 | pass |  |
| AS.QP-08 | DRM-0232 | predicate pushdown | technique | emerging | 10 (2 2 2 2 2) | 2026-12-10 | pass |  |
| AS.QP-09 | DRM-0233 | dataframe | design | established | 11 (3 1 3 2 2) | 2026-12-10 | pass |  |
| AS.QP-10 | DRM-0426 | cache | design | established | 12 (3 2 3 2 2) | 2026-12-10 | pass | F-504 |
| AS.DS-01 | DRM-0234 | sharding | technique | standard | 13 (2 3 2 3 3) | 2026-11-25 | notes | F-383 |
| AS.DS-02 | DRM-0235 | consensus | technique | established | 11 (2 3 1 2 3) | 2026-11-25 | notes | F-386, F-397 |
| AS.DS-03 | DRM-0236 | distributed database | design | standard | 11 (2 2 2 3 2) | 2026-11-25 | notes | F-380 |
| AS.DS-04 | DRM-0237 | distributed file system | design | established | 11 (2 2 2 2 3) | 2026-12-10 | pass |  |
| AS.DS-05 | DRM-0238 | logical clock | design | established | 10 (2 2 1 2 3) | 2026-12-10 | pass |  |
| AS.DS-06 | DRM-0480 | replication | technique | established | 11 (2 3 2 2 2) | 2026-11-25 | notes | F-575, F-589 |
| AS.OP-01 | DRM-0239 | backup | technique | standard | 13 (3 3 2 3 2) | 2026-11-25 | notes | F-387, F-388 |
| AS.OP-02 | DRM-0240 | recovery point objective | concept | standard | 13 (3 3 2 3 2) | 2026-11-25 | pass |  |
| AS.OP-03 | DRM-0241 | recovery time objective | concept | standard | 13 (3 3 2 3 2) | 2026-11-25 | pass |  |
| AS.OP-04 | DRM-0242 | failover | technique | standard | 13 (2 3 2 3 3) | 2026-11-25 | pass |  |
| AS.OP-05 | DRM-0243 | service level objective | concept | established | 12 (3 2 3 2 2) | 2026-12-10 | notes | F-462 |
| AS.OP-06 | DRM-0244 | service level agreement | practice | standard | 13 (3 3 2 3 2) | 2026-12-10 | notes | F-467 |
| AS.OP-07 | DRM-0245 | observability | concept | emerging | 11 (2 2 3 1 3) | 2026-12-10 | pass |  |
| AS.OP-08 | DRM-0246 | disaster recovery | practice | established | 11 (2 3 1 2 3) | 2026-12-10 | pass |  |
| AS.OP-09 | DRM-0427 | high availability | design | standard | 13 (3 3 2 3 2) | 2026-12-10 | notes | F-514 |
| IP.IC-01 | DRM-0247 | data ingestion | technique | emerging | 13 (3 2 3 2 3) | 2026-11-25 | pass |  |
| IP.IC-02 | DRM-0248 | message broker | design | standard | 12 (2 2 3 3 2) | 2026-11-25 | notes | F-394 |
| IP.IC-03 | DRM-0249 | incremental loading | technique | established | 12 (2 2 3 2 3) | 2026-11-25 | pass |  |
| IP.IC-04 | DRM-0250 | event (data) | concept | emerging | 11 (3 2 3 1 2) | 2026-12-10 | notes | F-467 |
| IP.IC-05 | DRM-0481 | change data capture | technique | emerging | 11 (2 2 3 2 2) | 2026-11-25 | notes | F-563 |
| IP.IC-06 | DRM-0482 | publish-subscribe | design | standard | 11 (2 2 2 3 2) | 2026-11-25 | notes | F-372, F-571, F-589 |
| IP.IC-07 | DRM-0483 | event log | design | emerging | 11 (2 2 3 2 2) | 2026-11-25 | notes | F-569 |
| IP.TR-01 | DRM-0251 | data integration | technique | established | 13 (3 3 3 2 2) | 2026-11-25 | notes | F-496 |
| IP.TR-02 | DRM-0252 | extract, transform, load | technique | established | 12 (3 2 3 2 2) | 2026-11-25 | pass |  |
| IP.TR-03 | DRM-0253 | schema mapping | design | emerging | 11 (2 2 2 2 3) | 2026-11-25 | pass |  |
| IP.TR-04 | DRM-0254 | extract, load, transform | technique | emerging | 11 (3 2 3 1 2) | 2026-11-25 | pass |  |
| IP.TR-05 | DRM-0255 | canonical data model | design | standard | 11 (2 2 1 3 3) | 2026-12-10 | pass |  |
| IP.TR-06 | DRM-0484 | data migration | technique | standard | 12 (2 3 2 3 2) | 2026-12-10 | notes | F-564, F-565 |
| IP.PM-01 | DRM-0256 | batch processing | technique | standard | 13 (3 2 3 3 2) | 2026-11-25 | pass |  |
| IP.PM-02 | DRM-0257 | stream processing | technique | established | 12 (3 2 3 2 2) | 2026-11-25 | pass |  |
| IP.PM-03 | DRM-0258 | unbounded data | concept | established | 10 (2 2 2 2 2) | 2026-11-25 | pass |  |
| IP.PM-04 | DRM-0259 | event time | concept | established | 13 (3 3 2 2 3) | 2026-11-25 | pass |  |
| IP.PM-05 | DRM-0260 | windowing (streams) | technique | established | 10 (2 2 2 2 2) | 2026-11-25 | notes | F-449 |
| IP.PM-06 | DRM-0261 | watermark (event time) | concept | established | 11 (2 2 2 2 3) | 2026-11-25 | pass |  |
| IP.PM-07 | DRM-0262 | delivery guarantee | concept | standard | 13 (2 3 2 3 3) | 2026-11-25 | pass |  |
| IP.PO-01 | DRM-0263 | data pipeline | design | emerging | 12 (3 2 3 1 3) | 2026-11-25 | notes | F-393 |
| IP.PO-02 | DRM-0264 | idempotency | concept | emerging | 13 (3 3 3 1 3) | 2026-11-25 | notes | F-384 |
| IP.PO-03 | DRM-0265 | checkpointing (processing) | technique | established | 11 (2 2 2 2 3) | 2026-11-25 | pass |  |
| IP.PO-04 | DRM-0266 | task dependency graph | design | emerging | 10 (2 2 3 1 2) | 2026-12-10 | notes | F-467 |
| IP.PO-05 | DRM-0267 | workflow orchestration | technique | standard | 13 (3 2 3 3 2) | 2026-12-10 | pass |  |
| IP.PO-06 | DRM-0485 | job scheduling | technique | emerging | 11 (2 2 3 2 2) | 2026-12-10 | notes | F-570 |
| IP.DO-01 | DRM-0268 | continuous integration | practice | emerging | 11 (3 2 3 1 2) | 2026-11-25 | pass |  |
| IP.DO-02 | DRM-0269 | continuous delivery | practice | emerging | 10 (3 2 2 1 2) | 2026-11-25 | pass |  |
| IP.DO-03 | DRM-0270 | infrastructure as code | technique | emerging | 11 (3 2 2 1 3) | 2026-11-25 | notes | F-389, F-396 |
| IP.DO-04 | DRM-0271 | DataOps | practice | established | 10 (2 2 2 2 2) | 2026-11-25 | pass |  |
| IP.DO-05 | DRM-0272 | reproducibility | concept | emerging | 13 (3 3 2 2 3) | 2026-12-10 | pass |  |
| IP.DO-06 | DRM-0273 | version control | design | established | 12 (2 2 3 2 3) | 2026-12-10 | pass |  |
| IP.DO-07 | DRM-0486 | data versioning | technique | emerging | 10 (2 2 2 2 2) | 2026-12-10 | notes | F-568 |
| IP.SS-01 | DRM-0274 | data service | design | standard | 12 (2 2 3 3 2) | 2026-11-25 | pass |  |
| IP.SS-02 | DRM-0275 | data sharing | technique | standard | 13 (3 3 2 3 2) | 2026-11-25 | notes | F-390 |
| IP.SS-03 | DRM-0276 | data interoperability | concept | standard | 11 (2 2 2 3 2) | 2026-12-10 | pass |  |
| IP.SS-04 | DRM-0428 | application programming interface | design | emerging | 12 (3 2 3 1 3) | 2026-12-10 | notes | F-507 |
| IP.SS-05 | DRM-0487 | data serving | technique | standard | 12 (2 2 3 3 2) | 2026-11-25 | notes | F-566, F-567 |
| AB.AF-01 | DRM-0277 | cognitive bias (analysis) | concept | established | 11 (2 2 2 2 3) | 2026-11-25 | pass |  |
| AB.AF-02 | DRM-0278 | research question | concept | established | 10 (2 2 2 2 2) | 2026-12-10 | pass |  |
| AB.AF-03 | DRM-0279 | unit of analysis | concept | emerging | 11 (2 2 2 2 3) | 2026-12-10 | pass |  |
| AB.AF-04 | DRM-0280 | operationalization | technique | established | 11 (2 2 2 2 3) | 2026-12-10 | pass |  |
| AB.AF-05 | DRM-0281 | data science | technique | standard | 13 (3 2 3 3 2) | 2026-12-10 | notes | F-485 |
| AB.AF-06 | DRM-0429 | predictive analytics | technique | standard | 13 (3 2 3 3 2) | 2026-12-10 | notes | F-506 |
| AB.AF-07 | DRM-0430 | prescriptive analytics | technique | standard | 11 (2 2 2 3 2) | 2026-12-10 | pass |  |
| AB.AF-08 | DRM-0488 | problem framing | technique | emerging | 10 (3 2 2 1 2) | 2026-11-25 | notes | F-529 |
| AB.ED-01 | DRM-0282 | exploratory data analysis | technique | standard | 14 (3 2 3 3 3) | 2026-11-25 | pass |  |
| AB.ED-02 | DRM-0283 | summary statistic | concept | standard | 13 (3 2 3 3 2) | 2026-11-25 | notes | F-381 |
| AB.ED-03 | DRM-0284 | measure of location | concept | standard | 13 (3 2 3 3 2) | 2026-11-25 | pass |  |
| AB.ED-04 | DRM-0285 | measure of scale | concept | standard | 13 (3 2 3 3 2) | 2026-11-25 | pass |  |
| AB.ED-05 | DRM-0286 | outlier | concept | standard | 14 (3 2 3 3 3) | 2026-11-25 | notes | F-382 |
| AB.ED-06 | DRM-0287 | histogram | design | standard | 13 (3 2 3 3 2) | 2026-11-25 | pass |  |
| AB.ED-07 | DRM-0288 | box plot | design | standard | 11 (3 1 2 3 2) | 2026-11-25 | pass |  |
| AB.ED-08 | DRM-0289 | correlation coefficient | concept | established | 13 (3 2 3 2 3) | 2026-12-10 | pass |  |
| AB.ED-09 | DRM-0290 | cross-tabulation | design | emerging | 10 (2 1 3 1 3) | 2026-12-10 | pass |  |
| AB.ED-10 | DRM-0291 | cohort analysis | technique | established | 11 (2 2 2 2 3) | 2026-12-10 | pass |  |
| AB.MS-01 | DRM-0292 | metric (analytics) | concept | established | 13 (3 3 3 2 2) | 2026-11-25 | pass |  |
| AB.MS-02 | DRM-0293 | measure additivity | concept | emerging | 12 (3 3 3 1 2) | 2026-11-25 | pass |  |
| AB.MS-03 | DRM-0294 | key performance indicator | concept | standard | 14 (3 2 3 3 3) | 2026-11-25 | notes | F-448 |
| AB.MS-04 | DRM-0295 | derived measure | concept | standard | 12 (2 2 3 3 2) | 2026-11-25 | notes | F-392 |
| AB.MS-05 | DRM-0296 | proxy metric | concept | emerging | 10 (2 2 2 1 3) | 2026-12-10 | pass |  |
| AB.MS-06 | DRM-0297 | Goodhart’s law | concept | emerging | 10 (2 2 2 1 3) | 2026-12-10 | pass |  |
| AB.MS-07 | DRM-0489 | semantic layer | design | emerging | 10 (2 2 3 1 2) | 2026-12-10 | notes | F-530, F-531 |
| AB.RB-01 | DRM-0298 | data cube | design | established | 10 (2 2 2 2 2) | 2026-11-25 | notes | F-403, F-404 |
| AB.RB-02 | DRM-0299 | drill-down | technique | established | 10 (2 1 3 2 2) | 2026-11-25 | notes | F-405, F-422 |
| AB.RB-03 | DRM-0300 | roll-up | technique | established | 11 (2 2 3 2 2) | 2026-11-25 | notes | F-405 |
| AB.RB-04 | DRM-0301 | slice and dice | technique | established | 10 (2 1 3 2 2) | 2026-11-25 | notes | F-422 |
| AB.RB-05 | DRM-0302 | pivot (OLAP) | technique | established | 10 (2 1 3 2 2) | 2026-11-25 | notes | F-422 |
| AB.RB-06 | DRM-0303 | business intelligence | design | established | 12 (3 2 3 2 2) | 2026-12-10 | pass |  |
| AB.RB-07 | DRM-0431 | self-service analytics | practice | established | 12 (3 2 3 2 2) | 2026-12-10 | pass |  |
| AB.RB-08 | DRM-0490 | dashboard | design | emerging | 12 (3 2 3 1 3) | 2026-11-25 | notes | F-524, F-525 |
| AB.RB-09 | DRM-0491 | online analytical processing | technique | established | 11 (3 2 2 2 2) | 2026-11-25 | notes | F-401, F-402, F-527, F-528 |
| AB.VC-01 | DRM-0304 | data visualisation | technique | standard | 14 (3 2 3 3 3) | 2026-11-25 | notes | F-406 |
| AB.VC-02 | DRM-0305 | visual encoding | technique | established | 12 (3 2 3 2 2) | 2026-11-25 | pass |  |
| AB.VC-03 | DRM-0306 | exploratory visualisation | technique | standard | 12 (2 2 3 3 2) | 2026-11-25 | notes | F-406 |
| AB.VC-04 | DRM-0307 | explanatory visualisation | technique | standard | 12 (2 2 3 3 2) | 2026-11-25 | notes | F-406 |
| AB.VC-05 | DRM-0308 | colour map | design | established | 11 (2 2 2 2 3) | 2026-11-25 | notes | F-406 |
| AB.VC-06 | DRM-0309 | grammar of graphics | concept | established | 10 (2 1 2 2 3) | 2026-12-10 | pass |  |
| AB.VC-07 | DRM-0310 | small multiples | design | established | 10 (2 2 2 2 2) | 2026-12-10 | pass |  |
| ST.PD-01 | DRM-0311 | probability distribution | concept | established | 13 (3 2 3 2 3) | 2026-11-25 | pass |  |
| ST.PD-02 | DRM-0312 | conditional probability | concept | established | 11 (2 2 2 2 3) | 2026-11-25 | pass |  |
| ST.PD-03 | DRM-0313 | expected value | concept | established | 10 (2 2 2 2 2) | 2026-11-25 | notes | F-407 |
| ST.PD-04 | DRM-0314 | normal distribution | concept | standard | 12 (2 2 2 3 3) | 2026-11-25 | pass |  |
| ST.PD-05 | DRM-0315 | Bayes’ theorem | concept | standard | 12 (2 2 2 3 3) | 2026-11-25 | pass |  |
| ST.PD-06 | DRM-0316 | central limit theorem | concept | standard | 11 (2 2 2 3 2) | 2026-11-25 | pass |  |
| ST.PD-07 | DRM-0317 | probability | concept | established | 14 (3 3 3 2 3) | 2026-12-10 | pass |  |
| ST.PD-08 | DRM-0318 | random variable | concept | established | 13 (3 2 3 2 3) | 2026-12-10 | pass |  |
| ST.PD-09 | DRM-0319 | statistical independence | concept | established | 11 (2 2 2 2 3) | 2026-12-10 | pass |  |
| ST.PD-10 | DRM-0320 | variance | concept | established | 13 (3 2 3 2 3) | 2026-12-10 | pass |  |
| ST.PD-11 | DRM-0321 | law of large numbers | concept | established | 10 (2 2 2 2 2) | 2026-12-10 | pass |  |
| ST.PD-12 | DRM-0432 | level of measurement | concept | established | 12 (3 2 2 2 3) | 2026-12-10 | notes | F-510 |
| ST.SD-01 | DRM-0322 | probability sampling | technique | emerging | 11 (3 3 2 1 2) | 2026-11-25 | notes | F-451 |
| ST.SD-02 | DRM-0323 | stratified sampling | technique | emerging | 10 (2 2 2 1 3) | 2026-11-25 | notes | F-408 |
| ST.SD-03 | DRM-0324 | missing-data mechanism | concept | established | 11 (2 3 2 2 2) | 2026-11-25 | pass |  |
| ST.SD-04 | DRM-0325 | imputation | technique | established | 13 (3 2 3 2 3) | 2026-11-25 | pass |  |
| ST.SD-05 | DRM-0326 | population (statistics) | concept | established | 13 (3 3 3 2 2) | 2026-12-10 | pass |  |
| ST.SD-06 | DRM-0327 | sample (statistics) | concept | established | 13 (3 3 3 2 2) | 2026-12-10 | pass |  |
| ST.SD-07 | DRM-0328 | simple random sampling | technique | established | 11 (2 2 2 2 3) | 2026-12-10 | pass |  |
| ST.SD-08 | DRM-0329 | observational study | design | established | 11 (2 3 2 2 2) | 2026-12-10 | notes | F-489 |
| ST.SD-09 | DRM-0330 | selection bias | concept | emerging | 12 (3 3 3 1 2) | 2026-12-10 | pass |  |
| ST.SD-10 | DRM-0492 | sampling error | concept | established | 11 (2 2 2 3 2) | 2026-11-25 | notes | F-561 |
| ST.SD-11 | DRM-0493 | sample size determination | technique | standard | 12 (2 2 2 3 3) | 2026-11-25 | notes | F-554 |
| ST.EH-01 | DRM-0331 | statistical hypothesis test | technique | standard | 13 (2 2 3 3 3) | 2026-11-25 | notes | F-410 |
| ST.EH-02 | DRM-0332 | standard error | concept | established | 12 (3 2 3 2 2) | 2026-11-25 | pass |  |
| ST.EH-03 | DRM-0333 | confidence interval | concept | standard | 13 (2 2 3 3 3) | 2026-11-25 | pass |  |
| ST.EH-04 | DRM-0334 | p-value | concept | standard | 12 (2 2 3 3 2) | 2026-11-25 | pass |  |
| ST.EH-05 | DRM-0335 | significance level | concept | standard | 12 (2 2 3 3 2) | 2026-11-25 | notes | F-410 |
| ST.EH-06 | DRM-0336 | estimator | concept | emerging | 10 (2 2 2 1 3) | 2026-12-10 | pass |  |
| ST.EH-07 | DRM-0337 | maximum likelihood estimation | technique | standard | 12 (2 2 2 3 3) | 2026-12-10 | notes | F-483 |
| ST.EH-08 | DRM-0338 | prior distribution | concept | established | 10 (2 2 1 2 3) | 2026-12-10 | pass |  |
| ST.EH-09 | DRM-0339 | false discovery rate | concept | established | 11 (2 3 2 2 2) | 2026-12-10 | pass |  |
| ST.EH-10 | DRM-0494 | statistical power | concept | standard | 12 (2 2 2 3 3) | 2026-11-25 | notes | F-400, F-562 |
| ST.EH-11 | DRM-0495 | multiple comparisons problem | concept | emerging | 10 (2 2 2 1 3) | 2026-11-25 | pass | F-443 |
| ST.EH-12 | DRM-0496 | Bayesian inference | technique | standard | 12 (2 2 2 3 3) | 2026-11-25 | notes | F-398, F-442, F-553 |
| ST.MR-01 | DRM-0340 | regression analysis | technique | established | 13 (3 2 3 2 3) | 2026-11-25 | notes | F-452 |
| ST.MR-02 | DRM-0341 | linear regression | technique | standard | 13 (2 2 3 3 3) | 2026-11-25 | pass |  |
| ST.MR-03 | DRM-0342 | time series | concept | standard | 13 (2 2 3 3 3) | 2026-11-25 | pass |  |
| ST.MR-04 | DRM-0343 | stationarity | concept | standard | 10 (1 2 2 3 2) | 2026-11-25 | notes | F-411 |
| ST.MR-05 | DRM-0344 | seasonality | concept | standard | 13 (2 2 3 3 3) | 2026-11-25 | pass |  |
| ST.MR-06 | DRM-0345 | statistical model | concept | emerging | 12 (3 2 3 1 3) | 2026-12-10 | notes | F-486 |
| ST.MR-07 | DRM-0346 | logistic regression | technique | established | 13 (3 2 3 2 3) | 2026-12-10 | pass |  |
| ST.MR-08 | DRM-0347 | autocorrelation | concept | standard | 12 (2 2 2 3 3) | 2026-12-10 | pass |  |
| ST.MR-09 | DRM-0348 | forecasting | technique | established | 14 (3 3 3 2 3) | 2026-12-10 | pass |  |
| ST.MR-10 | DRM-0349 | exponential smoothing | technique | standard | 12 (2 2 2 3 3) | 2026-12-10 | notes | F-488 |
| ST.MR-11 | DRM-0350 | prediction interval | concept | established | 11 (2 3 2 2 2) | 2026-12-10 | notes | F-488, F-489 |
| ST.MR-12 | DRM-0351 | survival analysis | technique | established | 11 (2 2 2 2 3) | 2026-12-10 | pass |  |
| ST.EC-01 | DRM-0352 | causal effect | concept | established | 12 (2 3 2 2 3) | 2026-11-25 | pass | F-399 |
| ST.EC-02 | DRM-0353 | confounding | concept | established | 13 (3 3 2 2 3) | 2026-11-25 | pass |  |
| ST.EC-03 | DRM-0354 | design of experiments | technique | standard | 11 (2 2 2 3 2) | 2026-11-25 | pass |  |
| ST.EC-04 | DRM-0355 | randomized experiment | design | emerging | 10 (2 3 2 1 2) | 2026-12-10 | pass |  |
| ST.EC-05 | DRM-0356 | causal inference | technique | emerging | 10 (2 3 2 1 2) | 2026-12-10 | pass |  |
| ST.EC-06 | DRM-0357 | Simpson’s paradox | concept | emerging | 10 (2 2 2 1 3) | 2026-12-10 | pass | F-478 |
| ST.EC-07 | DRM-0497 | A/B test | design | established | 13 (3 2 3 2 3) | 2026-11-25 | notes | F-444, F-552 |
| ML.LP-01 | DRM-0358 | supervised learning | technique | standard | 14 (3 2 3 3 3) | 2026-11-25 | notes | F-412 |
| ML.LP-02 | DRM-0359 | self-supervised learning | technique | standard | 11 (2 2 2 3 2) | 2026-11-25 | notes | F-412 |
| ML.LP-03 | DRM-0360 | reinforcement learning | technique | standard | 10 (1 2 1 3 3) | 2026-11-25 | notes | F-412 |
| ML.LP-04 | DRM-0361 | regularisation | technique | established | 11 (2 2 2 2 3) | 2026-11-25 | notes | F-406, F-413 |
| ML.LP-05 | DRM-0362 | fine-tuning | technique | standard | 12 (2 2 2 3 3) | 2026-11-25 | pass |  |
| ML.LP-06 | DRM-0363 | machine learning | concept | standard | 15 (3 3 3 3 3) | 2026-12-10 | notes | F-467 |
| ML.LP-07 | DRM-0364 | classification (machine learning) | technique | standard | 13 (3 2 3 3 2) | 2026-12-10 | pass |  |
| ML.LP-08 | DRM-0365 | neural network | design | established | 11 (2 2 2 2 3) | 2026-12-10 | pass |  |
| ML.LP-09 | DRM-0366 | transformer | design | established | 11 (2 2 2 2 3) | 2026-12-10 | pass |  |
| ML.LP-10 | DRM-0367 | large language model | design | emerging | 12 (3 2 3 1 3) | 2026-12-10 | pass |  |
| ML.LP-11 | DRM-0369 | natural language processing | concept | emerging | 10 (2 2 2 1 3) | 2026-12-10 | pass |  |
| ML.LP-12 | DRM-0433 | deep learning | technique | established | 13 (3 2 3 2 3) | 2026-12-10 | pass |  |
| ML.LP-13 | DRM-0434 | generative AI | concept | standard | 14 (3 3 3 3 2) | 2026-12-10 | pass |  |
| ML.LP-14 | DRM-0435 | gradient descent | technique | established | 11 (2 2 2 2 3) | 2026-12-10 | notes | F-509 |
| ML.LP-15 | DRM-0436 | decision tree | design | established | 11 (2 2 2 2 3) | 2026-12-10 | notes | F-511 |
| ML.PD-01 | DRM-0370 | unsupervised learning | technique | standard | 11 (2 2 2 3 2) | 2026-11-25 | notes | F-412 |
| ML.PD-02 | DRM-0371 | clustering (machine learning) | technique | established | 11 (2 2 2 2 3) | 2026-11-25 | notes | F-414, F-415 |
| ML.PD-03 | DRM-0372 | k-means clustering | technique | established | 11 (2 2 2 2 3) | 2026-11-25 | pass |  |
| ML.PD-04 | DRM-0373 | principal component analysis | technique | established | 11 (2 2 2 2 3) | 2026-11-25 | notes | F-450 |
| ML.PD-05 | DRM-0374 | anomaly detection | technique | emerging | 11 (3 3 2 1 2) | 2026-11-25 | notes | F-409 |
| ML.PD-06 | DRM-0375 | data mining | technique | standard | 12 (3 2 2 3 2) | 2026-12-10 | pass |  |
| ML.PD-07 | DRM-0376 | dimensionality reduction | technique | emerging | 10 (2 2 2 2 2) | 2026-12-10 | pass |  |
| ML.PD-08 | DRM-0498 | text mining | technique | standard | 11 (2 2 2 3 2) | 2026-12-12 | notes | F-594, F-595, F-596 |
| ML.FR-01 | DRM-0377 | embedding (machine learning) | concept | established | 13 (3 2 3 2 3) | 2026-11-25 | pass |  |
| ML.FR-02 | DRM-0378 | data leakage (machine learning) | concept | established | 13 (3 3 2 2 3) | 2026-11-25 | pass |  |
| ML.FR-03 | DRM-0379 | class imbalance | concept | established | 11 (2 2 2 2 3) | 2026-11-25 | pass |  |
| ML.FR-04 | DRM-0380 | training data | concept | standard | 14 (3 3 3 3 2) | 2026-12-10 | notes | F-465, F-467 |
| ML.FR-05 | DRM-0381 | feature engineering | technique | emerging | 12 (3 2 3 2 2) | 2026-12-10 | pass |  |
| ML.FR-06 | DRM-0382 | feature selection | technique | established | 10 (2 2 2 2 2) | 2026-12-10 | pass |  |
| ML.FR-07 | DRM-0383 | data labeling | technique | emerging | 11 (3 2 2 2 2) | 2026-12-10 | pass |  |
| ML.FR-08 | DRM-0384 | tokenization (text) | technique | established | 10 (2 2 2 2 2) | 2026-12-10 | pass |  |
| ML.FR-09 | DRM-0385 | data augmentation | technique | established | 10 (2 2 2 2 2) | 2026-12-10 | pass |  |
| ML.FR-10 | DRM-0437 | feature store | design | emerging | 10 (2 2 2 1 3) | 2026-12-10 | pass |  |
| ML.EV-01 | DRM-0386 | generalisation (machine learning) | concept | standard | 13 (2 3 3 3 2) | 2026-11-25 | notes | F-406, F-416 |
| ML.EV-02 | DRM-0387 | overfitting | concept | established | 13 (3 3 3 2 2) | 2026-11-25 | pass |  |
| ML.EV-03 | DRM-0388 | train-validation-test split | technique | established | 12 (2 3 3 2 2) | 2026-11-25 | pass |  |
| ML.EV-04 | DRM-0389 | cross-validation | technique | established | 11 (2 2 3 2 2) | 2026-11-25 | pass |  |
| ML.EV-05 | DRM-0390 | precision (classification) | concept | established | 12 (3 2 3 2 2) | 2026-11-25 | notes | F-417 |
| ML.EV-06 | DRM-0391 | recall | concept | established | 12 (3 2 3 2 2) | 2026-11-25 | pass |  |
| ML.EV-07 | DRM-0392 | bias-variance trade-off | concept | established | 10 (2 2 2 2 2) | 2026-12-10 | pass |  |
| ML.EV-08 | DRM-0393 | accuracy (classification) | concept | established | 12 (3 2 3 2 2) | 2026-12-10 | pass |  |
| ML.EV-09 | DRM-0394 | confusion matrix | concept | established | 11 (2 2 3 2 2) | 2026-12-10 | pass |  |
| ML.EV-10 | DRM-0395 | ROC curve | concept | standard | 11 (2 2 2 3 2) | 2026-12-10 | pass |  |
| ML.EV-11 | DRM-0396 | calibration (probability) | concept | established | 10 (2 2 2 2 2) | 2026-12-10 | pass |  |
| ML.EV-12 | DRM-0397 | hallucination | concept | standard | 14 (2 3 3 3 3) | 2026-12-10 | pass |  |
| ML.OP-01 | DRM-0398 | MLOps | practice | emerging | 11 (2 2 3 1 3) | 2026-11-25 | pass |  |
| ML.OP-02 | DRM-0399 | concept drift | concept | emerging | 11 (2 3 2 1 3) | 2026-11-25 | pass |  |
| ML.OP-03 | DRM-0400 | adversarial machine learning | concept | standard | 12 (2 3 1 3 3) | 2026-11-25 | pass |  |
| ML.OP-04 | DRM-0401 | data poisoning | technique | standard | 11 (2 3 1 3 2) | 2026-11-25 | pass |  |
| ML.OP-05 | DRM-0402 | evasion attack | technique | standard | 10 (1 3 1 3 2) | 2026-11-25 | pass |  |
| ML.OP-06 | DRM-0403 | prompt injection | technique | standard | 12 (2 3 2 3 2) | 2026-11-25 | pass | F-446 |
| ML.OP-07 | DRM-0404 | AI agent | design | standard | 12 (2 2 2 3 3) | 2026-12-10 | pass |  |
| ML.OP-08 | DRM-0405 | model registry | design | emerging | 10 (2 2 3 1 2) | 2026-12-10 | pass |  |
| ML.OP-09 | DRM-0406 | membership inference attack | technique | standard | 12 (2 3 1 3 3) | 2026-12-10 | pass |  |
| ML.OP-10 | DRM-0407 | AI system | design | standard | 14 (3 3 2 3 3) | 2026-12-10 | notes | F-467, F-472 |
| ML.OP-11 | DRM-0438 | model monitoring | technique | emerging | 10 (2 3 2 1 2) | 2026-12-10 | pass |  |
| ML.RS-01 | DRM-0408 | relevance (information retrieval) | concept | established | 11 (2 2 2 2 3) | 2026-11-25 | notes | F-418 |
| ML.RS-02 | DRM-0409 | dense retrieval | technique | emerging | 10 (2 2 2 1 3) | 2026-11-25 | pass |  |
| ML.RS-03 | DRM-0410 | retrieval-augmented generation | design | standard | 14 (3 2 3 3 3) | 2026-11-25 | notes | F-419 |
| ML.RS-04 | DRM-0411 | nearest-neighbor search | technique | established | 10 (2 2 2 2 2) | 2026-12-10 | pass |  |
| ML.RS-05 | DRM-0412 | tf-idf | concept | established | 10 (2 2 2 2 2) | 2026-12-10 | pass |  |
| ML.RS-06 | DRM-0439 | semantic search | technique | standard | 11 (2 2 2 3 2) | 2026-12-10 | pass |  |
| ML.RS-07 | DRM-0499 | information retrieval | technique | established | 12 (3 2 2 2 3) | 2026-11-25 | notes | F-551 |
| ML.RS-08 | DRM-0500 | recommender system | design | established | 11 (2 2 2 2 3) | 2026-12-10 | pass |  |
