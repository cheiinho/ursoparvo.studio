import { MotionA, press } from "@/components/ui-motion";
import { getDict } from "@/content/dict";
import { SITE } from "@/content/site";
import { PRIVACY_PATH, SITE_PATH, type Lang } from "@/lib/i18n";
import Link from "next/link";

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
            <Link href={SITE_PATH[lang]} className="site-footer__item">
              {footer.site}
            </Link>
            <Link href={PRIVACY_PATH[lang]} className="site-footer__item">
              {footer.privacy}
            </Link>
          </nav>
          <MotionA
            href={`mailto:${SITE.email}`}
            className="site-footer__item"
            {...press}
          >
            {SITE.email}
          </MotionA>
        </div>
      </div>
    </footer>
  );
}
