import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GalleryCaseStudy from "@/components/gallery/GalleryCaseStudy";
import CaseStudyNext from "@/components/CaseStudyNext";
import PublicShell from "@/components/PublicShell";
import { getGalleryContent } from "@/content/gallery";
import { getDict } from "@/content/dict";
import { GALLERY_PATH } from "@/lib/i18n";

type PageParams = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return [{ lang: "en" }];
}

export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== "en") return {};
  const content = getGalleryContent("en");

  return {
    title: content.meta.title,
    description: content.meta.description,
    alternates: {
      canonical: GALLERY_PATH.en,
      languages: {
        "pt-PT": GALLERY_PATH.pt,
        en: GALLERY_PATH.en,
        "x-default": GALLERY_PATH.pt,
      },
    },
    openGraph: {
      title: content.meta.title,
      description: content.meta.description,
      type: "article",
      locale: "en",
    },
  };
}

export default async function GalleryWorkPage({ params }: PageParams) {
  const { lang } = await params;
  if (lang !== "en") notFound();
  const dict = getDict("en");
  const content = getGalleryContent("en");

  return (
    <PublicShell
      lang="en"
      header={dict.header}
      skipLink={dict.skipLink}
      theme={dict.theme}
      langHref={GALLERY_PATH.pt}
    >
      <GalleryCaseStudy content={content} />
      <CaseStudyNext lang="en" current="global-gallery" />
    </PublicShell>
  );
}
