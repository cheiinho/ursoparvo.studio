import { getDict } from "@/content/dict";
import { SITE } from "@/content/site";
import { ABOUT_PATH, PRIVACY_PATH, SITE_PATH, type Lang } from "@/lib/i18n";
import Link from "next/link";
import Icon from "@/components/case/Icon";

export default function PublicFooter({ lang }: { lang: Lang }) {
  const { footer } = getDict(lang);
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer type-nota">
      <div className="site-container site-container--full site-footer__inner">
        <p className="site-footer__item">
          <span className="site-footer__brand">© {year} {SITE.name}</span>
        </p>
        <div className="site-footer__links">
          <nav aria-label={footer.label} className="site-footer__nav">
            <Link href={ABOUT_PATH[lang]} className="site-footer__item">
              {footer.about}
            </Link>
            <Link href={SITE_PATH[lang]} className="site-footer__item">
              {footer.site}
            </Link>
            <Link href={PRIVACY_PATH[lang]} className="site-footer__item">
              {footer.privacy}
            </Link>
          </nav>
          <a
            href={`mailto:${SITE.email}`}
            className="site-footer__item"
          >
            <Icon name="mail" inline />
            {SITE.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
