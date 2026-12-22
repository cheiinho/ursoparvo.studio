import assert from "node:assert/strict";
import { statSync } from "node:fs";
import { describe, it } from "vitest";
import {
  bestTile,
  CLOSINGS,
  COLUMNS,
  COMPOSITIONS,
  COUNTS,
  cropFrame,
  FORMAT_LIST,
  FORMATS,
  gridHeight,
  heightOf,
  kept,
  LOW_CROP,
  TALL_TRIO,
  TILE_FORMATS,
  type Format,
} from "./layout";
import { galleryEn } from "./en";
import { MEDIA, MEDIA_IDS, placeMedia, STARTING_MEDIA, THEME_MEDIA } from "./media";
import { galleryPt } from "./pt";
import { TRANSLATIONS } from "./translations";
import { LANGUAGE_LIST, LINES, TILE_PARTS } from "./types";

/** Eighteenths of a column: every format in either trio is a whole number of them. */
const UNIT = 18;

/** Counts the ways `trio` fills three columns with 2 to 8 tiles and no gap. */
function countClosings(trio: readonly Format[]) {
  const limit = COLUMNS * UNIT;
  const sizes = trio.flatMap((format) =>
    [1, 2, 3].map((span) => ({
      span,
      h: (span * UNIT * FORMATS[format][1]) / FORMATS[format][0],
      portrait: FORMATS[format][1] > FORMATS[format][0],
    })),
  );
  const total: Record<number, number> = {};
  const portraits: Record<number, number> = {};
  const heights = [0, 0, 0];

  // Always fill the highest, leftmost gap, so each arrangement is counted once.
  const place = (tiles: number, portrait: boolean) => {
    const y = Math.min(...heights);
    if (tiles >= 2 && heights.every((height) => height === y)) {
      total[tiles] = (total[tiles] ?? 0) + 1;
      if (portrait) portraits[tiles] = (portraits[tiles] ?? 0) + 1;
    }
    if (tiles === 8) return;
    const x = heights.indexOf(y);
    for (const size of sizes) {
      if (x + size.span > COLUMNS || y + size.h > limit) continue;
      if (heights.slice(x, x + size.span).some((height) => height !== y)) continue;
      heights.fill(y + size.h, x, x + size.span);
      place(tiles + 1, portrait || size.portrait);
      heights.fill(y, x, x + size.span);
    }
  };
  place(0, false);

  const sum = (counts: Record<number, number>) => Object.values(counts).reduce((a, b) => a + b, 0);
  return {
    total: sum(total),
    portrait: sum(portraits),
    counts: Object.keys(portraits).map(Number),
    two: total[2] ?? 0,
  };
}

