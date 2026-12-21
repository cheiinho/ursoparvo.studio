import "server-only";

import type { Lang } from "@/lib/i18n";
import { galleryEn } from "./en";
import { galleryPt } from "./pt";
import type { GalleryContent } from "./types";

const CONTENT: Record<Lang, GalleryContent> = {
  en: galleryEn,
  pt: galleryPt,
};

export function getGalleryContent(lang: Lang): GalleryContent {
  return CONTENT[lang];
}
