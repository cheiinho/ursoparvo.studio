import assert from "node:assert/strict";
import { describe, it } from "vitest";
import { ASSUMED, ESTIMATES, RESULTS } from "./estimates";
import { galleryPt } from "./gallery/pt";

describe("the estimates", () => {
  it("come to the figures shown", () => {
    assert.deepEqual(RESULTS, {
      carpool: [24, 48],
      desks: 8,
      gallery: { own: 395, shared: 139 },
      intraday: { extraContacts: 78, people: 8 },
      kiosk: { apart: 114, together: 74, saved: 40 },
    });
  });

  it("always say they are estimates, and show what they assume", () => {
    for (const { pt, en } of Object.values(ESTIMATES)) {
      assert.equal(pt.tag, "Estimativa");
      assert.equal(en.tag, "Estimate");
      assert.match(pt.note, /hipóteses\. Não é um resultado do projecto/);
      assert.match(en.note, /assumptions\. It is not a result of the project/);
      assert.ok(pt.assumptions.length >= 2);
      assert.equal(pt.assumptions.length, en.assumptions.length);
    }
  });

  it("use the number of countries of the case", () => {
    assert.equal(galleryPt.cover.numbers[0].value, String(ASSUMED.gallery.countries));
  });
});
