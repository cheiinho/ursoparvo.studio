import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "vitest";
import { BRANDS } from "./brands";
import { contrast, MIN_CONTRAST } from "./contrast";

const css = readFileSync("src/components/kiosk/brands.css", "utf8");

const screen = readFileSync("src/components/kiosk/screen.css", "utf8");

describe("kiosk brands", () => {
  it("keeps every text of the screen at 7:1, in both themes", () => {
    const at = screen.indexOf("Darker than on the page");
    const [light, dark] = screen.slice(at).split(".dark .by-screen {").map((css) => css.slice(0, css.indexOf("}")));
    // The paper of each theme, and the grey behind a chosen button that cannot be pressed
    for (const [css, papers] of [[light, ["#ffffff", "#f4f4f4"]], [dark, ["#0a0a0a", "#141414"]]] as const) {
      const inks = [...css.matchAll(/--[\w-]+:\s*(#[0-9a-f]{6})/g)].map((m) => m[1]);
      assert.equal(inks.length, 2);
      for (const ink of inks) for (const paper of papers) assert.ok(contrast(ink, paper) >= MIN_CONTRAST, `${ink} on ${paper}`);
    }
  });

  it("keeps every text at 7:1, whoever the operator is", () => {
    for (const brand of BRANDS) {
      const start = css.indexOf(`[data-brand="${brand}"] {`);
      assert.ok(start >= 0, brand);
      const block = css.slice(start, css.indexOf("}", start));
      const t = Object.fromEntries([...block.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/g)].map((m) => [m[1], m[2]]));
      for (const [ink, back] of [["w-ink", "w-paper"], ["w-on-main", "w-main"]]) {
        assert.ok(contrast(t[ink], t[back]) >= MIN_CONTRAST, `${brand}: ${ink} on ${back}`);
      }
    }
  });
});
