import { MotionA, press } from "@/components/ui-motion";
import { SITE } from "@/content/site";

export default function PublicFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer type-nota">
      <div className="site-container site-container--full site-footer__inner">
        <p className="site-footer__item">
          <span className="site-footer__brand">© {year} {SITE.name}</span>
        </p>
        <div className="site-footer__links">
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
