import PublicFooter from "@/components/PublicFooter";
import SiteHeader from "@/components/SiteHeader";
import SkipLink from "@/components/SkipLink";
import { contactHref, SITE } from "@/content/site";
import type { HeaderDict, ThemeDict } from "@/content/dict/types";
import Image from "next/image";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import { BEAR_LOGO } from "@/constants/bear";
import Motion from "@/components/Motion";
import ThemeColor from "@/components/ThemeColor";
import MobileMenu from "@/components/MobileMenu";
import { HOME_PATH, LANGS, STUDIO_PATH, type Lang } from "@/lib/i18n";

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
  current?: "work";
  /** The header sits on the yellow hero of the home page, in both themes. */
  overHero?: boolean;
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
  overHero = false,
  children,
}: PublicShellProps) {
  const links = [
    { key: "work", href: HOME_PATH[lang], label: header.workNav },
    { key: "studio", href: STUDIO_PATH[lang], label: header.studioLabel },
  ].map(({ key, ...link }) => ({
    ...link,
    current: current === key ? ("page" as const) : undefined,
  }));
  const contact = { href: contactHref(header.contactSubject), label: header.contactNav };
  return (
    <div className={overHero ? "shell shell--hero" : "shell"}>
      <Motion />
      <ThemeColor light={overHero ? "#ffff50" : "#ffffff"} />
      <SkipLink label={skipLink} />
      <SiteHeader>
        <div className="site-container site-container--full site-header__inner">
          <Link href={HOME_PATH[lang]} className="site-header__home">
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
              <a href={contact.href} className="site-header__section">
                {contact.label}
              </a>
            </div>
            <div className="site-header__langs">
              {LANGS.map((code) =>
                code === lang ? (
                  <span key={code} className="site-header__lang" aria-current="true">
                    {code.toUpperCase()}
                  </span>
                ) : (
                  <Link
                    key={code}
                    href={langHref}
                    className="site-header__lang"
                    aria-label={untranslated ? header.langAriaHome : header.langAria}
                    lang={header.langHrefLang}
                    hrefLang={header.langHrefLang}
                  >
                    {code.toUpperCase()}
                  </Link>
                ),
              )}
            </div>
            <ThemeToggle labels={theme} />
            <MobileMenu
              openLabel={header.menuOpen}
              closeLabel={header.menuClose}
              label={header.sectionsLabel}
              links={links}
              action={contact}
            />
          </nav>
        </div>
      </SiteHeader>
      <main id="conteudo-principal" className="shell-main">
        {children}
      </main>
      <PublicFooter lang={lang} />
    </div>
  );
}
