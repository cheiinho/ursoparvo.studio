import { existsSync } from "node:fs";
import { expect, it } from "vitest";
import * as paths from "./i18n";
import { shareImage } from "./metadata";

const PAGES = Object.entries(paths).filter(([name]) => name.endsWith("_PATH")) as [string, Record<paths.Lang, string>][];

it("has a share image for every page, in both languages", () => {
  const missing = PAGES.flatMap(([, path]) => paths.LANGS.map((lang) => shareImage(path, lang))).filter(
    (image) => !existsSync(`public${image}`),
  );
  expect(PAGES.length).toBeGreaterThan(0);
  expect(missing).toEqual([]);
});
