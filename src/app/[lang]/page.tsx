import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Hero from "@/components/hero/Hero";
import PublicShell from "@/components/PublicShell";
import { ProductCards } from "@/components/WorkIndex";
import { getDict } from "@/content/dict";
import { contactHref, SITE } from "@/content/site";
import { ABOUT_PATH, hasLang, HOME_PATH, LANGS, OTHER_LANG, STUDIO_ID, WORK_ID, type Lang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

type PageParams = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLang(lang)) return {};
  const dict = getDict(lang);

  return pageMetadata({
    lang,
    path: HOME_PATH,
    title: dict.home.metaTitle,
    description: dict.home.metaDescription,
  });
}

/** Who the site is about, for search engines. Never the companies: that would tie them to the cases. */
function person(lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE.author,
    jobTitle: ROLE[lang],
    url: `${SITE.url}${HOME_PATH[lang]}`,
    email: `mailto:${SITE.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Coimbra", addressCountry: "PT" },
    worksFor: { "@type": "Organization", name: SITE.name, url: SITE.url },
  };
}
const ROLE: Record<Lang, string> = { pt: "Product designer", en: "Product designer" };

export default async function HomePage({ params }: PageParams) {
  const { lang } = await params;
  if (!hasLang(lang)) notFound();
  const dict = getDict(lang);

  return (
    <PublicShell
      lang={lang}
      header={dict.header}
      skipLink={dict.skipLink}
      theme={dict.theme}
      langHref={HOME_PATH[OTHER_LANG[lang]]}
      overHero
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person(lang)).replace(/</g, "\\u003c") }}
      />
      <Hero alt={dict.home.sceneAlt} labels={dict.home.motion} />
      <h1 className="sr-only">{dict.home.statement}</h1>
      <section className="site-container site-container--full work-bleed" aria-labelledby={WORK_ID}>
        <h2 id={WORK_ID} className="work-title">
          {dict.header.workNav}
        </h2>
        <ProductCards lang={lang} />
      </section>
      <section
        id={STUDIO_ID}
        className="site-container site-container--full home-studio"
        aria-labelledby="studio-title"
      >
        <h2 id="studio-title" className="type-h2">
          {dict.studio.title}
        </h2>
        <div>
          {dict.studio.about.map((text) => (
            <p key={text} className="type-lede">
              {text}
            </p>
          ))}
          <Link href={ABOUT_PATH[lang]} className="text-link type-corpo">
            {dict.studio.bioLink}
          </Link>
          <a href={contactHref(dict.header.contactSubject)} className="home-cta">
            {dict.header.contactNav}
          </a>
        </div>
      </section>
    </PublicShell>
  );
}
