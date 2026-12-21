import "server-only";

import { intradayEn } from "./en";
import { intradayPt } from "./pt";
import type { IntradayContent } from "./types";

export function getIntradayContent(lang: "en" | "pt"): IntradayContent {
  return lang === "pt" ? intradayPt : intradayEn;
}
