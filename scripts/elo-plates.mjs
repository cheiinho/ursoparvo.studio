/**
 * Draws the pictures of the elo brand (idea, posters, shop window, cards, type) in both languages:
 * `ELO_REPO=../elolink node --experimental-strip-types scripts/elo-plates.mjs [plate]`.
 * Needs Playwright, ffmpeg and the repository of elo, where the typefaces are.
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { ACCENTS, COLOURS as C, LETTERS, LOGO, LOGO_BOX, QR, QR_SIZE } from "../src/content/elo/brand.ts";
import { eloEn } from "../src/content/elo/en.ts";
import { eloPt } from "../src/content/elo/pt.ts";

const { chromium } = createRequire(import.meta.url)("playwright");
const repo = resolve(process.env.ELO_REPO ?? "../elolink");
const temp = mkdtempSync(join(tmpdir(), "elo-"));
const only = process.argv[2];

const base64 = (path) => readFileSync(path).toString("base64");
const face = (name, file, type, weight = 400) =>
  `@font-face{font-family:${name};font-weight:${weight};src:url(data:font/${type};base64,${base64(join(repo, "public/fonts", file))})}`;
const FONTS = [
  face("Sfizia", "sfizia/atipo-sfizia-regular.ttf", "ttf"),
  face("Nudica", "nudica/nudica-regular.woff2", "woff2"),
  face("Nudica", "nudica/nudica-medium.woff2", "woff2", 500),
].join("");

/** Photographs by trade, from Unsplash. */
const SOURCES = {
  barber: "1622286342621-4bd786c2447c",
  beard: "1599351431202-1e0f0137899a",
  nails: "1632345031435-8727f6897d53",
  dogs: "1611173622933-91942d394b04",
  cars: "1607860108855-64acf2078ed9",
  garage: "1615906655593-ad0386982a0f",
  tattoo: "1565058379802-bbe93b2f703a",
  shop: "1585747860715-2ba37e788b70",
};
const PHOTO = Object.fromEntries(
  await Promise.all(
    Object.entries(SOURCES).map(async ([trade, id]) => {
      const file = join(temp, `${trade}.jpg`);
      execFileSync("curl", ["-sfo", file, `https://images.unsplash.com/photo-${id}?w=2600&q=85&fm=jpg`]);
      return [trade, `data:image/jpeg;base64,${base64(file)}`];
    }),
  ),
);

const mark = (style, d = LOGO) => `<svg viewBox="${LOGO_BOX}" style="overflow:visible;${style}"><path fill="currentColor" d="${d}"/></svg>`;
const qr = (style) => `<svg viewBox="0 0 ${QR_SIZE} ${QR_SIZE}" shape-rendering="crispEdges" style="${style}"><path fill="currentColor" d="${QR}"/></svg>`;
const photo = (trade, style) => `<div style="position:absolute;background:url(${PHOTO[trade]}) no-repeat;${style}"></div>`;
const at = (style, html) => `<div style="position:absolute;${style}">${html}</div>`;

/** Where the photograph sits and which letter of the mark crosses it. */
const POSTERS = {
  barber: { crop: "56% 100%/auto 112%", letter: "o", place: "right:-250px;bottom:-560px;width:1900px" },
  nails: { crop: "40% 100%/auto 118%", letter: "l", place: "left:-500px;top:500px;width:1950px" },
  dogs: { crop: "44% 0%/auto 100%", letter: "l", place: "left:-470px;top:560px;width:1500px", band: 620 },
  cars: { crop: "38% 8%/auto 150%", letter: "o", place: "right:-330px;bottom:-500px;width:1800px" },
  garage: { crop: "50% 100%/cover", letter: "l", place: "left:-330px;top:560px;width:1800px" },
};

const poster = (t, trade) => {
  const { crop, letter, place, band = 0 } = POSTERS[trade];
  return `<main style="width:1200px;height:1600px;background:${C.espresso};color:${band ? C.ink : C.white}">
    ${photo(trade, `inset:${band}px 0 0;background-position:${crop.split("/")[0]};background-size:${crop.split("/")[1]}`)}
    ${band ? at(`left:0;top:0;width:100%;height:${band}px;background:${C.coral}`, "") : at("inset:0", `<div style="height:62%;background:linear-gradient(rgba(20,14,10,.78),rgba(20,14,10,.5) 55%,transparent)"></div>`)}
    ${at(`color:${C.coral};${place}`, mark("width:100%;display:block", LETTERS[letter]))}
    ${at("left:72px;top:64px;right:72px;font:400 140px/1 Sfizia;letter-spacing:-.03em;white-space:nowrap", t.voice.posters[trade].lines.join("<br>"))}
    ${at(`left:72px;bottom:132px;color:${C.white}`, mark("width:210px;display:block"))}
    ${at(`left:72px;bottom:72px;color:${C.white};font:500 36px/1 Nudica`, "bookwithelo.com")}
  </main>`;
};

