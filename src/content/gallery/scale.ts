/**
 * The size of the problem, counted on the manufacturer's public websites in
 * December 2026. Nothing here is estimated: what could not be opened is left out.
 */

/**
 * Countries and territories with their own site, by region. Each one is linked
 * from the international site or was found at its official address. Only the
 * totals are kept: the list itself would help to identify the manufacturer.
 */
export const REGIONS = {
  europe: 36,
  americas: 16,
  asiaPacific: 14,
  middleEastAfrica: 13,
} as const;
export type Region = keyof typeof REGIONS;
export const REGION_LIST = Object.keys(REGIONS) as Region[];
export const COUNTRIES = REGION_LIST.reduce((sum, region) => sum + REGIONS[region], 0);

/**
 * Web systems behind the international site and the national ones that could be
 * identified, told apart by how each responds and by its address structure.
 */
export const SYSTEMS = 7;
export const IDENTIFIED_SITES = 21;

/**
 * Gallery components in each web system. A gallery is a block that swaps,
 * layers or arranges several pictures; product pickers, 360 views, menus and
 * mosaics of links are left out.
 */
export const COMPONENTS = {
  global: ["carousel", "vertical", "layers", "scroll", "swap", "slider"],
  national: [
    "highlights",
    "arrows",
    "slideshow",
    "filtered",
    "comparison",
    "opening",
    "galleryCarousel",
    "electric",
    "popup",
  ],
} as const;
export type System = keyof typeof COMPONENTS;
export type GalleryComponent = (typeof COMPONENTS)[System][number];
export const COMPONENT_COUNT = COMPONENTS.global.length + COMPONENTS.national.length;

export type SiteCount = {
  system: System;
  pages: number;
  /** Pages with at least one gallery. */
  withGallery: number;
  /** Pages that mix two components or more. */
  mixed: number;
  /** Pages that use each component, in the order of its system. */
  use: readonly number[];
};

export const SITES = {
  international: { system: "global", pages: 399, withGallery: 270, mixed: 109, use: [166, 144, 57, 35, 21, 10] },
  nationalOne: { system: "national", pages: 239, withGallery: 76, mixed: 36, use: [57, 27, 7, 9, 6, 12, 3, 3, 0] },
  nationalTwo: { system: "national", pages: 243, withGallery: 90, mixed: 43, use: [40, 22, 22, 23, 13, 7, 5, 5, 3] },
} as const satisfies Record<string, SiteCount>;
export type Site = keyof typeof SITES;
export const SITE_LIST = Object.keys(SITES) as Site[];

export const inUse = ({ use }: SiteCount) => use.filter((pages) => pages > 0).length;
/** Different components on a page, among the pages that have one. */
export const perPage = ({ use, withGallery }: SiteCount) =>
  use.reduce((sum, pages) => sum + pages, 0) / withGallery;
/** Different components on a site, on average. */
export const PER_SITE =
  SITE_LIST.reduce((sum, site) => sum + inUse(SITES[site]), 0) / SITE_LIST.length;
