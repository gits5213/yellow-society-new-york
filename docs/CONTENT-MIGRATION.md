# Content migration

Source: https://yellowsocietynewyork.org/  
Reviewed: 16 December 2026  
The live WordPress site was not modified.

Machine-readable copies:

- `migration/source-inventory.json` — pages found and where they went
- `migration/asset-manifest.json` — downloaded files and SHA-256 checksums
- `migration/redirect-map.json` — legacy path to new path
- `migration/migration-report.json` — counts and gaps
- `migration/download-log.json` — the download log
- `migration/originals/` — unmodified files
- `migration/optimized-assets.json` — WebP and copied public files

## How the legacy site was read

Public HTML was fetched with curl. The WordPress REST media endpoint returned 407 items across five pages (391 images). Page REST HTML was mostly empty because the theme (Kubio) stores the visible page in the rendered HTML. robots.txt allows crawling and names a sitemap that returned 404. Requests were limited to public pages and media files.

## What was migrated

| Item                                                                                             | Result                                               |
| ------------------------------------------------------------------------------------------------ | ---------------------------------------------------- |
| Logo, slogan, motto, welcome paragraph                                                           | Copied from the public homepage                      |
| Office address                                                                                   | 8765 Francis Lewis Blvd, Queens Village, NY 11427    |
| Executive Committee 2026                                                                         | 15 people read from the published poster             |
| Earlier role-labeled photographs                                                                 | 15 photographs kept as a separate undated committee  |
| Former presidents poster                                                                         | 21 names, no term years                              |
| All Members page                                                                                 | 55 unique registration numbers                       |
| Memory gallery                                                                                   | 64 photographs. Numbers 1, 2, and 65 were not usable |
| Bengali constitution, membership form, graveyard form, NVR form, Magazine 2025, 13th meeting PDF | Copied as files                                      |
| Reunion 2026, AGM notice, inauguration video                                                     | Events and news                                      |

The site does not load images or PDFs from WordPress at runtime.

## What was not migrated

- Telephone, email, and social profile URLs. None were published.
- Late-member names. That page said it was under construction and showed a banner only.
- An English constitution was not on the legacy site. `Yellow_Society_English.pdf` was added later in `public/documents/constitution`, marked Printed 2023. Membership categories, dues, and election rules on the site now follow the Bengali and English constitution PDFs.
- Years of service for former presidents.
- Memory photographs 1, 2, and 65. File 65 downloaded as an HTML error page and was discarded.
- `Inauguration-Ceremony.pdf` downloaded as HTML, not a PDF. It is not in the document library.
- `/member/` returned an empty 404.
- `sitemap.xml` returned 404.

## Excluded on purpose

The former-president REST payload contained unused Kubio sample names (Alexandra Monroe, Michael Tran, Sofia Delgado, Jamal Roberts) and ChatGPT-named decorative images. Those are not members. The Monthly Report page was theme filler, not an organizational report.

Registration 678 is labeled one way on the directory and another on the image filename (`reg 687`). Both are recorded. The two Md. Rafiqul Islam entries (861 and 887) are different registrations and were both kept. Lutfor Rahman on the directory was not merged with a similar poster name.

## Status labels

- Migrated: text or file is on the new site and came from a public page or media file.
- Partial: the page exists, but the legacy page had no individual records (late members).
- Missing: documented in the report and not invented.
- Proposed: mission, vision, and values in the About page. They are derived from the published objective and slogan and are labeled as not adopted.
- Needs review: Bengali narrative that is not a direct quotation, and the privacy draft.

The migration is not complete while the missing rows above are still unavailable.
