# Deployment

The active publish path is GitHub Pages. Cloudflare Pages remains an option for a later custom-domain host. Both serve the static `out/` directory.

## GitHub Pages

`.github/workflows/pages.yml` builds and deploys when a pull request merges to `master`. Do not push to `master` directly. The site is a project site, so the workflow sets:

| Variable                | Value                                                |
| ----------------------- | ---------------------------------------------------- |
| `NEXT_PUBLIC_BASE_PATH` | `/yellow-society-new-york`                           |
| `NEXT_PUBLIC_SITE_URL`  | `https://gits5213.github.io/yellow-society-new-york` |

Pages must be set to deploy from GitHub Actions (Settings → Pages → Source: GitHub Actions). The published URL is https://gits5213.github.io/yellow-society-new-york/

`public/_redirects` and `public/_headers` are for Cloudflare. GitHub Pages does not apply them. Legacy WordPress paths are not redirected on this host. `public/.nojekyll` stops Jekyll from dropping the `_next` folder.

## Cloudflare Pages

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

Do not point DNS at this project until the organization has reviewed the content. Do not delete the WordPress site as part of the first deploy. Do not commit API keys. GitHub Pages publishes the project URL above. It does not change the yellowsocietynewyork.org DNS.

## Branch protection

Ruleset `Master Branch Protection` (`29751651`) targets the default branch. Its rules forbid deleting that branch and non-fast-forward pushes, require a pull request, and require the checks `ESLint`, `TypeScript validation`, `Content validation`, and `Production build`. It does not require an approving review. Those check names are the job names in `.github/workflows/ci.yml`.

On 16 December 2026 the ruleset enforcement was `disabled`. The repository standard is still to use a pull request. Set enforcement to Active in GitHub if a direct push is still accepted. Do not bypass the ruleset. Dependabot is configured for npm and GitHub Actions.
