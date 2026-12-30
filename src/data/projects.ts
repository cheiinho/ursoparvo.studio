import { ELO_PATH, KIOSK_PATH, CARPOOL_PATH, DESKS_PATH, GALLERY_PATH, INTRADAY_PATH, type Lang } from "@/lib/i18n";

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
  /** Large picture and headline on the home page, for the three cases that lead it. */
  featured?: {
    cover: "elo" | "gallery" | "desks";
    /** The wide picture is 2400 across. */
    wideHeight: number;
    detail: { pt: string; en: string };
    alt: { pt: string; en: string };
    /** Where the picture comes from. */
    source: { pt: string; en: string };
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
      role: { pt: "Marca, Design de produto, Código", en: "Brand, Product design, Code" },
    },
    featured: {
      cover: "elo",
      wideHeight: 1350,
      detail: { pt: "Marcações para quem trabalha com as mãos.", en: "Bookings for people who work with their hands." },
      alt: {
        pt: "Página inicial do elo: o título «Agenda cheia. Cabeça livre.» ao lado de uma conversa que acaba numa marcação confirmada.",
        en: "The elo home page: its title beside a conversation that ends in a confirmed booking.",
      },
      source: { pt: "Página inicial do produto, no ar.", en: "Home page of the live product." },
    },
    href: ELO_PATH,
  },
  {
    slug: "global-gallery",
    kind: "product",
    title: { pt: "Galeria global", en: "Global Gallery" },
    meta: {
      pt: "Interface e design system · Componente de galeria para sites de automóveis",
      en: "UI and design system · Gallery component for automotive websites",
    },
    facts: {
      year: "2025",
      sector: { pt: "Indústria automóvel", en: "Automotive" },
      role: { pt: "Design de interfaces, Design system", en: "UI design, Design system" },
    },
    featured: {
      cover: "gallery",
      wideHeight: 1268,
      detail: { pt: "Um componente desenhado para 79 países.", en: "One component, designed for 79 countries." },
      alt: {
        pt: "Galeria de imagens de um carro, em três colunas que acabam na mesma linha.",
        en: "Gallery of pictures of a car, in three columns that end on the same line.",
      },
      source: {
        pt: "Interface reconstruída, com imagens geradas por IA.",
        en: "Reconstructed interface, with AI-generated images.",
      },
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
      role: { pt: "Pesquisa com utilizadores, Design de serviço", en: "UX research, Service design" },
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
      role: { pt: "Pesquisa com utilizadores, Design de produto", en: "UX research, Product design" },
    },
    featured: {
      cover: "desks",
      wideHeight: 1350,
      detail: { pt: "Usada todos os dias por milhares de pessoas.", en: "Used every day by thousands of people." },
      alt: {
        pt: "Cartões de dias seguidos: um livre para reservar, um já reservado, um cheio e um indisponível.",
        en: "Cards for days in a row: one free to book, one already booked, one full and one unavailable.",
      },
      source: { pt: "Interface reconstruída.", en: "Reconstructed interface." },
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
      role: { pt: "Design de produto", en: "Product design" },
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
      role: { pt: "Marca, Design de produto", en: "Brand, Product design" },
    },
    href: KIOSK_PATH,
  },
];

export function projectsByKind(kind: ProjectKind): readonly Project[] {
  return PROJECTS.filter((project) => project.kind === kind);
}

/** The three cases that lead the home page, and the rest. */
export type FeaturedProject = Project & Required<Pick<Project, "featured">>;
export const featuredProjects: readonly FeaturedProject[] = PROJECTS.flatMap((project) =>
  project.featured ? [{ ...project, featured: project.featured }] : [],
);
export const otherProjects = PROJECTS.filter((project) => !project.featured);

export function projectBySlug(slug: string): Project {
  const project = PROJECTS.find((each) => each.slug === slug);
  if (!project) throw new Error(`No project called ${slug}`);
  return project;
}

/** Roles as one plain phrase: only the first keeps its capital. */
export function roleText(project: Project, lang: Lang): string {
  return project.facts ? project.facts.role[lang].split(", ").map(sentence).join(", ") : "";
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
