import { CARPOOL_PATH, INTRADAY_PATH, type Lang } from "@/lib/i18n";

export type ProjectKind = "product" | "graphic";

export type Project = {
  slug: string;
  kind: ProjectKind;
  title: { pt: string; en: string };
  meta: { pt: string; en: string };
  /** Locale-aware path when the case study is published. */
  href?: Record<Lang, string>;
  /** Set when the case study is written in one language only. */
  writtenIn?: Lang;
};

/**
 * Published portfolio work only.
 * Placeholders and invented briefs do not belong here.
 */
const PROJECTS: readonly Project[] = [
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
    href: { pt: INTRADAY_PATH.en, en: INTRADAY_PATH.en },
    writtenIn: "en",
  },
];

export function projectsByKind(kind: ProjectKind): readonly Project[] {
  return PROJECTS.filter((project) => project.kind === kind);
}

/** The published product case study that follows `slug`, wrapping round. */
export function nextProduct(slug: string): Project | undefined {
  const published = projectsByKind("product").filter((project) => project.href);
  if (published.length < 2) return undefined;
  const index = published.findIndex((project) => project.slug === slug);
  return published[(index + 1) % published.length];
}

/** Where a project links to for a reader in `lang`, and the link's language when it differs. */
export function projectLink(
  project: Project,
  lang: Lang,
): { href: string; hrefLang?: Lang } | undefined {
  const href = project.href?.[lang];
  if (!href) return undefined;
  const written = project.writtenIn;
  return { href, hrefLang: written && written !== lang ? written : undefined };
}
