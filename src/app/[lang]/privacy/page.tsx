import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InfoArticle from "@/components/InfoArticle";
import { getPages } from "@/content/pages";
import { SITE } from "@/content/site";
import { PRIVACY_PATH } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

type PageParams = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return [{ lang: "en" }];
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== "en") return {};
  const page = getPages("en").privacy;
  return pageMetadata({
    lang: "en",
    path: PRIVACY_PATH,
    title: `${page.title} · ${SITE.name}`,
    description: page.metaDescription,
  });
}

export default async function PrivacyPage({ params }: PageParams) {
  const { lang } = await params;
  if (lang !== "en") notFound();
  return <InfoArticle lang="en" path={PRIVACY_PATH} page={getPages("en").privacy} />;
}
