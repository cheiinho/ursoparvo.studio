import Link from "next/link";
import type { CSSProperties } from "react";
import { projectLink, projectsByKind } from "@/data/projects";
import type { Dict } from "@/content/dict/types";
import type { Lang } from "@/lib/i18n";

type Facts = Dict["home"]["projectFacts"];

/**
 * Product case studies as editorial cards: a cover in the product's colour,
 * then context, problem and nature, all taken from the case study itself.
 * The title is the only link; the whole card is its hit area.
 */
export function ProductCards({
  lang,
  facts,
  openLabel,
  headingLevel = "h3",
}: {
  lang: Lang;
  facts: Facts;
  openLabel: string;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  const items = projectsByKind("product");

  return (
    <ul className="product-cards">
      {items.map((project) => {
        const link = projectLink(project, lang);
        const style = { "--card-accent": project.accent ?? "var(--text)" } as CSSProperties;
        return (
          <li key={project.slug} className="product-card" style={style}>
            <div className="product-card__cover" aria-hidden="true">
              <span className="product-card__year">{project.facts?.year}</span>
              <span className="product-card__kind">{project.meta[lang].split(" · ")[0]}</span>
            </div>
            <div className="product-card__body">
              <Heading className="product-card__title type-heading">
                {link ? (
                  <Link href={link.href} hrefLang={link.hrefLang} className="product-card__link">
                    {project.title[lang]}
                  </Link>
                ) : (
                  project.title[lang]
                )}
              </Heading>
              {project.facts ? (
                <dl className="product-card__facts">
                  <div>
                    <dt className="type-meta">{facts.context}</dt>
                    <dd>{project.facts.context[lang]}</dd>
                  </div>
                  <div>
                    <dt className="type-meta">{facts.problem}</dt>
                    <dd>{project.facts.problem[lang]}</dd>
                  </div>
                  <div>
                    <dt className="type-meta">{facts.nature}</dt>
                    <dd>{project.facts.nature[lang]}</dd>
                  </div>
                </dl>
              ) : null}
              {link ? (
                <p className="product-card__action type-meta" aria-hidden="true">
                  {openLabel} →
                </p>
              ) : null}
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
