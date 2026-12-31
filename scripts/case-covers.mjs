/**
 * Pictures that open the cases, in both languages and two shapes:
 * `npm run build && node scripts/case-covers.mjs [gallery|desks|carpool]`.
 * They come from the interfaces rebuilt in the cases. Needs Playwright and ffmpeg.
 * New pictures need a new name: browsers keep them for a day.
 */
import { execFileSync, spawn } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";

const { chromium } = createRequire(import.meta.url)("playwright");
const OUT = "public/images/cases";
const PORT = 3117;
const only = process.argv[2];
const temp = mkdtempSync(join(tmpdir(), "covers-"));

const SHAPES = {
  wide: { width: 1312, height: 738, scale: 1.83, out: 2400 },
  tall: { width: 390, height: 488, scale: 3, out: 1080 },
};

/**
 * Each case: its pages, what to press first, and the CSS that makes one piece fill the picture.
 * `file` is the name of the pictures, when a new one replaced them.
 * The gallery ends at its last line, so its wide picture is shorter; the case page has its height.
 */
const CASES = {
  gallery: {
    file: "gallery-2",
    pages: { pt: "/pt/trabalho/galeria-global", en: "/en/work/global-gallery" },
    ready: (page) =>
      page.locator(".gg-builder .gg-choice").first().getByRole("radio", { name: "6", exact: true }).check(),
    css: `.gg-builder .gg-grid{position:fixed!important;inset:0;z-index:999;width:100vw;height:100vh;background:#fff;align-content:start}`,
    end: ".gg-builder .gg-tile__button",
  },
  desks: {
    pages: { pt: "/pt/trabalho/reserva-de-secretarias", en: "/en/work/desk-booking" },
    ready: (page) => page.locator("#day [data-card='1']").getByRole("button", { name: /Confirm/ }).click(),
    css: `#day .dk-week:nth-of-type(2) .dk-days{position:fixed!important;inset:0;z-index:999;display:grid!important;align-content:center;gap:12px;background:var(--primary-soft);padding:0 3.5rem}
      #day [data-card='4']{display:none}
      @media(min-width:800px){#day .dk-week:nth-of-type(2) .dk-days{grid-template-columns:repeat(4,minmax(0,1fr))!important}#day .dk-days>li{zoom:1.25}}
      @media(max-width:799px){#day .dk-week:nth-of-type(2) .dk-days{align-content:start;padding:1.5rem}}`,
  },
  carpool: {
    pages: { pt: "/pt/trabalho/carpool", en: "/en/work/carpool" },
    ready: (page) => page.locator("#finding-slot .cp-switch button").last().click(),
    css: `#finding-slot .cp-figure__stage{position:fixed!important;inset:0;z-index:999;display:grid;place-content:center;border-radius:0!important;overflow:hidden}
      @media(min-width:800px){#finding-slot .kb{width:760px;zoom:.98}}
      @media(max-width:799px){#finding-slot .cp-figure__stage{place-content:start center;padding:1rem!important}#finding-slot .kb{width:358px}}`,
  },
};

const server = spawn("node", ["node_modules/next/dist/bin/next", "start", "-p", String(PORT)], { stdio: "ignore" });
const browser = await chromium.launch();
try {
  await new Promise((done) => setTimeout(done, 3000));
  const jobs = Object.keys(CASES)
    .filter((name) => !only || name === only)
    .flatMap((name) => ["pt", "en"].flatMap((lang) => Object.keys(SHAPES).map((shape) => ({ name, lang, shape }))));
  await Promise.all(
    jobs.map(async ({ name, lang, shape }) => {
      const { width, height, scale, out } = SHAPES[shape];
      const { file = name, pages, ready, css, end: last } = CASES[name];
      const context = await browser.newContext({
        viewport: { width, height },
        deviceScaleFactor: scale,
        reducedMotion: "reduce",
        colorScheme: "light",
      });
      const page = await context.newPage();
      await page.goto(`http://localhost:${PORT}${pages[lang]}`, { waitUntil: "load" });
      await ready(page);
      await page.addStyleTag({ content: `${css} html{scrollbar-gutter:auto!important}` });
      await page.waitForTimeout(2000);
      const tiles = last && shape === "wide" ? await page.locator(last).all() : [];
      const boxes = await Promise.all(tiles.map((tile) => tile.boundingBox()));
      const end = boxes.length ? Math.round(Math.max(...boxes.map((box) => box.y + box.height))) : height;
      const png = join(temp, `${name}-${shape}-${lang}.png`);
      await page.screenshot({ path: png, clip: { x: 0, y: 0, width, height: Math.min(end, height) } });
      execFileSync("ffmpeg", ["-v", "error", "-y", "-i", png, "-vf", `scale=${out}:-2:flags=lanczos`, "-c:v", "libwebp", "-quality", "82", join(OUT, `${file}-${shape}-${lang}.webp`)]);
      await context.close();
    }),
  );
} finally {
  await browser.close();
  server.kill();
}
