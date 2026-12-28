/**
 * Makes the brand book of elo, in Portuguese and in English, from the copy and
 * the drawings of the case study: `node --experimental-strip-types scripts/elo-brand-book.mjs`.
 * Needs Playwright, which is not a dependency of the site.
 */
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { ACCENTS, COLOURS, contrast, LOGO, LOGO_BOX, QR, QR_SIZE } from "../src/content/elo/brand.ts";
import { eloEn } from "../src/content/elo/en.ts";
import { OUTLINES } from "../src/content/elo/outlines.ts";
import { eloPt } from "../src/content/elo/pt.ts";

const { chromium } = createRequire(import.meta.url)("playwright");

const WORDS = {
  pt: {
    title: "Livro da marca",
    edition: "Edição de Dezembro de 2026",
    logoUse: "Fundos",
    never: "O que não fazer",
    nevers: ["Deformar", "Contornar", "Rodar", "Juntar cores"],
    contrast: "Contraste",
    text: "Texto",
    large: "Só texto grande",
    accents: "Cores para a página do profissional",
    words: "Palavras a evitar",
    banned: "experiência, jornada, solução, plataforma, otimizar, gerir, transformar, ecossistema, intuitivo, poderoso, completo, robusto, eficiência, produtividade",
    rules: ["Tratar por tu", "Frase curta, verbo cedo", "Dizer o que faz, não o que é", "Um pormenor concreto em vez de uma generalização", "Sem travessões"],
    scale: "Hierarquia",
    end: "O resto vê-se a funcionar",
    endText: "O caso de estudo mostra o produto, o preço e o processo, com um protótipo para usar.",
    link: "ursoparvo.studio/pt/trabalho/elo",
  },
  en: {
    title: "Brand book",
    edition: "December 2026 edition",
    logoUse: "Backgrounds",
    never: "What not to do",
    nevers: ["Stretch", "Outline", "Rotate", "Mix colours"],
    contrast: "Contrast",
    text: "Text",
    large: "Large text only",
    accents: "Colours for the professional’s page",
    words: "Words to avoid, in Portuguese",
    banned: "experiência, jornada, solução, plataforma, otimizar, gerir, transformar, ecossistema, intuitivo, poderoso, completo, robusto, eficiência, produtividade",
    rules: ["Informal address, always", "Short sentence, early verb", "Say what it does, not what it is", "One concrete detail instead of a general claim", "No dashes"],
    scale: "Hierarchy",
    end: "See the rest at work",
    endText: "The case study shows the product, the price and the process, with a prototype to use.",
    link: "ursoparvo.studio/en/work/elo",
  },
};

const font = readFileSync(new URL("../src/fonts/inter-latin-opsz-normal.woff2", import.meta.url)).toString("base64");
const mark = (style = "", attrs = "") =>
  `<svg viewBox="${LOGO_BOX}" style="${style}" ${attrs}><path fill="currentColor" d="${LOGO}"/></svg>`;
const drawn = (name, style) =>
  `<svg viewBox="${OUTLINES[name].box}" style="${style}" role="img" aria-label="${OUTLINES[name].text}"><path fill="currentColor" d="${OUTLINES[name].d}"/></svg>`;

const CSS = `
@font-face{font-family:Inter;src:url(data:font/woff2;base64,${font});font-weight:100 900}
@page{size:1280px 720px;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
body{font:400 18px/1.5 Inter,sans-serif;color:${COLOURS.ink};-webkit-print-color-adjust:exact}
section{position:relative;width:1280px;height:720px;padding:64px;overflow:hidden;background:${COLOURS.canvas};break-after:page;display:grid;grid-template-columns:400px 1fr;gap:64px}
section:last-child{break-after:auto}
h1{font-weight:600;font-size:40px;line-height:1.1;letter-spacing:-.02em;margin-bottom:20px}
h2{font-weight:500;font-size:14px;color:${COLOURS.secondary};margin-bottom:12px}
.coral{background:${COLOURS.coral}} .coral h2{color:inherit}
.full{grid-template-columns:1fr}
.note{font-size:14px;color:${COLOURS.secondary}}
.no{position:absolute;right:64px;bottom:32px;font-size:13px}
.grid{display:grid;gap:16px} .c2{grid-template-columns:1fr 1fr} .c3{grid-template-columns:repeat(3,1fr)} .c4{grid-template-columns:repeat(4,1fr)}
.box{border-radius:8px;display:grid;place-items:center;height:150px;border:1px solid #EAE5E1}
svg{display:block} ul{list-style:none} li+li{margin-top:12px} b{font-weight:600}
.main{align-self:center;min-width:0}`;

