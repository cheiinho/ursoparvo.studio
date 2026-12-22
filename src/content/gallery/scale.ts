/**
 * How many kinds of gallery one public website of the manufacturer uses.
 * Counted in December 2026 on the English pages of the international site:
 * every address in its sitemap, 400, of which 399 answered. A gallery is a
 * block that swaps or stacks several pictures; single pictures and mosaics of
 * links are left out.
 */
export const GALLERY_KINDS = [
  "carousel",
  "vertical",
  "layers",
  "scroll",
  "swap",
  "slider",
] as const;
export type GalleryKind = (typeof GALLERY_KINDS)[number];

export const AREAS = ["all", "models", "heritage", "culture", "innovation", "other"] as const;
export type Area = (typeof AREAS)[number];

export type AreaCount = {
  pages: number;
  /** Pages with at least one gallery. */
  withGallery: number;
  /** Pages that mix two kinds or more. */
  mixed: number;
  /** Pages that use each kind, in the order of GALLERY_KINDS. */
  use: readonly number[];
  /** Galleries of each kind, in the same order. */
  blocks: readonly number[];
};

export const SCALE: Record<Area, AreaCount> = {
  all: { pages: 399, withGallery: 270, mixed: 109, use: [166, 144, 57, 35, 21, 10], blocks: [347, 227, 72, 51, 21, 11] },
  models: { pages: 45, withGallery: 33, mixed: 24, use: [10, 25, 20, 13, 8, 5], blocks: [12, 34, 21, 15, 8, 6] },
  heritage: { pages: 58, withGallery: 42, mixed: 6, use: [38, 9, 2, 1, 0, 0], blocks: [85, 24, 5, 1, 0, 0] },
  culture: { pages: 161, withGallery: 104, mixed: 48, use: [64, 58, 21, 11, 4, 2], blocks: [152, 84, 30, 14, 4, 2] },
  innovation: { pages: 64, withGallery: 48, mixed: 12, use: [31, 21, 7, 5, 4, 2], blocks: [63, 40, 7, 13, 4, 2] },
  other: { pages: 71, withGallery: 43, mixed: 19, use: [23, 31, 7, 5, 5, 1], blocks: [35, 45, 9, 8, 5, 1] },
};

/** Market sites the international one points to from its English and German pages. */
export const LINKED_MARKETS = 17;
export const MAX_MARKETS = 80;

/** Different kinds of gallery on a page, among the pages that have one. */
export const kindsPerPage = ({ use, withGallery }: AreaCount) =>
  use.reduce((sum, pages) => sum + pages, 0) / withGallery;
