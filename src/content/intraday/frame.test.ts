import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "vitest";
import { intradayEn } from "./en";

describe("intraday frame stylesheet", () => {
  const css = readFileSync(new URL("../../components/intraday/intraday.css", import.meta.url), "utf8");

  it("lets the product frame follow the site theme", () => {
    // The frame takes its colours from the shared mockup layer, light and dark.
    const mock = readFileSync(new URL("../../components/mock/mock.css", import.meta.url), "utf8");
    assert.match(mock, /\.dark \.mock\s*\{[^}]*color-scheme:\s*dark/);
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
    // Every screen carries its own label, next to the title of its section.
    const scene = readFileSync(new URL("../../components/intraday/Scene.tsx", import.meta.url), "utf8");
    assert.equal(scene.includes("labels.reconstruction"), true);
    assert.equal(source.includes("opening={content.opening}"), true);
    assert.match(intradayEn.opening.disclosure, /The screens are reconstructions/);
    assert.equal(intradayEn.labels.illustrative.length > 0, true);
  });
});
