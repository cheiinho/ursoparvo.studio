import type { Metadata } from "next";
import { notFound } from "next/navigation";
import About from "@/components/about/About";
import { profilePt } from "@/content/dict/studio";
import { SITE } from "@/content/site";
import { ABOUT_PATH } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

type PageParams = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return [{ lang: "pt" }];
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== "pt") return {};
  return pageMetadata({
    lang: "pt",
    path: ABOUT_PATH,
    title: `${SITE.author} · ${SITE.name}`,
    description: profilePt.metaDescription,
  });
}

export default async function SobrePage({ params }: PageParams) {
  const { lang } = await params;
  if (lang !== "pt") notFound();
  return <About lang="pt" profile={profilePt} />;
}
