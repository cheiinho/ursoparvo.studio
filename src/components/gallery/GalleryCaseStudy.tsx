import { Checklist, EstimateSum, Limits, More, Part, piecesOf } from "@/components/case/blocks";
import { CaseStudy, Points, Questions, Section } from "@/components/case/model";
import Notes from "@/components/case/Notes";
import Rich from "@/components/case/Rich";
import { term } from "@/content/marks";
import CasePicture from "@/components/case/CasePicture";
import type { Lang } from "@/lib/i18n";
import { fill } from "@/components/case/fill";
import "./gallery.css";

import MockGuide from "@/components/case/MockGuide";
import {
  bestTile,
  CLOSINGS,
  COUNTS,
  FORMAT_LIST,
  FORMATS,
  kept,
  TALL_TRIO,
  TILE_FORMATS,
  type Format,
} from "@/content/gallery/layout";
import {
  LANGUAGE_LIST,
  LANGUAGES,
  type GalleryContent,
} from "@/content/gallery/types";
import {
  IDENTIFIED_SITES,
  SYSTEMS,
} from "@/content/gallery/scale";
import { STARTING_MEDIA } from "@/content/gallery/media";
import { TRANSLATIONS } from "@/content/gallery/translations";
import BuildScene from "./BuildScene";
import CompositionSets from "./CompositionSets";
import GalleryBuilder from "./GalleryBuilder";
import { inLanguage } from "./layout-style";
import LanguageShowcase from "./LanguageShowcase";
import LineShowcase from "./LineShowcase";
import { ComponentsBySite, Reach } from "./ScaleDashboard";
import Unification from "./Unification";

const worstCase = (trio: readonly Format[]) =>
  Math.min(...FORMAT_LIST.map((source) => kept(source, bestTile(source, trio))));

const FIELD = 40;

/** A source file in outline, with the part a tile keeps filled in. */
function CropShape({ source, tile }: { source: Format; tile: Format }) {
  const [w, h] = FORMATS[source];
  const [tw, th] = FORMATS[tile];
  const size = FIELD / Math.max(w, h);
  const fit = Math.min(w / tw, h / th) * size;
  const box = (width: number, height: number) => ({
    x: (FIELD - width) / 2,
    y: (FIELD - height) / 2,
    width,
    height,
  });
  return (
    <svg className="gg-crop" viewBox={`-1 -1 ${FIELD + 2} ${FIELD + 2}`} aria-hidden="true">
      <rect {...box(tw * fit, th * fit)} className={`gg-shape gg-shape--${tile.replace(":", "x")}`} />
      <rect {...box(w * size, h * size)} className="gg-crop__source" />
    </svg>
  );
}

function Trio({
  name,
  trio,
  closings,
  content: c,
  chosen = false,
}: {
  name: string;
  trio: readonly Format[];
  closings: { total: number; portrait: number; counts: readonly number[] };
  content: GalleryContent["formats"];
  chosen?: boolean;
}) {
  return (
    <li className={`gg-trio ${chosen ? "gg-trio--chosen" : ""}`}>
      <p className="gg-trio__name">{name}</p>
      <ul className="gg-trio__formats">
        {trio.map((format) => (
          <li key={format}>
            <CropShape source={format} tile={format} />
            {format}
          </li>
        ))}
      </ul>
      <p>
        <span className="case-figure">{closings.total}</span> {c.closings}
      </p>
      <p className="type-nota">{fill(c.portrait, { n: closings.portrait })}</p>
      <div className="gg-trio__counts">
        <p className="type-nota">
          {c.counts}
          <span className="sr-only">: {closings.counts.join(", ")}</span>
        </p>
        <ol aria-hidden="true">
          {COUNTS.map((count) => (
            <li key={count} data-fits={closings.counts.includes(count) || undefined}>
              {count}
            </li>
          ))}
        </ol>
      </div>
    </li>
  );
}

