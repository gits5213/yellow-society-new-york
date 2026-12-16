# Implementation status

Updated: 16 December 2026

| Phase                          | State                                                                         |
| ------------------------------ | ----------------------------------------------------------------------------- |
| 1. Environment                 | Done. Node 24, npm 11, existing git repo on `master`                          |
| 2. Architecture and governance | Done. Next.js static export, Cursor rules, tooling                            |
| 3. Legacy migration            | Done for public recoverable content. Gaps are documented. Not marked complete |
| 4. Design system               | Done                                                                          |
| 5. Pages                       | Done for the sitemap in the prompt, using recovered content only              |
| 6. English and Bengali         | Done. Bengali narrative still needs human review                              |
| 7. Validation                  | Done. Lint, types, Prettier, 8 unit tests, content checks                     |
| 8. Security, SEO, performance  | Headers, metadata, sitemap, and robots are in place. Lighthouse was not run   |
| 9. CI and documentation        | Done                                                                          |
| 10. Production build           | Done. `next build` exported 52 pages                                          |

The static preview is http://localhost:3456/en/ while the local `serve` process is running. `npm run dev` is the development server. `npm start` serves a fresh `out/` on port 3000.

Not done, on purpose: DNS changes and unpublished contact details. The English constitution PDF is now in `public/documents/constitution`. Bengali page wording still needs human review.
