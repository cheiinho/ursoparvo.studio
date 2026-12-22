import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BuyonCaseStudy from "@/components/buyon/BuyonCaseStudy";
import CaseStudyNext from "@/components/CaseStudyNext";
import PublicShell from "@/components/PublicShell";
import { getBuyonContent } from "@/content/buyon";
import { getDict } from "@/content/dict";
import { BUYON_PATH } from "@/lib/i18n";

type PageParams = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return [{ lang: "en" }];
}

export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== "en") return {};
  const content = getBuyonContent("en");

  return {
    title: content.meta.title,
    description: content.meta.description,
    alternates: {
      canonical: BUYON_PATH.en,
      languages: {
        "pt-PT": BUYON_PATH.pt,
        en: BUYON_PATH.en,
        "x-default": BUYON_PATH.pt,
      },
    },
    openGraph: {
      title: content.meta.title,
      description: content.meta.description,
      type: "article",
      locale: "en",
    },
  };
}

export default async function BuyonWorkPage({ params }: PageParams) {
  const { lang } = await params;
  if (lang !== "en") notFound();
  const dict = getDict("en");
  const content = getBuyonContent("en");

  return (
    <PublicShell
      lang="en"
      header={dict.header}
      skipLink={dict.skipLink}
      theme={dict.theme}
      langHref={BUYON_PATH.pt}
    >
      <BuyonCaseStudy content={content} lang={lang} />
      <CaseStudyNext lang="en" current="buyon" />
    </PublicShell>
  );
}
