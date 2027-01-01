import assert from "node:assert/strict";
import { describe, it } from "vitest";
import { BLOCKLIST, HAS_BLOCKLIST } from "@/content/blocklist";
import { en as dictEn } from "@/content/dict/en";
import { pt as dictPt } from "@/content/dict/pt";
import { profileEn, profilePt } from "@/content/dict/studio";
import { eloEn } from "@/content/elo/en";
import { eloPt } from "@/content/elo/pt";
import { kioskEn } from "@/content/kiosk/en";
import { KIOSK_TEXT } from "@/content/kiosk/kiosk";
import { kioskPt } from "@/content/kiosk/pt";
import { carpoolEn } from "@/content/carpool/en";
import { carpoolPt } from "@/content/carpool/pt";
import { desksEn } from "@/content/desks/en";
import { desksPt } from "@/content/desks/pt";
import { galleryEn } from "@/content/gallery/en";
import { galleryPt } from "@/content/gallery/pt";
import { TRANSLATIONS } from "@/content/gallery/translations";
import { intradayEn } from "@/content/intraday/en";
import { intradayPt } from "@/content/intraday/pt";
import { pagesEn } from "@/content/pages/en";
import { pagesPt } from "@/content/pages/pt";
import { contactHref, SITE } from "@/content/site";

const EM_DASH = "\u2014";

const BRAZILIAN = [
  /\bvocê\b/i,
  /\bvocês\b/i,
  /\bcontato\b/i,
  /\btela\b/i,
  /\busuário\b/i,
  /\baplicativo\b/i,
];

const POST_AO = [
  /\bprojeto/i,
  /\bdireção/i,
  /\bação\b/i,
  /\bobjeto/i,
  /\batual/i,
  /\bótimo/i,
  /\bseção/i,
];

const FIRST_PERSON = [/\beu\b/i, /\bnós\b/i];

const CLICHES = [
  /we believe/i,
  /our mission/i,
  /our passion/i,
  /our unique approach/i,
  /meaningful experiences/i,
  /brands that inspire/i,
  /design that transforms/i,
  /unlock potential/i,
  /bring brands to life/i,
  /quanto mais completo o briefing/i,
];

function stringsOf(value: unknown, path = ""): Array<{ path: string; text: string }> {
  if (typeof value === "string") return [{ path, text: value }];
  if (Array.isArray(value)) {
    return value.flatMap((item, index) => stringsOf(item, `${path}[${index}]`));
  }
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, nested]) =>
      stringsOf(nested, path ? `${path}.${key}` : key),
    );
  }
  return [];
}

describe("user-facing copy", () => {
  const live = [
    ...stringsOf(dictPt, "dict.pt"),
    ...stringsOf(dictEn, "dict.en"),
    ...stringsOf(pagesPt, "pages.pt"),
    ...stringsOf(pagesEn, "pages.en"),
  ];
  const caseStudies = [
    ...stringsOf(eloPt, "elo.pt"),
    ...stringsOf(eloEn, "elo.en"),
    ...stringsOf(kioskPt, "kiosk.pt"),
    ...stringsOf(kioskEn, "kiosk.en"),
    ...stringsOf(KIOSK_TEXT, "kiosk"),
    ...stringsOf(carpoolPt, "carpool.pt"),
    ...stringsOf(carpoolEn, "carpool.en"),
    ...stringsOf(desksPt, "desks.pt"),
    ...stringsOf(desksEn, "desks.en"),
    ...stringsOf(galleryPt, "gallery.pt"),
    ...stringsOf(galleryEn, "gallery.en"),
    ...stringsOf(TRANSLATIONS, "gallery.markets"),
    ...stringsOf(intradayEn, "intraday.en"),
    ...stringsOf(intradayPt, "intraday.pt"),
  ];
  /** Names companies, like the studio text, so it is not in `live`. */
  const profile = [...stringsOf(profilePt, "profile.pt"), ...stringsOf(profileEn, "profile.en")];
  const corpus = [...live, ...caseStudies, ...profile];

  it("does not use em dashes", () => {
    const hits = corpus.filter(({ text }) => text.includes(EM_DASH));
    assert.deepEqual(hits, []);
  });

  it("keeps Portuguese in European form", () => {
    const portuguese = corpus.filter(({ path }) => path.includes(".pt"));
    const hits = portuguese.filter(({ text }) => BRAZILIAN.some((pattern) => pattern.test(text)));
    assert.deepEqual(hits, []);
  });

  it("keeps live Portuguese on pre-1990 spelling", () => {
    const portuguese = corpus.filter(
      ({ path }) => /\.pt/.test(path),
    );
    const hits = portuguese.filter(({ text }) => POST_AO.some((pattern) => pattern.test(text)));
    assert.deepEqual(hits, []);
  });

  it.skipIf(!HAS_BLOCKLIST)("names clients only in the career text of the studio", () => {
    const hits = live.filter(({ path, text }) => !/^dict\.(pt|en)\.studio\.about\[/.test(path) && BLOCKLIST.some((pattern) => pattern.test(text)));
    assert.deepEqual(hits, []);
  });

  it("does not use first person in studio copy", () => {
    const studio = live.filter(({ path }) => path.includes(".studio"));
    const hits = studio.filter(({ text }) => FIRST_PERSON.some((pattern) => pattern.test(text)));
    assert.deepEqual(hits, []);
  });

  it("does not use agency clichés", () => {
    const hits = live.filter(({ text }) => CLICHES.some((pattern) => pattern.test(text)));
    assert.deepEqual(hits, []);
  });

  it("shows the work without apologies for its content", () => {
    const hits = corpus.filter(({ text }) => /invent(ad|ed)|fict[íi]ci|fictional|made up|para esta página|for this page/i.test(text));
    assert.deepEqual(hits, []);
  });

  it("keeps the studio to a short text", () => {
    for (const { studio } of [dictPt, dictEn]) {
      assert.ok(studio.about.join(" ").split(/\s+/).length <= 100);
    }
  });

  it("opens an email to discuss a project, with the subject written", () => {
    for (const { header } of [dictPt, dictEn]) {
      assert.equal(contactHref(header.contactSubject), `mailto:${SITE.email}?subject=${header.contactSubject}`);
    }
  });
});
