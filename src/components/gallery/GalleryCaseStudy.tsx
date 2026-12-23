import {
  Cards,
  CaseStudy,
  Checklist,
  EstimateBox,
  Limits,
  More,
  Part,
  piecesOf,
  Section,
  WhatIfList,
} from "@/components/case/blocks";
import { fill } from "@/components/case/fill";
import "./gallery.css";

import MockGuide from "@/components/case/MockGuide";
import {
  bestTile,
  CLOSINGS,
  COMPOSITIONS,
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
  type GalleryTag,
} from "@/content/gallery/types";
import {
  IDENTIFIED_SITES,
  SYSTEMS,
} from "@/content/gallery/scale";
import { STARTING_MEDIA } from "@/content/gallery/media";
import { TRANSLATIONS } from "@/content/gallery/translations";
import BuildScene from "./BuildScene";
import CompositionSets from "./CompositionSets";
import Gallery from "./Gallery";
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

export default function GalleryCaseStudy({ content: c }: { content: GalleryContent }) {
  const worst = Math.round(worstCase(TILE_FORMATS) * 100);
  const tag = (kind: GalleryTag) => ({ kind, label: c.labels[kind] });

  return (
    <CaseStudy
      id="gg"
      slug="global-gallery"
      className="gg"
      cover={c.cover}
      contents={c.contents}
      pieces={piecesOf(c.contents, "build", "languages")}
      hero={
        <div className="gg-preview gg-overture">
          <Gallery
            slots={COMPOSITIONS[6]}
            items={STARTING_MEDIA[6].map((id) => ({ id, text: c.ui.library[id] }))}
            ui={c.ui}
            language={c.ui.language}
          />
        </div>
      }
    >
      <Part>
        <Section id="problem" kicker={c.problem.kicker} title={c.problem.title} tag={tag("research")}>
          <p className="type-lede">{c.problem.body}</p>
          <Reach content={c.problem.reach} />
          <ComponentsBySite content={c.problem.components} decimal={c.formats.decimal} />
          <More title={c.problem.methodTitle}>
            {c.problem.method.map((text) => (
              <p key={text}>{fill(text, { systems: SYSTEMS, sites: IDENTIFIED_SITES })}</p>
            ))}
          </More>
        </Section>

        <Section id="unify" kicker={c.unify.kicker} title={c.unify.title} tag={tag("context")}>
          <p className="type-lede">{c.unify.body}</p>
          <Unification content={c.unify} names={c.problem.components.names} />
          <Cards items={c.unify.audiences} icons={["globe", "component", "code"]} />
        </Section>
      </Part>

      <Part>
        <Section id="build" kicker={c.build.kicker} title={c.build.title} tag={tag("reconstruction")}>
          <p className="type-lede">{c.build.body}</p>
          <BuildScene content={c.build} sample={c.ui.library[STARTING_MEDIA[7][2]]} />
        </Section>

        <Section
          id="formats"
          kicker={c.formats.kicker}
          title={c.formats.title}
          tag={tag("reconstruction")}
        >
          <p className="type-lede">{c.formats.body}</p>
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

          <div className="case-group">
            <h3 className="type-h3">{c.formats.compareTitle}</h3>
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
            <More title={c.formats.methodTitle}>
              {c.formats.method.map((line) => (
                <p key={line}>{fill(line, { worst })}</p>
              ))}
            </More>
          </div>
        </Section>

        <Section
          id="compositions"
          kicker={c.compositions.kicker}
          title={c.compositions.title}
          tag={tag("reconstruction")}
        >
          <p className="type-lede">{c.compositions.body}</p>
          <CompositionSets content={c.compositions} ui={c.ui} />
          <p className="type-corpo case-measure">{c.compositions.rule}</p>
        </Section>
      </Part>

      <Part>
        <Section
          id="languages"
          kicker={c.languages.kicker}
          title={c.languages.title}
          tag={tag("exploration")}
        >
          <p className="type-lede">{c.languages.body}</p>
          <LanguageShowcase
            content={c.languages}
            decimal={c.formats.decimal}
            translations={TRANSLATIONS}
          />
          <div className="case-group">
            <h3 className="type-h3">{c.languages.changesTitle}</h3>
            <Cards
              items={c.languages.changes}
              icons={["mirror", "swipe", "wrap", "type", "speech", "device"]}
            />
          </div>
          <div className="case-group">
            <h3 className="type-h3">{c.languages.staysTitle}</h3>
            <Cards items={c.languages.stays} icons={["image", "grid", "lines"]} strong />
          </div>
          <More title={c.languages.tableTitle}>
            <div className="gg-scroll" role="region" aria-label={c.languages.tableTitle} tabIndex={0}>
              <table className="gg-table gg-table--text">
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
        </Section>

        <Section id="lines" kicker={c.lines.kicker} title={c.lines.title} tag={tag("exploration")}>
          <p className="type-lede">{c.lines.body}</p>
          <LineShowcase content={c.lines} ui={c.ui} />
          <Cards items={c.lines.rules} icons={["brand", "type", "image", "text"]} />
        </Section>
      </Part>

      <Part>
        <Section
          id="component"
          kicker={c.demo.kicker}
          title={c.demo.title}
          tag={tag("reconstruction")}
        >
          <p className="type-lede">{c.demo.body}</p>
          <MockGuide title={c.demo.stepsTitle} steps={c.demo.steps} />
          <GalleryBuilder ui={c.ui} translations={TRANSLATIONS} />
        </Section>

        <Section
          id="behaviour"
          kicker={c.behaviour.kicker}
          title={c.behaviour.title}
          tag={tag("exploration")}
        >
          <Cards
            items={c.behaviour.items}
            icons={["columns", "focus", "pause", "text", "expand", "keyboard"]}
          />
        </Section>
      </Part>

      <Part>
        <Section id="whatifs" kicker={c.whatifs.kicker} title={c.whatifs.title} tag={tag("exploration")}>
          <p className="type-lede">{c.whatifs.lede}</p>
          <WhatIfList content={c.whatifs} />
        </Section>
      </Part>

      <Part>
        <Section id="outcome" kicker={c.outcome.kicker} title={c.outcome.title} tag={tag("context")}>
          <p className="type-lede">{c.outcome.body}</p>
          <div className="case-outcome">
            <Checklist {...c.outcome.delivered} icon="check" />
            <Checklist {...c.outcome.added} icon="plus" />
          </div>
          <EstimateBox content={c.estimate} />
          <Limits title={c.outcome.limitsTitle} items={c.outcome.limits} />
        </Section>
      </Part>
    </CaseStudy>
  );
}
