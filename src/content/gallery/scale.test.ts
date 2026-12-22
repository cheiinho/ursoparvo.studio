import assert from "node:assert/strict";
import { describe, it } from "vitest";
import { AREAS, GALLERY_KINDS, kindsPerPage, SCALE } from "./scale";

const parts = AREAS.filter((area) => area !== "all").map((area) => SCALE[area]);
const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);

describe("gallery count", () => {
  it("adds the areas up to the whole site", () => {
    for (const key of ["pages", "withGallery", "mixed"] as const) {
      assert.equal(sum(parts.map((part) => part[key])), SCALE.all[key], key);
    }
    for (const key of ["use", "blocks"] as const) {
      GALLERY_KINDS.forEach((kind, i) =>
        assert.equal(sum(parts.map((part) => part[key][i])), SCALE.all[key][i], `${key} ${kind}`),
      );
    }
  });

  it("never counts more pages than there are, nor fewer galleries than pages", () => {
    for (const area of Object.values(SCALE)) {
      assert.ok(area.mixed <= area.withGallery && area.withGallery <= area.pages);
      area.use.forEach((pages, i) => assert.ok(pages <= area.withGallery && pages <= area.blocks[i]));
    }
    assert.equal(kindsPerPage(SCALE.all).toFixed(1), "1.6");
  });
});
