import "../case/evidence-tag.css";
import "./gallery.css";

import CaseSpec from "@/components/case/CaseSpec";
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
import { STARTING_MEDIA } from "@/content/gallery/media";
import { TRANSLATIONS } from "@/content/gallery/translations";
import BuildScene from "./BuildScene";
import CompositionMap from "./CompositionMap";
import CompositionSets from "./CompositionSets";
import Gallery from "./Gallery";
import { fill } from "./fill";
import GalleryBuilder from "./GalleryBuilder";
import Icon, { type IconName } from "./Icon";
import { inLanguage } from "./layout-style";
import LanguageShowcase from "./LanguageShowcase";
import SectionNav from "./SectionNav";

const worstCase = (trio: readonly Format[]) =>
  Math.min(...FORMAT_LIST.map((source) => kept(source, bestTile(source, trio))));

function Section({
  id,
  kicker,
  title,
  tag,
  children,
}: {
  id: string;
  kicker: string;
  title: string;
  tag: { kind: GalleryTag; labels: Record<GalleryTag, string> };
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="gg-section" aria-labelledby={`${id}-title`}>
      <div className="gg-section__head">
        <p className="type-meta text-secondary">{kicker}</p>
        <span className={`evidence-tag evidence-tag--${tag.kind}`}>{tag.labels[tag.kind]}</span>
      </div>
      <h2 id={`${id}-title`} className="type-h1">
        {title}
      </h2>
      {children}
    </section>
  );
}

type Item = { title: string; detail: string };

/** One idea per card: an icon, a name and a line. */
function Cards({
  items,
  icons,
  strong = false,
}: {
  items: readonly Item[];
  icons: readonly IconName[];
  /** Ink background, for what has to stand out from the cards around it. */
  strong?: boolean;
}) {
  return (
    <ul className={`gg-cards ${strong ? "gg-cards--strong" : ""}`}>
      {items.map((item, index) => (
        <li key={item.title}>
          <Icon name={icons[index]} />
          <div>
            <h3 className="type-h5">{item.title}</h3>
            <p>{item.detail}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Detail for whoever wants it, one press away. */
function More({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="gg-more">
      <summary>
        {title}
        <Icon name="plus" />
      </summary>
      <div>{children}</div>
    </details>
  );
}

function Checklist({ title, items, icon }: { title: string; items: readonly string[]; icon: IconName }) {
  return (
    <div className="gg-checklist">
      <h3 className="type-h4">{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>
            <Icon name={icon} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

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
        <span className="gg-figure">{closings.total}</span> {c.closings}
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
  const tag = (kind: GalleryTag) => ({ kind, labels: c.labels });

  return (
    <article className="gg site-container site-container--wide" aria-labelledby="gg-title">
      <header className="gg-cover">
        <p className="type-meta text-secondary">{c.cover.kicker}</p>
        <h1 id="gg-title" className="type-display">
          {c.cover.title}
        </h1>
        <p className="gg-cover__subtitle type-h2">{c.cover.subtitle}</p>
        <p className="type-lede">{c.cover.lead}</p>
        <p className="type-nota text-secondary gg-measure">{c.cover.disclosure}</p>
      </header>

      <div className="gg-preview">
        <Gallery
          slots={COMPOSITIONS[6]}
          items={STARTING_MEDIA[6].map((id) => ({ id, text: c.ui.library[id] }))}
          ui={c.ui}
          language={c.ui.language}
        />
      </div>

      <div className="gg-summary">
        <div className="gg-result">
          <p className="type-meta text-secondary">{c.cover.resultLabel}</p>
          <p className="type-h3">{c.cover.result}</p>
        </div>
        <ul className="gg-numbers">
          {c.cover.numbers.map((item) => (
            <li key={item.label}>
              <span className="gg-figure">{item.value}</span>
              {item.label}
            </li>
          ))}
        </ul>
        <CaseSpec rows={c.cover.facts} />
      </div>

      <SectionNav label={c.contents.label} items={c.contents.items} />

      <Section id="problem" kicker={c.problem.kicker} title={c.problem.title} tag={tag("context")}>
        <p className="type-lede">{c.problem.body}</p>
        <figure className="gg-shift">
          <div>
            <p className="gg-label">{c.problem.beforeLabel}</p>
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
            <p className="gg-label">{c.problem.afterLabel}</p>
            <CompositionMap slots={COMPOSITIONS[8]} />
          </div>
          <figcaption className="type-nota text-secondary">{c.problem.caption}</figcaption>
        </figure>
        <div className="gg-group">
          <p className="gg-label">
            {c.problem.costsTitle}{" "}
            <span className="evidence-tag evidence-tag--inference">{c.labels.inference}</span>
          </p>
          <Cards items={c.problem.costs} icons={["brand", "repeat", "fix"]} />
        </div>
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

        <div className="gg-group">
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
        <p className="type-corpo gg-measure">{c.compositions.rule}</p>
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
        <div className="gg-group">
          <h3 className="type-h3">{c.languages.changesTitle}</h3>
          <Cards
            items={c.languages.changes}
            icons={["mirror", "swipe", "wrap", "type", "speech", "device"]}
          />
        </div>
        <div className="gg-group">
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
        <div className="gg-outcome">
          <Checklist {...c.outcome.delivered} icon="check" />
          <Checklist {...c.outcome.added} icon="plus" />
        </div>
        <div className="gg-group">
          <h3 className="type-h4">{c.outcome.limitsTitle}</h3>
          <ul className="gg-limits gg-measure">
            {c.outcome.limits.map((limit) => (
              <li key={limit}>{limit}</li>
            ))}
          </ul>
        </div>
      </Section>
    </article>
  );
}
