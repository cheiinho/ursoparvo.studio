import type { MetadataRoute } from "next";
import { SITE } from "@/content/site";
import {
  ABOUT_PATH,
  CARPOOL_PATH,
  DESKS_PATH,
  ELO_PATH,
  GALLERY_PATH,
  HOME_PATH,
  INTRADAY_PATH,
  KIOSK_PATH,
  LANGS,
  PRIVACY_PATH,
  SITE_PATH,
} from "@/lib/i18n";

/** Every page, in both languages, each naming the other. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    HOME_PATH,
    ELO_PATH,
    GALLERY_PATH,
    CARPOOL_PATH,
    DESKS_PATH,
    INTRADAY_PATH,
    KIOSK_PATH,
    ABOUT_PATH,
    SITE_PATH,
    PRIVACY_PATH,
  ];
  return pages.flatMap((path) =>
    LANGS.map((lang) => ({
      url: `${SITE.url}${path[lang]}`,
      alternates: { languages: { "pt-PT": `${SITE.url}${path.pt}`, en: `${SITE.url}${path.en}` } },
    })),
  );
}
