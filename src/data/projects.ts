import { BUYON_PATH, CARPOOL_PATH, GALLERY_PATH, INTRADAY_PATH, type Lang } from "@/lib/i18n";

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
    context: { pt: string; en: string };
    problem: { pt: string; en: string };
    nature: { pt: string; en: string };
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
      pt: "UI e design system · Um componente no lugar de uma galeria por mercado",
      en: "UI and design system · One component in place of a gallery per market",
    },
    facts: {
      year: "2025",
      sector: { pt: "Indústria automóvel", en: "Automotive" },
      role: { pt: "UI design, design system", en: "UI design, design system" },
      context: {
        pt: "Sites públicos de um fabricante automóvel, em mercados de todo o mundo.",
        en: "A car manufacturer's public websites, in markets around the world.",
      },
      problem: {
        pt: "Cada mercado usava uma galeria diferente para mostrar fotografia e vídeo.",
        en: "Each market used a different gallery to show photography and video.",
      },
      nature: {
        pt: "UI design e design system: tile, composições e comportamento de um componente em Figma.",
        en: "UI design and design system: the tile, compositions and behaviour of a Figma component.",
      },
    },
    href: GALLERY_PATH,
  },
  {
    slug: "carpool",
    kind: "product",
    title: { pt: "Carpool", en: "Carpool" },
    meta: {
      pt: "UX research · Um problema de reservas que era um problema de capacidade do serviço",
      en: "UX research · A booking problem that turned out to be a service-capacity problem",
    },
    facts: {
      year: "2024",
      sector: { pt: "Indústria automóvel", en: "Automotive" },
      role: { pt: "UX research, Design de serviço", en: "UX research, Service design" },
      context: {
        pt: "Serviço interno de reserva de carros da empresa, para lazer e trabalho.",
        en: "An internal company-car booking service, for leisure and for work.",
      },
      problem: {
        pt: "Encontrar um carro utilizável era difícil. A causa principal era a disponibilidade e a preparação da frota, não só a interface.",
        en: "Finding a usable car was hard. The main cause was fleet availability and preparation, not only the interface.",
      },
      nature: {
        pt: "UX research e design de serviço: inquérito contextual, 5 entrevistas, avaliação heurística, personas.",
        en: "UX research and service design: contextual inquiry, 5 interviews, expert review, personas.",
      },
    },
    href: CARPOOL_PATH,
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
      context: {
        pt: "Gestão de força de trabalho para contact centres.",
        en: "Workforce management for contact centres.",
      },
      problem: {
        pt: "A previsão do dia podia ser substituída sem o planeador pedir. Tinha de ser permitida, visível e verificável.",
        en: "The day's forecast could be replaced without the planner asking. It had to be allowed, visible and inspectable.",
      },
      nature: {
        pt: "Product design: fluxo, estados do sistema e protótipo de alta fidelidade.",
        en: "Product design: flow, system states and a high-fidelity prototype.",
      },
    },
    href: INTRADAY_PATH,
  },
  {
    slug: "buyon",
    kind: "product",
    title: { pt: "Buyon", en: "Buyon" },
    meta: {
      pt: "Product design · Um ecrã para comprar em máquinas de vending e quiosques de restaurante",
      en: "Product design · One screen for buying at vending machines and restaurant kiosks",
    },
    facts: {
      year: "2020",
      sector: { pt: "Vending e restauração", en: "Vending and restaurants" },
      role: { pt: "Product design", en: "Product design" },
      context: {
        pt: "Ecrã táctil para vending, levado agora a quiosques de restaurante, na vertical e na horizontal.",
        en: "A touch screen for vending, now taken to restaurant kiosks, in portrait and landscape.",
      },
      problem: {
        pt: "Cada produto era uma compra com moedas, num ecrã que nem todos conseguiam usar.",
        en: "Every product was a separate coin purchase, on a screen not everyone could use.",
      },
      nature: {
        pt: "Product design: wireframes, acessibilidade, gestão de publicidade e um simulador que funciona.",
        en: "Product design: wireframes, accessibility, advert management and a working simulator.",
      },
    },
    href: BUYON_PATH,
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
