import type { Metadata } from "next";
import type { Lang } from "@/lib/i18n";

/** The bear, for wherever a link to the site is shared. */
export const SHARE_IMAGE = { url: "/og.jpg", width: 1200, height: 630 };

const OG_LOCALE: Record<Lang, string> = { pt: "pt_PT", en: "en_GB" };

/** Title, description, sharing card and language links of one page, all saying the same. */
export function pageMetadata({
  lang,
  path,
  title,
  description,
  type = "website",
}: {
  lang: Lang;
  /** The page's address in both languages. */
  path: Record<Lang, string>;
  title: string;
  description: string;
  type?: "website" | "article";
}): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path[lang],
      languages: { "pt-PT": path.pt, en: path.en, "x-default": path.pt },
    },
    openGraph: { title, description, type, locale: OG_LOCALE[lang], url: path[lang], images: [SHARE_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [SHARE_IMAGE.url] },
  };
}
