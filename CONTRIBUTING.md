# Contributing

1. Branch from `master`.
2. Keep organizational facts in `src/data` or `src/content`, not in components.
3. Do not invent people, dates, contact details, or constitutional text.
4. Run `npm run lint`, `npm run typecheck`, `npm run format:check`, and `npm test` before opening a pull request.
5. Do not commit `.env.local`, credentials, or member data that is not already on the public site.
6. Do not add Playwright, Cypress, Selenium, Puppeteer, or axe-core.

Pull requests should be reviewed by someone other than the author before merge. Protect `master` so a review is required.

Formatting is Prettier (`npm run format`). TypeScript `strict` is on.
