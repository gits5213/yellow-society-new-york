# Security

## Reporting

Email the organization through an address the executive committee publishes, or write to the office at 8765 Francis Lewis Blvd, Queens Village, NY 11427. The legacy site did not publish an email address. Do not open a public issue for a vulnerability that exposes member data.

## What this site stores

The repository holds public names, registration numbers, and photographs that were already on the legacy site, plus public PDFs. It does not store passwords, dues, nominees, or private contact details.

## Controls in the repository

- Static export only. There is no application server and no database.
- `public/_headers` sets a content security policy, `X-Content-Type-Options`, `Referrer-Policy`, and a frame restriction. Cloudflare Pages applies this file.
- The contact form posts only to `NEXT_PUBLIC_CONTACT_ENDPOINT`. If that variable is empty, the form does not claim the message was sent. A honeypot field named `companyWebsite` is included.
- Secrets belong in the host's environment settings. `.env.example` documents the names.

## Dependencies

`npm audit` on 16 December 2026, after Vitest 3.2.7 was installed, still reported 6 advisories (1 moderate, 2 high, 3 critical). They are in Next.js 15.5.9 (audit suggested 15.5.31, which was not applied in this pass), `postcss`, `sharp` / libvips, `@vitest/mocker`, and `tinypool`. The site uses `images.unoptimized`, has no middleware, and does not run the Next.js image optimizer. Vitest and tinypool are development dependencies. Do not run `npm audit fix --force`. Review each advisory and upgrade deliberately.

## Deployment

Serve the site over HTTPS. Do not deploy from a machine that has uncommitted private files. The production WordPress site is a separate system and was not modified.
