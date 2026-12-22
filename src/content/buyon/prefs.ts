import type { KioskLang } from "./kiosk";

/** What a person can ask any screen to be. */
export const PREF_IDS = ["voice", "large", "contrast", "simple", "calm", "low", "left"] as const;
export type PrefId = (typeof PREF_IDS)[number];

/** Without a language, the screen speaks the one of the place. */
export type Prefs = Record<PrefId, boolean> & { lang: KioskLang | null };

export const NO_PREFS: Prefs = {
  voice: false,
  large: false,
  contrast: false,
  simple: false,
  calm: false,
  low: false,
  left: false,
  lang: null,
};
