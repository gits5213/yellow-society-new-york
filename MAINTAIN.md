# Maintaining the website

Day-to-day content lives in `src/data/*.json` and `src/content/{en,bn}`. Components read those files. You do not rewrite React to publish a new committee, article, or document.

`scripts/build-content-data.py` rebuilds those files from the first migration snapshot. Run it only when you intend to regenerate that snapshot. It overwrites hand edits.

After any content or photo change:

```bash
npm run validate:content
npm run build
```

## 1. Install

```bash
git clone git@github.com:gits5213/yellow-society-new-york.git
cd yellow-society-new-york
npm ci
cp .env.example .env.local
```

Node.js 22 or newer is required. `npm ci` uses `package-lock.json`.

## 2. Run locally

```bash
npm run dev
```

Open http://localhost:3000/en/ and http://localhost:3000/bn/.

To preview the static export instead:

```bash
npm run build
npm start
```

`npm start` serves the `out/` folder on port 3000.

## 3. Folder structure

| Path                                                 | Role                                                         |
| ---------------------------------------------------- | ------------------------------------------------------------ |
| `src/app/[locale]`                                   | Pages. One tree for English and Bengali                      |
| `src/components`                                     | Layout and shared UI                                         |
| `src/features`                                       | Searchable directory, gallery, documents, news, contact form |
| `src/data`                                           | Structured facts (people, events, documents)                 |
| `src/content/en` and `src/content/bn`                | Narrative Markdown and UI strings                            |
| `src/schemas`                                        | Zod checks for the JSON files                                |
| `public/images`, `public/documents`, `public/videos` | Files the site serves                                        |
| `migration/originals`                                | Unmodified downloads from the legacy site                    |
| `scripts/prepare-assets.mjs`                         | Makes WebP copies and copies real PDFs and videos            |

## 4. Update the executive committee

1. Put each photograph in `migration/originals/committee/` (or the year folder you already use).
2. Run `npm run assets`. Note the new `/images/...webp` path printed in `migration/optimized-assets.json`.
3. Edit `src/data/committees.json`. The current slate is the object with `"current": true`.
4. Each person needs `id`, `name`, `role`, and `image`. Use a role key that already exists in `src/content/en/ui.ts` (`president`, `generalSecretary`, and the others). Add a new key in both `ui.ts` files if the office is new.
5. Set `current` to false on the previous slate and keep it in the `committees` array so the archive remains.
6. Run `npm run validate:content`.

## 5. Add former presidents

Edit `src/data/former-presidents.json`. The public poster did not print term years, so leave `years` null unless the organization publishes them. Add a photograph only when you have that person's picture. Do not invent a chronological order.

## 6. Update approved member information

Edit `src/data/members.json`. Publish only name, registration number, and photograph. Registration numbers must stay unique. The directory page searches this file. If a name on the photo disagrees with the directory label, record the disagreement in `notes` instead of silently picking one.

## 7. Add news

Create the same filename in both locales:

- `src/content/en/news/your-slug.md`
- `src/content/bn/news/your-slug.md`

```markdown
---
title: Title
date: 2026-12-16
category: announcement
summary: One sentence.
---

Body paragraphs.
```

The slug is the filename. Categories used today are `announcement` and `leadership`. Add a label in both UI dictionaries if you introduce another.

## 8. Add events

Append an object to `src/data/events.json`.

- `date` is `YYYY-MM-DD` or null when only a year is known.
- `datePrecision` is `day` or `year`.
- `held` is true when the organization has said the event took place.
- Upcoming versus past is computed from `date` at build time. A null date is not treated as upcoming.

## 9. Upload photographs

1. Save the original in `migration/originals/` under `branding`, `committee`, `former-presidents`, `members`, `memorials`, `gallery`, or `events`.
2. Run `npm run assets`.
3. Point the JSON `image` field at the `/images/...webp` path.

Originals stay in `migration/originals`. The site serves the WebP copy.

## 10. Create a gallery album

Add an album to `src/data/gallery.json` with `id`, `year`, localized `title` and `description`, and an `images` array of `{ src, alt, caption }`. Then follow step 9 for the files. The gallery page filters by year and opens a lightbox.

## 11. Update constitution documents

Replace the file at `public/documents/constitution/yellow-society-constitution.pdf` with the approved PDF, or change the `file` path in `src/data/documents.json` and put the PDF under `public/documents/constitution/`. Do not edit the PDF contents in place. The Bengali PDF remains the controlling document. An English PDF may be added as a separate document with `official: false` until the organization adopts it.

