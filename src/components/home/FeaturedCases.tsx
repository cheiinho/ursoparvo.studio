import { ViewTransition } from "react";
import Headline from "@/components/Headline";
import { featuredProjects, projectLink, roleText } from "@/data/projects";
import type { Lang } from "@/lib/i18n";
import { caseTitle } from "@/lib/motion";

/** Same query as home.css */
const TALL = "(max-width: 719px)";

/** The cases that lead the page. Each is one block with one link, its headline. */
export default function FeaturedCases({ lang }: { lang: Lang }) {
  return (
    <div className="featured">
      {featuredProjects.map((project) => {
        const { cover, wideHeight, detail, alt, source } = project.featured;
        const file = (shape: "wide" | "tall") => `/images/home/${cover}-${shape}-${lang}.webp`;
        return (
          <article key={project.slug} className="featured__case">
            <Headline
              subject={
                <ViewTransition name={caseTitle(project.slug)} share="case-title" default="none">
                  <span className="case-name">{project.title[lang]}.</span>
                </ViewTransition>
              }
              detail={detail[lang]}
              link={projectLink(project, lang)}
            />
            <p className="featured__facts type-corpo">
              {roleText(project, lang)}
              <br />
              {project.facts?.year}
            </p>
            <figure>
              <picture>
                <source media={TALL} srcSet={file("tall")} width={1080} height={1350} />
                { }
                <img
                  src={file("wide")}
                  width={2400}
                  height={wideHeight}
                  alt={alt[lang]}
                  loading="lazy"
                  fetchPriority="low"
                  decoding="async"
                />
              </picture>
              <figcaption className="type-nota text-secondary">{source[lang]}</figcaption>
            </figure>
          </article>
        );
      })}
    </div>
  );
}
