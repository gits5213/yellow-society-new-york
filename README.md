# Yellow Society New York — Website 2.0

Static, bilingual website for Yellow Society New York, Inc. Content comes from the public legacy site at [yellowsocietynewyork.org](https://yellowsocietynewyork.org/). The production site was not changed.

## Requirements

- Node.js 22 or newer (developed on Node 24)
- npm 11

## Scripts

| Script                     | What it does                                                |
| -------------------------- | ----------------------------------------------------------- |
| `npm install`              | Install dependencies from the lockfile with `npm ci` in CI  |
| `npm run assets`           | Rebuild WebP images and copy PDFs and videos into `public/` |
| `npm run dev`              | Next.js development server                                  |
| `npm run build`            | Static export in `out/`                                     |
| `npm start`                | Serve `out/` on port 3000. Run `build` first                |
| `npm run lint`             | ESLint                                                      |
| `npm run typecheck`        | TypeScript                                                  |
| `npm run test`             | Vitest unit tests                                           |
| `npm run validate:content` | Schema and local-asset checks                               |
| `npm run format`           | Prettier write                                              |
| `npm run format:check`     | Prettier check                                              |

English routes start at `/en/`. Bengali routes start at `/bn/`.

Maintenance steps are in [MAINTAIN.md](MAINTAIN.md). Architecture is in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md). The migration record is in [docs/CONTENT-MIGRATION.md](docs/CONTENT-MIGRATION.md).

## Local preview of the production export

```bash
npm run build
npm start
```

Open [http://localhost:3000/en/](http://localhost:3000/en/).