export default function GalleryCaseStudy({ content: c, lang }: { content: GalleryContent; lang: Lang }) {
  const worst = Math.round(worstCase(TILE_FORMATS) * 100);

  return (
    <CaseStudy
      id="gg"
      slug="global-gallery"
      className="gg"
      lang={lang}
      notes={c.notes}
      opening={c.opening}
      picture={
        <CasePicture
          name="gallery-2"
          height={1268}
          lang={lang}
          alt={c.opening.pictureAlt}
          caption={c.opening.disclosure}
        />
      }
      contents={c.contents}
      pieces={piecesOf(c.contents, "build", "languages")}
    >
      <Part>
        <Section id="problem" head={c.problem.head} lede={c.problem.body} evidence={term("ev-measured", c.labels.research)}>
          <ComponentsBySite content={c.problem.components} decimal={c.formats.decimal} />
          <More title={c.problem.methodTitle}>
            <Reach content={c.problem.reach} />
            {c.problem.method.map((text) => (
              <p key={text}>
                <Rich text={fill(text, { systems: SYSTEMS, sites: IDENTIFIED_SITES })} />
              </p>
            ))}
          </More>
        </Section>

        <Section id="unify" head={c.unify.head} lede={c.unify.body} evidence={term("ev-context", c.labels.context)}>
          <Unification content={c.unify} names={c.problem.components.names} />
          <Points items={c.unify.audiences} />
        </Section>
      </Part>

      <Part>
        <Section id="build" head={c.build.head} lede={c.build.body} evidence={term("ev-reconstruction", c.labels.reconstruction)}>
          <BuildScene content={c.build} sample={c.ui.library[STARTING_MEDIA[7][2]]} />
        </Section>

        <Section id="formats" head={c.formats.head} lede={c.formats.body} evidence={c.labels.reconstruction}>
          <ul className="gg-sources" aria-label={c.formats.sourcesLabel}>
            {FORMAT_LIST.map((format) => {
              const tile = bestTile(format, TILE_FORMATS);
              return (
                <li key={format}>
                  <CropShape source={format} tile={tile} />
                  <div>
                    <p className="type-h4">{format}</p>
                    <p className="type-nota">{fill(c.formats.into, { tile })}</p>
                    <p className="type-nota text-secondary">
                      {fill(c.formats.kept, { kept: Math.round(kept(format, tile) * 100) })}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>

          <More title={c.formats.compareTitle}>
            <ul className="gg-trios">
              <Trio
                name={c.formats.original}
                trio={TALL_TRIO}
                closings={CLOSINGS.tall}
                content={c.formats}
              />
              <Trio
                name={c.formats.chosen}
                trio={TILE_FORMATS}
                closings={CLOSINGS.chosen}
                content={c.formats}
                chosen
              />
            </ul>
            <h3 className="type-h5">{c.formats.methodTitle}</h3>
            {c.formats.method.map((line) => (
              <p key={line}>
                <Rich text={fill(line, { worst })} />
              </p>
            ))}
          </More>
        </Section>

        <Section
          id="compositions"
          head={c.compositions.head}
          lede={c.compositions.body}
          evidence={c.labels.reconstruction}
        >
          <CompositionSets content={c.compositions} ui={c.ui} />
          <p className="type-corpo case-measure">
            <Rich text={c.compositions.rule} />
          </p>
        </Section>
      </Part>

      <Part>
        <Section
          id="languages"
          head={c.languages.head}
          lede={c.languages.body}
          evidence={term("ev-exploration", c.labels.exploration)}
        >
          <LanguageShowcase
            content={c.languages}
            decimal={c.formats.decimal}
            translations={TRANSLATIONS}
          />
          <div className="case-group">
            <h3 className="type-h4">{c.languages.staysTitle}</h3>
            <dl className="gg-stays">
              {c.languages.stays.map((item) => (
                <div key={item.title}>
                  <dt className="type-h5">{item.title}</dt>
                  <dd className="type-corpo text-secondary">
                    <Rich text={item.detail} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="case-questions">
            <More title={c.languages.changesTitle}>
              <Points items={c.languages.changes} />
            </More>
            <More title={c.languages.tableTitle}>
              <div className="gg-scroll" role="region" aria-label={c.languages.tableTitle} tabIndex={0}>
                <table className="gg-table gg-table--ink">
                  <caption className="sr-only">{c.languages.tableTitle}</caption>
                  <thead>
                    <tr>
                      <th scope="col">{c.languages.headers.language}</th>
                      <th scope="col">{c.languages.headers.headline}</th>
                      <th scope="col">{c.languages.headers.direction}</th>
                      <th scope="col">{c.languages.headers.breaks}</th>
                      <th scope="col">{c.languages.headers.type}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {LANGUAGE_LIST.map((language) => {
                      const { name, tag: code, dir, size, leading } = LANGUAGES[language];
                      return (
                        <tr key={language}>
                          <th scope="row" lang={code}>
                            {name}
                          </th>
                          <td>
                            <span className="gg-script" {...inLanguage(language)}>
                              {TRANSLATIONS[language].library.display.headline}
                            </span>
                          </td>
                          <td>{c.languages.direction[dir]}</td>
                          <td>{c.languages.breaks[language]}</td>
                          <td>
                            {fill(c.languages.type, {
                              size: Math.round(size * 100),
                              leading: String(leading).replace(".", c.formats.decimal),
                            })}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </More>
          </div>
        </Section>

        <Section id="lines" head={c.lines.head} lede={c.lines.body} evidence={c.labels.exploration}>
          <LineShowcase content={c.lines} ui={c.ui} />
          <More title={c.lines.rulesTitle}>
            <Points items={c.lines.rules} />
          </More>
        </Section>
      </Part>

      <Part>
        <Section id="component" head={c.demo.head} lede={c.demo.body} evidence={c.labels.reconstruction}>
          <MockGuide title={c.demo.stepsTitle} steps={c.demo.steps} />
          <GalleryBuilder ui={c.ui} translations={TRANSLATIONS} />
        </Section>

        <Section id="behaviour" head={c.behaviour.head} lede={c.behaviour.lede} evidence={c.labels.exploration}>
          <Points items={c.behaviour.items} />
        </Section>
      </Part>

      <Part>
        <Section id="whatifs" head={c.whatifs.head} lede={c.whatifs.lede} evidence={c.labels.exploration}>
          <Questions content={c.whatifs} />
        </Section>
      </Part>

      <Part>
        <Section id="outcome" head={c.outcome.head} lede={c.outcome.body} evidence={c.labels.context}>
          <div className="case-outcome">
            <Checklist {...c.outcome.delivered} />
            <Checklist {...c.outcome.added} />
          </div>
          <More title={`${c.estimate.tag}. ${c.estimate.title}`}>
            <EstimateSum content={c.estimate} />
          </More>
          <Limits title={c.outcome.limitsTitle} items={c.outcome.limits} />
          <Notes items={c.notes} lang={lang} />
        </Section>
      </Part>
    </CaseStudy>
  );
}
