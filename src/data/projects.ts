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
      pt: "UI e design system · Um único componente para todos os mercados",
      en: "UI and design system · A single component for every market",
    },
    facts: {
      year: "2025",
      sector: { pt: "Indústria automóvel", en: "Automotive" },
      role: { pt: "UI design, design system", en: "UI design, design system" },
      context: {
        pt: "Os sites de um fabricante automóvel, em mercados de todo o mundo.",
        en: "A car manufacturer’s websites, in markets around the world.",
      },
      problem: {
        pt: "O mesmo carro aparecia com outra cara em cada país. Faltava uma galeria que servisse todos.",
        en: "The same car wore a different face in every country. What was missing was a gallery that worked for all of them.",
      },
      nature: {
        pt: "UI design e design system: um componente em Figma, com layouts prontos de 3 a 8 tiles.",
        en: "UI design and design system: a Figma component with ready-made layouts for 3 to 8 tiles.",
      },
    },
    href: GALLERY_PATH,
  },
  {
    slug: "carpool",
    kind: "product",
    title: { pt: "Carpool", en: "Carpool" },
    meta: {
      pt: "UX research · Quando o que falta são os carros",
      en: "UX research · When what’s missing is the cars",
    },
    facts: {
      year: "2024",
      sector: { pt: "Indústria automóvel", en: "Automotive" },
      role: { pt: "UX research, Design de serviço", en: "UX research, Service design" },
      context: {
        pt: "O serviço onde os colaboradores reservavam carros da empresa, para lazer e trabalho.",
        en: "The service employees used to book company cars, for leisure and for work.",
      },
      problem: {
        pt: "Um fim-de-semana com carro podia levar meses a conseguir. O maior entrave não estava no ecrã, estava na frota.",
        en: "A weekend with a car could take months to get. The biggest obstacle was the fleet, not the screen.",
      },
      nature: {
        pt: "UX research e design de serviço: 5 entrevistas, observação da equipa da frota e avaliação heurística.",
        en: "UX research and service design: 5 interviews, time with the fleet team and an expert review.",
      },
    },
    href: CARPOOL_PATH,
  },
  {
    slug: "intraday-reforecasting",
    kind: "product",
    title: { pt: "Intraday Reforecasting", en: "Intraday Reforecasting" },
    meta: {
      pt: "Product design · A previsão mudou. Quem avisa o planeador?",
      en: "Product design · The forecast changed. Who tells the planner?",
    },
    facts: {
      year: "2023",
      sector: { pt: "Software de contact centre", en: "Contact centre software" },
      role: { pt: "Product design", en: "Product design" },
      context: {
        pt: "Workforce management para contact centres.",
        en: "Workforce management for contact centres.",
      },
      problem: {
        pt: "A previsão do dia podia mudar sozinha. O planeador precisava de saber onde, quando e quanto.",
        en: "The day’s forecast could change by itself. Planners needed to know where, when and by how much.",
      },
      nature: {
        pt: "Product design: do primeiro desvio à hora que precisa de gente, num protótipo de alta fidelidade.",
        en: "Product design: from the first gap to the hour that needs people, in a high-fidelity prototype.",
      },
    },
    href: INTRADAY_PATH,
  },
  {
    slug: "buyon",
    kind: "product",
    title: { pt: "Buyon", en: "Buyon" },
    meta: {
      pt: "Product design · Escolher, pagar, seguir caminho",
      en: "Product design · Pick, tap, go",
    },
    facts: {
      year: "2020",
      sector: { pt: "Vending e restauração", en: "Vending and restaurants" },
      role: { pt: "Product design", en: "Product design" },
      context: {
        pt: "O ecrã de compra de máquinas de vending, agora pronto também para restaurantes.",
        en: "The buying screen on vending machines, now ready for restaurants too.",
      },
      problem: {
        pt: "Cada produto pedia novas moedas, num ecrã que nem toda a gente conseguia usar.",
        en: "Every product meant more coins, on a screen not everyone could use.",
      },
      nature: {
        pt: "Product design: ecrã de compra, back-office, publicidade, acessibilidade e um simulador para experimentar.",
        en: "Product design: buying screen, back office, ads, accessibility and a simulator to try.",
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
