/**
 * Makes the brand book of elo, in Portuguese and in English, from the copy and the pictures of
 * the case study: `node --experimental-strip-types scripts/elo-brand-book.mjs`.
 * Run `elo-plates.mjs` first. Needs Playwright and ffmpeg, which are not dependencies of the site.
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { ACCENTS, COLOURS as C, contrast, LETTERS, LOGO, LOGO_BOX } from "../src/content/elo/brand.ts";
import { eloEn } from "../src/content/elo/en.ts";
import { OUTLINES } from "../src/content/elo/outlines.ts";
import { eloPt } from "../src/content/elo/pt.ts";

const { chromium } = createRequire(import.meta.url)("playwright");

const WORDS = {
  pt: {
    title: "Livro da marca",
    year: "2026",
    space: { title: "Espaço e tamanho", body: "À volta do logótipo fica livre metade da sua altura. Nunca aparece com menos de 32 px de largura no ecrã, ou 12 mm em papel." },
    wrong: { title: "O desenho não muda", body: "Não se estica, não se roda e não se reduz ao contorno. As cores são tinta, coral e branco." },
    roles: { coral: "Marca", cta: "Botões", soft: "Avisos", canvas: "Fundo", ink: "Texto", secondary: "Texto de apoio", espresso: "Fundo escuro", sage: "Confirmado", blue: "Informação" },
    colours: "Paleta",
    how: { title: "Como se escreve", rules: ["Tratar por tu.", "Frases curtas, com o verbo logo no início.", "Dizer o que faz, não o que é.", "Um pormenor concreto em vez de uma frase geral."] },
    banned: { title: "O que não se diz ao balcão", words: "experiência, jornada, solução, plataforma, otimizar, gerir, transformar, ecossistema, intuitivo, robusto, eficiência" },
    pairs: { title: "Letra e fundo", body: "A partir de 4,5 serve para qualquer texto. Entre 3 e 4,5, só para letras grandes." },
    accents: "Cores para a página do profissional",
    white: "Branco",
  },
  en: {
    title: "Brand book",
    year: "2026",
    space: { title: "Space and size", body: "Half the height of the logo stays clear all around it. It is never narrower than 32 px on screen, or 12 mm on paper." },
    wrong: { title: "The drawing does not change", body: "It is not stretched, turned or reduced to an outline. Its colours are ink, coral and white." },
    roles: { coral: "Brand", cta: "Buttons", soft: "Notices", canvas: "Background", ink: "Text", secondary: "Supporting text", espresso: "Dark background", sage: "Confirmed", blue: "Information" },
    colours: "Palette",
    how: { title: "How to write", rules: ["Speak informally.", "Short sentences, with the verb early on.", "Say what it does, not what it is.", "One concrete detail instead of a general claim."] },
    banned: { title: "Not said over the counter, in Portuguese", words: "experiência, jornada, solução, plataforma, otimizar, gerir, transformar, ecossistema, intuitivo, robusto, eficiência" },
    pairs: { title: "Type and background", body: "From 4.5 it works for any text. Between 3 and 4.5, only for large type." },
    accents: "Colours for the professional’s page",
    white: "White",
  },
};

const font = readFileSync(new URL("../src/fonts/inter-latin-opsz-normal.woff2", import.meta.url)).toString("base64");
/** As JPEG, which a PDF keeps small. */
const picture = (name) =>
  `data:image/jpeg;base64,${execFileSync("ffmpeg", ["-v", "error", "-i", new URL(`../public/images/elo/${name}.webp`, import.meta.url).pathname, "-q:v", "4", "-f", "mjpeg", "-"], { maxBuffer: 2 ** 25 }).toString("base64")}`;
/** The middle of a scene of the film, whole. */
const still = (second) =>
  `data:image/jpeg;base64,${execFileSync("ffmpeg", ["-v", "error", "-ss", String(second), "-i", new URL("../public/elo/elo-filme.mp4", import.meta.url).pathname, "-frames:v", "1", "-q:v", "3", "-f", "mjpeg", "-"], { maxBuffer: 2 ** 25 }).toString("base64")}`;
