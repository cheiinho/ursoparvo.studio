import PublicFooter from "@/components/PublicFooter";
import SiteHeader from "@/components/SiteHeader";
import SkipLink from "@/components/SkipLink";
import { SITE } from "@/content/site";
import type { HeaderDict, ThemeDict } from "@/content/dict/types";
import Link from "next/link";
import MobileMenu from "@/components/MobileMenu";
import { HOME_PATH, PROJECT_PATH, STUDIO_PATH, type Lang } from "@/lib/i18n";

type PublicShellProps = {
  lang: Lang;
  header: HeaderDict;
  skipLink: string;
  theme: ThemeDict;
  /** Path to the same page in the other language, for the footer toggle. */
  langHref: string;
  /** When true, the page has no translation and the toggle goes to the other home. */
  untranslated?: boolean;
  /** The page the visitor is on, marked as current in the navigation. */
  current?: "work" | "studio" | "contact";
  children: React.ReactNode;
};

export default function PublicShell({
  lang,
  header,
  skipLink,
  theme,
  langHref,
  untranslated = false,
  current,
  children,
}: PublicShellProps) {
  const links = [
    { key: "work", href: HOME_PATH[lang], label: header.workNav },
    { key: "studio", href: STUDIO_PATH[lang], label: header.studioLabel },
    { key: "contact", href: PROJECT_PATH[lang], label: header.contactNav },
  ].map(({ key, ...link }) => ({
    ...link,
    current: current === key ? ("page" as const) : undefined,
  }));
  return (
    <div className="shell">
      <SkipLink label={skipLink} />
      <SiteHeader>
        <div className="site-container site-container--full site-header__inner">
          <Link href={HOME_PATH[lang]} className="site-header__home">
            <span className="site-wordmark">
              <span className="site-wordmark__name">{SITE.wordmark[0]}</span>{" "}
              <span>{SITE.wordmark[1]}</span>
            </span>
          </Link>
          <nav className="site-header__nav" aria-label={header.sectionsLabel}>
            <div className="site-header__sections">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="site-header__section"
                  aria-current={link.current}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <MobileMenu
              openLabel={header.menuOpen}
              closeLabel={header.menuClose}
              tagline={header.menuTagline}
              label={header.sectionsLabel}
              links={links}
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
        theme={theme}
      />
    </div>
  );
}
