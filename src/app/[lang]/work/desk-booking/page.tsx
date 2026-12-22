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
  return [{ lang: "en" }];
}

export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== "en") return {};
  const content = getDesksContent("en");

  return pageMetadata({
    lang: "en",
    path: DESKS_PATH,
    title: content.meta.title,
    description: content.meta.description,
    type: "article",
  });
}

export default async function DesksWorkPage({ params }: PageParams) {
  const { lang } = await params;
  if (lang !== "en") notFound();
  const dict = getDict("en");
  const content = getDesksContent("en");

  return (
    <PublicShell
      lang="en"
      header={dict.header}
      skipLink={dict.skipLink}
      theme={dict.theme}
      langHref={DESKS_PATH.pt}
    >
      <DesksCaseStudy content={content} />
      <CaseStudyNext lang="en" current="desk-booking" />
    </PublicShell>
  );
}
