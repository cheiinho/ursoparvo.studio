import Link from "next/link";
import { getDict } from "@/content/dict";
import { nextProduct, projectLink } from "@/data/projects";
import { PRODUCT_PATH, PROJECT_PATH, type Lang } from "@/lib/i18n";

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
    <nav className="site-container site-container--wide" aria-label={dict.nextCase}>
      <div className="case-next">
        {next && link ? (
          <Link href={link.href} hrefLang={link.hrefLang} className="case-next__link">
            <span className="type-meta text-secondary">{dict.nextCase}</span>
            <span className="case-next__title type-heading">
              {next.title[lang]}
              <span className="case-next__arrow" aria-hidden="true">
                →
              </span>
            </span>
            <span className="type-nota text-secondary">{next.meta[lang]}</span>
          </Link>
        ) : null}
        <div className="case-next__actions">
          <Link href={PROJECT_PATH[lang]} className="home-cta">
            {dict.ctaLabel}
          </Link>
          <Link href={PRODUCT_PATH[lang]} className="home-close__studio type-corpo">
            {dict.allWork}
          </Link>
        </div>
      </div>
    </nav>
  );
}