const mark = (style = "", attrs = "", d = LOGO, box = LOGO_BOX) => `<svg viewBox="${box}" style="${style}" ${attrs}><path fill="currentColor" d="${d}"/></svg>`;
const drawn = (name) =>
  `<svg viewBox="${OUTLINES[name].box}" style="width:100%" role="img" aria-label="${OUTLINES[name].text}"><path fill="currentColor" d="${OUTLINES[name].d}"/></svg>`;
const on = (id) => (contrast(C.ink, C[id]) >= 4.5 || id === "sage" ? C.ink : C.white);

const CSS = `
@font-face{font-family:Inter;src:url(data:font/woff2;base64,${font});font-weight:100 900}
@page{size:1280px 720px;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
body{font:400 18px/1.5 Inter,sans-serif;color:${C.ink};-webkit-print-color-adjust:exact}
section{position:relative;width:1280px;height:720px;overflow:hidden;background:${C.canvas};break-after:page}
section:last-child{break-after:auto}
h1{font-weight:500;font-size:52px;line-height:1.05;letter-spacing:-.03em}
h2{font-weight:500;font-size:26px;line-height:1.15;letter-spacing:-.015em;margin-bottom:12px}
svg{display:block} img{display:block;width:100%;height:100%;object-fit:cover}
.split{display:grid;grid-template-columns:1fr 1fr}
.text{padding:56px;display:flex;flex-direction:column;justify-content:space-between}
.text p{max-width:30em} .centre{display:grid;place-items:center}`;

const text = (title, ...paragraphs) => `<div class="text"><h1>${title}</h1><div>${paragraphs.map((p, i) => `<p${i ? ' style="margin-top:14px"' : ""}>${p}</p>`).join("")}</div></div>`;
const full = (name, alt) => `<section><img src="${picture(name)}" alt="${alt}"></section>`;

