import type { Metadata } from "next";
import { notFound } from "next/navigation";
import KioskCaseStudy from "@/components/kiosk/KioskCaseStudy";
import CaseStudyNext from "@/components/CaseStudyNext";
import PublicShell from "@/components/PublicShell";
import { getKioskContent } from "@/content/kiosk";
import { getDict } from "@/content/dict";
import { KIOSK_PATH } from "@/lib/i18n";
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
  const content = getKioskContent("en");

  return pageMetadata({
    lang: "en",
    path: KIOSK_PATH,
    title: content.meta.title,
    description: content.meta.description,
    type: "article",
  });
}

export default async function KioskWorkPage({ params }: PageParams) {
  const { lang } = await params;
  if (lang !== "en") notFound();
  const dict = getDict("en");
  const content = getKioskContent("en");

  return (
    <PublicShell
      lang="en"
      header={dict.header}
      skipLink={dict.skipLink}
      theme={dict.theme}
      langHref={KIOSK_PATH.pt}
    >
      <KioskCaseStudy content={content} lang={lang} />
      <CaseStudyNext lang="en" current="kiosk" />
    </PublicShell>
  );
}
