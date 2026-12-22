import assert from "node:assert/strict";
import { describe, it } from "vitest";
import { lightFrom, lightOf } from "./light";
import { INITIAL_CONFIG, PRODUCT_IDS } from "./machine";

const paint = (...colours: number[][]) => new Uint8ClampedArray(colours.flat());

describe("kiosk light", () => {
  it("takes the strongest colour of a picture and leaves what is empty", () => {
    const orange = lightFrom(paint([240, 140, 20, 255], [240, 140, 20, 255], [30, 90, 40, 255], [0, 0, 255, 0]));
    const [r, g, b] = [1, 3, 5].map((at) => parseInt(orange.slice(at, at + 2), 16));
    assert.ok(r > g && g > b, orange);
  });

  it("stays neutral when there is no colour", () => {
    assert.equal(lightFrom(paint([200, 200, 200, 255])), lightFrom(paint([0, 0, 0, 0])));
  });

  it("gives every product a light", () => {
    for (const id of PRODUCT_IDS) assert.match(lightOf(INITIAL_CONFIG, id), /^#[0-9a-f]{6}$/, id);
  });
});
