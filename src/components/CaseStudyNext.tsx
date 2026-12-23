import Link from "next/link";
import { getDict } from "@/content/dict";
import { contactHref } from "@/content/site";
import { nextProduct, projectLink } from "@/data/projects";
import { HOME_PATH, type Lang } from "@/lib/i18n";
import Icon from "@/components/case/Icon";

type CaseStudyNextProps = {
  lang: Lang;
  /** Slug of the case study this closes. */
  current: string;
};

/** Way out of a case study: the next one, a contact link and the index. */
export default function CaseStudyNext({ lang, current }: CaseStudyNextProps) {
  const { home: dict, header } = getDict(lang);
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
              <Icon name="arrow" inline />
            </span>
            <span className="type-nota text-secondary">{next.meta[lang]}</span>
          </Link>
        ) : null}
        <div className="case-next__actions">
          <a href={contactHref(header.contactSubject)} className="home-cta">
            <Icon name="mail" inline />
            {header.contactNav}
          </a>
          <Link href={HOME_PATH[lang]} className="home-close__studio type-corpo">
            <Icon name="lines" inline />
            {dict.allWork}
          </Link>
        </div>
      </div>
    </nav>
  );
}
