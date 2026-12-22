import "server-only";

import type { Lang } from "@/lib/i18n";
import { kioskEn } from "./en";
import { kioskPt } from "./pt";
import type { KioskContent } from "./types";

const CONTENT: Record<Lang, KioskContent> = { en: kioskEn, pt: kioskPt };

export function getKioskContent(lang: Lang): KioskContent {
  return CONTENT[lang];
}
