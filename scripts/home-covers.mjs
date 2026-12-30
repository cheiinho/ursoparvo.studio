/**
 * Pictures of the three featured cases on the home page, in both languages and two shapes:
 * `npm run build && node scripts/home-covers.mjs [elo|gallery|desks]`.
 * elo comes from the live product; the others from the interfaces rebuilt in their cases.
 * Needs Playwright and ffmpeg. New pictures need a new name: browsers keep them for a day.
 */
import { execFileSync, spawn } from "node:child_process";
import { mkdirSync, mkdtempSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";

const { chromium } = createRequire(import.meta.url)("playwright");
const OUT = "public/images/home";
const PORT = 3117;
const only = process.argv[2];
const temp = mkdtempSync(join(tmpdir(), "covers-"));
mkdirSync(OUT, { recursive: true });

/** 16:9 on wide screens, 4:5 on phones. The size of each wide picture is in `src/data/projects.ts`. */
const SHAPES = {
  wide: { width: 1312, height: 738, scale: 1.83, out: 2400 },
  tall: { width: 390, height: 488, scale: 3, out: 1080 },
};
/** elo answers in the language of the browser. */
const PAGES = {
  elo: { pt: "https://bookwithelo.com/", en: "https://bookwithelo.com/" },
  gallery: { pt: "/pt/trabalho/galeria-global", en: "/en/work/global-gallery" },
  desks: { pt: "/pt/trabalho/reserva-de-secretarias", en: "/en/work/desk-booking" },
};
/** Second of the film behind the elo home page where hands are at work and no face is under the title. */
const ELO_MOMENT = 6;
/** The piece of the page that fills the picture, and what has to change for it to fit. */
const PIECE = {
  gallery: {
    selector: ".gg-builder .gg-grid",
    css: `.gg-builder .gg-grid{position:fixed!important;inset:0;z-index:999;width:100vw;height:100vh;background:#fff;align-content:start}`,
  },
  desks: {
    selector: ".dk-hero__stage",
    css: `.dk-hero__stage{position:fixed!important;inset:0;z-index:999;display:grid;align-content:center;border-radius:0!important;padding-inline:3.5rem!important}
      .dk-hero__cards{max-width:none!important;width:100%}
      @media(min-width:800px){.dk-hero__cards{zoom:1.25}}
      @media(max-width:799px){.dk-hero__stage{align-content:start;padding:1.5rem!important}}`,
  },
};

const server = spawn("node", ["node_modules/next/dist/bin/next", "start", "-p", String(PORT)], { stdio: "ignore" });
const browser = await chromium.launch();
try {
  await new Promise((done) => setTimeout(done, 3000));
  const jobs = Object.keys(PAGES)
    .filter((name) => !only || only === name)
    .flatMap((name) => ["pt", "en"].flatMap((lang) => Object.keys(SHAPES).map((shape) => ({ name, lang, shape }))));
  await Promise.all(
    jobs.map(async ({ name, lang, shape }) => {
      const { width, height, scale, out } = SHAPES[shape];
      const context = await browser.newContext({
        viewport: { width, height },
        deviceScaleFactor: scale,
        reducedMotion: name === "elo" ? "no-preference" : "reduce",
        colorScheme: "light",
        locale: lang === "pt" ? "pt-PT" : "en-GB",
      });
      const page = await context.newPage();
      const url = PAGES[name][lang];
      await page.goto(url.startsWith("/") ? `http://localhost:${PORT}${url}` : url, { waitUntil: "load" });
      if (PIECE[name]) {
        // The gallery of six, in the prototype of the case
        if (name === "gallery") await page.locator(".gg-builder .gg-choice").first().getByRole("radio", { name: "6", exact: true }).check();
        await page.addStyleTag({ content: `${PIECE[name].css} html{scrollbar-gutter:auto!important}` });
        await page.locator(PIECE[name].selector).first().waitFor();
      }
      await page.waitForTimeout(name === "elo" ? 6000 : 3000);
      if (name === "elo") {
        await page.evaluate(async (time) => {
          const film = document.querySelector("video");
          film.pause();
          await new Promise((done) => {
            film.addEventListener("seeked", done, { once: true });
            film.currentTime = time;
          });
        }, ELO_MOMENT);
        await page.waitForTimeout(400);
      }
      const png = join(temp, `${name}-${shape}-${lang}.png`);
      // The gallery is shorter than 16:9 and is shown whole, with nothing under its last line.
      const tiles = name === "gallery" && shape === "wide" ? await page.locator(".gg-builder .gg-tile__button").all() : [];
      const ends = await Promise.all(tiles.map(async (tile) => { const box = await tile.boundingBox(); return box.y + box.height; }));
      const end = ends.length ? Math.round(Math.max(...ends)) : height;
      await page.screenshot({ path: png, clip: { x: 0, y: 0, width, height: Math.min(end, height) } });
      execFileSync("ffmpeg", ["-v", "error", "-y", "-i", png, "-vf", `scale=${out}:-2:flags=lanczos`, "-c:v", "libwebp", "-quality", "82", join(OUT, `${name}-${shape}-${lang}.webp`)]);
      await context.close();
    }),
  );
} finally {
  await browser.close();
  server.kill();
}
