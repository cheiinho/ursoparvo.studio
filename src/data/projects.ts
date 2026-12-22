import { KIOSK_PATH, CARPOOL_PATH, GALLERY_PATH, INTRADAY_PATH, type Lang } from "@/lib/i18n";

export type ProjectKind = "product" | "graphic";

export type Project = {
  slug: string;
  kind: ProjectKind;
  title: { pt: string; en: string };
  discipline: { pt: string; en: string };
  /** What the case is about, in one line. */
  line: { pt: string; en: string };
  /** Editorial facts for the product index. Only what the case study documents. */
  facts?: {
    year: string;
    sector: { pt: string; en: string };
    role: { pt: string; en: string };
  };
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
    slug: "global-gallery",
    kind: "product",
    title: { pt: "Galeria global", en: "Global Gallery" },
    discipline: { pt: "UI e design system", en: "UI and design system" },
    line: {
      pt: "Uma galeria, desenhada para 79 países",
      en: "One gallery, designed for 79 countries",
    },
    facts: {
      year: "2025",
      sector: { pt: "Indústria automóvel", en: "Automotive" },
      role: { pt: "UI design, Design system", en: "UI design, Design system" },
    },
    href: GALLERY_PATH,
  },
  {
    slug: "carpool",
    kind: "product",
    title: { pt: "Carpool", en: "Carpool" },
    discipline: { pt: "UX research", en: "UX research" },
    line: {
      pt: "Carros da empresa: o problema era a disponibilidade, antes da interface",
      en: "Company cars: the problem was availability, before the interface",
    },
    facts: {
      year: "2024",
      sector: { pt: "Indústria automóvel", en: "Automotive" },
      role: { pt: "UX research, Design de serviço", en: "UX research, Service design" },
    },
    href: CARPOOL_PATH,
  },
  {
    slug: "intraday-reforecasting",
    kind: "product",
    title: { pt: "Intraday Reforecasting", en: "Intraday Reforecasting" },
    discipline: { pt: "Product design", en: "Product design" },
    line: {
      pt: "Uma previsão que muda sozinha, visível e verificável",
      en: "A forecast that changes by itself, made visible and inspectable",
    },
    facts: {
      year: "2023",
      sector: { pt: "Software de contact centre", en: "Contact centre software" },
      role: { pt: "Product design", en: "Product design" },
    },
    href: INTRADAY_PATH,
  },
  {
    slug: "kiosk",
    kind: "product",
    title: { pt: "Quiosque", en: "Kiosk" },
    discipline: { pt: "Marca e product design", en: "Brand and product design" },
    line: {
      pt: "O ecrã é só a parte que se vê",
      en: "The screen is only the part you see",
    },
    facts: {
      year: "2020",
      sector: { pt: "Vending e self-service", en: "Vending and self-service" },
      role: { pt: "Marca, Product design", en: "Brand, Product design" },
    },
    href: KIOSK_PATH,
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
