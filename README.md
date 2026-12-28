# UrsoParvo Studio

Portfolio site for UrsoParvo Studio: identity and graphic work, plus product and UX case studies.

## Stack

Next.js 16 (App Router), React 19, Tailwind CSS 4, framer-motion, Vitest. Deployed on Vercel.

Read `AGENTS.md` before changing framework code: this Next.js version differs from older docs.

## Structure

- `src/app/[lang]/…` routes, in Portuguese (`/pt`, default) and English (`/en`).
- `src/content/dict` interface copy; `src/content/carpool`, `src/content/desks`, `src/content/intraday`, `src/content/gallery`, `src/content/kiosk` and `src/content/elo` case-study copy and data.
- `src/content/pages` copy for "This site" and the privacy notice.
- `src/components/carpool`, `src/components/desks`, `src/components/intraday`, `src/components/gallery`, `src/components/kiosk` and `src/components/elo` the case studies, each with its own stylesheet.
- `src/components/hero` the bear on the home page, drawn line by line on one canvas: `pencil.ts` is the hand, `bear.ts` the bear sitting and asleep, `story.ts` what it does by day, `scene.ts` the river, the tangle and the stars it turns into, `Hero.tsx` the page. `public/hero` holds a still of each theme for before the canvas starts: after changing the drawing, make them again with `node scripts/hero-stills.mjs`.
- `src/fonts` Inter, served from here, with its licence.
- `docs/` evidence audits and research notes behind the case studies.

## Commands

```bash
npm run dev     # local server on http://localhost:3000
npm run lint
npm test        # copy audit, confidentiality guard, case-study data
npm run build
ELO_REPO=../elolink node --experimental-strip-types scripts/elo-plates.mjs   # pictures of the elo brand, needs Playwright, ffmpeg and the elo repository
node --experimental-strip-types scripts/elo-brand-book.mjs   # brand book of elo, needs Playwright
```

## Rules for content

Voices, glossary and interface rules: `docs/content-guide.md`.

- elo is the author's own product and is named, brand and all. Client names, internal team names and codenames never appear in the repository, with one exception decided by the author: the career text in `src/content/dict/studio.ts`. It never says which case belongs to whom. `src/content/confidentiality.test.ts` enforces this against `../blocklist.txt`, a file kept outside the repository. Without it the check is skipped, not passed.
- Portuguese copy is European Portuguese, pre-1990 spelling, no em dashes. `src/content/copy-audit.test.ts` enforces this.
- Client case-study claims are labelled by evidence type. Demo content is never announced as invented or fictional: client cases say, once, that the case is anonymised and the data is not the client’s. No metric is published as a result unless the source documents it. Estimates live in `src/content/estimates.ts`: always labelled, with their assumptions shown.
- Contact is an email link (`contactHref` in `src/content/site.ts`). The site has no form and sends no mail.
