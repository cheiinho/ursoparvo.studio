import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PublicShell from "@/components/PublicShell";
import { ProductSection } from "@/components/SectionPages";
import { getDict } from "@/content/dict";
import { PRODUCT_PATH } from "@/lib/i18n";

type PageParams = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return [{ lang: "en" }];
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== "en") return {};
  const dict = getDict("en");

  return {
    title: dict.product.metaTitle,
    description: dict.product.metaDescription,
    alternates: {
      canonical: PRODUCT_PATH.en,
      languages: { "pt-PT": PRODUCT_PATH.pt, en: PRODUCT_PATH.en, "x-default": PRODUCT_PATH.pt },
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
      langHref={PRODUCT_PATH.pt}
      section="product"
      sectionIndex
    >
      <ProductSection dict={dict} lang="en" />
    </PublicShell>
  );
}
