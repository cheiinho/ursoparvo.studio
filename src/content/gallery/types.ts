import type { MediaId } from "./media";

export type GalleryTag = "context" | "inference" | "reconstruction" | "exploration";

/** The parts a tile can carry. Each one is optional. */
export const TILE_PARTS = ["overline", "headline", "description"] as const;
export type TilePart = (typeof TILE_PARTS)[number];

export type MediaText = Record<TilePart, string> & { alt: string };

/** Languages the tile texts can be tried in, each under its own name. */
export const LANGUAGES = { pt: "Português", en: "English", de: "Deutsch", fi: "Suomi" } as const;
export type Language = keyof typeof LANGUAGES;

export type DemoContent = {
  count: string;
  device: string;
  devices: { phone: string; tablet: string; desktop: string };
  width: string;
  grid: string;
  list: string;
  /** Uses {width}. */
  measure: string;
  chooseTile: string;
  tile: string;
  media: string;
  photo: string;
  video: string;
  parts: Record<TilePart, string>;
  /** Short names, for use inside a sentence. */
  partNames: Record<TilePart, string>;
  partsLegend: string;
  /** Uses {source}, {tile} and {kept}. */
  fit: string;
  focus: {
    label: string;
    x: string;
    y: string;
    hint: string;
    /** Shown when the tile has the file's own proportion. */
    whole: string;
    centre: string;
  };
  /** Language of the page, and the one the prototype opens in. */
  language: Language;
  chooseLanguage: string;
  alt: string;
  altHint: string;
  /** Each warning uses {n}, the number of the tile. */
  warnings: {
    title: string;
    none: string;
    /** Added to the name of a tile on the map. */
    mark: string;
    /** Uses {kept} and {tile}, the format of the tile. */
    crop: string;
    /** Uses {parts}. */
    cut: string;
    alt: string;
  };
  pause: string;
  play: string;
  gallery: string;
  preview: string;
  open: string;
  close: string;
  previous: string;
  next: string;
  of: string;
  credit: string;
  library: Record<MediaId, MediaText>;
};

type Titled = { title: string; detail: string };

export type GalleryContent = {
  meta: { title: string; description: string };
  labels: Record<GalleryTag, string>;
  cover: {
    kicker: string;
    title: string;
    subtitle: string;
    lead: string;
    facts: { term: string; detail: string }[];
    resultLabel: string;
    result: string;
    disclosure: string;
  };
  contents: { label: string; items: { id: string; label: string }[] };
  problem: {
    kicker: string;
    title: string;
    body: string;
    beforeLabel: string;
    afterLabel: string;
    market: string;
    sketches: { carousel: string; uniform: string; list: string; hero: string };
    caption: string;
    costsTitle: string;
    costs: Titled[];
  };
  challenge: { kicker: string; title: string; body: string; teams: Titled[] };
  build: {
    kicker: string;
    title: string;
    body: string;
    play: string;
    pause: string;
    steps: Titled[];
  };
  formats: {
    kicker: string;
    title: string;
    body: string;
    headers: { format: string; height: string; tile: string; kept: string };
    tableLabel: string;
    decimal: string;
    compareTitle: string;
    compareBody: string;
    compareHeaders: {
      trio: string;
      worst: string;
      closings: string;
      portrait: string;
      counts: string;
    };
    conclusion: string;
  };
  compositions: {
    kicker: string;
    title: string;
    body: string;
    tiles: string;
    device: string;
    deviceNotes: DemoContent["devices"];
    rule: string;
  };
  demo: { kicker: string; title: string; body: string; steps: string[]; stepsTitle: string };
  behaviour: { kicker: string; title: string; items: Titled[] };
  outcome: {
    kicker: string;
    title: string;
    body: string;
    limitsTitle: string;
    limits: string[];
  };
  ui: DemoContent;
};
