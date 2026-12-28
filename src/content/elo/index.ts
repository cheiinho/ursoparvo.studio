import "server-only";

import type { Lang } from "@/lib/i18n";
import { eloEn } from "./en";
import { eloPt } from "./pt";
import type { EloContent } from "./types";

const CONTENT: Record<Lang, EloContent> = { en: eloEn, pt: eloPt };

export function getEloContent(lang: Lang): EloContent {
  return CONTENT[lang];
}
