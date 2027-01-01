export const LANGS = ["pt", "en"] as const;

export type Lang = (typeof LANGS)[number];

export function hasLang(value: string): value is Lang {
  return (LANGS as readonly string[]).includes(value);
}

export const HTML_LANG: Record<Lang, string> = {
  pt: "pt-PT",
  en: "en-GB",
};

export const OTHER_LANG: Record<Lang, Lang> = {
  pt: "en",
  en: "pt",
};

export const HOME_PATH: Record<Lang, string> = {
  pt: "/pt",
  en: "/en",
};

/** The studio is a part of the home page. The id is the same in both languages. */
export const STUDIO_ID = "studio";

/** The list of cases, also on the home page. */
export const WORK_ID = "cases";

export const ABOUT_PATH: Record<Lang, string> = {
  pt: "/pt/sobre",
  en: "/en/about",
};

export const SITE_PATH: Record<Lang, string> = {
  pt: "/pt/este-site",
  en: "/en/this-site",
};

export const PRIVACY_PATH: Record<Lang, string> = {
  pt: "/pt/privacidade",
  en: "/en/privacy",
};

export const CARPOOL_PATH: Record<Lang, string> = {
  pt: "/pt/trabalho/carpool",
  en: "/en/work/carpool",
};

export const DESKS_PATH: Record<Lang, string> = {
  pt: "/pt/trabalho/reserva-de-secretarias",
  en: "/en/work/desk-booking",
};

export const GALLERY_PATH: Record<Lang, string> = {
  pt: "/pt/trabalho/galeria-global",
  en: "/en/work/global-gallery",
};

export const INTRADAY_PATH: Record<Lang, string> = {
  pt: "/pt/trabalho/intraday-reforecasting",
  en: "/en/work/intraday-reforecasting",
};

export const ELO_PATH: Record<Lang, string> = {
  pt: "/pt/trabalho/elo",
  en: "/en/work/elo",
};

export const KIOSK_PATH: Record<Lang, string> = {
  pt: "/pt/trabalho/quiosque",
  en: "/en/work/kiosk",
};
