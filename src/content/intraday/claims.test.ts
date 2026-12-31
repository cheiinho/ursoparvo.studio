import assert from "node:assert/strict";
import { describe, it } from "vitest";
import { intradayEn } from "./en";
import { intradayPt } from "./pt";

const EM_DASH = "\u2014";

const FORBIDDEN = [
  /accuracy improved/i,
  /recalculat/i,
  /continuous reforecast/i,
  /24\/7/i,
  /three companies validated/i,
  /we interviewed/i,
  /planners interviewed/i,
  /participant/i,
  /users preferred/i,
  /customers understood/i,
  /customers validated/i,
  /push notification/i,
  /email notification/i,
  /manual workflow/i,
  /predict/i,
  /was shipped/i,
  /feature shipped/i,
  /it shipped/i,
  /we shipped/i,
  /launched/i,
  /adopted/i,
  /time saved/i,
  /staffing errors/i,
  /business performance/i,
  /threshold is/i,
  /eight week/i,
  /eight-week/i,
  /percentile/i,
  /multiplied by/i,
  /twice a day/i,
  /one hour between/i,
  /detected handle time/i,
  /detected absence/i,
  /detected absenteeism/i,
];

function stringsOf(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(stringsOf);
  if (value && typeof value === "object") return Object.values(value).flatMap(stringsOf);
  return [];
}

describe("intraday claims", () => {
  const strings = [...stringsOf(intradayEn), ...stringsOf(intradayPt)];

  it("does not use an em dash", () => {
    const hits = strings.filter((text) => text.includes(EM_DASH));
    assert.deepEqual(hits, []);
  });

  it("keeps the target sentence and no other 10% string", () => {
    const hits = strings.filter((text) => text.includes("10%"));
    assert.deepEqual(hits, [intradayEn.target.body, intradayPt.target.body]);
    assert.equal(
      intradayEn.target.body,
      "The brief asked for a 10% improvement in intraday accuracy over the original forecast.",
    );
    assert.equal(
      intradayPt.target.body,
      "O brief pedia uma melhoria de 10% na precisão intradiária face à previsão original.",
    );
  });

  it("rejects forbidden claims", () => {
    const hits = strings.filter((text) => FORBIDDEN.some((pattern) => pattern.test(text)));
    assert.deepEqual(hits, []);
  });

  it("says that the switch went live and keeps the reconstruction sentence", () => {
    assert.match(intradayEn.decisionOne.message, /The switch went live/);
    assert.match(intradayEn.opening.disclosure, /The screens are reconstructions, with revised text/);
    assert.equal(intradayEn.labels.illustrative, "Illustrative");
  });
});
