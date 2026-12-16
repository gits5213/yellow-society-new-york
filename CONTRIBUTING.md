# Contributing

`master` is the protected default branch. GitHub ruleset `Master Branch Protection` (id `29751651`) targets that branch. Do not push to it, force-push it, delete it, or bypass the ruleset.

## Branches

Start from an up-to-date `master`. Use one branch per independent change:

| Kind    | Name                   |
| ------- | ---------------------- |
| Feature | `feature/<short-name>` |
| Bug fix | `bugfix/<short-name>`  |
| Hotfix  | `hotfix/<short-name>`  |

## Commits

Use [Conventional Commits](https://www.conventionalcommits.org/):

```text
feat: add the reunion notice
fix: prefix document links on GitHub Pages
docs: describe the protected master branch
```

## Before a pull request

Run these and leave them green:

```bash
npm run lint
npm run typecheck
npm run validate:content
npm run build
```

Also run `npm run format:check` and `npm test`. CI runs formatting and unit tests with the checks below.

Do not commit `.env.local`, credentials, or member data that is not already on the public site. Keep organizational facts in `src/data` or `src/content`. Do not invent people, dates, contact details, or constitutional text. Do not add Playwright, Cypress, Selenium, Puppeteer, or axe-core.

## Pull request

Push the feature, bugfix, or hotfix branch and open a pull request into `master`. A merge to `master` is what publishes GitHub Pages.

The ruleset requires these status checks:

- ESLint
- TypeScript validation
- Content validation
- Production build

Wait until they pass. Resolve review threads before merging. The ruleset does not require an approving review (`required_approving_review_count` is 0) and it forbids deleting the default branch or a non-fast-forward update.

When this repository was inspected on 16 December 2026, that ruleset's enforcement was `disabled`. Follow this workflow anyway. If GitHub still shows the ruleset as disabled, set enforcement to Active. Do not turn it off to land a change.
