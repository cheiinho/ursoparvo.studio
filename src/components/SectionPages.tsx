import { MotionLink } from "@/components/ui-motion";
import { GraphicList, ProductCards } from "@/components/WorkIndex";
import type { Dict } from "@/content/dict/types";
import { PROJECT_PATH, type Lang } from "@/lib/i18n";

/** The Product section: every product case study, with its documented facts. */
export function ProductSection({ dict, lang }: { dict: Dict; lang: Lang }) {
  return (
    <>
      <header className="site-container home-lead">
        <h1 className="type-display">{dict.product.title}</h1>
        <p className="type-lede measure text-secondary">{dict.product.lede}</p>
      </header>
      <div className="site-container site-container--wide work-bleed">
        <ProductCards
          lang={lang}
          facts={dict.home.projectFacts}
          openLabel={dict.home.openCaseStudy}
          headingLevel="h2"
        />
      </div>
    </>
  );
}

/**
 * The Graphic section. It is its own index, apart from the product case
 * studies, and lists only published work: no stand-in projects.
 */
export function GraphicSection({ dict, lang }: { dict: Dict; lang: Lang }) {
  return (
    <>
      <header className="site-container home-lead">
        <h1 className="type-display">{dict.graphic.title}</h1>
        <p className="type-lede measure text-secondary">{dict.graphic.lede}</p>
      </header>
      <div className="site-container work-bleed graphic-index">
        <ul className="graphic-disciplines" aria-label={dict.graphic.title}>
          {dict.graphic.disciplines.map((discipline) => (
            <li key={discipline} className="type-heading">
              {discipline}
            </li>
          ))}
        </ul>
        <GraphicList lang={lang} empty={dict.graphic.status} />
        <MotionLink
          href={PROJECT_PATH[lang]}
          className="home-cta"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        >
          {dict.graphic.contact}
        </MotionLink>
      </div>
    </>
  );
}
