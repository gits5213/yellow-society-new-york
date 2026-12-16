# Deployment

Target: Cloudflare Pages, or any host that can serve the `out/` directory.

## Cloudflare Pages

| Setting          | Value                             |
| ---------------- | --------------------------------- |
| Build command    | `npm run assets && npm run build` |
| Output directory | `out`                             |
| Node.js          | 22                                |
| Root directory   | repository root                   |

Environment variables:

| Name                           | Required           | Purpose                                                                           |
| ------------------------------ | ------------------ | --------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`         | Yes for production | Canonical origin, for example `https://yellowsocietynewyork.org`                  |
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | No                 | HTTPS endpoint that accepts the contact form. Leave unset until a provider exists |

Changing either variable requires a new build. They are inlined into the static pages.

`public/_redirects` sends old WordPress URLs to the new pages. `public/_headers` sets the content security policy and related headers. Both are copied into `out/`.

## Local production check

```bash
npm run build
npm start
```

Open http://localhost:3000/en/.

## What not to do

Do not point DNS at this project until the organization has reviewed the content. Do not delete the WordPress site as part of the first deploy. Do not commit API keys. This repository does not deploy itself.

## Branch protection

On GitHub, require a pull request review before merging to `master`, and require the CI workflow to pass. Dependabot is configured for npm and GitHub Actions.
