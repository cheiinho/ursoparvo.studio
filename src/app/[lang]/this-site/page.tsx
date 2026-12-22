import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InfoArticle from "@/components/InfoArticle";
import { getPages } from "@/content/pages";
import { SITE } from "@/content/site";
import { SITE_PATH } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

type PageParams = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return [{ lang: "en" }];
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== "en") return {};
  const page = getPages("en").site;
  return pageMetadata({
    lang: "en",
    path: SITE_PATH,
    title: `${page.title} · ${SITE.name}`,
    description: page.metaDescription,
  });
}

export default async function ThisSitePage({ params }: PageParams) {
  const { lang } = await params;
  if (lang !== "en") notFound();
  return <InfoArticle lang="en" path={SITE_PATH} page={getPages("en").site} />;
}
