import type { Lang } from "@/lib/i18n";

/** Prices as elo writes them: 14,95€ in Portuguese, €14.95 in English. */
export function money(value: number, lang: Lang): string {
  const text = Number.isInteger(value) ? String(value) : value.toFixed(2);
  return lang === "pt" ? `${text.replace(".", ",")}€` : `€${text}`;
}

export function decimal(value: number, digits: number, lang: Lang): string {
  const text = value.toFixed(digits);
  return lang === "pt" ? text.replace(".", ",") : text;
}
