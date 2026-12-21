import Link from "next/link";
import { projectLink, projectsByKind } from "@/data/projects";
import type { Lang } from "@/lib/i18n";

/** Product case studies as a typographic index: title, discipline and year, one line. */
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
    <ul className="work-list">
      {items.map((project) => {
        const link = projectLink(project, lang);
        const [kind, line] = project.meta[lang].split(" · ");
        return (
          <li key={project.slug} className="work-item">
            <Heading className="work-item__title">
              {link ? (
                <Link href={link.href} hrefLang={link.hrefLang} className="work-item__link">
                  {project.title[lang]}
                </Link>
              ) : (
                project.title[lang]
              )}
            </Heading>
            <p className="work-item__line">{line}</p>
            <p className="work-item__meta type-meta">
              {kind} · {project.facts?.year}
            </p>
          </li>
        );
      })}
    </ul>
  );
}
