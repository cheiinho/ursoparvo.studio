import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "vitest";

/** Guards the system documented in docs/tipografia.md. */
function cssFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return cssFiles(path);
    return path.endsWith(".css") ? [path] : [];
  });
}

const files = cssFiles("src").map((path) => ({ path, css: readFileSync(path, "utf8") }));

describe("typography", () => {
  it("sets the family only through the one token", () => {
    for (const { path, css } of files) {
      for (const [, value] of css.matchAll(/font-family:\s*([^;]+);/g)) {
        assert.match(value.trim(), /^(var\(--font-sans\)|inherit)$/, `${path}: ${value}`);
      }
    }
  });

  it("uses only weights 400, 500 and 600, with 500 kept for rebuilt interfaces", () => {
    for (const { path, css } of files) {
      for (const [, weight] of css.matchAll(/font-weight:\s*(\d+)/g)) {
        assert.ok(["400", "500", "600"].includes(weight), `${path}: font-weight ${weight}`);
      }
    }
  });

  it("keeps the site to six sizes and two weights, all from tokens", () => {
    const SITE = /app\/|components\/(case|contact|hero)\//;
    const root = files.find(({ path }) => path.endsWith("globals.css"))!.css;
    assert.equal([...root.matchAll(/^  --t-[\w-]+:/gm)].length, 6);
    for (const { path, css } of files.filter((file) => SITE.test(file.path))) {
      for (const [, size] of css.matchAll(/font-size:\s*([^;]+);/g)) {
        assert.match(size, /^(var\(--t-[\w-]+\)|inherit)$/, `${path}: font-size ${size}`);
      }
      for (const [, weight] of css.matchAll(/font-weight:\s*([^;]+);/g)) {
        assert.match(weight, /^(var\(--fw-(regular|semibold)\)|inherit)$/, `${path}: font-weight ${weight}`);
      }
    }
  });

  it("only uses size and weight tokens that exist", () => {
    const root = files.find(({ path }) => path.endsWith("globals.css"))!.css;
    for (const { path, css } of files) {
      for (const [, token] of css.matchAll(/var\(--((?:t|fs|fw|lh|track|ui)-[\w-]+)/g)) {
        assert.ok(root.includes(`--${token}:`), `${path}: --${token}`);
      }
    }
  });

  it("leaves no variable-font axes from previous systems", () => {
    for (const { path, css } of files) {
      assert.ok(!/font-variation-settings:\s*"/.test(css), `${path} still sets axes`);
    }
  });
});
