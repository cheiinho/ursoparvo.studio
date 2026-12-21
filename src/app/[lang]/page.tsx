import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import PublicShell from "@/components/PublicShell";
import { MotionLink } from "@/components/ui-motion";
import { GraphicList, ProductCards } from "@/components/WorkIndex";
import { getDict } from "@/content/dict";
import {
  GRAPHIC_PATH,
  hasLang,
  HOME_PATH,
  LANGS,
  OTHER_LANG,
  PRODUCT_PATH,
  PROJECT_PATH,
  STUDIO_PATH,
} from "@/lib/i18n";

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

  return {
    title: dict.home.metaTitle,
    description: dict.home.metaDescription,
    alternates: {
      canonical: HOME_PATH[lang],
      languages: {
        "pt-PT": HOME_PATH.pt,
        en: HOME_PATH.en,
        "x-default": HOME_PATH.pt,
      },
    },
  };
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
    >
      <header className="home-band">
        <div className="site-container home-lead">
          <h1 className="type-display">{dict.home.statement}</h1>
          <p className="type-lede measure">{dict.home.lede}</p>
        </div>
      </header>
      <div className="site-container site-container--wide work-bleed">
        <div className="work-index">
          <section className="work-section" aria-labelledby="home-product">
            <div className="work-section__head">
              <h2 id="home-product" className="work-section__title type-meta">
                <Link href={PRODUCT_PATH[lang]} className="work-section__link">
                  {dict.home.productLabel}
                </Link>
              </h2>
              <p className="type-nota text-secondary">{dict.home.productIntro}</p>
            </div>
            <ProductCards
              lang={lang}
              facts={dict.home.projectFacts}
              openLabel={dict.home.openCaseStudy}
            />
          </section>
          <section className="work-section" aria-labelledby="home-graphic">
            <div className="work-section__head">
              <h2 id="home-graphic" className="work-section__title type-meta">
                <Link href={GRAPHIC_PATH[lang]} className="work-section__link">
                  {dict.home.graphicLabel}
                </Link>
              </h2>
              <p className="type-nota text-secondary">{dict.home.graphicIntro}</p>
            </div>
            <GraphicList lang={lang} empty={dict.home.graphicEmpty} />
          </section>
        </div>
      </div>
      <section className="site-container home-close" aria-label={dict.home.ctaLabel}>
        <MotionLink
          href={PROJECT_PATH[lang]}
          className="home-cta"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        >
          {dict.home.ctaLabel}
        </MotionLink>
        <MotionLink href={STUDIO_PATH[lang]} className="home-close__studio type-corpo type-italic">
          {dict.home.studioLabel}
        </MotionLink>
      </section>
    </PublicShell>
  );
}
