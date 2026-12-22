import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InfoArticle from "@/components/InfoArticle";
import { getPages } from "@/content/pages";
import { SITE } from "@/content/site";
import { SITE_PATH } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

type PageParams = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return [{ lang: "pt" }];
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== "pt") return {};
  const page = getPages("pt").site;
  return pageMetadata({
    lang: "pt",
    path: SITE_PATH,
    title: `${page.title} · ${SITE.name}`,
    description: page.metaDescription,
  });
}

export default async function EsteSitePage({ params }: PageParams) {
  const { lang } = await params;
  if (lang !== "pt") notFound();
  return <InfoArticle lang="pt" path={SITE_PATH} page={getPages("pt").site} />;
}
