import assert from "node:assert/strict";
import { describe, it } from "vitest";
import { galleryEn } from "./en";
import { galleryPt } from "./pt";
import {
  COMPONENT_COUNT,
  COMPONENTS,
  COUNTRIES,
  inUse,
  PER_SITE,
  perPage,
  REGION_LIST,
  REGIONS,
  SITE_LIST,
  SITES,
  SYSTEMS,
} from "./scale";

describe("size of the problem", () => {
  it("counts each country once", () => {
    const codes = REGION_LIST.flatMap((region) => [...REGIONS[region]]);
    assert.equal(new Set(codes).size, COUNTRIES);
    for (const code of codes) assert.match(code, /^[A-Z]{2}$/);
  });

  it("never counts more pages than there are", () => {
    for (const site of SITE_LIST) {
      const { system, pages, withGallery, mixed, use } = SITES[site];
      assert.equal(use.length, COMPONENTS[system].length);
      assert.ok(mixed <= withGallery && withGallery <= pages);
      for (const count of use) assert.ok(count <= withGallery);
    }
  });

  it("matches the figures written in the text", () => {
    assert.deepEqual(
      [COUNTRIES, SYSTEMS, COMPONENT_COUNT, PER_SITE.toFixed(1)],
      [79, 7, 15, "7.7"],
    );
    assert.deepEqual(SITE_LIST.map((site) => inUse(SITES[site])), [6, 8, 9]);
    assert.deepEqual(SITE_LIST.map((site) => perPage(SITES[site]).toFixed(1)), ["1.6", "1.6", "1.6"]);
    for (const { cover } of [galleryPt, galleryEn]) {
      assert.deepEqual(cover.numbers.slice(0, 3).map(({ value }) => value), ["79", "15", "1"]);
      assert.match(cover.lead, /\b79\b/);
    }
  });
});
