import "server-only";

import type { Lang } from "@/lib/i18n";
import { pagesEn } from "./en";
import { pagesPt } from "./pt";
import type { InfoPages } from "./types";

const PAGES: Record<Lang, InfoPages> = { pt: pagesPt, en: pagesEn };

export const getPages = (lang: Lang): InfoPages => PAGES[lang];
