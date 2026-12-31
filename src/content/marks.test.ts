import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "vitest";
import { carpoolEn } from "./carpool/en";
import { carpoolPt } from "./carpool/pt";
import { desksEn } from "./desks/en";
import { desksPt } from "./desks/pt";
import { eloEn } from "./elo/en";
import { eloPt } from "./elo/pt";
import { galleryEn } from "./gallery/en";
import { galleryPt } from "./gallery/pt";
import { GLOSSARY } from "./glossary";
import { intradayEn } from "./intraday/en";
import { intradayPt } from "./intraday/pt";
import { kioskEn } from "./kiosk/en";
import { KIOSK_TEXT } from "./kiosk/kiosk";
import { kioskPt } from "./kiosk/pt";
import { piecesOfText } from "./marks";
import { TRANSLATIONS } from "./gallery/translations";

const CASES = [
  { name: "elo", pt: eloPt, en: eloEn, pages: ["elo/EloCaseStudy"] },
  { name: "gallery", pt: galleryPt, en: galleryEn, pages: ["gallery/GalleryCaseStudy"] },
  { name: "carpool", pt: carpoolPt, en: carpoolEn, pages: ["carpool/CarpoolCaseStudy"] },
  { name: "desks", pt: desksPt, en: desksEn, pages: ["desks/DesksCaseStudy"] },
  { name: "intraday", pt: intradayPt, en: intradayEn, pages: ["intraday/IntradayCaseStudy", "intraday/Scene"] },
  { name: "kiosk", pt: kioskPt, en: kioskEn, pages: ["kiosk/KioskCaseStudy"] },
];

/** The fields that the pages write with `Rich`. Anywhere else a mark would show as it is. */
const RUNNING = [
  /^opening\.(summary\.\d+\.detail|disclosure)$/,
  /^\w+\.(body|lede)$/,
  /^(research|findings|review)\.intro$/,
  /^whatifs\.items\.\d+\.(risk|answer)$/,
  // Points, Steps, Checklist and Limits
  /^(behaviour|site|start|build)\.(items|parts|steps)\.\d+\.detail$/,
  /^(rules|lines)\.(facts|morning|rules)\.\d+\.detail$/,
  /^outcome\.(\w+\.items|limits|unknowns)\.\d+$/,
  // Text and notes beside one drawing
  /^elo\.need\.time\.note$/,
  /^elo\.pricing\.lab\.note$/,
  /^elo\.payments\.states\.\d+\.detail$/,
  /^elo\.ai\.log\.(note|stages\.\d+\.detail)$/,
  /^gallery\.(problem|formats)\.method\.\d+$/,
  /^carpool\.(investment|service)\.note$/,
  /^intraday\.(validation\.paragraphs|brief\.constraints)\.\d+$/,
  /^kiosk\.problem\.drawing\.note$/,
  /^kiosk\.access\.norms\.\d+\.(asks|does)$/,
];

type Text = { path: string; text: string };

function textsOf(value: unknown, path = ""): Text[] {
  if (typeof value === "string") return [{ path, text: value }];
  if (!value || typeof value !== "object") return [];
  return Object.entries(value).flatMap(([key, nested]) => textsOf(nested, path ? `${path}.${key}` : key));
}

const marksOf = (content: unknown) =>
  textsOf(content).flatMap(({ path, text }) =>
    piecesOfText(text).flatMap((piece) => (piece.kind === "text" ? [] : [{ path, kind: piece.kind, id: piece.id }])),
  );

const source = (page: string) => readFileSync(new URL(`../components/${page}.tsx`, import.meta.url), "utf8");

