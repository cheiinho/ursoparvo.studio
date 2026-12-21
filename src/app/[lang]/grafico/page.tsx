import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PublicShell from "@/components/PublicShell";
import { GraphicSection } from "@/components/SectionPages";
import { getDict } from "@/content/dict";
import { GRAPHIC_PATH } from "@/lib/i18n";

type PageParams = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return [{ lang: "pt" }];
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== "pt") return {};
  const dict = getDict("pt");

  return {
    title: dict.graphic.metaTitle,
    description: dict.graphic.metaDescription,
    alternates: {
      canonical: GRAPHIC_PATH.pt,
      languages: { "pt-PT": GRAPHIC_PATH.pt, en: GRAPHIC_PATH.en, "x-default": GRAPHIC_PATH.pt },
    },
  };
}

export default async function Page({ params }: PageParams) {
  const { lang } = await params;
  if (lang !== "pt") notFound();
  const dict = getDict("pt");

  return (
    <PublicShell
      lang="pt"
      header={dict.header}
      skipLink={dict.skipLink}
      theme={dict.theme}
      langHref={GRAPHIC_PATH.en}
      section="graphic"
      sectionIndex
    >
      <GraphicSection dict={dict} lang="pt" />
    </PublicShell>
  );
}
