import { ArrowRight } from "@carbon/icons-react";
import { Column, Grid, Tile } from "@/components/carbon";
import { TileLink } from "@/components/carbon-links";
import { projectLink, projectsByKind, type Project } from "@/data/projects";
import type { Lang } from "@/lib/i18n";

type SectionCopy = {
  title: string;
  empty: string;
};

type ProjectGridProps = {
  lang: Lang;
  product: SectionCopy;
  graphic: SectionCopy;
  openLabel: string;
};

/** One project as a Carbon tile: clickable when it has a case study. */
function ProjectTile({ project, lang, openLabel }: { project: Project; lang: Lang; openLabel: string }) {
  const link = projectLink(project, lang);
  const body = (
    <>
      <h3 className="work-tile__title">{project.title[lang]}</h3>
      <p className="work-tile__meta">{project.meta[lang]}</p>
      {link ? (
        <span className="work-tile__action">
          {openLabel}
          <ArrowRight size={20} aria-hidden="true" />
        </span>
      ) : null}
    </>
  );

  return link ? (
    <TileLink href={link.href} hrefLang={link.hrefLang} className="work-tile">
      {body}
    </TileLink>
  ) : (
    <Tile className="work-tile">{body}</Tile>
  );
}

function WorkSection({
  lang,
  kind,
  copy,
  openLabel,
}: {
  lang: Lang;
  kind: "product" | "graphic";
  copy: SectionCopy;
  openLabel: string;
}) {
  const items = projectsByKind(kind);

  return (
    <Grid as="section" className="work-section" aria-labelledby={`work-${kind}`}>
      <Column sm={4} md={8} lg={16}>
        <h2 id={`work-${kind}`} className="work-section__title">
          {copy.title}
        </h2>
      </Column>
      {items.length > 0 ? (
        items.map((project) => (
          <Column key={project.slug} as="article" sm={4} md={4} lg={8} className="work-section__item">
            <ProjectTile project={project} lang={lang} openLabel={openLabel} />
          </Column>
        ))
      ) : (
        <Column sm={4} md={8} lg={16}>
          <p className="work-section__empty">{copy.empty}</p>
        </Column>
      )}
    </Grid>
  );
}

export default function ProjectGrid({ lang, product, graphic, openLabel }: ProjectGridProps) {
  return (
    <div className="work-index" id="trabalho">
      <WorkSection lang={lang} kind="product" copy={product} openLabel={openLabel} />
      <WorkSection lang={lang} kind="graphic" copy={graphic} openLabel={openLabel} />
    </div>
  );
}
