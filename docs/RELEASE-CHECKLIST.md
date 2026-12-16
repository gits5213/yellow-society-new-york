# Release checklist

- [ ] `npm ci` succeeds
- [ ] `npm run lint`
- [ ] `npm run typecheck`
- [ ] `npm run format:check`
- [ ] `npm test`
- [ ] `npm run validate:content`
- [ ] `npm run build` exits 0
- [ ] `/en/` and `/bn/` both render, and the language switcher keeps the path
- [ ] Constitution PDF downloads and starts with `%PDF`
- [ ] Contact form does not show success when no endpoint is set
- [ ] No new phone number, email, or member fact was invented
- [ ] Proposed mission text and the privacy page are still labeled as drafts
- [ ] `NEXT_PUBLIC_SITE_URL` matches the domain you are about to publish
- [ ] Organization has approved the deploy
- [ ] DNS was not changed unless that approval included DNS