const PLATES = {
  hands: () => `<main style="width:1400px;height:1575px">${photo("garage", "inset:0;background-size:cover;background-position:50% 70%")}</main>`,

  idea: () => `<main style="width:2400px;height:1200px;background:${C.espresso}">
    ${photo("beard", "left:0;top:0;width:800px;height:1200px;background-size:auto 118%;background-position:60% 30%")}
    ${photo("nails", "left:800px;top:0;width:800px;height:1200px;background-size:auto 130%;background-position:38% 60%")}
    ${photo("tattoo", "left:1600px;top:0;width:800px;height:1200px;background-size:auto 110%;background-position:36% 50%")}
    <svg viewBox="0 0 2400 1200" style="position:absolute;inset:0"><path fill="none" stroke="${C.coral}" stroke-width="66"
      d="M-60 1010C140 1090 330 1080 350 930C370 780 150 780 170 930C200 1100 520 960 640 720C740 530 800 470 900 560C1000 660 1010 930 1200 940C1410 950 1440 700 1290 680C1130 660 1110 900 1330 900C1610 900 1640 330 1880 300C2080 280 2110 500 1960 530C1810 560 1790 380 1990 330C2160 290 2300 420 2470 380"/></svg>
  </main>`,

  window: (t) => `<main style="width:2400px;height:1350px;background:${C.espresso};color:${C.white}">
    ${photo("shop", "inset:-60px;background-size:cover;background-position:50% 50%;filter:blur(9px) brightness(.55)")}
    ${at("left:0;top:0;bottom:0;width:1530px;border-right:26px solid #17110d", "")}
    ${at("left:150px;top:150px;font:400 236px/.98 Sfizia;letter-spacing:-.03em", t.uses.window.lines.join("<br>"))}
    ${at("left:158px;bottom:150px;display:flex;gap:44px;align-items:flex-end", `
      <div style="background:${C.white};color:${C.ink};padding:26px">${qr("width:250px;display:block")}</div>
      <p style="margin:0;font:400 50px/1.2 Nudica;max-width:470px">${t.uses.window.detail}</p>`)}
    ${at(`right:190px;top:430px;width:470px;height:470px;border-radius:50%;background:${C.coral};color:${C.ink};display:grid;place-items:center`, mark("width:300px;display:block"))}
  </main>`,

  cards: (t) => {
    const colours = [ACCENTS.atlantic, C.coral, ACCENTS.wine, ACCENTS.midnight, ACCENTS.sand, ACCENTS.sage, ACCENTS.copper, C.espresso, ACCENTS.slate];
    const card = ({ name, trade }, i) => {
      const colour = colours[i];
      const dark = colour === C.coral ? C.ink : C.white;
      return `<div style="background:${colour};color:${dark};height:386px;position:relative;box-sizing:border-box;padding:48px">
        <p style="margin:0;font:400 74px/1 Sfizia;letter-spacing:-.02em;white-space:pre-line">${name}</p>
        <p style="margin:18px 0 0;font:400 32px/1.2 Nudica">${trade}</p>
        ${at(`right:40px;bottom:40px;background:${C.white};color:${C.ink};padding:16px`, qr("width:134px;display:block"))}
        ${at("left:48px;bottom:48px", mark("width:84px;display:block"))}
      </div>`;
    };
    return `<main style="width:2400px;height:1350px;background:${C.canvas}">
      <div style="position:absolute;inset:60px;display:grid;grid-template-columns:repeat(3,1fr);gap:36px">${t.uses.cards.map(card).join("")}</div></main>`;
  },

  type: () => `<main style="width:2400px;height:1200px;background:${C.canvas};color:${C.ink}">
    ${at(`left:0;top:0;width:1200px;height:1200px;background:${C.coral};overflow:hidden`, `
      ${at("left:64px;top:-40px;font:400 880px/1.2 Sfizia;letter-spacing:-.04em", "Aç")}
      ${at("left:72px;bottom:66px;font:400 68px/1.05 Sfizia", "Sfizia")}`)}
    ${at("left:1200px;top:0;width:1200px;height:1200px;overflow:hidden", `
      ${at("left:64px;top:118px;font:500 430px/.96 Nudica;letter-spacing:-.045em", "10:30<br>15€")}
      ${at("left:72px;bottom:66px;font:500 60px/1.05 Nudica", "Nudica")}`)}
  </main>`,
};

const jobs = [
  ["hands", () => PLATES.hands()],
  ["idea", () => PLATES.idea()],
  ["type", () => PLATES.type()],
  ...Object.entries({ pt: eloPt, en: eloEn }).flatMap(([lang, t]) => [
    [`window-${lang}`, () => PLATES.window(t)],
    [`cards-${lang}`, () => PLATES.cards(t)],
    ...Object.keys(POSTERS).map((trade) => [`poster-${trade}-${lang}`, () => poster(t, trade)]),
  ]),
].filter(([name]) => !only || name.startsWith(only));

const browser = await chromium.launch();
await Promise.all(
  jobs.map(async ([name, draw]) => {
    const page = await browser.newPage({ viewport: { width: 2400, height: 1600 } });
    await page.setContent(`<style>${FONTS}body{margin:0}main{position:relative;overflow:hidden}</style>${draw()}`);
    await page.evaluate(() => document.fonts.ready);
    const png = join(temp, `${name}.png`);
    await page.locator("main").screenshot({ path: png });
    execFileSync("ffmpeg", ["-v", "error", "-y", "-i", png, "-c:v", "libwebp", "-quality", "80", `public/images/elo/${name}.webp`]);
    await page.close();
  }),
);
await browser.close();
