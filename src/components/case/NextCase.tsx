import Contact from "@/components/contact/Contact";
import Headline from "@/components/Headline";
import { getDict } from "@/content/dict";
import { nextProduct, projectLink, roleText } from "@/data/projects";
import type { Lang } from "@/lib/i18n";

/** The end of a case: the next one, then the contact. */
export default function NextCase({ lang, current }: { lang: Lang; current: string }) {
  const { home } = getDict(lang);
  const next = nextProduct(current);
  const link = next ? projectLink(next, lang) : undefined;

  return (
    <>
      {next && link ? (
        <nav className="site-container site-container--full" aria-label={home.nextCase}>
          <div className="next-case">
            <p className="type-nota text-secondary">{home.nextCase}</p>
            <Headline
              subject={`${next.title[lang]}.`}
              detail={`${next.meta[lang].split(" · ")[1]}.`}
              link={link}
            />
            <p className="type-corpo">
              {roleText(next, lang)}, {next.facts?.year}
            </p>
          </div>
        </nav>
      ) : null}
      <Contact lang={lang} />
    </>
  );
}