/** The kinds of evidence are marked by the page, on the first section of each kind. */
const labelsOf = (pages: string[]) => pages.flatMap((page) => [...source(page).matchAll(/term\("([a-z-]+)"/g)].map(([, id]) => id));

const unique = (ids: readonly string[]) => assert.deepEqual(ids, [...new Set(ids)]);

describe("words that open and notes", () => {
  it("are marked only in running text, and every mark is whole", () => {
    for (const { name, pt, en } of CASES) {
      for (const content of [pt, en]) {
        for (const { path, text } of textsOf(content)) {
          const pieces = piecesOfText(text);
          const plain = pieces.map((piece) => (piece.kind === "note" ? "" : piece.text)).join("");
          assert.doesNotMatch(plain, /\[\[|\]\]|\[\^/, `${name}.${path}`);
          if (pieces.some(({ kind }) => kind !== "text")) {
            assert.ok(RUNNING.some((allowed) => allowed.test(path) || allowed.test(`${name}.${path}`)), `${name}.${path}`);
          }
        }
      }
    }
  });

  it("explain each word once in a case, with an entry in the glossary", () => {
    for (const { pt, en, pages } of CASES) {
      const labels = labelsOf(pages);
      for (const id of labels) assert.ok(Object.hasOwn(GLOSSARY, id), id);
      for (const content of [pt, en]) {
        unique([...marksOf(content).flatMap(({ kind, id }) => (kind === "term" ? [id] : [])), ...labels]);
      }
    }
  });

  it("use every entry of the glossary", () => {
    const used = CASES.flatMap(({ pt, pages }) => [...marksOf(pt).map(({ id }) => id), ...labelsOf(pages)]);
    assert.deepEqual(Object.keys(GLOSSARY).filter((id) => !used.includes(id)), []);
  });

  it("are the same in both languages, in the same places", () => {
    for (const { pt, en } of CASES) {
      assert.deepEqual(marksOf(pt), marksOf(en));
      assert.deepEqual(pt.notes.map(({ id }) => id), en.notes.map(({ id }) => id));
    }
  });

  it("call every note once", () => {
    for (const { pt, en } of CASES) {
      for (const content of [pt, en]) {
        const called = marksOf(content).flatMap(({ kind, id }) => (kind === "note" ? [id] : []));
        unique(called);
        assert.deepEqual([...called].sort(), content.notes.map(({ id }) => id).sort());
      }
    }
  });
});

/** The words of the brand of elo, shown as examples of its voice, and the faults of the kiosk, which are real faults. */
const EXEMPT = /^(elo\.(voice\.(posters|pairs)|uses\.window)|kiosk\.demo\.(head\.detail|scenes\.0\.title))(\.|$)/;

const RETIRED_PT = [
  // Terms that stay in English
  /design de produto|designer de produto|pesquisa com utilizadores|design de interfaces|design de serviço/i,
  /inquérito contextual|avaliação heurística|imprevisto|escrita de interface|modelo mental/i,
  /reprevis|reprever|antetítulo|ponto de foco|\bdeslize\b/i,
  // Words of an advert
  /\binovador|revolucionári|\bsoluç|experiência única|excelência|à medida\b|alavanc|capacitar|robust|intuitiv/i,
  /sem falhas|\belevar\b|desbloque|de ponta\b|encantador/i,
];

const RETIRED_EN = [
  /expert review|contextual enquiry|what ifs|focus point/i,
  /innovativ|revolutionar|\bsolutions?\b|unique experience|excellence|bespoke|tailor-made|leverag|empower/i,
  /robust|intuitive|seamless|\belevate|\bunlock|cutting-edge|delightful/i,
  // British words
  /\broster|\bcookies\b|parking lot|cell ?phone|\bcolor|\bcenter\b|\bbehavior|\borganiz|\bcatalog\b|\bcanceled/i,
];

describe("retired words", () => {
  const texts = (lang: "pt" | "en") => [
    ...CASES.flatMap((one) => textsOf(one[lang], one.name)),
    ...textsOf(KIOSK_TEXT[lang], "kiosk"),
    ...textsOf(TRANSLATIONS[lang], "gallery"),
  ];

  it("stay out of the six cases", () => {
    const hits = ([["pt", RETIRED_PT], ["en", RETIRED_EN]] as const).flatMap(([lang, words]) =>
      texts(lang).filter(({ path, text }) => !EXEMPT.test(path) && words.some((word) => word.test(text))),
    );
    assert.deepEqual(hits, []);
  });
});
