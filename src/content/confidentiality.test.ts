import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, it } from "vitest";
import { buyonEn } from "@/content/buyon/en";
import { buyonPt } from "@/content/buyon/pt";
import { carpoolEn } from "@/content/carpool/en";
import { carpoolPt } from "@/content/carpool/pt";
import { galleryEn } from "@/content/gallery/en";
import { galleryPt } from "@/content/gallery/pt";
import { intradayEn } from "@/content/intraday/en";

/**
 * The case studies describe client work under NDA. Client brands, the
 * company's internal name, internal team names and product codenames must
 * never reach the site, the source or the docs in this repository.
 *
 * Patterns are assembled from parts so this file does not itself contain
 * the names it guards against.
 */
const FORBIDDEN: RegExp[] = [
  ["B", "MW"],
  ["Talk", "desk"],
  ["Mer", "cedes"],
  ["Strong", "hold"],
  ["Cob", "alt"],
  ["Ava", "lon"],
  ["apo", "llo"],
].map(([a, b]) => new RegExp(`\\b${a}${b}\\b`, "i"));

/** Brand and company names that are also ordinary words: match the exact casing. */
const FORBIDDEN_CASED: RegExp[] = [
  ["MI", "NI"],
  ["Mi", "ni "],
  ["C", "TW"],
].map(([a, b]) => new RegExp(`\\b${a}${b}`));

/** Numbers the research does not support and must not be invented. */
const INVENTED = [/\bROI\b/, /\bsaved\s+€/i, /\bconversion\s+(rate|increase)/i, /\bsuccess rate of\b/i];

const ROOT = join(__dirname, "..", "..");
const SCANNED_DIRS = ["src", "docs"];
const SCANNED_EXT = /\.(ts|tsx|css|md|mdx|json)$/;

function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return walk(path);
    return SCANNED_EXT.test(entry.name) && !entry.name.endsWith(".test.ts") ? [path] : [];
  });
}

function stringsOf(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(stringsOf);
  if (value && typeof value === "object") return Object.values(value).flatMap(stringsOf);
  return [];
}

const ALL_FORBIDDEN = [...FORBIDDEN, ...FORBIDDEN_CASED];

function hits(text: string): string[] {
  return ALL_FORBIDDEN
    .filter((pattern) => pattern.test(text))
    .map((pattern) => pattern.source);
}

describe("confidentiality", () => {
  it("keeps client and internal names out of source and docs", () => {
    const found = SCANNED_DIRS.flatMap((dir) => walk(join(ROOT, dir)))
      .map((file) => ({ file: relative(ROOT, file), hits: hits(readFileSync(file, "utf8")) }))
      .filter((entry) => entry.hits.length > 0);
    assert.deepEqual(found, []);
  });

  it("keeps case-study copy free of invented business metrics", () => {
    const copy = [buyonEn, buyonPt, carpoolEn, carpoolPt, galleryEn, galleryPt, intradayEn].flatMap(stringsOf);
    const found = copy.filter((text) => INVENTED.some((pattern) => pattern.test(text)));
    assert.deepEqual(found, []);
  });

  it("labels the Carpool interfaces as reconstructions or explorations", () => {
    for (const content of [carpoolEn, carpoolPt]) {
      assert.ok(content.labels.reconstruction.length > 0);
      assert.ok(content.labels.exploration.length > 0);
      assert.match(content.cover.disclosure, /anonymi[sz]|anonimiz/i);
      for (const finding of content.findings.items) {
        assert.ok(finding.captionFound.length > 0, finding.id);
        assert.ok(finding.captionExplored.length > 0, finding.id);
      }
    }
  });

  it("discloses that the gallery is anonymised and rebuilt", () => {
    for (const content of [galleryEn, galleryPt]) {
      assert.match(content.cover.disclosure, /anonymi[sz]|anonimiz/i);
      assert.ok(content.labels.reconstruction.length > 0);
      assert.ok(content.outcome.limits.length > 0);
    }
  });

  it("keeps the documented participant figures", () => {
    for (const content of [carpoolEn, carpoolPt]) {
      assert.deepEqual(
        content.research.participants.map((p) => [p.id, p.bookings, p.cancellations, p.fines]),
        [
          ["I", 4, 1, 0],
          ["II", 5, 8, 1],
          ["III", 1, 1, 0],
          ["IV", 3, 0, 0],
          ["V", null, 1, 0],
        ],
      );
    }
  });
});
