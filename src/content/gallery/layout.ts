/**
 * The gallery's arithmetic. The grid always has three columns. Heights are
 * counted in sixths of a column, the largest step that 1:1, 3:2 and 2:3
 * share, so a composition either closes into a full rectangle or it is not a
 * composition. layout.test.ts proves the claims the case study makes.
 */

export const COLUMNS = 3;
export const SIXTHS = 6;

/** Container width, in px, at and below which the grid becomes a list. */
export const LIST_BELOW = 640;

/** Every proportion the content arrived in, as width and height. */
export const FORMATS = {
  "1:1": [1, 1],
  "3:2": [3, 2],
  "2:3": [2, 3],
  "4:3": [4, 3],
  "16:9": [16, 9],
  "9:16": [9, 16],
} as const satisfies Record<string, readonly [number, number]>;

export type Format = keyof typeof FORMATS;
export const FORMAT_LIST = Object.keys(FORMATS) as Format[];

/** The three proportions a tile can have. */
export const TILE_FORMATS = ["1:1", "3:2", "2:3"] as const satisfies readonly Format[];
export type TileFormat = (typeof TILE_FORMATS)[number];

/** The same trio with 9:16 as its portrait, kept for comparison. */
export const TALL_TRIO = ["1:1", "3:2", "9:16"] as const satisfies readonly Format[];

/** Share of the source image still visible when it fills a tile of another format. */
export function kept(source: Format, tile: Format): number {
  const a = FORMATS[source][0] / FORMATS[source][1];
  const b = FORMATS[tile][0] / FORMATS[tile][1];
  return Math.min(a / b, b / a);
}

/** The point of a file a crop has to keep, in percent from its top left corner. */
export type Focus = { x: number; y: number };

/**
 * Where to hold a file so that its focus sits as near the middle of the tile
 * as the edges allow. The result is a CSS object-position, in percent.
 */
export function cropPosition(source: Format, tile: Format, focus: Focus): Focus {
  const ratio = FORMATS[source][0] / FORMATS[source][1] / (FORMATS[tile][0] / FORMATS[tile][1]);
  // `scale` is how many times the file is longer than the tile along one side.
  const along = (point: number, scale: number) =>
    scale <= 1 ? 50 : Math.min(100, Math.max(0, (point * scale - 50) / (scale - 1)));
  return { x: along(focus.x, ratio), y: along(focus.y, 1 / ratio) };
}

/** The part of the file the tile shows, in percent of the file. */
export function cropFrame(source: Format, tile: Format, focus: Focus) {
  const ratio = FORMATS[source][0] / FORMATS[source][1] / (FORMATS[tile][0] / FORMATS[tile][1]);
  const w = 100 * Math.min(1, 1 / ratio);
  const h = 100 * Math.min(1, ratio);
  const position = cropPosition(source, tile, focus);
  return { x: (position.x * (100 - w)) / 100, y: (position.y * (100 - h)) / 100, w, h };
}

/** Below this share a crop is worth a warning. A square in a 3:2 tile, at two thirds, passes. */
export const LOW_CROP = 0.66;

/** The tile format that trims a source the least. */
export function bestTile<T extends Format>(source: Format, tiles: readonly T[]): T {
  return tiles.reduce((best, tile) => (kept(source, tile) > kept(source, best) ? tile : best));
}

/** Height in sixths of a column for a tile that is `span` columns wide. */
export function heightOf(format: Format, span = 1): number {
  const [w, h] = FORMATS[format];
  return (span * SIXTHS * h) / w;
}

export type Slot = {
  format: TileFormat;
  /** First column, from 0. */
  column: number;
  /** Top edge, in sixths of a column. */
  top: number;
  /** Columns the tile takes. */
  span: 1 | 2;
};

const slot = (format: TileFormat, column: number, top: number, span: 1 | 2 = 1): Slot => ({
  format,
  column,
  top,
  span,
});

export const COUNTS = [3, 4, 5, 6, 7, 8] as const;
export type Count = (typeof COUNTS)[number];

/** One composition per tile count, in reading order. The list uses the same order. */
export const COMPOSITIONS: Record<Count, readonly Slot[]> = {
  3: [slot("3:2", 0, 0, 2), slot("3:2", 2, 0), slot("3:2", 2, 4)],
  4: [slot("1:1", 0, 0, 2), slot("3:2", 2, 0), slot("3:2", 2, 4), slot("3:2", 2, 8)],
  5: [
    slot("3:2", 0, 0, 2),
    slot("1:1", 2, 0),
    slot("1:1", 2, 6),
    slot("3:2", 0, 8, 2),
    slot("3:2", 2, 12),
  ],
  6: [
    slot("3:2", 0, 0, 2),
    slot("1:1", 2, 0),
    slot("3:2", 2, 6),
    slot("1:1", 0, 8),
    slot("1:1", 1, 8),
    slot("3:2", 2, 10),
  ],
  7: [
    slot("2:3", 0, 0),
    slot("3:2", 1, 0, 2),
    slot("1:1", 1, 8),
    slot("3:2", 2, 8),
    slot("2:3", 0, 9),
    slot("1:1", 2, 12),
    slot("3:2", 1, 14),
  ],
  8: [
    slot("2:3", 0, 0),
    slot("1:1", 1, 0),
    slot("2:3", 2, 0),
    slot("3:2", 1, 6),
    slot("2:3", 0, 9),
    slot("2:3", 2, 9),
    slot("3:2", 1, 10),
    slot("3:2", 1, 14),
  ],
};

/** Total height of a composition, in sixths of a column. */
export function gridHeight(slots: readonly Slot[]): number {
  return Math.max(...slots.map(({ format, top, span }) => top + heightOf(format, span)));
}

/**
 * How many compositions close for each trio, with 2 to 8 tiles of 1 to 3
 * columns and a total height no greater than the width. `counts` lists the
 * tile counts that can include the portrait format. Recounted in layout.test.ts.
 */
export const CLOSINGS = {
  chosen: { total: 216, portrait: 84, counts: [3, 4, 5, 6, 7, 8] },
  tall: { total: 149, portrait: 17, counts: [3, 6] },
  /** Two tiles never close on three columns, with either trio. */
  withTwoTiles: 0,
} as const;
