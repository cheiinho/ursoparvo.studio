import Link from "next/link";
import ByLanguage from "@/components/ByLanguage";
import PublicShell from "@/components/PublicShell";
import { getDict } from "@/content/dict";
import { HOME_PATH, OTHER_LANG, type Lang } from "@/lib/i18n";
import Icon from "@/components/case/Icon";

function Missing({ lang }: { lang: Lang }) {
  const dict = getDict(lang);
  return (
    <PublicShell
      lang={lang}
      header={dict.header}
      skipLink={dict.skipLink}
      theme={dict.theme}
      langHref={HOME_PATH[OTHER_LANG[lang]]}
      untranslated
    >
      <div className="site-container hero-block">
        <h1 className="type-display">{dict.notFound.heading}</h1>
        <Link href={HOME_PATH[lang]} className="text-link type-corpo">
          <Icon name="back" inline /> {dict.notFound.action}
        </Link>
      </div>
    </PublicShell>
  );
}

export default function NotFound() {
  return <ByLanguage pt={<Missing lang="pt" />} en={<Missing lang="en" />} />;
}
