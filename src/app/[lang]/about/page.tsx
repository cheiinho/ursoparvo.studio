import type { Metadata } from "next";
import { notFound } from "next/navigation";
import About from "@/components/about/About";
import { profileEn } from "@/content/dict/studio";
import { SITE } from "@/content/site";
import { ABOUT_PATH } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

type PageParams = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return [{ lang: "en" }];
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== "en") return {};
  return pageMetadata({
    lang: "en",
    path: ABOUT_PATH,
    title: `${SITE.author} · ${SITE.name}`,
    description: profileEn.metaDescription,
  });
}

export default async function AboutPage({ params }: PageParams) {
  const { lang } = await params;
  if (lang !== "en") notFound();
  return <About lang="en" profile={profileEn} />;
}
