import {
  Cards,
  CaseStudy,
  Checklist,
  Limits,
  More,
  Section,
  Tag,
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
import { AREAS, kindsPerPage, LINKED_MARKETS, SCALE } from "@/content/gallery/scale";
import { STARTING_MEDIA } from "@/content/gallery/media";
import { TRANSLATIONS } from "@/content/gallery/translations";
import BuildScene from "./BuildScene";
import CompositionMap from "./CompositionMap";
import CompositionSets from "./CompositionSets";
import Gallery from "./Gallery";
import GalleryBuilder from "./GalleryBuilder";
import { inLanguage } from "./layout-style";
import LanguageShowcase from "./LanguageShowcase";
import LineShowcase from "./LineShowcase";
import { ScaleDashboard, ScaleSimulator } from "./ScaleDashboard";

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

/** Four unrelated gallery patterns: x, y, width, height on a 12 by 8 field. */
const SKETCHES = {
  carousel: [
    [0, 1, 1.5, 6],
    [2, 0, 8, 8],
    [10.5, 1, 1.5, 6],
  ],
  uniform: [0, 1, 2, 3, 4, 5].map((i) => [(i % 3) * 4.15, i > 2 ? 4.15 : 0, 3.7, 3.85]),
  list: [0, 1, 2].flatMap((i) => [
    [0, i * 2.8, 3.4, 2.4],
    [4, i * 2.8 + 0.4, 7, 0.4],
    [4, i * 2.8 + 1.3, 5, 0.4],
  ]),
  hero: [[0, 0, 12, 5.4], ...[0, 1, 2, 3].map((i) => [i * 3.1, 5.8, 2.7, 2.2])],
} as const;

export default function GalleryCaseStudy({ content: c }: { content: GalleryContent }) {
  const worst = Math.round(worstCase(TILE_FORMATS) * 100);
  const tag = (kind: GalleryTag) => ({ kind, label: c.labels[kind] });

  return (
    <CaseStudy
      id="gg"
      className="gg"
      cover={c.cover}
      contents={c.contents}
      hero={
        <div className="gg-preview">
          <Gallery
            slots={COMPOSITIONS[6]}
            items={STARTING_MEDIA[6].map((id) => ({ id, text: c.ui.library[id] }))}
            ui={c.ui}
            language={c.ui.language}
          />
        </div>
      }
    >
      <Section id="problem" kicker={c.problem.kicker} title={c.problem.title} tag={tag("context")}>
        <p className="type-lede">{c.problem.body}</p>
        <figure className="gg-shift">
          <div>
            <p className="case-label">{c.problem.beforeLabel}</p>
            <ul className="gg-shift__before">
              {(Object.keys(SKETCHES) as (keyof typeof SKETCHES)[]).map((key, index) => (
                <li key={key}>
                  <svg viewBox="0 0 12 8" aria-hidden="true">
                    {SKETCHES[key].map(([x, y, w, h]) => (
                      <rect
                        key={`${x}-${y}`}
                        x={x}
                        y={y}
                        width={w}
                        height={h}
                        className="gg-shape"
                      />
                    ))}
                  </svg>
                  <p className="type-nota">
                    {c.problem.market} {String.fromCharCode(65 + index)}
                    <span className="text-secondary"> · {c.problem.sketches[key]}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="case-label">{c.problem.afterLabel}</p>
            <CompositionMap slots={COMPOSITIONS[8]} />
          </div>
          <figcaption className="type-nota text-secondary">{c.problem.caption}</figcaption>
        </figure>
        <div className="case-group">
          <p className="case-label">
            {c.problem.costsTitle}{" "}
            <Tag {...tag("inference")} />
          </p>
          <Cards items={c.problem.costs} icons={["brand", "repeat", "fix"]} />
        </div>
      </Section>

      <Section id="scale" kicker={c.scale.kicker} title={c.scale.title} tag={tag("research")}>
        <p className="type-lede">{c.scale.body}</p>
        <ScaleDashboard content={c.scale} decimal={c.formats.decimal} />
        <div className="case-group">
          <div className="case-section__head">
            <h3 className="type-h3">{c.scale.simulator.title}</h3>
            <Tag kind="inference" label={c.scale.simulator.tag} />
          </div>
          <ScaleSimulator content={c.scale} />
        </div>
        <More title={c.scale.tableTitle}>
          <div className="gg-scroll" role="region" aria-label={c.scale.tableTitle} tabIndex={0}>
            <table className="gg-table">
              <caption className="sr-only">{c.scale.tableTitle}</caption>
              <thead>
                <tr>
                  <th scope="col">{c.scale.headers.area}</th>
                  <th scope="col">{c.scale.headers.pages}</th>
                  <th scope="col">{c.scale.headers.withGallery}</th>
                  <th scope="col">{c.scale.headers.average}</th>
                </tr>
              </thead>
              <tbody>
                {AREAS.map((area) => (
                  <tr key={area}>
                    <th scope="row">{c.scale.areas[area]}</th>
                    <td>{SCALE[area].pages}</td>
                    <td>{SCALE[area].withGallery}</td>
                    <td>{kindsPerPage(SCALE[area]).toFixed(1).replace(".", c.formats.decimal)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </More>
        <More title={c.scale.methodTitle}>
          {c.scale.method.map((text) => (
            <p key={text}>{fill(text, { markets: LINKED_MARKETS })}</p>
          ))}
        </More>
      </Section>

      <Section
        id="challenge"
        kicker={c.challenge.kicker}
        title={c.challenge.title}
        tag={tag("context")}
      >
        <p className="type-lede">{c.challenge.body}</p>
        <Cards items={c.challenge.teams} icons={["component", "image", "code"]} />
      </Section>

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
        <Cards items={c.lines.rules} icons={["brand", "type", "grid"]} />
      </Section>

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

      <Section id="outcome" kicker={c.outcome.kicker} title={c.outcome.title} tag={tag("context")}>
        <p className="type-lede">{c.outcome.body}</p>
        <div className="case-outcome">
          <Checklist {...c.outcome.delivered} icon="check" />
          <Checklist {...c.outcome.added} icon="plus" />
        </div>
        <Limits title={c.outcome.limitsTitle} items={c.outcome.limits} />
      </Section>
    </CaseStudy>
  );
}
