import PublicShell from "@/components/PublicShell";
import { getDict } from "@/content/dict";
import type { InfoPage } from "@/content/pages/types";
import { SITE } from "@/content/site";
import { OTHER_LANG, type Lang } from "@/lib/i18n";

/** A page of plain sections, for what the site says about itself. */
export default function InfoArticle({
  lang,
  path,
  page,
}: {
  lang: Lang;
  path: Record<Lang, string>;
  page: InfoPage;
}) {
  const dict = getDict(lang);
  return (
    <PublicShell
      lang={lang}
      header={dict.header}
      skipLink={dict.skipLink}
      theme={dict.theme}
      langHref={path[OTHER_LANG[lang]]}
    >
      <article className="site-container info-page" aria-labelledby="info-title">
        <h1 id="info-title" className="type-display">
          {page.title}
        </h1>
        <p className="type-lede">{page.intro}</p>
        {page.sections.map((section) => (
          <section key={section.title}>
            <h2 className="type-h2">{section.title}</h2>
            {section.paragraphs?.map((text) => (
              <p key={text} className="type-corpo">
                {text}
              </p>
            ))}
            {section.items ? (
              <dl>
                {section.items.map(({ term, detail }) => (
                  <div key={term}>
                    <dt className="type-h4">{term}</dt>
                    <dd className="type-corpo">{detail}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </section>
        ))}
        <p className="type-corpo">
          {page.contact}{" "}
          <a href={`mailto:${SITE.email}`} className="text-link">
            {SITE.email}
          </a>
          .
        </p>
        <p className="type-nota text-secondary">{page.reviewed}</p>
      </article>
    </PublicShell>
  );
}
