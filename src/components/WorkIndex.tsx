import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Car, ChartLine, Layers, type LucideIcon } from "lucide-react";
import type { CSSProperties } from "react";
import { projectLink, projectsByKind } from "@/data/projects";
import type { Lang } from "@/lib/i18n";

const COVER_ICON: Record<string, LucideIcon> = {
  carpool: Car,
  "intraday-reforecasting": ChartLine,
};

/**
 * Product case studies as image cards: the product's colour with a picture of
 * its reconstructed mockup, then the kind, year, title and one line.
 * The title is the only link; the whole card is its hit area.
 */
export function ProductCards({
  lang,
  headingLevel = "h3",
}: {
  lang: Lang;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  const items = projectsByKind("product");

  return (
    <ul className="product-cards">
      {items.map((project) => {
        const link = projectLink(project, lang);
        const style = { "--card-accent": project.accent ?? "var(--text)" } as CSSProperties;
        const [kind, line] = project.meta[lang].split(" · ");
        const Icon = COVER_ICON[project.slug] ?? Layers;
        const cover = project.slug in COVER_ICON ? project.slug : null;
        return (
          <li key={project.slug} className="product-card" style={style}>
            <div className="product-card__cover" aria-hidden="true">
              {project.texture ? (
                <Image
                  src={project.texture}
                  alt=""
                  fill
                  sizes="(min-width: 900px) 520px, 100vw"
                  className="product-card__texture"
                />
              ) : null}
              {cover ? (
                <Image
                  src={`/images/work/${cover}-${lang}.webp`}
                  alt=""
                  width={1200}
                  height={960}
                  sizes="(min-width: 900px) 480px, 100vw"
                  className="product-card__image"
                />
              ) : null}
            </div>
            <div className="product-card__body">
              <p className="product-card__meta type-meta">
                <Icon size={16} strokeWidth={2} aria-hidden="true" />
                <span>{kind}</span>
                <span className="product-card__year">{project.facts?.year}</span>
                {link ? <ArrowUpRight className="product-card__arrow" size={22} aria-hidden="true" /> : null}
              </p>
              <Heading className="product-card__title type-heading">
                {link ? (
                  <Link href={link.href} hrefLang={link.hrefLang} className="product-card__link">
                    {project.title[lang]}
                  </Link>
                ) : (
                  project.title[lang]
                )}
              </Heading>
              <p className="product-card__line">{line}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/** Published graphic work. Until there is some, the section says so plainly. */
export function GraphicList({ lang, empty }: { lang: Lang; empty: string }) {
  const items = projectsByKind("graphic");
  if (items.length === 0) {
    return <p className="work-section__empty type-nota text-secondary">{empty}</p>;
  }
  return (
    <ul className="graphic-list">
      {items.map((project) => {
        const link = projectLink(project, lang);
        return (
          <li key={project.slug}>
            {link ? (
              <Link href={link.href} hrefLang={link.hrefLang} className="text-link">
                {project.title[lang]}
              </Link>
            ) : (
              project.title[lang]
            )}
            <span className="type-nota text-secondary"> · {project.meta[lang]}</span>
          </li>
        );
      })}
    </ul>
  );
}
