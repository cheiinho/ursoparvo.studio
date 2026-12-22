import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PublicShell from "@/components/PublicShell";
import StudioSections from "@/components/StudioSections";
import { getDict } from "@/content/dict";
import { STUDIO_PATH } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

type PageParams = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return [{ lang: "pt" }];
}

export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== "pt") return {};
  const dict = getDict("pt");

  return pageMetadata({
    lang: "pt",
    path: STUDIO_PATH,
    title: dict.studio.metaTitle,
    description: dict.studio.metaDescription,
  });
}

export default async function EstudioPage({ params }: PageParams) {
  const { lang } = await params;
  if (lang !== "pt") notFound();
  const dict = getDict("pt");

  return (
    <PublicShell
      lang="pt"
      header={dict.header}
      skipLink={dict.skipLink}
      theme={dict.theme}
      langHref={STUDIO_PATH.en}
      current="studio"
    >
      <StudioSections dict={dict} lang="pt" />
    </PublicShell>
  );
}
