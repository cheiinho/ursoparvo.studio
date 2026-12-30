/**
 * Pictures that open the cases, in both languages and two shapes:
 * `npm run build && node scripts/case-covers.mjs`.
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
const temp = mkdtempSync(join(tmpdir(), "covers-"));

/** The wide one is cropped to its last line; its height is set where the case shows it. */
const SHAPES = {
  wide: { width: 1312, height: 738, scale: 1.83, out: 2400 },
  tall: { width: 390, height: 488, scale: 3, out: 1080 },
};
const PAGES = { pt: "/pt/trabalho/galeria-global", en: "/en/work/global-gallery" };
/** The gallery of the prototype fills the picture. */
const CSS = `.gg-builder .gg-grid{position:fixed!important;inset:0;z-index:999;width:100vw;height:100vh;background:#fff;align-content:start}
  html{scrollbar-gutter:auto!important}`;

const server = spawn("node", ["node_modules/next/dist/bin/next", "start", "-p", String(PORT)], { stdio: "ignore" });
const browser = await chromium.launch();
try {
  await new Promise((done) => setTimeout(done, 3000));
  const jobs = Object.keys(PAGES).flatMap((lang) => Object.keys(SHAPES).map((shape) => ({ lang, shape })));
  await Promise.all(
    jobs.map(async ({ lang, shape }) => {
      const { width, height, scale, out } = SHAPES[shape];
      const context = await browser.newContext({
        viewport: { width, height },
        deviceScaleFactor: scale,
        reducedMotion: "reduce",
        colorScheme: "light",
      });
      const page = await context.newPage();
      await page.goto(`http://localhost:${PORT}${PAGES[lang]}`, { waitUntil: "load" });
      await page.locator(".gg-builder .gg-choice").first().getByRole("radio", { name: "6", exact: true }).check();
      await page.addStyleTag({ content: CSS });
      await page.waitForTimeout(3000);
      const tiles = shape === "wide" ? await page.locator(".gg-builder .gg-tile__button").all() : [];
      const boxes = await Promise.all(tiles.map((tile) => tile.boundingBox()));
      const end = boxes.length ? Math.round(Math.max(...boxes.map((box) => box.y + box.height))) : height;
      const png = join(temp, `gallery-${shape}-${lang}.png`);
      await page.screenshot({ path: png, clip: { x: 0, y: 0, width, height: Math.min(end, height) } });
      execFileSync("ffmpeg", ["-v", "error", "-y", "-i", png, "-vf", `scale=${out}:-2:flags=lanczos`, "-c:v", "libwebp", "-quality", "82", join(OUT, `gallery-${shape}-${lang}.webp`)]);
      await context.close();
    }),
  );
} finally {
  await browser.close();
  server.kill();
}
