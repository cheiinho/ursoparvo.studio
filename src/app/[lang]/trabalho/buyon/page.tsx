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
  return [{ lang: "pt" }];
}

export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== "pt") return {};
  const content = getBuyonContent("pt");

  return {
    title: content.meta.title,
    description: content.meta.description,
    alternates: {
      canonical: BUYON_PATH.pt,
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
      locale: "pt_PT",
    },
  };
}

export default async function BuyonTrabalhoPage({ params }: PageParams) {
  const { lang } = await params;
  if (lang !== "pt") notFound();
  const dict = getDict("pt");
  const content = getBuyonContent("pt");

  return (
    <PublicShell
      lang="pt"
      header={dict.header}
      skipLink={dict.skipLink}
      theme={dict.theme}
      langHref={BUYON_PATH.en}
    >
      <BuyonCaseStudy content={content} lang={lang} />
      <CaseStudyNext lang="pt" current="buyon" />
    </PublicShell>
  );
}
