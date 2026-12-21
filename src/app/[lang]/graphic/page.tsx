import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PublicShell from "@/components/PublicShell";
import { GraphicSection } from "@/components/SectionPages";
import { getDict } from "@/content/dict";
import { GRAPHIC_PATH } from "@/lib/i18n";

type PageParams = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return [{ lang: "en" }];
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== "en") return {};
  const dict = getDict("en");

  return {
    title: dict.graphic.metaTitle,
    description: dict.graphic.metaDescription,
    alternates: {
      canonical: GRAPHIC_PATH.en,
      languages: { "pt-PT": GRAPHIC_PATH.pt, en: GRAPHIC_PATH.en, "x-default": GRAPHIC_PATH.pt },
    },
  };
}

export default async function Page({ params }: PageParams) {
  const { lang } = await params;
  if (lang !== "en") notFound();
  const dict = getDict("en");

  return (
    <PublicShell
      lang="en"
      header={dict.header}
      skipLink={dict.skipLink}
      theme={dict.theme}
      langHref={GRAPHIC_PATH.pt}
      section="graphic"
      sectionIndex
    >
      <GraphicSection dict={dict} lang="en" />
    </PublicShell>
  );
}
