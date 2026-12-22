import type { MediaId } from "./media";
import type { Area, GalleryKind } from "./scale";

export type GalleryTag = "research" | "context" | "inference" | "reconstruction" | "exploration";

/** The parts a tile can carry. Each one is optional. */
export const TILE_PARTS = ["overline", "headline", "description"] as const;
export type TilePart = (typeof TILE_PARTS)[number];

export type MediaText = Record<TilePart, string> & { alt: string };

type LanguageRules = {
  /** In its own language, as the reader looks for it. */
  name: string;
  /** Value for `lang`. It also picks the right shapes for characters Chinese and Japanese share. */
  tag: string;
  dir: "ltr" | "rtl";
  /** Text size against Latin script. */
  size: number;
  /** Line height of the headline. */
  leading: number;
};

/** The languages the component is shown in, and how each one is set. */
export const LANGUAGES = {
  pt: { name: "Português", tag: "pt", dir: "ltr", size: 1, leading: 1.2 },
  en: { name: "English", tag: "en", dir: "ltr", size: 1, leading: 1.2 },
  de: { name: "Deutsch", tag: "de", dir: "ltr", size: 1, leading: 1.2 },
  fi: { name: "Suomi", tag: "fi", dir: "ltr", size: 1, leading: 1.2 },
  ar: { name: "العربية", tag: "ar", dir: "rtl", size: 1.1, leading: 1.5 },
  ja: { name: "日本語", tag: "ja", dir: "ltr", size: 1, leading: 1.4 },
  zh: { name: "中文", tag: "zh-Hans", dir: "ltr", size: 1, leading: 1.4 },
} as const satisfies Record<string, LanguageRules>;
export type Language = keyof typeof LANGUAGES;
export const LANGUAGE_LIST = Object.keys(LANGUAGES) as Language[];

/** The lines of the brand. Each one dresses the same component in its own colour. */
export const LINES = ["core", "sport", "luxury"] as const;
export type Line = (typeof LINES)[number];

/** The words the component itself says. They follow the market, like the content. */
export type GalleryUi = {
  gallery: string;
  pause: string;
  play: string;
  open: string;
  close: string;
  previous: string;
  next: string;
  video: string;
  /** Uses {n} and {total}. */
  position: string;
};

export type DemoContent = GalleryUi & {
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
  parts: Record<TilePart, string>;
  /** Short names, for use inside a sentence. */
  partNames: Record<TilePart, string>;
  partsLegend: string;
  /** The two sides of a tile, edited one at a time. */
  panes: { media: string; text: string };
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
  chooseLine: string;
  lines: Record<Line, string>;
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
  preview: string;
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
    facts: { term: string; detail: string; tags?: boolean }[];
    numbers: { value: string; label: string }[];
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
  scale: {
    kicker: string;
    title: string;
    body: string;
    areaLabel: string;
    areas: Record<Area, string>;
    figures: { kinds: string; average: string; mixed: string };
    chartTitle: string;
    /** Uses {n} and {total}. */
    chartNote: string;
    kinds: Record<GalleryKind, string>;
    /** Uses {pages} and {blocks}. */
    bar: string;
    simulator: {
      title: string;
      tag: string;
      markets: string;
      kinds: string;
      before: string;
      after: string;
      note: string;
    };
    tableTitle: string;
    headers: { area: string; pages: string; withGallery: string; average: string };
    methodTitle: string;
    /** One of them uses {markets}. */
    method: string[];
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
    sourcesLabel: string;
    decimal: string;
    /** Uses {tile}. */
    into: string;
    /** Uses {kept}. */
    kept: string;
    compareTitle: string;
    original: string;
    chosen: string;
    closings: string;
    counts: string;
    /** Uses {n}. */
    portrait: string;
    methodTitle: string;
    /** One of them uses {worst}. */
    method: string[];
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
  languages: {
    kicker: string;
    title: string;
    body: string;
    choose: string;
    /** What to look for in each one. */
    notes: Record<Language, string>;
    tableTitle: string;
    headers: {
      language: string;
      headline: string;
      direction: string;
      breaks: string;
      type: string;
    };
    direction: { ltr: string; rtl: string };
    breaks: Record<Language, string>;
    /** Uses {size} and {leading}. */
    type: string;
    changesTitle: string;
    changes: Titled[];
    staysTitle: string;
    stays: Titled[];
  };
  lines: {
    kicker: string;
    title: string;
    body: string;
    notes: Record<Line, Titled>;
    rules: Titled[];
  };
  demo: { kicker: string; title: string; body: string; steps: string[]; stepsTitle: string };
  behaviour: { kicker: string; title: string; items: Titled[] };
  outcome: {
    kicker: string;
    title: string;
    body: string;
    limitsTitle: string;
    limits: string[];
    delivered: { title: string; items: string[] };
    added: { title: string; items: string[] };
  };
  ui: DemoContent;
};
