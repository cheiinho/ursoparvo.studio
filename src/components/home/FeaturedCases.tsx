import { ViewTransition } from "react";
import Headline from "@/components/Headline";
import ProjectPicture from "@/components/ProjectPicture";
import { featuredProjects, projectLink, roleText } from "@/data/projects";
import type { Lang } from "@/lib/i18n";
import { caseTitle } from "@/lib/motion";

/** The cases that lead the page. Each is one block with one link, its headline. */
export default function FeaturedCases({ lang }: { lang: Lang }) {
  return (
    <div className="featured">
      {featuredProjects.map((project) => (
          <article key={project.slug} className="featured__case">
            <Headline
              subject={
                <ViewTransition name={caseTitle(project.slug)} share="case-title" default="none">
                  <span className="case-name">{project.title[lang]}.</span>
                </ViewTransition>
              }
              detail={project.featured.detail[lang]}
              link={projectLink(project, lang)}
            />
            <p className="featured__facts type-corpo">
              {roleText(project, lang)}
              <br />
              {project.facts?.year}
            </p>
            <ProjectPicture project={project} lang={lang} />
          </article>
      ))}
    </div>
  );
}
