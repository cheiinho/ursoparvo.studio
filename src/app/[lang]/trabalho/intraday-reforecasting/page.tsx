import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Announcer } from "@/components/intraday/Announcer";
import IntradayCaseStudy from "@/components/intraday/IntradayCaseStudy";
import CaseStudyNext from "@/components/CaseStudyNext";
import PublicShell from "@/components/PublicShell";
import { getIntradayContent } from "@/content/intraday";
import { getDict } from "@/content/dict";
import { INTRADAY_PATH } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

type PageParams = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return [{ lang: "pt" }];
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== "pt") return {};
  const content = getIntradayContent("pt");

  return pageMetadata({
    lang: "pt",
    path: INTRADAY_PATH,
    title: content.meta.title,
    description: content.meta.description,
    type: "article",
  });
}

export default async function IntradayTrabalhoPage({ params }: PageParams) {
  const { lang } = await params;
  if (lang !== "pt") notFound();
  const dict = getDict("pt");
  const content = getIntradayContent("pt");

  return (
    <PublicShell
      lang="pt"
      header={dict.header}
      skipLink={dict.skipLink}
      theme={dict.theme}
      langHref={INTRADAY_PATH.en}
    >
      <Announcer>
        <IntradayCaseStudy content={content} />
      </Announcer>
      <CaseStudyNext lang="pt" current="intraday-reforecasting" />
    </PublicShell>
  );
}
