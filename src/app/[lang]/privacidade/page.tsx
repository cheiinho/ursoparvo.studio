import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InfoArticle from "@/components/InfoArticle";
import { getPages } from "@/content/pages";
import { SITE } from "@/content/site";
import { PRIVACY_PATH } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

type PageParams = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return [{ lang: "pt" }];
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== "pt") return {};
  const page = getPages("pt").privacy;
  return pageMetadata({
    lang: "pt",
    path: PRIVACY_PATH,
    title: `${page.title} · ${SITE.name}`,
    description: page.metaDescription,
  });
}

export default async function PrivacidadePage({ params }: PageParams) {
  const { lang } = await params;
  if (lang !== "pt") notFound();
  return <InfoArticle lang="pt" path={PRIVACY_PATH} page={getPages("pt").privacy} />;
}
