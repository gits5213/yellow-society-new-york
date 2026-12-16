# Troubleshooting

## `npm start` fails or shows an old site

`npm start` serves `out/`. Run `npm run build` first. If port 3000 is taken, stop the other process.

## A page has no photo

The JSON path must match a file under `public/`. Run `npm run assets` after adding an original, then `npm run validate:content`. A file that is HTML saved with a `.jpg` or `.pdf` extension is skipped. Memory image 65 and `Inauguration-Ceremony.pdf` were that kind of file.

## Bengali typecheck fails

`src/content/bn/ui.ts` must have every key in `src/content/en/ui.ts`. Add the key in both files.

## Content validation fails on a registration number

`members.json` registration numbers are unique. The duplicate REG 834 on the legacy page was collapsed to one record.

## Edits disappeared after a script

`scripts/build-content-data.py` overwrites `src/data` and `src/content`. Use it only to regenerate the migration snapshot. Edit the JSON and Markdown for ordinary updates.

## Contact form says delivery is not configured

That is the correct message until `NEXT_PUBLIC_CONTACT_ENDPOINT` is set and the site is rebuilt.

## Horizontal scroll

Check the page at 320px and 1280px. The header links use `whitespace-nowrap` and a tighter padding so the desktop row stays on one line. A screenshot of a zoomed browser can look clipped even when `scrollWidth` equals `clientWidth`.

## npm audit reports vulnerabilities

Read `SECURITY.md`. Do not use `npm audit fix --force`. The image-optimizer advisories do not apply to this static export because images are unoptimized.
