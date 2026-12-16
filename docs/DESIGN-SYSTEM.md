# Design system

Tokens are CSS variables in `src/styles/globals.css` and are exposed to Tailwind 4 through `@theme`.

| Token     | Value     | Use                         |
| --------- | --------- | --------------------------- |
| `--green` | `#08783F` | Primary actions, header bar |
| `--red`   | `#C82040` | Small accents               |
| `--gold`  | `#E9C46A` | Highlights                  |
| `--navy`  | `#102A43` | Text and footer             |
| `--paper` | `#F8FAFC` | Page background             |

Body text uses Source Sans 3. Headings use Source Serif 4. Bengali uses Noto Sans Bengali. All three are loaded with `next/font` and self-hosted at build time.

Shared components:

- Layout: header, footer, container, page header, breadcrumb, back to top
- UI: button, card, dialog, accordion, tabs, search, filter panel, pagination, empty, error, and loading states
- Features: member directory, gallery browser, document library, news list, contact form

Spacing uses Tailwind's scale. Cards share one border and radius. Motion is limited to color and small transforms, and it is disabled under `prefers-reduced-motion`.

The logo is the existing pinwheel mark with the Y, the S, the dove, and "Estd. 1994".
