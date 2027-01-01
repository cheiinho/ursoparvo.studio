# UrsoParvo Studio

Portfolio site for UrsoParvo Studio: identity and graphic work, plus product and UX case studies.

## Stack

Next.js 16 (App Router), React 19, Tailwind CSS 4, framer-motion, Vitest. Deployed on Vercel.

Read `AGENTS.md` before changing framework code: this Next.js version differs from older docs.

## Structure

- `src/app/[lang]/…` routes, in Portuguese (`/pt`, default) and English (`/en`).
- `src/content/dict` interface copy; `src/content/carpool`, `src/content/desks`, `src/content/intraday`, `src/content/gallery`, `src/content/kiosk` and `src/content/elo` case-study copy and data.
- `src/content/glossary.ts` the meaning of each specialist word. The text of a case calls it with `[[id|visible text]]`, and a source or a caveat with `[^id]`, kept in `notes` in the content of that case. `src/components/case/Rich.tsx` turns both marks into a `Term`, which opens its meaning, and a link to the list at the end of the page.
- `src/components/about` the biography page. Its copy is in `src/content/dict/studio.ts`, the one file that may name past employers.
- `src/content/pages` copy for "This site" and the privacy notice.
- `src/components/carpool`, `src/components/desks`, `src/components/intraday`, `src/components/gallery`, `src/components/kiosk` and `src/components/elo` the case studies, each with its own stylesheet.
- `src/components/WorkIndex.tsx` the table of the six cases on the home page. `src/components/contact` is the yellow end of the cases. The pictures that open the gallery, Wally and Carpool are in `public/images/cases`, made by `scripts/case-covers.mjs`: a new picture needs a new name. The kiosk opens with a moving scheme drawn in code (`src/components/kiosk/scheme.ts`), and every other drawing of that case is live and built the same way: the screen of the machine is planned box by box in `src/content/kiosk/plan.ts`, and a purchase and its faults are in `src/content/kiosk/sale.ts`, intraday with its chart and elo with its film.
- `public/images/share` the share image of every page, one per language, made by `scripts/share-images.mjs` from the opening of the page. The home page uses `public/og.jpg`.
- `src/components/hero` the bear on the home page, always fishing. `Hero.tsx` plays a film without colour or background, one for each shape of screen (`public/hero/pesca-{desktop,mobile}`, AV1 with an H.264 copy): two thirds of its rows are the ink, the rest says where the bear, the rod and the fish are solid. `ink.ts` paints it with the colours of the page. The `-light-still.webp` and `-dark-still.webp` are its first drawing, and the animated `pesca-mobile-{light,dark}.webp` are for phones that refuse films: change the film and they have to be made again, all under a new name, because browsers keep them for days.
- `src/fonts` Apfel Grotezk for the site and Inter for the interfaces rebuilt inside the cases, served from here, with their licences.
- `docs/` evidence audits and research notes behind the case studies.

## Commands

```bash
npm run dev     # local server on http://localhost:3000
npm run lint
npm test        # copy audit, confidentiality guard, case-study data
npm run build
ELO_REPO=../elolink node --experimental-strip-types scripts/elo-plates.mjs   # pictures of the elo brand, needs Playwright, ffmpeg and the elo repository
node scripts/share-images.mjs   # share image of every page, needs a build and Playwright
node scripts/case-covers.mjs   # pictures that open three of the cases, needs a build, Playwright and ffmpeg
node --experimental-strip-types scripts/elo-brand-book.mjs   # brand book of elo, needs Playwright
```

## Rules for content

Voices, glossary and interface rules: `docs/content-guide.md`.

- elo is the author's own product and is named, brand and all. Client names, internal team names and codenames never appear in the repository, with two exceptions decided by the author: the names of the internal platforms Wally and Carpool, and the career text in `src/content/dict/studio.ts`. That text never says which case belongs to whom. `src/content/confidentiality.test.ts` enforces this against `../blocklist.txt`, a file kept outside the repository. Without it the check is skipped, not passed.
- Portuguese copy is European Portuguese, pre-1990 spelling, no em dashes. `src/content/copy-audit.test.ts` enforces this.
- Client case-study claims are labelled by evidence type. Demo content is never announced as invented or fictional: client cases say, once, that the case is anonymised and the data is not the client’s. No metric is published as a result unless the source documents it. Estimates live in `src/content/estimates.ts`: always labelled, with their assumptions shown.
- Contact is an email link (`contactHref` in `src/content/site.ts`). The cases end with the address in full and a button that copies it. The site has no form and sends no mail.