## 12. Add membership forms

Copy the PDF to `public/documents/forms/` and add an entry in `src/data/documents.json` with `category: "forms"`. Keep the original in `migration/originals`.

## 13. Add magazines

Copy the PDF to `public/documents/magazines/` and add a `category: "magazines"` entry in `src/data/documents.json`.

## 14. Update contact information

Edit `src/data/organization.json` (`address`, `phone`, `email`). Mirror the address in `src/config/site.ts` because the map link reads it there. Leave `phone` and `email` null until the organization publishes them. The contact page prints a sentence that they were not published.

The form does not send mail until `NEXT_PUBLIC_CONTACT_ENDPOINT` is a real HTTPS endpoint in `.env.local`. Rebuild after changing it. Without that variable the form tells the visitor that delivery is not configured.

## 15. Update English content

Narrative pages are Markdown in `src/content/en/`. Labels and buttons are `src/content/en/ui.ts`. Names and dates that are shared stay in `src/data`.

## 16. Update Bengali content

Keep the same filenames and object keys as English. `src/content/bn/ui.ts` is type-checked against the English dictionary, so a missing key fails `npm run typecheck`. Mark wording that a person still needs to review; do not present it as an official translation.

## 17. Add a page

1. Add `src/app/[locale]/your-page/page.tsx`.
2. Read the locale from `params` and call `notFound()` if it is not `en` or `bn`.
3. Add a title through `pageMetadata`.
4. Add the path to `src/data/navigation.json` if it belongs in the header or footer.
5. Add the path to the sitemap helper if it should be indexed. See `src/app/sitemap.ts`.

## 18. Update navigation

Edit `src/data/navigation.json`. Header groups and footer links are rendered from that file. Paths are locale-relative, such as `/about/`, and `localePath` adds `/en` or `/bn`.

## 19. Change colors and typography

Edit the tokens in `src/styles/globals.css`. `--green`, `--red`, `--gold`, `--navy`, and `--paper` are the brand colors. Tailwind utilities such as `bg-green` read those tokens. Fonts are loaded in `src/app/layout.tsx`.

## 20. Update the logo

Replace `migration/originals/branding/logo-transparent-round.png` with the approved artwork, run `npm run assets`, and confirm `organization.json` still points at `/images/branding/logo-transparent-round.webp`. The script also writes `src/app/icon.png`.

## 21. Validate

Work on `feature/<name>`, `bugfix/<name>`, or `hotfix/<name>`. Do not commit or push on `master`. Commit subjects use Conventional Commits, for example `fix: correct the reunion date`.

```bash
npm run lint
npm run typecheck
npm run format:check
npm test
npm run validate:content
```

`validate:content` checks schemas, unique registration numbers, and that published files exist under `public/`.

## 22. Production build

```bash
npm run assets
npm run build
```

The static site is the `out/` directory. `npm run build` must finish with exit code 0 before a deploy.

## 23. Deploy updates

Push the development branch and open a pull request into `master`. See [CONTRIBUTING.md](CONTRIBUTING.md). The pull request must pass ESLint, TypeScript validation, Content validation, and Production build. Merging that pull request pushes `master`, which runs `.github/workflows/pages.yml` and deploys GitHub Pages. The public URL is https://gits5213.github.io/yellow-society-new-york/

The workflow sets `NEXT_PUBLIC_BASE_PATH` to the repository name so links and files resolve under that subpath. In the GitHub Pages setting, the source must stay "GitHub Actions".

Cloudflare Pages can still host the same `out/` folder. Use build command `npm run assets && npm run build` and output directory `out`. Leave `NEXT_PUBLIC_BASE_PATH` empty for a domain that serves the site from `/`. `public/_redirects` and `public/_headers` apply on Cloudflare only. Do not change DNS in this repository.

## 24. Custom domain

In the hosting project, add the domain the organization owns and follow the host's DNS instructions. Set `NEXT_PUBLIC_SITE_URL` to that origin, including `https://`, then rebuild so canonical URLs and the sitemap match. This repository does not change DNS records.

## 25. Troubleshooting

See [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md). The usual causes are a missing image path, a duplicate registration number, a Bengali UI key that does not match English, or an empty `out/` folder because `npm start` was run before `npm run build`.

## 26. Roll back

GitHub Pages keeps earlier deployments. Open the repository's Pages deployments and roll back to a previous one. To restore older code, open a `hotfix/` branch from that commit and merge it through a pull request. Do not force-push or delete `master`. The live WordPress site is independent and is still available if the new site must be taken offline.
