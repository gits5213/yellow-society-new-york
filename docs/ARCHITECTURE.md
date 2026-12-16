# Architecture

The site is a static Next.js 15 App Router application. `next build` writes HTML, CSS, and JS to `out/`. Cloudflare Pages, or any static host, can serve that folder. There is no Node server in production and no database.

## Request path

`/` redirects to `/en/` with a meta refresh and a link, because static export has no middleware. Every page lives under `src/app/[locale]`. The locale layout checks `en` and `bn`, loads the dictionary, and renders the header and footer.

Client components are limited to the header menu, directory search, document search, news filters, gallery lightbox, and the contact form. They receive already-parsed data as props. They do not import `src/lib/content.ts`, which reads the filesystem.

## Content

`src/lib/content.ts` parses each JSON file with Zod at build time. Pages call those loaders. News and long pages are Markdown with a small frontmatter reader and a small renderer in `src/lib/markdown.ts`. That renderer supports headings, lists, paragraphs, and links. It is not a full Markdown engine.

`scripts/build-content-data.py` is the migration generator. It overwrites `src/data` and `src/content`. Editors change the JSON and Markdown directly afterward.

## Why static export

The organization needs a low-cost informational site. Static export avoids a server, a database, and a CMS account. A future CMS can replace the JSON loaders without rewriting the pages, because pages already take typed objects rather than hardcoded markup.

## Hosting files

- `public/_redirects` maps the old WordPress paths to the new locale paths for Cloudflare Pages.
- `public/_headers` sets security headers. The content security policy allows inline scripts because Next.js hydration uses them.
- Images are prebuilt WebP files. `images.unoptimized` is set so the build does not call the Next.js image optimizer, which cannot run on a static host.

## What is intentionally absent

Authentication, payments, a member database, email sending, and end-to-end test frameworks. The contact form is a client form that posts to an endpoint only when one is configured.
