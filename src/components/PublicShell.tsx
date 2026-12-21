import PublicFooter from "@/components/PublicFooter";
import SiteHeader, { type NavKey } from "@/components/SiteHeader";
import type { HeaderDict, ThemeDict } from "@/content/dict/types";
import { HOME_PATH, PROJECT_PATH, STUDIO_PATH, type Lang } from "@/lib/i18n";

type PublicShellProps = {
  lang: Lang;
  header: HeaderDict;
  skipLink: string;
  theme: ThemeDict;
  /** Path to the same page in the other language, for the language switch. */
  langHref: string;
  /** When true, the page has no translation and the switch goes to the other home. */
  untranslated?: boolean;
  /** Which main navigation item this page belongs to. */
  current?: NavKey;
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
  const langAria = untranslated ? header.langAriaHome : header.langAria;

  return (
    <div className="shell">
      <SiteHeader
        header={header}
        theme={theme}
        skipLink={skipLink}
        homeHref={HOME_PATH[lang]}
        links={{
          work: `${HOME_PATH[lang]}#trabalho`,
          studio: STUDIO_PATH[lang],
          contact: PROJECT_PATH[lang],
        }}
        current={current}
        langHref={langHref}
        langAria={langAria}
      />
      <main id="conteudo-principal" className="shell-main" tabIndex={-1}>
        {children}
      </main>
      <PublicFooter
        langHref={langHref}
        langLabel={header.langLabel}
        langAria={langAria}
        langHrefLang={header.langHrefLang}
      />
    </div>
  );
}
