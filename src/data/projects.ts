import { ELO_PATH, KIOSK_PATH, CARPOOL_PATH, DESKS_PATH, GALLERY_PATH, INTRADAY_PATH, type Lang } from "@/lib/i18n";

export type ProjectKind = "product" | "graphic";

/** What the author did in a case. Each one has its colour in the table of the home page. */
export const ROLES = {
  brand: { pt: "Marca", en: "Brand" },
  product: { pt: "Design de produto", en: "Product design" },
  code: { pt: "Código", en: "Code" },
  interface: { pt: "Design de interfaces", en: "UI design" },
  system: { pt: "Design system", en: "Design system" },
  research: { pt: "Pesquisa com utilizadores", en: "UX research" },
  service: { pt: "Design de serviço", en: "Service design" },
} as const;
export type Role = keyof typeof ROLES;

export type Project = {
  slug: string;
  kind: ProjectKind;
  title: { pt: string; en: string };
  meta: { pt: string; en: string };
  /** Editorial facts for the product index. Only what the case study documents. */
  facts?: {
    year: string;
    sector: { pt: string; en: string };
    roles: readonly Role[];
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
    slug: "elo",
    kind: "product",
    title: { pt: "elo", en: "elo" },
    meta: {
      pt: "Marca, produto e código · Marcações para quem trabalha por conta própria",
      en: "Brand, product and code · Bookings for people who work for themselves",
    },
    facts: {
      year: "2026",
      sector: { pt: "Serviços por marcação", en: "Services by appointment" },
      roles: ["brand", "product", "code"],
    },
    href: ELO_PATH,
  },
  {
    slug: "global-gallery",
    kind: "product",
    title: { pt: "Galeria global", en: "Global Gallery" },
    meta: {
      pt: "Interface e design system · Componente de galeria desenhado para 79 países",
      en: "UI and design system · Gallery component designed for 79 countries",
    },
    facts: {
      year: "2025",
      sector: { pt: "Indústria automóvel", en: "Automotive" },
      roles: ["interface", "system"],
    },
    href: GALLERY_PATH,
  },
  {
    slug: "carpool",
    kind: "product",
    title: { pt: "Carpool", en: "Carpool" },
    meta: {
      pt: "Pesquisa com utilizadores · Reserva de carros da empresa",
      en: "UX research · Booking company cars",
    },
    facts: {
      year: "2024",
      sector: { pt: "Indústria automóvel", en: "Automotive" },
      roles: ["research", "service"],
    },
    href: CARPOOL_PATH,
  },
  {
    slug: "desk-booking",
    kind: "product",
    title: { pt: "Reserva de secretárias", en: "Desk booking" },
    meta: {
      pt: "Design de produto · Reserva de lugares no escritório",
      en: "Product design · Booking a place at the office",
    },
    facts: {
      year: "2024",
      sector: { pt: "Indústria automóvel", en: "Automotive" },
      roles: ["research", "product"],
    },
    href: DESKS_PATH,
  },
  {
    slug: "intraday-reforecasting",
    kind: "product",
    title: { pt: "Intraday Reforecasting", en: "Intraday Reforecasting" },
    meta: {
      pt: "Design de produto · Actualização automática da previsão",
      en: "Product design · Automatic forecast updates",
    },
    facts: {
      year: "2023",
      sector: { pt: "Software de contact centre", en: "Contact centre software" },
      roles: ["product"],
    },
    href: INTRADAY_PATH,
  },
  {
    slug: "kiosk",
    kind: "product",
    title: { pt: "Quiosque", en: "Kiosk" },
    meta: {
      pt: "Marca e design de produto · Ecrã de compra para máquinas e restaurantes",
      en: "Brand and product design · Buying screen for machines and restaurants",
    },
    facts: {
      year: "2020",
      sector: { pt: "Vending e self-service", en: "Vending and self-service" },
      roles: ["brand", "product"],
    },
    href: KIOSK_PATH,
  },
];

export function projectsByKind(kind: ProjectKind): readonly Project[] {
  return PROJECTS.filter((project) => project.kind === kind);
}

/** Roles as one plain phrase: only the first keeps its capital. */
export function roleText(project: Project, lang: Lang): string {
  return (project.facts?.roles ?? []).map((role, index) => sentence(ROLES[role][lang], index)).join(", ");
}
const sentence = (role: string, index: number) =>
  index === 0 || /^[A-Z]{2}/.test(role) ? role : role[0].toLowerCase() + role.slice(1);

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
