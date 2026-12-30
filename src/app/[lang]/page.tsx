import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Headline from "@/components/Headline";
import Hero from "@/components/hero/Hero";
import CopyEmail from "@/components/home/CopyEmail";
import FeaturedCases from "@/components/home/FeaturedCases";
import OtherCases from "@/components/home/OtherCases";
import Services from "@/components/home/Services";
import "@/components/home/home.css";
import PublicShell from "@/components/PublicShell";
import { getDict } from "@/content/dict";
import { contactHref, SITE } from "@/content/site";
import {
  CONTACT_ID,
  hasLang,
  HOME_PATH,
  LANGS,
  OTHER_LANG,
  SERVICES_ID,
  STUDIO_ID,
  WORK_ID,
} from "@/lib/i18n";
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

export default async function HomePage({ params }: PageParams) {
  const { lang } = await params;
  if (!hasLang(lang)) notFound();
  const { home, header, studio, skipLink, theme } = getDict(lang);

  return (
    <PublicShell
      lang={lang}
      header={header}
      skipLink={skipLink}
      theme={theme}
      langHref={HOME_PATH[OTHER_LANG[lang]]}
      overHero
    >
      <Hero alt={home.sceneAlt} labels={home.motion}>
        <Headline as="h1" {...home.statement} />
        <p className="type-corpo">{home.availability}</p>
        <p className="home-hero__links">
          <a href={`#${WORK_ID}`} className="text-link">
            {home.allWork}
          </a>
          <a href={`#${CONTACT_ID}`} className="text-link">
            {header.contactNav}
          </a>
        </p>
      </Hero>

      <section id={WORK_ID} className="home-section" aria-labelledby="work-title">
        <div className="site-container site-container--full">
          <Headline id="work-title" {...home.work} />
          <div className="home-section__body">
            <FeaturedCases lang={lang} />
            <OtherCases lang={lang} labels={home.others} />
          </div>
        </div>
      </section>

      <section id={SERVICES_ID} className="home-section" aria-labelledby="services-title">
        <div className="site-container site-container--full">
          <Headline id="services-title" subject={home.services.subject} detail={home.services.detail} />
          <div className="home-section__body">
            <Services lang={lang} content={home.services} />
          </div>
        </div>
      </section>

      <section id={STUDIO_ID} className="home-section" aria-labelledby="studio-title">
        <div className="site-container site-container--full home-about">
          <Headline id="studio-title" subject={studio.subject} detail={studio.detail} />
          <div>
            {studio.about.map((text) => (
              <p key={text} className="type-lede">
                {text}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section id={CONTACT_ID} className="home-section on-yellow" aria-labelledby="contact-title">
        <div className="site-container site-container--full home-contact">
          <Image src="/hero/dormir.webp" alt={home.contact.sleepingAlt} width={1200} height={535} unoptimized />
          <div>
            <Headline id="contact-title" subject={home.contact.subject} detail={home.contact.detail} />
            <CopyEmail email={SITE.email} href={contactHref(header.contactSubject)} labels={home.contact} />
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