function pages(t, w, lang) {
  let n = 1;
  const page = (left, right, cls = "") =>
    `<section class="${cls}"><div>${left}</div><div class="main">${right}</div><span class="no">elo · ${++n}</span></section>`;
  const head = (part) => `<h2>${part.kicker}</h2><h1>${part.title}</h1><p>${part.body}</p>`;
  const swatch = (id) => {
    const on = contrast(COLOURS.ink, COLOURS[id]) >= 4.5 ? COLOURS.ink : COLOURS.white;
    return `<div><div class="box" style="background:${COLOURS[id]};color:${on};height:112px;place-items:end start;padding:12px">${COLOURS[id]}</div><p style="margin-top:6px"><b>${t.colour.names[id]}</b><br><span class="note">${t.colour.roles[id]}</span></p></div>`;
  };
  const pair = (a, b) => {
    const ratio = contrast(COLOURS[a], COLOURS[b]);
    const shown = lang === "pt" ? ratio.toFixed(2).replace(".", ",") : ratio.toFixed(2);
    return `<div class="box" style="background:${COLOURS[b]};color:${COLOURS[a]};height:120px;text-align:center"><div><b style="font-size:26px">${shown}:1</b><br>${t.colour.names[a]} / ${t.colour.names[b]}<br><span style="font-size:14px">${ratio >= 4.5 ? w.text : w.large}</span></div></div>`;
  };
  const ground = (bg, fg) => `<div class="box" style="background:${COLOURS[bg]};color:${COLOURS[fg]}">${mark("width:120px")}</div>`;
  const wrong = [
    mark("width:150px;height:60px", 'preserveAspectRatio="none"'),
    `<svg viewBox="-8 -8 348 226" style="width:124px"><path fill="none" stroke="currentColor" stroke-width="6" d="${LOGO}"/></svg>`,
    mark("width:120px;rotate:-20deg"),
    `<svg viewBox="${LOGO_BOX}" style="width:120px"><defs><linearGradient id="g"><stop stop-color="${COLOURS.blue}"/><stop offset="1" stop-color="${COLOURS.coral}"/></linearGradient></defs><path fill="url(#g)" d="${LOGO}"/></svg>`,
  ];

  return [
    `<section class="coral full"><div style="align-self:center;justify-self:center">${mark("width:560px")}</div><p style="position:absolute;left:64px;bottom:48px"><b>${w.title}</b><br>${w.edition}</p></section>`,
    page(
      head(t.name),
      `${drawn("tagline1", "height:110px")}${drawn("tagline2", "height:110px")}<p style="margin:16px 0 40px">${t.name.taglineNote}</p><div class="grid c3">${t.name.lab.items.map((i) => `<p><b>${i.title}</b><br>${i.detail}</p>`).join("")}</div>`,
    ),
    page(
      head(t.logo),
      `<div style="display:grid;place-items:center"><div style="border:1px dashed currentColor;padding:132px">${mark("width:420px")}</div></div>`,
    ),
    page(
      `<h2>${t.logo.kicker}</h2><ul>${t.logo.rules.map((r) => `<li><b>${r.title}</b><br>${r.detail}</li>`).join("")}</ul><p class="note" style="margin-top:24px">${t.logo.rulesNote}</p>`,
      `<h2>${w.logoUse}</h2><div class="grid c4">${ground("canvas", "ink")}${ground("soft", "ink")}${ground("coral", "ink")}${ground("espresso", "coral")}</div><h2 style="margin-top:40px">${w.never}</h2><div class="grid c4">${wrong.map((x, i) => `<div><div class="box">${x}</div><p style="margin-top:6px">${w.nevers[i]}</p></div>`).join("")}</div>`,
    ),
    page(head(t.colour), `<div class="grid c3">${["coral", "cta", "soft", "canvas", "ink", "secondary", "espresso", "sage", "blue"].map(swatch).join("")}</div>`),
    page(
      `<h2>${w.contrast}</h2><p>${t.colour.finding}</p><h2 style="margin-top:40px">${w.accents}</h2><div style="display:flex;flex-wrap:wrap;gap:12px">${Object.values(ACCENTS).map((c) => `<span style="width:48px;height:48px;border-radius:50%;background:${c}"></span>`).join("")}</div>`,
      `<div class="grid c2">${[["ink", "canvas"], ["secondary", "canvas"], ["white", "cta"], ["ink", "coral"], ["white", "coral"], ["coral", "espresso"]].map(([a, b]) => pair(a, b)).join("")}</div>`,
    ),
    page(
      head(t.type),
      `<div class="grid c2"><div><h2>${t.type.brand.name} · ${t.type.brand.role}</h2>${drawn("sfiziaAa", "height:230px")}</div><div><h2>${t.type.product.name} · ${t.type.product.role}</h2>${drawn("nudicaAa", "height:230px")}</div></div><h2 style="margin-top:32px">${w.scale}</h2>${drawn("titleSfizia", "width:660px")}${drawn("uiNudica", "width:260px;margin-top:16px")}${drawn("slotNudica", "width:300px;margin-top:4px")}`,
    ),
    page(
      `${head(t.voice)}<ul style="margin-top:24px">${w.rules.map((r) => `<li style="margin-top:4px">${r}</li>`).join("")}</ul>`,
      `<div class="grid">${t.voice.pairs.items.map((i) => `<div class="grid c2" style="border-top:1px solid #EAE5E1;padding-top:16px"><p><span class="note">${t.voice.pairs.before}</span><br>${i.before}</p><p><span class="note">${t.voice.pairs.after}</span><br><b>${i.after}</b></p></div>`).join("")}</div><h2 style="margin-top:40px">${w.words}</h2><p lang="pt">${w.banned}</p>`,
    ),
    page(
      head(t.uses),
      `<div class="grid c2" style="align-items:center"><div style="border-radius:16px;border:1px solid #EAE5E1;border-top:12px solid ${COLOURS.cta};background:#fff;padding:28px;text-align:center"><b>${t.uses.lab.nameValue}</b><svg viewBox="-2 -2 ${QR_SIZE + 4} ${QR_SIZE + 4}" shape-rendering="crispEdges" style="width:220px;margin:12px auto"><path fill="currentColor" d="${QR}"/></svg><b>${t.uses.lab.card.title}</b><p>${t.uses.lab.card.detail}</p>${mark("width:56px;margin:20px auto 0")}</div><div><div style="background:${COLOURS.soft};border-radius:12px 12px 2px 12px;padding:16px">${t.uses.lab.whatsapp.reply}<br><b style="color:${COLOURS.cta}">bookwithelo.com/p/marta</b></div><div style="margin-top:32px"><b>${t.uses.lab.nameValue}</b><br>${t.uses.lab.bio}<br><b style="color:${COLOURS.cta}">bookwithelo.com/p/marta</b></div></div></div>`,
    ),
    `<section class="full" style="background:${COLOURS.espresso};color:${COLOURS.canvas}"><div style="align-self:center">${mark(`width:200px;color:${COLOURS.coral};margin-bottom:48px`)}<h1>${w.end}</h1><p style="max-width:560px">${w.endText}</p><p style="margin-top:24px"><a style="color:inherit" href="https://${w.link}">${w.link}</a></p></div></section>`,
  ].join("");
}

const browser = await chromium.launch();
for (const [lang, t] of [["pt", eloPt], ["en", eloEn]]) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  const w = WORDS[lang];
  await page.setContent(
    `<!doctype html><html lang="${lang === "pt" ? "pt-PT" : "en-GB"}"><title>elo · ${w.title}</title><style>${CSS}</style><body>${pages(t, w, lang)}</body></html>`,
  );
  await page.evaluate(() => document.fonts.ready);
  const spilling = await page.evaluate(() =>
    [...document.querySelectorAll("section")].flatMap((section, i) =>
      [...section.children].some((el) => el.getBoundingClientRect().bottom > section.getBoundingClientRect().bottom - 24 && !el.matches(".no")) ? [i + 1] : [],
    ),
  );
  if (spilling.length) console.warn(`${lang}: text too tall on pages ${spilling}`);
  await page.pdf({
    path: new URL(`../public${t.uses.book.href}`, import.meta.url).pathname,
    width: "1280px",
    height: "720px",
    printBackground: true,
    tagged: true,
  });
}
await browser.close();
