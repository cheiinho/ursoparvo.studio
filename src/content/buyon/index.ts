import "server-only";

import type { Lang } from "@/lib/i18n";
import { buyonEn } from "./en";
import { buyonPt } from "./pt";
import type { BuyonContent } from "./types";

const CONTENT: Record<Lang, BuyonContent> = { en: buyonEn, pt: buyonPt };

export function getBuyonContent(lang: Lang): BuyonContent {
  return CONTENT[lang];
}
