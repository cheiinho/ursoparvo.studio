import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "vitest";

/** Guards the two-family FK system documented in docs/tipografia.md. */
function cssFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return cssFiles(path);
    return path.endsWith(".css") ? [path] : [];
  });
}

const files = cssFiles("src").map((path) => ({ path, css: readFileSync(path, "utf8") }));

describe("typography", () => {
  it("declares only FK Grotesk Neue and FK Roman Standard", () => {
    const fonts = readFileSync("src/app/fonts.css", "utf8");
    const families = new Set(
      [...fonts.matchAll(/font-family: "([^"]+)"/g)].map((m) => m[1].replace(/ Fallback$/, "")),
    );
    assert.deepEqual([...families].sort(), ["FK Grotesk Neue", "FK Roman Standard"]);
  });

  it("sets families only through the two tokens", () => {
    for (const { path, css } of files) {
      if (path.endsWith("fonts.css")) continue;
      for (const [, value] of css.matchAll(/font-family:\s*([^;]+);/g)) {
        assert.match(value.trim(), /^(var\(--font-(sans|serif)\)|inherit)$/, `${path}: ${value}`);
      }
    }
  });

  it("uses only the weights that are loaded", () => {
    for (const { path, css } of files) {
      for (const [, weight] of css.matchAll(/font-weight:\s*(\d+)/g)) {
        assert.ok(["400", "500", "700"].includes(weight), `${path}: font-weight ${weight}`);
      }
    }
  });

  it("leaves no variable-font axes from the previous system", () => {
    for (const { path, css } of files) {
      assert.ok(!/font-variation-settings:\s*"/.test(css), `${path} still sets axes`);
    }
  });
});
