import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Fragment, type CSSProperties } from "react";
import Icon from "@/components/case/Icon";
import HeroScene from "@/components/HeroScene";
import PublicShell from "@/components/PublicShell";
import { ProductCards } from "@/components/WorkIndex";
import { getDict } from "@/content/dict";
import { contactHref } from "@/content/site";
import { hasLang, HOME_PATH, LANGS, OTHER_LANG, STUDIO_ID } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

type PageParams = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

/** The browser bar continues the yellow of the hero. */
export const viewport: Viewport = { themeColor: "#ffff50" };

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
      overHero
    >
      <HeroScene alt={dict.home.sceneAlt} nightAlt={dict.home.sceneNightAlt} />
      <h1 className="site-container site-container--full home-statement type-h2">
        {dict.home.statement.split(" ").map((word, index) => (
          <Fragment key={index}>
            {index ? " " : null}
            <span className="home-statement__word" style={{ "--word": index } as CSSProperties}>
              {word}
            </span>
          </Fragment>
        ))}
      </h1>
      <section className="site-container site-container--full work-bleed" aria-labelledby="cases">
        <h2 id="cases" className="sr-only">
          {dict.header.workNav}
        </h2>
        <ProductCards lang={lang} />
      </section>
      <section
        id={STUDIO_ID}
        className="site-container site-container--full home-studio"
        aria-labelledby="studio-title"
      >
        <h2 id="studio-title" className="type-h2">
          {dict.studio.title}
        </h2>
        <div>
          {dict.studio.about.map((text) => (
            <p key={text} className="type-lede">
              {text}
            </p>
          ))}
          <a href={contactHref(dict.header.contactSubject)} className="home-cta">
            <Icon name="mail" inline />
            {dict.header.contactNav}
          </a>
        </div>
      </section>
    </PublicShell>
  );
}
