/** What a person can ask any screen to be. */
export const PREF_IDS = ["low", "large", "contrast", "simple", "left", "calm", "voice"] as const;
export type PrefId = (typeof PREF_IDS)[number];
export type Prefs = Record<PrefId, boolean>;

export const NO_PREFS: Prefs = { low: false, large: false, contrast: false, simple: false, left: false, calm: false, voice: false };
