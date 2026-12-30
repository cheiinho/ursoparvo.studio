import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "vitest";
import { eloEn } from "./elo/en";
import { eloPt } from "./elo/pt";
import { kioskEn } from "./kiosk/en";
import { kioskPt } from "./kiosk/pt";
import { carpoolEn } from "./carpool/en";
import { carpoolPt } from "./carpool/pt";
import { desksEn } from "./desks/en";
import { desksPt } from "./desks/pt";
import { galleryEn } from "./gallery/en";
import { galleryPt } from "./gallery/pt";
import { intradayEn } from "./intraday/en";
import { intradayPt } from "./intraday/pt";

const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");

const CASES = [
  { page: "../components/elo/EloCaseStudy.tsx", contents: [eloPt, eloEn] },
  { page: "../components/gallery/GalleryCaseStudy.tsx", contents: [galleryPt, galleryEn] },
  { page: "../components/carpool/CarpoolCaseStudy.tsx", contents: [carpoolPt, carpoolEn] },
  { page: "../components/desks/DesksCaseStudy.tsx", contents: [desksPt, desksEn] },
  { page: "../components/intraday/IntradayCaseStudy.tsx", contents: [intradayPt, intradayEn] },
  { page: "../components/kiosk/KioskCaseStudy.tsx", contents: [kioskPt, kioskEn] },
];

describe("every case study is built on the same page", () => {
  it("lists every section in the navigation, in the order of the page", () => {
    for (const { page, contents } of CASES) {
      const source = read(page);
      assert.match(source, /<CaseStudy\b/, page);
      const sections = [
        ...source.matchAll(/<Section\s+id="([^"]+)"|(experience\.solutions\.map)/g),
      ].flatMap(([, id]) => (id ? [id] : intradayEn.experience.solutions.map((s) => s.id)));
      for (const content of contents) {
        assert.deepEqual(
          content.contents.items.map((item) => item.id),
          sections,
          page,
        );
      }
    }
  });

  it("opens each case with four lines or four figures and the same way out", () => {
    for (const { contents } of CASES) {
      for (const content of contents) {
        if ("opening" in content) assert.equal(content.opening.summary.length, 4);
        else assert.equal(content.cover.numbers.length, 4);
        assert.equal(content.contents.items.at(-1)?.id, "outcome");
      }
    }
  });
});
