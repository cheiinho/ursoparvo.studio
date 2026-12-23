import type { Metadata, Viewport } from "next";
import { ThemeScript } from "@/components/ThemeScript";
import { getDict } from "@/content/dict";
import { SITE } from "@/content/site";
import { hasLang, HTML_LANG, type Lang } from "@/lib/i18n";
import { inter, interItalic } from "@/lib/fonts";
import "../globals.css";
import "../motion.css";

type LayoutParams = { params: Promise<{ lang: string }> };

function resolveLang(lang: string): Lang {
  return hasLang(lang) ? lang : "pt";
}

export async function generateMetadata({
  params,
}: LayoutParams): Promise<Metadata> {
  const { lang } = await params;
  const dict = getDict(resolveLang(lang));

  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? SITE.url),
    title: dict.site.title,
    description: dict.site.description,
    openGraph: {
      title: dict.site.title,
      description: dict.site.description,
      type: "website",
      locale: resolveLang(lang) === "pt" ? "pt_PT" : "en_GB",
    },
    twitter: {
      card: "summary",
      title: dict.site.title,
      description: dict.site.description,
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default async function RootLayout({
  children,
  params,
}: LayoutParams & {
  children: React.ReactNode;
}) {
  const { lang } = await params;

  return (
    <html
      lang={HTML_LANG[resolveLang(lang)]}
      data-scroll-behavior="smooth"
      className={`h-full scroll-smooth ${inter.variable} ${interItalic.variable}`}
      suppressHydrationWarning
    >
      <body className="relative min-h-full antialiased">
        <ThemeScript />
        {children}
      </body>
    </html>
  );
}
