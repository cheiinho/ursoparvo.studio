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
  return [{ lang: "pt" }];
}

export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== "pt") return {};
  const content = getEloContent("pt");

  return pageMetadata({
    lang: "pt",
    path: ELO_PATH,
    title: content.meta.title,
    description: content.meta.description,
    type: "article",
  });
}

export default async function EloTrabalhoPage({ params }: PageParams) {
  const { lang } = await params;
  if (lang !== "pt") notFound();
  const dict = getDict("pt");
  const content = getEloContent("pt");

  return (
    <PublicShell
      lang="pt"
      header={dict.header}
      skipLink={dict.skipLink}
      theme={dict.theme}
      langHref={ELO_PATH.en}
    >
      <EloCaseStudy content={content} lang={lang} />
      <CaseStudyNext lang="pt" current="elo" />
    </PublicShell>
  );
}
