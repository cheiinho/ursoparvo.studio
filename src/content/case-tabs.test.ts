import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "vitest";
import { carpoolEn } from "./carpool/en";
import { carpoolPt } from "./carpool/pt";
import { desksEn } from "./desks/en";
import { desksPt } from "./desks/pt";
import { galleryEn } from "./gallery/en";
import { galleryPt } from "./gallery/pt";
import { intradayEn } from "./intraday/en";
import { intradayPt } from "./intraday/pt";
import { eloEn } from "./elo/en";
import { eloPt } from "./elo/pt";
import { kioskEn } from "./kiosk/en";
import { kioskPt } from "./kiosk/pt";

const CASES = [
  { page: "elo/EloCaseStudy.tsx", contents: [eloPt, eloEn] },
  { page: "gallery/GalleryCaseStudy.tsx", contents: [galleryPt, galleryEn] },
  { page: "carpool/CarpoolCaseStudy.tsx", contents: [carpoolPt, carpoolEn] },
  { page: "desks/DesksCaseStudy.tsx", contents: [desksPt, desksEn] },
  { page: "intraday/IntradayCaseStudy.tsx", contents: [intradayPt, intradayEn] },
  { page: "kiosk/KioskCaseStudy.tsx", contents: [kioskPt, kioskEn] },
];

describe("the tabs of a case", () => {
  it("names each part after the first section it holds", () => {
    for (const { page, contents } of CASES) {
      const source = readFileSync(new URL(`../components/${page}`, import.meta.url), "utf8");
      const first = source
        .split("<Part>")
        .slice(1)
        .map((part) => /<Section\s+id="([^"]+)"/.exec(part.split("</Part>")[0])?.[1]);
      for (const { contents: c } of contents) {
        assert.deepEqual(
          c.parts.map((part) => part.id),
          // The scenes of the intraday case are sections made from its solutions
          first.map((id) => id ?? intradayEn.experience.solutions[0].id),
          page,
        );
      }
    }
  });

  it("uses the same first and last tab in every case", () => {
    for (const [index, problem, outcome] of [
      [0, "Problema", "Resultado"],
      [1, "Problem", "Outcome"],
    ] as const) {
      for (const { contents } of CASES) {
        const { parts } = contents[index].contents;
        assert.equal(parts[0].label, problem);
        assert.equal(parts.at(-1)?.label, outcome);
      }
    }
  });
});
