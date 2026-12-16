# Decision log

## 2026-12-16 — Static export

The site uses `output: "export"` so it can be hosted as files. Middleware was not added because static export cannot run it. The root path redirects to `/en/` in the page itself.

## 2026-12-16 — Prebuilt images

`images.unoptimized` is on. `scripts/prepare-assets.mjs` writes WebP files with sharp. That avoids the Next.js image optimizer, which needs a server.

## 2026-12-16 — One component tree for two languages

Copy lives in dictionaries and Markdown. Routes are `/en/...` and `/bn/...`. A second app for Bengali was rejected.

## 2026-12-16 — Facts stay null when unpublished

Phone, email, social links, former-president years, the AGM venue, and the reunion start time are null. The UI says they were not published.

## 2026-12-16 — Two committee groups are not merged

The 2026 poster and the earlier role-labeled photographs name different people in the same offices. They are stored as separate committees. "Rashid" on the earlier treasurer photo was not merged with Md. Al Mominur Rashid.

## 2026-12-16 — Constitution

The organization supplied both `yellow-society-constitution.pdf` (Bengali) and `Yellow_Society_English.pdf` (English, marked Printed 2023). Membership, objectives, offices, meetings, and elections on the site follow those files. The PDFs are not retyped in full.

## 2026-12-16 — Contact form

The form submits only when `NEXT_PUBLIC_CONTACT_ENDPOINT` is set. A fake success state was not built.

## 2026-12-16 — Kubio sample content

Placeholder names and the Monthly Report template were excluded.

## 2026-12-16 — Tests

Vitest covers schema, search, dates, and asset paths. Browser automation and accessibility audit packages were not installed, by request.
