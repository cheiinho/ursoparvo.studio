import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "vitest";
import { AD_COLOURS, INITIAL_CAMPAIGNS, checkCampaign, contrast, passes } from "./campaigns";
import { KIOSK_LANGS, KIOSK_TEXT } from "./kiosk";

const css = readFileSync("src/components/buyon/kiosk.css", "utf8");

function tokens(selector: string): Record<string, string> {
  const start = css.indexOf(`${selector} {`);
  assert.ok(start >= 0, selector);
  const block = css.slice(start, css.indexOf("}", start));
  return Object.fromEntries([...block.matchAll(/--k-([\w-]+):\s*(#[0-9a-f]{6})/g)].map((m) => [m[1], m[2]]));
}

describe("buyon accessibility", () => {
  it("keeps every text at 7:1 in the three themes", () => {
    const light = tokens(".by-screen");
    const themes = {
      light,
      dark: { ...light, ...tokens('.by-screen[data-theme="dark"]') },
      contrast: { ...light, ...tokens('.by-screen[data-theme="contrast"]') },
    };
    for (const [name, t] of Object.entries(themes)) {
      const pairs: [string, string][] = [
        ["on-blue", "blue"],
        ["on-blue", "blue-top"],
        ["tint-ink", "tint"],
        ["good", "good-bg"],
        ["warn", "warn-bg"],
      ];
      for (const back of ["bg", "card", "well"]) pairs.push(["ink", back], ["soft", back]);
      for (const [ink, back] of pairs) {
        assert.ok(t[ink] && t[back], `${name}: ${ink} on ${back} is missing`);
        const ratio = contrast(t[ink], t[back]);
        assert.ok(ratio >= 7, `${name}: ${ink} on ${back} is ${ratio.toFixed(2)}`);
      }
    }
  });

  it("stops an advert that cannot be read", () => {
    for (const c of INITIAL_CAMPAIGNS) assert.ok(passes(c), c.id);
    const [first] = INITIAL_CAMPAIGNS;
    assert.equal(checkCampaign({ ...first, colour: "yellow" }).contrast, false);
    assert.equal(checkCampaign({ ...first, motion: "loop" }).motion, false);
    assert.equal(passes({ ...first, colour: "yellow", on: false }), true);
    assert.ok("yellow" in AD_COLOURS);
  });

  it("says everything in every language", () => {
    const shape = (value: unknown, path = ""): string[] =>
      value && typeof value === "object"
        ? Object.entries(value).flatMap(([k, v]) => shape(v, `${path}.${k}`))
        : [`${path}:${typeof value === "string" && !value.trim() ? "empty" : typeof value}`];
    const expected = shape(KIOSK_TEXT.pt).sort();
    assert.ok(!expected.some((x) => x.endsWith(":empty")));
    for (const lang of KIOSK_LANGS) assert.deepEqual(shape(KIOSK_TEXT[lang]).sort(), expected, lang);
  });
});
