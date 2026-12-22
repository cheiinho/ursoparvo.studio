import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectInquiry from "@/components/ProjectInquiry";
import PublicShell from "@/components/PublicShell";
import { getDict } from "@/content/dict";
import { SITE } from "@/content/site";
import { PROJECT_PATH } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

type PageParams = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return [{ lang: "en" }];
}

export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== "en") return {};
  const dict = getDict("en");

  return pageMetadata({
    lang: "en",
    path: PROJECT_PATH,
    title: `${dict.contact.title} · ${dict.site.title}`,
    description: dict.contact.metaDescription,
  });
}

export default async function ProjectPage({ params }: PageParams) {
  const { lang } = await params;
  if (lang !== "en") notFound();
  const dict = getDict("en");

  return (
    <PublicShell
      lang="en"
      header={dict.header}
      skipLink={dict.skipLink}
      theme={dict.theme}
      langHref={PROJECT_PATH.pt}
      current="contact"
    >
      <ProjectInquiry dict={dict} lang="en" email={SITE.email} />
    </PublicShell>
  );
}
