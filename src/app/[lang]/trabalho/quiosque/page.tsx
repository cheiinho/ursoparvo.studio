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
  return [{ lang: "pt" }];
}

export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== "pt") return {};
  const content = getKioskContent("pt");

  return pageMetadata({
    lang: "pt",
    path: KIOSK_PATH,
    title: content.meta.title,
    description: content.meta.description,
    type: "article",
  });
}

export default async function KioskTrabalhoPage({ params }: PageParams) {
  const { lang } = await params;
  if (lang !== "pt") notFound();
  const dict = getDict("pt");
  const content = getKioskContent("pt");

  return (
    <PublicShell
      lang="pt"
      header={dict.header}
      skipLink={dict.skipLink}
      theme={dict.theme}
      langHref={KIOSK_PATH.en}
    >
      <KioskCaseStudy content={content} lang={lang} />
      <CaseStudyNext lang="pt" current="kiosk" />
    </PublicShell>
  );
}
