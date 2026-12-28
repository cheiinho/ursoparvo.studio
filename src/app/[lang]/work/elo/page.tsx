import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EloCaseStudy from "@/components/elo/EloCaseStudy";
import CaseStudyNext from "@/components/CaseStudyNext";
import PublicShell from "@/components/PublicShell";
import { getEloContent } from "@/content/elo";
import { getDict } from "@/content/dict";
import { ELO_PATH } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

type PageParams = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return [{ lang: "en" }];
}

export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== "en") return {};
  const content = getEloContent("en");

  return pageMetadata({
    lang: "en",
    path: ELO_PATH,
    title: content.meta.title,
    description: content.meta.description,
    type: "article",
  });
}

export default async function EloWorkPage({ params }: PageParams) {
  const { lang } = await params;
  if (lang !== "en") notFound();
  const dict = getDict("en");
  const content = getEloContent("en");

  return (
    <PublicShell
      lang="en"
      header={dict.header}
      skipLink={dict.skipLink}
      theme={dict.theme}
      langHref={ELO_PATH.pt}
    >
      <EloCaseStudy content={content} lang={lang} />
      <CaseStudyNext lang="en" current="elo" />
    </PublicShell>
  );
}
