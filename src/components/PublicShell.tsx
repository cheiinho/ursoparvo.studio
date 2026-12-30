import PublicFooter from "@/components/PublicFooter";
import LangLink from "@/components/LangLink";
import SkipLink from "@/components/SkipLink";
import { SITE } from "@/content/site";
import type { HeaderDict, ThemeDict } from "@/content/dict/types";
import Image from "next/image";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import { BEAR_LOGO } from "@/constants/bear";
import Motion from "@/components/Motion";
import ThemeColor from "@/components/ThemeColor";
import { CONTACT_ID, HOME_PATH, OTHER_LANG, SERVICES_ID, STUDIO_ID, WORK_ID, type Lang } from "@/lib/i18n";

type PublicShellProps = {
  lang: Lang;
  header: HeaderDict;
  skipLink: string;
  theme: ThemeDict;
  /** Path to the same page in the other language, for the language link. */
  langHref: string;
  /** When true, the page has no translation and the link goes to the other home. */
  untranslated?: boolean;
  /** The header sits on the hero of the home page. */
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
  const home = HOME_PATH[lang];
  const sections = [
    [WORK_ID, header.workNav],
    [SERVICES_ID, header.servicesNav],
    [STUDIO_ID, header.aboutNav],
  ] as const;

  return (
    <div className={overHero ? "shell shell--hero" : "shell"}>
      <Motion />
      <ThemeColor light={overHero ? "#ffff50" : "#ffffff"} />
      <SkipLink label={skipLink} />
      <header className="site-header">
        <div className="site-container site-container--full site-header__inner">
          <Link href={home} className="site-header__home" aria-label={SITE.name}>
            <Image
              src={BEAR_LOGO.src}
              alt=""
              width={BEAR_LOGO.width}
              height={BEAR_LOGO.height}
              className="site-header__logo"
              priority
            />
          </Link>
          <nav className="site-header__nav" aria-label={header.sectionsLabel}>
            {sections.map(([id, label]) => (
              <Link key={id} href={`${home}#${id}`} className="site-header__link site-header__section">
                {label}
              </Link>
            ))}
            <LangLink
              href={langHref}
              hrefLang={header.langHrefLang}
              label={untranslated ? header.langAriaHome : header.langAria}
              fromTop={untranslated}
            >
              {OTHER_LANG[lang].toUpperCase()}
            </LangLink>
            <ThemeToggle labels={theme} />
            <Link href={`${home}#${CONTACT_ID}`} className="site-header__cta">
              {header.contactNav}
            </Link>
          </nav>
        </div>
      </header>
      <main id="conteudo-principal" className="shell-main">
        {children}
      </main>
      <PublicFooter lang={lang} />
    </div>
  );
}
