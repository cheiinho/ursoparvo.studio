import Link from "next/link";
import { ViewTransition } from "react";
import type { Dict } from "@/content/dict/types";
import { otherProjects, projectLink, roleText } from "@/data/projects";
import type { Lang } from "@/lib/i18n";
import { caseTitle } from "@/lib/motion";

/**
 * The cases that are not featured, as one table: case, role and year.
 * Explicit roles keep the table semantics when small screens restack the cells.
 */
export default function OtherCases({ lang, labels }: { lang: Lang; labels: Dict["home"]["others"] }) {
  return (
    <table className="work-table" role="table">
      <caption className="sr-only">{labels.caption}</caption>
      <thead role="rowgroup">
        <tr role="row">
          <th role="columnheader" scope="col">{labels.case}</th>
          <th role="columnheader" scope="col">{labels.role}</th>
          <th role="columnheader" scope="col">{labels.year}</th>
        </tr>
      </thead>
      <tbody role="rowgroup">
        {otherProjects.map((project) => {
          const link = projectLink(project, lang);
          const title = (
            <ViewTransition name={caseTitle(project.slug)} share="case-title" default="none">
              <span className="case-name">{project.title[lang]}</span>
            </ViewTransition>
          );
          return (
            <tr key={project.slug} role="row" className="work-table__row">
              <th role="rowheader" scope="row" className="work-table__case">
                {link ? (
                  <Link {...link} className="work-table__link">
                    {title}
                  </Link>
                ) : (
                  title
                )}
              </th>
              <td role="cell">{roleText(project, lang)}</td>
              <td role="cell" className="work-table__year">{project.facts?.year}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
