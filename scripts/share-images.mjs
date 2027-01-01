/**
 * The picture each page shows when its link is shared, in both languages:
 * `npm run build && node scripts/share-images.mjs`. Needs Playwright.
 * The headline comes from the page itself, so run it again when a headline changes.
 * `src/lib/metadata.ts` finds each file by the English address of its page.
 */
import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");
const OUT = "public/images/share";
const PORT = 3118;

/** Address in each language, and the picture under the headline. Without one, the card is yellow with the bear. */
const PAGES = {
  home: { pt: "", en: "" },
  about: { pt: "/sobre", en: "/about", picture: () => "/images/about/orfeonista-original.webp", focus: "50% 38%" },
  "this-site": { pt: "/este-site", en: "/this-site" },
  privacy: { pt: "/privacidade", en: "/privacy" },
  elo: { pt: "/trabalho/elo", en: "/work/elo", picture: (lang) => `/images/elo/window-${lang}.webp` },
  carpool: { pt: "/trabalho/carpool", en: "/work/carpool", picture: (lang) => `/images/cases/carpool-wide-${lang}.webp` },
  "desk-booking": { pt: "/trabalho/reserva-de-secretarias", en: "/work/desk-booking", picture: (lang) => `/images/cases/desks-wide-${lang}.webp`, focus: "50% 50%" },
  "global-gallery": { pt: "/trabalho/galeria-global", en: "/work/global-gallery", picture: (lang) => `/images/cases/gallery-2-wide-${lang}.webp` },
  "intraday-reforecasting": { pt: "/trabalho/intraday-reforecasting", en: "/work/intraday-reforecasting", chart: ".case-picture svg" },
  kiosk: { pt: "/trabalho/quiosque", en: "/work/kiosk", scheme: ".case-picture .by-scene" },
};

const CSS = `
  *{transition:none!important;animation:none!important} html{scrollbar-gutter:auto!important} body{margin:0;overflow:hidden}
  .share{position:relative;width:1200px;height:630px;overflow:hidden;background:var(--bg)}
  .share h1{position:absolute;inset:44px 200px auto 56px;margin:0;font-size:60px;line-height:1.1;max-width:none}
  .share__bear{position:absolute;top:44px;right:56px;width:72px}
  .share__picture{position:absolute;inset:216px 56px 0;overflow:hidden;border-radius:4px 4px 0 0}
  .share__picture img{width:100%;height:100%;object-fit:cover}
  .share__picture svg{display:block;width:100%;height:calc(100% - 32px)}
  .share--yellow{background:#ffff50} .share--yellow h1{right:56px}
  .share__drawing{position:absolute;inset:0;width:1200px;height:630px}
  .share__asleep{position:absolute;right:56px;bottom:40px;width:640px}
`;

mkdirSync(OUT, { recursive: true });
const server = spawn("node", ["node_modules/next/dist/bin/next", "start", "-p", String(PORT)], { stdio: "ignore" });
const browser = await chromium.launch();
try {
  await new Promise((done) => setTimeout(done, 3000));
  await Promise.all(
    ["pt", "en"].map(async (lang) => {
      const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: "light", javaScriptEnabled: false });
      for (const [name, { picture, chart, scheme, focus, ...address }] of Object.entries(PAGES)) {
        await page.goto(`http://localhost:${PORT}/${lang}${address[lang]}`, { waitUntil: "load" });
        await page.evaluate(
          ({ name, src, chart, scheme, focus, css }) => {
            document.head.append(Object.assign(document.createElement("style"), { textContent: css }));
            /** A chart takes its colours from the page around it, so the copy carries them written on each part. */
            const drawing = (svg) => {
              const copy = svg.cloneNode(true);
              const parts = [...svg.querySelectorAll("*")];
              copy.querySelectorAll("*").forEach((part, index) => {
                const from = getComputedStyle(parts[index]);
                for (const name of ["fill", "fill-opacity", "stroke", "stroke-width", "stroke-dasharray", "stroke-linecap", "stroke-linejoin", "opacity", "stop-color", "stop-opacity", "font-size", "font-family", "text-anchor", "color"])
                  part.style.setProperty(name, from.getPropertyValue(name));
              });
              return copy;
            };
            const title = document.querySelector("h1").cloneNode(true);
            const card = document.createElement("div");
            card.className = "share";
            if (name === "home") {
              const [who, ...what] = title.textContent.split(", ");
              const role = what.join(", ");
              title.className = "headline";
              title.innerHTML = `${who}. <span class="headline__detail">${role[0].toUpperCase()}${role.slice(1)}</span>`;
            }
            if (src || chart || scheme) {
              const box = document.createElement("div");
              box.className = "share__picture";
              if (scheme) box.classList.add("by");
              box.append(
                src ? Object.assign(new Image(), { src }) : scheme ? document.querySelector(scheme).cloneNode(true) : drawing(document.querySelector(chart)),
              );
              box.firstChild.style.objectPosition = focus ?? "50% 0";
              const bear = Object.assign(new Image(), { src: "/assets/bear-logo.png", className: "share__bear" });
              card.append(box, bear);
            } else {
              card.classList.add("share--yellow", "on-yellow");
              card.append(
                name === "home"
                  ? Object.assign(new Image(), { src: "/og.jpg", className: "share__drawing" })
                  : Object.assign(new Image(), { src: "/hero/dormir.webp", className: "share__asleep" }),
              );
            }
            card.append(title);
            document.body.replaceChildren(card);
            return Promise.all([document.fonts.ready, ...[...document.images].map((image) => image.decode())]).then(() => {
              // A headline of three lines pushes the picture down
              const box = card.querySelector(".share__picture");
              if (box) box.style.top = `${Math.max(216, title.offsetTop + title.offsetHeight + 28)}px`;
            });
          },
          { name, src: picture?.(lang), chart, scheme, focus, css: CSS },
        );
        await page.screenshot({ path: `${OUT}/${name}-${lang}.jpg`, type: "jpeg", quality: 86 });
      }
    }),
  );
} finally {
  await browser.close();
  server.kill();
}
