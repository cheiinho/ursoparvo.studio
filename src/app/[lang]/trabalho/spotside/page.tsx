import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BuyonCaseStudy from "@/components/buyon/BuyonCaseStudy";
import CaseStudyNext from "@/components/CaseStudyNext";
import PublicShell from "@/components/PublicShell";
import { getBuyonContent } from "@/content/buyon";
import { getDict } from "@/content/dict";
import { SPOTSIDE_PATH } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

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

  return pageMetadata({
    lang: "pt",
    path: SPOTSIDE_PATH,
    title: content.meta.title,
    description: content.meta.description,
    type: "article",
  });
}

export default async function SpotsideTrabalhoPage({ params }: PageParams) {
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
      langHref={SPOTSIDE_PATH.en}
    >
      <BuyonCaseStudy content={content} lang={lang} />
      <CaseStudyNext lang="pt" current="spotside" />
    </PublicShell>
  );
}
