import { CARPOOL_PATH, INTRADAY_PATH, type Lang } from "@/lib/i18n";

export type ProjectKind = "product" | "graphic";

export type Project = {
  slug: string;
  kind: ProjectKind;
  title: { pt: string; en: string };
  meta: { pt: string; en: string };
  /** Locale-aware path when the case study is published. */
  href?: Record<Lang, string>;
};

/**
 * Published portfolio work only.
 * Placeholders and invented briefs do not belong here.
 */
export const PROJECTS: readonly Project[] = [
  {
    slug: "carpool",
    kind: "product",
    title: { pt: "Carpool", en: "Carpool" },
    meta: {
      pt: "UX research · Um problema de reservas que era um problema de capacidade do serviço",
      en: "UX research · A booking problem that turned out to be a service-capacity problem",
    },
    href: CARPOOL_PATH,
  },
  {
    slug: "intraday-reforecasting",
    kind: "product",
    title: { pt: "Intraday Reforecasting", en: "Intraday Reforecasting" },
    meta: {
      pt: "Product design · Uma previsão que muda sozinha, visível e verificável (em inglês)",
      en: "Product design · A forecast that changes by itself, made visible and inspectable",
    },
    // The case study is written in English only.
    href: { pt: INTRADAY_PATH.en, en: INTRADAY_PATH.en },
  },
];

export function projectsByKind(kind: ProjectKind): readonly Project[] {
  return PROJECTS.filter((project) => project.kind === kind);
}
