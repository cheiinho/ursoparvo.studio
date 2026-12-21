import Image from "next/image";
import PublicFooter from "@/components/PublicFooter";
import SiteHeader from "@/components/SiteHeader";
import SkipLink from "@/components/SkipLink";
import ThemeToggle from "@/components/ThemeToggle";
import { MotionLink, press } from "@/components/ui-motion";
import { BEAR_LOGO } from "@/constants/bear";
import { SITE } from "@/content/site";
import type { HeaderDict, ThemeDict } from "@/content/dict/types";
import Link from "next/link";
import MobileMenu from "@/components/MobileMenu";
import { GRAPHIC_PATH, HOME_PATH, PRODUCT_PATH, STUDIO_PATH, type Lang } from "@/lib/i18n";

type PublicShellProps = {
  lang: Lang;
  header: HeaderDict;
  skipLink: string;
  theme: ThemeDict;
  /** Path to the same page in the other language, for the footer toggle. */
  langHref: string;
  /** When true, the page has no translation and the toggle goes to the other home. */
  untranslated?: boolean;
  /** When true, the + control becomes a close cross back to home. */
  studioOpen?: boolean;
  /** The section the page belongs to, marked as current in the header. */
  section?: "product" | "graphic";
  /** True on the section's own index page, false inside it (a case study). */
  sectionIndex?: boolean;
  children: React.ReactNode;
};

export default function PublicShell({
  lang,
  header,
  skipLink,
  theme,
  langHref,
  untranslated = false,
  studioOpen = false,
  section,
  sectionIndex = false,
  children,
}: PublicShellProps) {
  return (
    <div className="shell">
      <SkipLink label={skipLink} />
      <SiteHeader>
        <div className="site-container site-container--full site-header__inner">
          <MotionLink
            href={HOME_PATH[lang]}
            className="site-header__home"
            {...press}
          >
            <Image
              src={BEAR_LOGO.src}
              alt=""
              width={BEAR_LOGO.width}
              height={BEAR_LOGO.height}
              className="site-header__logo"
              priority
            />
            {/* The visible name is the link's name (WCAG 2.5.3); the bear is decorative. */}
            <span className="site-wordmark">
              <span className="site-wordmark__name">{SITE.wordmark[0]}</span>{" "}
              <span>{SITE.wordmark[1]}</span>
            </span>
          </MotionLink>
          <nav className="site-header__sections" aria-label={header.sectionsLabel}>
            <Link
              href={PRODUCT_PATH[lang]}
              className="site-header__section"
              aria-current={section === "product" ? (sectionIndex ? "page" : "true") : undefined}
            >
              {header.productNav}
            </Link>
            <Link
              href={GRAPHIC_PATH[lang]}
              className="site-header__section"
              aria-current={section === "graphic" ? (sectionIndex ? "page" : "true") : undefined}
            >
              {header.graphicNav}
            </Link>
          </nav>
          <nav className="site-header__nav" aria-label={header.studioLabel}>
            <ThemeToggle labels={theme} />
            <MotionLink
              href={studioOpen ? HOME_PATH[lang] : STUDIO_PATH[lang]}
              className="theme-link site-header__studio"
              aria-label={studioOpen ? header.homeAria : header.studioLabel}
              aria-expanded={studioOpen}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            >
              <span
                className={studioOpen ? "nav-plus nav-plus--close" : "nav-plus"}
                aria-hidden="true"
              />
            </MotionLink>
            <MobileMenu
              openLabel={header.menuOpen}
              closeLabel={header.menuClose}
              tagline={header.menuTagline}
              label={header.sectionsLabel}
              links={[
                {
                  href: PRODUCT_PATH[lang],
                  label: header.productNav,
                  current: section === "product" ? (sectionIndex ? "page" : "true") : undefined,
                },
                {
                  href: GRAPHIC_PATH[lang],
                  label: header.graphicNav,
                  current: section === "graphic" ? (sectionIndex ? "page" : "true") : undefined,
                },
                {
                  href: STUDIO_PATH[lang],
                  label: header.studioLabel,
                  current: studioOpen && !section ? "page" : undefined,
                },
              ]}
            />
          </nav>
        </div>
      </SiteHeader>
      <main id="conteudo-principal" className="shell-main">
        {children}
      </main>
      <PublicFooter
        langHref={langHref}
        langLabel={header.langLabel}
        langAria={untranslated ? header.langAriaHome : header.langAria}
        langHrefLang={header.langHrefLang}
      />
    </div>
  );
}