describe("gallery layout", () => {
  for (const count of COUNTS) {
    const slots = COMPOSITIONS[count];

    it(`closes ${count} tiles on three columns with no gap or overlap`, () => {
      assert.equal(slots.length, count);
      const cells = new Set<string>();
      for (const { format, column, top, span } of slots) {
        const h = heightOf(format, span);
        assert.ok(Number.isInteger(h));
        assert.ok(column + span <= COLUMNS);
        for (let row = top; row < top + h; row += 1) {
          for (let col = column; col < column + span; col += 1) {
            const key = `${row}/${col}`;
            assert.ok(!cells.has(key), `overlap at ${key}`);
            cells.add(key);
          }
        }
      }
      assert.equal(cells.size, COLUMNS * gridHeight(slots));
    });

    it(`keeps ${count} tiles in reading order`, () => {
      const order = slots.map((s) => s.top * 10 + s.column);
      assert.deepEqual(
        order,
        [...order].sort((a, b) => a - b),
      );
    });

    it(`opens ${count} tiles with distinct media, one per slot, the film once`, () => {
      const media = STARTING_MEDIA[count];
      assert.equal(media.length, count);
      assert.equal(new Set(media).size, count);
      assert.equal(media.filter((id) => MEDIA[id].kind === "video").length, 1);
      // The defaults never trim a file more than the worst case the page quotes.
      media.forEach((id, i) => assert.ok(kept(MEDIA[id].format, slots[i].format) > 0.84, id));
    });
  }

  it("plays the film in every wide or tall source format, and only there", () => {
    for (const [id, { kind, format }] of Object.entries(MEDIA)) {
      assert.equal(kind === "video", format === "16:9" || format === "9:16", id);
    }
  });

  it("never repeats a file or the film, whatever the reader places", () => {
    for (const count of COUNTS) {
      for (let tile = 0; tile < count; tile++) {
        for (const first of MEDIA_IDS) {
          for (const second of MEDIA_IDS) {
            const once = placeMedia(STARTING_MEDIA[count], tile, first);
            const twice = placeMedia(once, (tile + 1) % count, second);
            for (const media of [once, twice]) {
              assert.equal(new Set(media).size, count);
              assert.ok(media.filter((id) => MEDIA[id].kind === "video").length <= 1);
            }
          }
        }
      }
    }
  });

  it("keeps the focal point inside every crop, and centred when there is room", () => {
    for (const source of FORMAT_LIST) {
      for (const tile of TILE_FORMATS) {
        for (let x = 0; x <= 100; x += 10) {
          for (let y = 0; y <= 100; y += 10) {
            const { x: left, y: top, w, h } = cropFrame(source, tile, { x, y });
            assert.ok(Math.abs((w * h) / 1e4 - kept(source, tile)) < 1e-9);
            for (const [point, start, size] of [
              [x, left, w],
              [y, top, h],
            ]) {
              assert.ok(start >= -1e-9 && start + size <= 100 + 1e-9);
              assert.ok(point >= start - 1e-9 && point <= start + size + 1e-9);
              const room = point >= size / 2 && point <= 100 - size / 2;
              if (room) assert.ok(Math.abs(start + size / 2 - point) < 1e-9);
            }
          }
        }
      }
    }
  });

  it("gives every video a phone file under a third of the full one", () => {
    const size = (path: string) => statSync(`public${path}`).size;
    for (const { video } of Object.values(MEDIA)) {
      if (video) assert.ok(size(video.small) < size(video.full) / 3 + 1, video.small);
    }
  });

  it("opens every composition without a crop warning", () => {
    for (const count of COUNTS) {
      STARTING_MEDIA[count].forEach((id, i) =>
        assert.ok(kept(MEDIA[id].format, COMPOSITIONS[count][i].format) >= LOW_CROP),
      );
    }
    assert.ok(kept("1:1", "3:2") >= LOW_CROP);
  });

  it("fills every theme with its own media and texts", () => {
    const slots = COMPOSITIONS[4];
    for (const line of LINES) {
      const media = THEME_MEDIA[line];
      assert.equal(new Set(media).size, slots.length);
      assert.ok(media.filter((id) => MEDIA[id].kind === "video").length <= 1);
      media.forEach((id, i) => assert.ok(kept(MEDIA[id].format, slots[i].format) >= LOW_CROP, id));
      for (const { lines } of [galleryPt, galleryEn]) {
        assert.equal(lines.themes[line].texts.length, slots.length);
      }
    }
  });

  it("has every text and control in every language, none left untranslated", () => {
    for (const language of LANGUAGE_LIST) {
      const { ui, library } = TRANSLATIONS[language];
      assert.ok(Object.values(ui).every(Boolean), language);
      assert.ok(ui.position.includes("{n}") && ui.position.includes("{total}"), language);
      for (const id of MEDIA_IDS) {
        for (const part of [...TILE_PARTS, "alt"] as const) {
          assert.ok(library[id][part].trim(), `${language} ${id} ${part}`);
        }
        if (language !== "en") {
          assert.notEqual(library[id].headline, TRANSLATIONS.en.library[id].headline);
        }
      }
    }
  });

  it("counts the closings the case study quotes", () => {
    const { two, ...chosen } = countClosings(TILE_FORMATS);
    const { two: twoTall, ...tall } = countClosings(TALL_TRIO);
    assert.deepEqual(chosen, CLOSINGS.chosen);
    assert.deepEqual(tall, CLOSINGS.tall);
    assert.equal(two, CLOSINGS.withTwoTiles);
    assert.equal(twoTall, CLOSINGS.withTwoTiles);
  });

  it("trims both trios equally at worst, and no other trio less", () => {
    const worst = (trio: readonly Format[]) =>
      Math.min(...FORMAT_LIST.map((source) => kept(source, bestTile(source, trio))));
    const best = 27 / 32;
    assert.ok(Math.abs(worst(TILE_FORMATS) - best) < 1e-9);
    assert.ok(Math.abs(worst(TALL_TRIO) - best) < 1e-9);
    for (const a of FORMAT_LIST) {
      for (const b of FORMAT_LIST) {
        for (const c of FORMAT_LIST) assert.ok(worst([a, b, c]) <= best + 1e-9);
      }
    }
  });
});
