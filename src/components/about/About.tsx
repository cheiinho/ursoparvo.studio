import Link from "next/link";
import Headline from "@/components/Headline";
import { More } from "@/components/case/blocks";
import PublicShell from "@/components/PublicShell";
import { getDict } from "@/content/dict";
import type { Profile } from "@/content/dict/studio";
import { ELSEWHERE } from "@/content/site";
import { projectLink, projectsByKind } from "@/data/projects";
import { ABOUT_PATH, ELO_PATH, OTHER_LANG, type Lang } from "@/lib/i18n";
import Legend from "./Legend";
import Paintings from "./Paintings";
import "./about.css";

/** The biography: the text, a strip of paintings, the cases and where else to find the author. */
export default function About({ lang, profile }: { lang: Lang; profile: Profile }) {
  const dict = getDict(lang);
  const { paintings, work, contacts } = profile;
  const places = [
    { name: "joaoleite.com", href: ELSEWHERE.photography },
    { name: "Instagram", href: ELSEWHERE.instagram },
    { name: "LinkedIn", href: ELSEWHERE.linkedin },
  ];

  return (
    <PublicShell
      lang={lang}
      header={dict.header}
      skipLink={dict.skipLink}
      theme={dict.theme}
      langHref={ABOUT_PATH[OTHER_LANG[lang]]}
    >
      <article className="about" aria-labelledby="about-title">
        <div className="site-container about__row">
          <Headline as="h1" id="about-title" subject={profile.title} detail={profile.detail} />
          <div className="about__text">
            {profile.paragraphs.map((pieces, index) => (
              <p key={index} className="type-corpo">
                {pieces.map((piece) =>
                  typeof piece === "string" ? (
                    piece
                  ) : (
                    <Link key={piece.to} href={ELO_PATH[lang]} className="text-link">
                      {piece.text}
                    </Link>
                  ),
                )}
              </p>
            ))}
          </div>
        </div>
        <Paintings label={paintings.label} items={paintings.items} motion={dict.home.motion}>
          <More title={paintings.legend.title}>
            <Legend {...paintings} />
          </More>
        </Paintings>
        <div className="site-container about__row">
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
            <ul>
              {places.map(({ name, href }) => (
                <li key={name}>
                  <a href={href} className="text-link type-corpo">
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>
    </PublicShell>
  );
}
