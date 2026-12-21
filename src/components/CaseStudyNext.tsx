import { ArrowRight } from "@carbon/icons-react";
import { Column, Grid } from "@/components/carbon";
import { ButtonLink, TileLink } from "@/components/carbon-links";
import { getDict } from "@/content/dict";
import { nextProduct, projectLink } from "@/data/projects";
import { HOME_PATH, PROJECT_PATH, type Lang } from "@/lib/i18n";

type CaseStudyNextProps = {
  lang: Lang;
  /** Slug of the case study this closes. */
  current: string;
};

/** Way out of a case study: the next one, a contact link and the index. */
export default function CaseStudyNext({ lang, current }: CaseStudyNextProps) {
  const dict = getDict(lang).home;
  const next = nextProduct(current);
  const link = next ? projectLink(next, lang) : undefined;

  return (
    <Grid as="nav" className="case-next" aria-label={dict.nextCase}>
      {next && link ? (
        <Column sm={4} md={{ span: 6, offset: 1 }} lg={{ span: 8, offset: 4 }}>
          <TileLink href={link.href} hrefLang={link.hrefLang} className="work-tile case-next__tile">
            <span className="work-tile__eyebrow">{dict.nextCase}</span>
            <span className="work-tile__title">{next.title[lang]}</span>
            <span className="work-tile__meta">{next.meta[lang]}</span>
            <span className="work-tile__action">
              <ArrowRight size={20} aria-hidden="true" />
            </span>
          </TileLink>
        </Column>
      ) : null}
      <Column sm={4} md={8} lg={16} className="cta-band">
        <ButtonLink href={PROJECT_PATH[lang]}>{dict.ctaLabel}</ButtonLink>
        <ButtonLink href={HOME_PATH[lang]} kind="ghost">
          {dict.allWork}
        </ButtonLink>
      </Column>
    </Grid>
  );
}
