import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "vitest";
import { intradayEn } from "./en";

describe("intraday frame stylesheet", () => {
  const css = readFileSync(new URL("../../components/intraday/intraday.css", import.meta.url), "utf8");

  it("does not let the dark theme retint the product frame", () => {
    // The frame takes its colours from the shared mockup layer, which is light only.
    const mock = readFileSync(new URL("../../components/mock/mock.css", import.meta.url), "utf8");
    assert.equal(/\.dark\s+\.(intraday-ui|mock)/.test(css + mock), false);
    assert.match(css, /\.intraday-ui\s*\{[^}]*background:\s*var\(--background\)/);
    assert.match(mock, /\.mock\s*\{[^}]*--background:\s*#ffffff/i);
    assert.match(mock, /\.mock\s*\{[^}]*color-scheme:\s*light/);
  });

  it("keeps Insights free of the forecast chart", () => {
    const source = readFileSync(new URL("../../components/intraday/InsightsBody.tsx", import.meta.url), "utf8");
    assert.equal(source.includes("ForecastChart"), false);
  });

  it("labels the composition with the reconstruction and illustrative copy", () => {
    const source = readFileSync(
      new URL("../../components/intraday/IntradayCaseStudy.tsx", import.meta.url),
      "utf8",
    );
    assert.equal(source.startsWith('"use client"'), false);
    assert.equal(source.includes("labels.reconstruction"), true);
    assert.equal(source.includes("frame.sentence"), true);
    assert.equal(intradayEn.frame.sentence.length > 0, true);
    assert.equal(intradayEn.labels.illustrative.length > 0, true);
  });
});
