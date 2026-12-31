import Link from "next/link";
import { ViewTransition } from "react";
import { projectLink, projectsByKind, ROLES } from "@/data/projects";
import type { Lang } from "@/lib/i18n";
import { caseTitle } from "@/lib/motion";
import Icon from "@/components/case/Icon";

const COLUMNS: Record<Lang, { case: string; what: string; role: string; year: string }> = {
  pt: { case: "Caso", what: "O que é", role: "Papel", year: "Ano" },
  en: { case: "Case", what: "What it is", role: "Role", year: "Year" },
};

/**
 * Product case studies as one table: case, what it is, role and year.
 * No sector: the client cases are anonymous.
 * Explicit roles keep the table semantics when small screens restack the cells.
 */
export function ProductCards({ lang }: { lang: Lang }) {
  const items = projectsByKind("product");
  const col = COLUMNS[lang];

  return (
    <table className="work-table" role="table">
      <thead role="rowgroup">
        <tr role="row" className="work-table__head">
          <th role="columnheader" scope="col">{col.case}</th>
          <th role="columnheader" scope="col">{col.what}</th>
          <th role="columnheader" scope="col">{col.role}</th>
          <th role="columnheader" scope="col">{col.year}</th>
        </tr>
      </thead>
      <tbody role="rowgroup">
        {items.map((project) => {
          const link = projectLink(project, lang);
          return (
            <tr key={project.slug} role="row" className="work-table__row">
              <th role="rowheader" scope="row" className="work-table__case">
                {link ? (
                  <Link href={link.href} hrefLang={link.hrefLang} className="work-table__link">
                    <ViewTransition name={caseTitle(project.slug)} share="case-title" default="none">
                      <span className="case-name">{project.title[lang]}</span>
                    </ViewTransition>
                    <Icon name="arrow" inline />
                  </Link>
                ) : (
                  project.title[lang]
                )}
              </th>
              <td role="cell" className="work-table__what">{project.meta[lang].split(" · ")[1]}</td>
              <td role="cell" className="work-table__role">
                <ul className="tags">
                  {project.facts?.roles.map((role) => (
                    <li key={role} className="tags__item" data-role={role}>
                      {ROLES[role][lang]}
                    </li>
                  ))}
                </ul>
              </td>
              <td role="cell" className="work-table__year">{project.facts?.year}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