function pages(t, w, lang) {
  const swatch = (id) =>
    `<div style="${id === "blue" ? "grid-column:span 2;" : ""}background:${C[id]};color:${on(id)};padding:20px;display:flex;flex-direction:column;justify-content:space-between"><b style="font-weight:500">${t.look.names[id]}</b><span style="font-size:15px">${w.roles[id]}<br>${C[id]}</span></div>`;
  const pair = ([a, b]) => {
    const ratio = contrast(C[a], C[b]).toFixed(1);
    return `<div style="background:${C[b]};color:${C[a]};padding:22px;display:flex;flex-direction:column;justify-content:space-between"><span style="font-size:44px;font-weight:500;line-height:1">${lang === "pt" ? ratio.replace(".", ",") : ratio}</span><b style="font-weight:500">${t.look.names[a] ?? w.white}, ${t.look.names[b] ?? w.white}</b></div>`;
  };
  const posters = Object.entries(t.voice.posters);
  return [
    `<section class="centre" style="background:${C.coral}">${mark("width:620px")}<p style="position:absolute;left:56px;bottom:48px;font-weight:500">${w.title}</p><p style="position:absolute;right:56px;bottom:48px">${w.year}</p></section>`,
    `<section class="split">${text(t.brand.title, t.brand.body, t.brand.system)}<img src="${picture("hands")}" alt=""></section>`,
    full("idea", t.brand.plate),
    `<section class="centre" style="background:${C.coral}"><div style="width:1080px">${drawn("tagline1")}${drawn("tagline2")}</div></section>`,
    `<section class="split">${text(t.name.title, t.name.body, t.name.logo)}<div class="centre" style="background:${C.espresso};color:${C.coral}">${mark("width:420px")}</div></section>`,
    `<section class="split"><div class="centre"><div style="border:1px solid ${C.coral};padding:88px">${mark("width:280px")}</div></div><div class="text" style="justify-content:flex-end;gap:36px;background:${C.coral}"><div><h2>${w.space.title}</h2><p>${w.space.body}</p></div><div><h2>${w.wrong.title}</h2><p>${w.wrong.body}</p></div></div></section>`,
    `<section style="background:${C.ink};color:${C.coral}"><div style="position:absolute;left:-60px;top:-170px">${mark("width:1700px", 'overflow="visible"', LETTERS.e + LETTERS.l)}</div><p style="position:absolute;right:56px;top:56px;width:300px;color:#fff">${t.name.crop}</p></section>`,
    `<section><div style="display:grid;height:100%;grid-template-columns:2.2fr 1fr 1fr 1fr;grid-template-rows:1fr 1fr 1fr"><div style="grid-row:1/-1;background:${C.coral};padding:56px;display:flex;flex-direction:column;justify-content:space-between"><h1>${t.look.title}</h1><p>${t.look.names.coral}<br>${C.coral}</p></div>${["canvas", "ink", "espresso", "cta", "soft", "secondary", "sage", "blue"].map(swatch).join("")}</div></section>`,
    `<section><img src="${picture("type")}" alt="${t.look.lettersPlate}" style="height:560px;object-position:top"><div style="display:grid;grid-template-columns:1fr 1fr;height:160px">${t.look.letters.slice(0, 2).map(({ title, detail }) => `<div style="padding:26px 40px"><b style="font-weight:500">${title}</b><p>${detail}</p></div>`).join("")}</div></section>`,
    `<section style="background:${C.espresso};color:#fff"><div style="display:grid;grid-template-columns:1fr 1fr;gap:56px;padding:48px 56px 0;height:240px"><h1>${t.film.title}</h1><p>${t.film.body}</p></div><div style="display:grid;grid-template-columns:repeat(3,1fr)">${[3, 8.5, 14, 19.5, 24.5, 29.5].map((second, n) => `<img src="${still(second)}" alt="${t.film.scenes[n].trade}" style="height:240px">`).join("")}</div></section>`,
    `<section class="split">${text(t.voice.title, t.voice.body)}<div class="text" style="background:${C.espresso};color:#fff"><div><h2>${w.how.title}</h2>${w.how.rules.map((r) => `<p>${r}</p>`).join("")}</div><div><h2>${w.banned.title}</h2><p lang="pt">${w.banned.words}</p></div></div></section>`,
    `<section style="background:${C.espresso};display:flex;gap:28px;justify-content:center;align-items:center">${posters.slice(0, 3).map(([trade, { lines }]) => `<img src="${picture(`poster-${trade}-${lang}`)}" alt="${lines.join(" ")}" style="width:384px;height:512px">`).join("")}</section>`,
    full(`window-${lang}`, t.uses.windowAlt),
    `<section class="split" style="grid-template-columns:2fr 3fr"><div class="text"><div><h2>${w.pairs.title}</h2><p>${w.pairs.body}</p></div><div><h2>${w.accents}</h2><div style="display:flex;height:120px">${Object.values(ACCENTS).map((c) => `<span style="flex:1;background:${c}"></span>`).join("")}</div></div></div><div style="display:grid;grid-template-columns:repeat(2,1fr)">${[["ink", "canvas"], ["ink", "coral"], ["coral", "espresso"], ["white", "cta"], ["secondary", "soft"], ["white", "coral"]].map(pair).join("")}</div></section>`,
  ].join("");
}

const browser = await chromium.launch();
for (const [lang, t] of [["pt", eloPt], ["en", eloEn]]) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  const w = WORDS[lang];
  const body = pages(t, w, lang);
  if (!t.uses.book.format.includes(String(body.split("<section").length - 1))) throw new Error("the case gives another number of pages");
  await page.setContent(`<!doctype html><html lang="${lang === "pt" ? "pt-PT" : "en-GB"}"><title>elo, ${w.title}</title><style>${CSS}</style><body>${body}</body></html>`);
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: new URL(`../public${t.uses.book.href}`, import.meta.url).pathname, width: "1280px", height: "720px", printBackground: true, tagged: true });
}
await browser.close();
