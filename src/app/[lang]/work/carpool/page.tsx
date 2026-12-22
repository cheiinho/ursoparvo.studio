import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CarpoolCaseStudy from "@/components/carpool/CarpoolCaseStudy";
import CaseStudyNext from "@/components/CaseStudyNext";
import PublicShell from "@/components/PublicShell";
import { getCarpoolContent } from "@/content/carpool";
import { getDict } from "@/content/dict";
import { CARPOOL_PATH } from "@/lib/i18n";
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
  const content = getCarpoolContent("en");

  return pageMetadata({
    lang: "en",
    path: CARPOOL_PATH,
    title: content.meta.title,
    description: content.meta.description,
    type: "article",
  });
}

export default async function CarpoolWorkPage({ params }: PageParams) {
  const { lang } = await params;
  if (lang !== "en") notFound();
  const dict = getDict("en");
  const content = getCarpoolContent("en");

  return (
    <PublicShell
      lang="en"
      header={dict.header}
      skipLink={dict.skipLink}
      theme={dict.theme}
      langHref={CARPOOL_PATH.pt}
    >
      <CarpoolCaseStudy content={content} />
      <CaseStudyNext lang="en" current="carpool" />
    </PublicShell>
  );
}
