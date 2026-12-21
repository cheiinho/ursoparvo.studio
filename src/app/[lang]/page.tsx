import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectGrid from "@/components/ProjectGrid";
import PublicShell from "@/components/PublicShell";
import { Column, Grid } from "@/components/carbon";
import { ButtonLink } from "@/components/carbon-links";
import { getDict } from "@/content/dict";
import { hasLang, HOME_PATH, LANGS, OTHER_LANG, PROJECT_PATH, STUDIO_PATH } from "@/lib/i18n";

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
      current="work"
    >
      <Grid as="header" className="page-hero">
        <Column sm={4} md={8} lg={{ span: 12, offset: 2 }} className="hero">
          <h1 className="type-display">{dict.home.statement}</h1>
          <p className="type-lede">{dict.home.lede}</p>
        </Column>
      </Grid>
      <ProjectGrid
        lang={lang}
        product={{
          title: dict.home.productLabel,
          empty: dict.home.productEmpty,
        }}
        graphic={{
          title: dict.home.graphicLabel,
          empty: dict.home.graphicEmpty,
        }}
        openLabel={dict.home.openCaseStudy}
      />
      <Grid as="section" aria-label={dict.home.ctaLabel}>
        <Column sm={4} md={8} lg={16} className="cta-band">
          <ButtonLink href={PROJECT_PATH[lang]}>{dict.home.ctaLabel}</ButtonLink>
          <ButtonLink href={STUDIO_PATH[lang]} kind="ghost">
            {dict.home.studioLabel}
          </ButtonLink>
        </Column>
      </Grid>
    </PublicShell>
  );
}
