// Draws the two stills of the home page (public/hero) from the same code as the animation.
// Needs Playwright, which is not a dependency of the site: npm i --no-save playwright
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { rolldown } from "rolldown";

const { chromium } = createRequire(import.meta.url)("playwright");
const root = new URL("..", import.meta.url).pathname;
const bundle = await rolldown({ input: `${root}src/components/hero/scene.ts` });
const { output } = await bundle.generate({ format: "iife", name: "Hero" });

const browser = await chromium.launch();
const page = await browser.newPage();
await page.addScriptTag({ content: output[0].code });
for (const [name, dark] of [["day", false], ["night", true]]) {
  const data = await page.evaluate((dark) => {
    const canvas = document.createElement("canvas");
    const scene = new Hero.Scene(canvas, canvas.getContext("2d"), dark);
    scene.resize(1440, 810, 1.25, { left: 0, top: 0, width: 1440 }, []);
    scene.drawStill();
    return canvas.toDataURL("image/webp", 0.86).split(",")[1];
  }, dark);
  writeFileSync(`${root}public/hero/${name}.webp`, Buffer.from(data, "base64"));
}
await browser.close();
