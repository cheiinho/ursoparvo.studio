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
  return [{ lang: "pt" }];
}

export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== "pt") return {};
  const content = getGalleryContent("pt");

  return {
    title: content.meta.title,
    description: content.meta.description,
    alternates: {
      canonical: GALLERY_PATH.pt,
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
      locale: "pt_PT",
    },
  };
}

export default async function GalleryTrabalhoPage({ params }: PageParams) {
  const { lang } = await params;
  if (lang !== "pt") notFound();
  const dict = getDict("pt");
  const content = getGalleryContent("pt");

  return (
    <PublicShell
      lang="pt"
      header={dict.header}
      skipLink={dict.skipLink}
      theme={dict.theme}
      langHref={GALLERY_PATH.en}
    >
      <GalleryCaseStudy content={content} />
      <CaseStudyNext lang="pt" current="global-gallery" />
    </PublicShell>
  );
}
