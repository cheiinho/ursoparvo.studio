import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "vitest";
import { BRANDS } from "./brands";
import { contrast } from "./campaigns";

const css = readFileSync("src/components/kiosk/brands.css", "utf8");

describe("kiosk brands", () => {
  it("keeps every text at 7:1, whoever the operator is", () => {
    for (const brand of BRANDS) {
      const start = css.indexOf(`.by-screen[data-brand="${brand}"] {`);
      assert.ok(start >= 0, brand);
      const block = css.slice(start, css.indexOf("}", start));
      const t = Object.fromEntries([...block.matchAll(/--k-([\w-]+):\s*(#[0-9a-f]{6})/g)].map((m) => [m[1], m[2]]));
      const pairs = [["on-blue", "blue"], ["tint-ink", "tint"], ["good", "good-bg"], ["good", "bg"], ["good", "well"], ["warn", "warn-bg"], ...["bg", "card", "well"].flatMap((back) => [["ink", back], ["soft", back]])];
      for (const [ink, back] of pairs) {
        assert.ok(contrast(t[ink], t[back]) >= 7, `${brand}: ${ink} on ${back}`);
      }
    }
  });
});
