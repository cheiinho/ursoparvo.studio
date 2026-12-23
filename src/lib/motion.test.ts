import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { MOVES, WAIT } from "./motion";

const flat = (text: string) => text.replace(/\s+/g, "").replace(/,\)/g, ")");
const css = flat(readFileSync("src/app/motion.css", "utf8"));

describe("motion", () => {
  it("only holds pieces that have a motion to come in with", () => {
    for (const selector of MOVES.split(/, (?=\.)(?![^(]*\))/)) {
      const own = selector === ".home-statement" ? ".home-statement__word" : selector;
      expect(css, selector).toContain(flat(own));
    }
  });

  it("hides what waits only for whoever accepts motion, and never on paper", () => {
    const [before, rest] = css.split("@media(prefers-reduced-motion:no-preference){");
    expect(before).not.toContain(WAIT);
    expect(rest).toContain(`[data-hold="${WAIT}"]{opacity:0;}`);
    expect(rest.split("@mediaprint{")[1]).toContain(`[data-hold="${WAIT}"]{opacity:1;}`);
  });
});
