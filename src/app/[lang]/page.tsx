import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HeroScene from "@/components/HeroScene";
import PublicShell from "@/components/PublicShell";
import { ProductCards } from "@/components/WorkIndex";
import { getDict } from "@/content/dict";
import { hasLang, HOME_PATH, LANGS, OTHER_LANG } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

type PageParams = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLang(lang)) return {};
  const dict = getDict(lang);

  return pageMetadata({
    lang,
    path: HOME_PATH,
    title: dict.home.metaTitle,
    description: dict.home.metaDescription,
  });
}

export default async function HomePage({ params }: PageParams) {
  const { lang } = await params;
  if (!hasLang(lang)) notFound();
  const dict = getDict(lang);

  return (
    <PublicShell
      lang={lang}
      header={dict.header}
      skipLink={dict.skipLink}
      theme={dict.theme}
      langHref={HOME_PATH[OTHER_LANG[lang]]}
      current="work"
    >
      <div className="home-hero">
        <div className="site-container site-container--full home-hero__text">
          <p className="home-intro type-corpo">{dict.home.intro}</p>
        </div>
        <HeroScene labels={dict.home.scene} />
      </div>
      <section className="site-container site-container--full work-bleed" aria-labelledby="cases">
        <h1 id="cases" className="work-head type-overline">
          {dict.header.workNav}
        </h1>
        <ProductCards lang={lang} />
      </section>
    </PublicShell>
  );
}
