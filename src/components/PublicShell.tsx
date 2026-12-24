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
import { HOME_PATH, LANGS, type Lang } from "@/lib/i18n";

type PublicShellProps = {
  lang: Lang;
  header: HeaderDict;
  skipLink: string;
  theme: ThemeDict;
  /** Path to the same page in the other language, for the footer toggle. */
  langHref: string;
  /** When true, the page has no translation and the toggle goes to the other home. */
  untranslated?: boolean;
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
  overHero = false,
  children,
}: PublicShellProps) {
  return (
    <div className={overHero ? "shell shell--hero" : "shell"}>
      <Motion />
      <ThemeColor light={overHero ? "#ffff50" : "#ffffff"} />
      <SkipLink label={skipLink} />
      <SiteHeader>
        <div className="site-container site-container--full site-header__inner">
          {/* On the home page the bear is the page itself; elsewhere it is the way back */}
          {overHero ? null : (
            <Link href={HOME_PATH[lang]} className="site-header__home" aria-label={SITE.name}>
              <Image
                src={BEAR_LOGO.src}
                alt=""
                width={BEAR_LOGO.width}
                height={BEAR_LOGO.height}
                className="site-header__logo"
                priority
              />
            </Link>
          )}
          <nav className="site-header__nav" aria-label={header.sectionsLabel}>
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
            <a href={contactHref(header.contactSubject)} className="site-header__cta">
              {header.contactNav}
            </a>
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
