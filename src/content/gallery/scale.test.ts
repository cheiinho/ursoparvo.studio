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
  it("adds the regions up to the total", () => {
    assert.equal(REGION_LIST.reduce((sum, region) => sum + REGIONS[region], 0), COUNTRIES);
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
    for (const { opening, unify } of [galleryPt, galleryEn]) {
      assert.match(opening.detail, /\b79\b/);
      assert.match(opening.summary[0].detail, /\b79\b.*\b15\b/);
      assert.deepEqual([unify.before.value, unify.after.value], ["15", "1"]);
    }
  });
});
