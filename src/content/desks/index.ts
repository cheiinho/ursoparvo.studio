import "server-only";

import type { Lang } from "@/lib/i18n";
import { desksEn } from "./en";
import { desksPt } from "./pt";
import type { DesksContent } from "./types";

const CONTENT: Record<Lang, DesksContent> = { en: desksEn, pt: desksPt };

export function getDesksContent(lang: Lang): DesksContent {
  return CONTENT[lang];
}
