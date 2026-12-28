# elo: where each statement comes from

elo is the author's own product, so the case names it. The rules of the other cases still hold: nothing made up is shown as a fact, a result or research.

Source: the private repository of elo, read in December 2026. Its last commit is from 14 July 2026.

| In the case | Source | Label on the page |
|---|---|---|
| 10 weeks of work, 703 commits, commits per day | `git log`, without the commit of the starting template | Stated in the text |
| 187 automated tests | The test suite, run in December 2026 | Stated in the text |
| The idea "De mão em mão", the line, the posters, the shop window and the cards | Brand work done for this case in December 2026, from the logo, the voice guide and the film of the brand. Not in use yet | Shown as brand work, with no claim that it was launched |
| No account, no commission, 30 free bookings | Code of the product, and the live website on 28 December 2026 | Cover figures |
| 6 minutes per booking, 4.33 weeks a month | The calculator of elo, which bases it on talks with beta professionals | Estimate |
| Name, voice, before and after sentences | Voice guide and interface copy | Stated in the text |
| Colours, and why buttons are darker | Style sheet of the product. Contrast worked out by `brand.ts` and tested | Stated in the text |
| Clear space and smallest size of the logo | Set in the brand book | Brand book |
| Dates of prices and removed features | Commit messages | Stated in the text |
| Prices and plans | The live website on 28 December 2026, equal to the code of July | Stated in the text |
| 2.3% and 0.6% of turnover | Commit that removed the payment fee, 20 May 2026 | Stated in the text |
| 20% marketplace commission | Reference used in the project. The marketplaces are not named | Stated in the text |
| Stripe subscriptions | Payment links, webhook and customer portal in the code. Paid plans are on a waiting list | Built |
| MB WAY deposit | A drawing on the home page marked "soon". No code behind it | Designed |
| Bookings, people and businesses in the demos | Demo content | No label. The page never presents them as customers |
| People using and testing elo | The author | Outcome |

## What the page does not claim

- Any measured result: number of professionals, bookings, revenue or time saved.
- Formal research with users.
- That MB WAY, WhatsApp reminders or the paid plans are available.

## Changed in the captures of the website

The full page comes from the code of the project.

The home page has a sample profile with a rating of "4.9 · 184". elo has no reviews, so the rating was removed before the capture.

## Photographs and fonts

The film is the one on the elo website, shown whole. The author made it for the brand, and holds its licence and those of both typefaces (confirmed on 28 December 2026). The photographs in the posters, the shop window and the idea are from Unsplash; their ids are in `scripts/elo-plates.mjs`.

Sfizia and Nudica appear only as outlines (`src/content/elo/outlines.ts`) and inside pictures (`scripts/elo-plates.mjs`). The font files are not in this repository.