import { KIOSK_PATH, CARPOOL_PATH, DESKS_PATH, GALLERY_PATH, INTRADAY_PATH, type Lang } from "@/lib/i18n";

export type ProjectKind = "product" | "graphic";

export type Project = {
  slug: string;
  kind: ProjectKind;
  title: { pt: string; en: string };
  meta: { pt: string; en: string };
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
    meta: {
      pt: "UI e design system · Uma galeria, desenhada para 79 países",
      en: "UI and design system · One gallery, designed for 79 countries",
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
    meta: {
      pt: "UX research · Carros da empresa: o problema era a disponibilidade, antes da interface",
      en: "UX research · Company cars: the problem was availability, before the interface",
    },
    facts: {
      year: "2024",
      sector: { pt: "Indústria automóvel", en: "Automotive" },
      role: { pt: "UX research, Design de serviço", en: "UX research, Service design" },
    },
    href: CARPOOL_PATH,
  },
  {
    slug: "desk-booking",
    kind: "product",
    title: { pt: "Reserva de secretárias", en: "Desk booking" },
    meta: {
      pt: "Product design · Do piso ao lugar, um cartão por dia",
      en: "Product design · From floor to desk, one card for each day",
    },
    facts: {
      year: "2024",
      sector: { pt: "Indústria automóvel", en: "Automotive" },
      role: { pt: "UX research, Product design", en: "UX research, Product design" },
    },
    href: DESKS_PATH,
  },
  {
    slug: "intraday-reforecasting",
    kind: "product",
    title: { pt: "Intraday Reforecasting", en: "Intraday Reforecasting" },
    meta: {
      pt: "Product design · Uma previsão que muda sozinha, visível e verificável",
      en: "Product design · A forecast that changes by itself, made visible and inspectable",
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
    meta: {
      pt: "Marca e product design · O ecrã é só a parte que se vê",
      en: "Brand and product design · The screen is only the part you see",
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
