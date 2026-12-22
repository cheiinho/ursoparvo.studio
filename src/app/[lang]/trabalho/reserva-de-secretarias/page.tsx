import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DesksCaseStudy from "@/components/desks/DesksCaseStudy";
import CaseStudyNext from "@/components/CaseStudyNext";
import PublicShell from "@/components/PublicShell";
import { getDesksContent } from "@/content/desks";
import { getDict } from "@/content/dict";
import { DESKS_PATH } from "@/lib/i18n";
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
  const content = getDesksContent("pt");

  return pageMetadata({
    lang: "pt",
    path: DESKS_PATH,
    title: content.meta.title,
    description: content.meta.description,
    type: "article",
  });
}

export default async function DesksTrabalhoPage({ params }: PageParams) {
  const { lang } = await params;
  if (lang !== "pt") notFound();
  const dict = getDict("pt");
  const content = getDesksContent("pt");

  return (
    <PublicShell
      lang="pt"
      header={dict.header}
      skipLink={dict.skipLink}
      theme={dict.theme}
      langHref={DESKS_PATH.en}
    >
      <DesksCaseStudy content={content} />
      <CaseStudyNext lang="pt" current="desk-booking" />
    </PublicShell>
  );
}
