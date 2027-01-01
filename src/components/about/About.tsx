import Image from "next/image";
import Link from "next/link";
import Headline from "@/components/Headline";
import PublicShell from "@/components/PublicShell";
import { getDict } from "@/content/dict";
import type { Profile } from "@/content/dict/studio";
import { contactHref, ELSEWHERE, SITE } from "@/content/site";
import { projectLink, projectsByKind } from "@/data/projects";
import { ABOUT_PATH, ELO_PATH, OTHER_LANG, type Lang } from "@/lib/i18n";
import "./about.css";

/** The biography: the painting first, then the text, the cases and where else to find the author. */
export default function About({ lang, profile }: { lang: Lang; profile: Profile }) {
  const dict = getDict(lang);
  const { painting, work, contacts } = profile;
  const places = [
    { name: contacts.email, text: SITE.email, href: contactHref(dict.header.contactSubject) },
    { name: contacts.photography, text: "joaoleite.com", href: ELSEWHERE.photography },
    { name: "Instagram", text: "@sorryimleite", href: ELSEWHERE.instagram },
    { name: "Threads", text: "@sorryimleite", href: ELSEWHERE.threads },
    { name: "LinkedIn", text: "/in/sorryimleite", href: ELSEWHERE.linkedin },
  ];

  return (
    <PublicShell
      lang={lang}
      header={dict.header}
      skipLink={dict.skipLink}
      theme={dict.theme}
      langHref={ABOUT_PATH[OTHER_LANG[lang]]}
    >
      <article className="site-container about" aria-labelledby="about-title">
        <figure className="about__painting">
          <Image
            src="/images/about/orfeonista.webp"
            alt={painting.alt}
            width={1728}
            height={2302}
            sizes="(min-width: 1024px) 50vw, 100vw"
            priority
          />
          <figcaption className="type-nota text-secondary">
            <cite lang="pt-PT">{painting.title}</cite>, {painting.caption}
          </figcaption>
        </figure>
        <div className="about__text">
          <Headline as="h1" id="about-title" subject={profile.title} detail={profile.detail} />
          {profile.paragraphs.map((pieces, index) => (
            <p key={index} className="type-corpo">
              {pieces.map((piece) => {
                if (typeof piece === "string") return piece;
                return piece.to === "elo" ? (
                  <Link key={piece.to} href={ELO_PATH[lang]} className="text-link">
                    {piece.text}
                  </Link>
                ) : (
                  <a key={piece.to} href={ELSEWHERE.photography} className="text-link">
                    {piece.text}
                  </a>
                );
              })}
            </p>
          ))}
          <section aria-labelledby="about-work">
            <h2 id="about-work" className="type-h4">
              {work.title}
            </h2>
            <ul>
              {projectsByKind("product").map((project) => {
                const link = projectLink(project, lang);
                return link ? (
                  <li key={project.slug}>
                    <Link {...link} className="text-link type-corpo">
                      {project.title[lang]}
                    </Link>
                  </li>
                ) : null;
              })}
            </ul>
            <p className="type-nota text-secondary">{work.note}</p>
          </section>
          <section aria-labelledby="about-contacts">
            <h2 id="about-contacts" className="type-h4">
              {contacts.title}
            </h2>
            <dl className="type-corpo">
              {places.map(({ name, text, href }) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>
                    <a href={href} className="text-link">
                      {text}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </article>
    </PublicShell>
  );
}
