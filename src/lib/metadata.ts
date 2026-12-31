import type { Metadata } from "next";
import { SITE } from "@/content/site";
import type { Lang } from "@/lib/i18n";

/** What shows wherever the link is shared: the page's own headline and picture, made by `scripts/share-images.mjs`. */
export function shareImage(path: Record<Lang, string>, lang: Lang): string {
  const page = path.en.split("/").slice(2).pop() ?? "home";
  return `/images/share/${page}-${lang}.jpg`;
}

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
  const image = shareImage(path, lang);
  return {
    title,
    description,
    alternates: {
      canonical: path[lang],
      languages: { "pt-PT": path.pt, en: path.en, "x-default": path.pt },
    },
    openGraph: { title, description, type, siteName: SITE.name, locale: OG_LOCALE[lang], url: path[lang], images: [{ url: image, width: 1200, height: 630, alt: title }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
