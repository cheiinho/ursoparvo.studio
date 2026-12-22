import Link from "next/link";
import Tags from "@/components/case/Tags";
import WorkPicture from "@/components/WorkPicture";
import { projectLink, projectsByKind } from "@/data/projects";
import type { Lang } from "@/lib/i18n";

/**
 * The product cases. On a wide screen the first one takes the whole width and
 * the others share the row below; on a phone they stack.
 */
export default function WorkIndex({ lang }: { lang: Lang }) {
  return (
    <ul className="work-list">
      {projectsByKind("product").map((project) => {
        const link = projectLink(project, lang);
        return (
          <li key={project.slug} className="work-item">
            {/* The name comes first for a screen reader; the picture is drawn above it. */}
            <div className="work-item__text">
              <h2 className="work-item__title">
                {link ? (
                  <Link href={link.href} hrefLang={link.hrefLang} className="work-item__link">
                    {project.title[lang]}
                  </Link>
                ) : (
                  project.title[lang]
                )}
              </h2>
              <p className="work-item__line">{project.line[lang]}</p>
              {project.facts ? (
                <div className="work-item__facts">
                  <Tags items={project.facts.role[lang].split(", ")} />
                  <p className="work-item__context">
                    <span>{project.facts.sector[lang]}</span>
                    <span>{project.facts.year}</span>
                  </p>
                </div>
              ) : null}
            </div>
            <div className="work-item__picture">
              <WorkPicture slug={project.slug} lang={lang} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
