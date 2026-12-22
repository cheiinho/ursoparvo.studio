import "../case/evidence-tag.css";
import "./gallery.css";

import CaseSpec from "@/components/case/CaseSpec";
import MockGuide from "@/components/case/MockGuide";
import {
  bestTile,
  CLOSINGS,
  COMPOSITIONS,
  FORMAT_LIST,
  FORMATS,
  heightOf,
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
import { inLanguage } from "./layout-style";
import LanguageShowcase from "./LanguageShowcase";

const percent = (value: number) => `${Math.round(value * 100)}%`;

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

function Columns({ items }: { items: readonly { title: string; detail: string }[] }) {
  return (
    <ul className="gg-columns">
      {items.map((item) => (
        <li key={item.title}>
          <h3 className="type-h4">{item.title}</h3>
          <p>{item.detail}</p>
        </li>
      ))}
    </ul>
  );
}

function FormatShape({ format }: { format: Format }) {
  const [w, h] = FORMATS[format];
  const size = 24 / Math.max(w, h);
  return (
    <svg className="gg-format" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <rect
        x={(24 - w * size) / 2}
        y={(24 - h * size) / 2}
        width={w * size}
        height={h * size}
        className={`gg-shape gg-shape--${format.replace(":", "x")}`}
      />
    </svg>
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
        <CaseSpec rows={c.cover.facts} />
        <div className="gg-result">
          <p className="type-meta text-secondary">{c.cover.resultLabel}</p>
          <p className="type-h3">{c.cover.result}</p>
        </div>
        <p className="type-nota text-secondary gg-measure">{c.cover.disclosure}</p>
        <nav className="gg-contents" aria-label={c.contents.label}>
          <ol>
            {c.contents.items.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="text-link">
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </header>

      <div className="gg-preview">
        <Gallery
          slots={COMPOSITIONS[6]}
          items={STARTING_MEDIA[6].map((id) => ({ id, text: c.ui.library[id] }))}
          ui={c.ui}
          language={c.ui.language}
        />
      </div>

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
          <Columns items={c.problem.costs} />
        </div>
      </Section>

      <Section
        id="challenge"
        kicker={c.challenge.kicker}
        title={c.challenge.title}
        tag={tag("context")}
      >
        <p className="type-lede">{c.challenge.body}</p>
        <Columns items={c.challenge.teams} />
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
        <div className="gg-scroll" role="region" aria-label={c.formats.tableLabel} tabIndex={0}>
          <table className="gg-table">
            <caption className="sr-only">{c.formats.tableLabel}</caption>
            <thead>
              <tr>
                <th scope="col">{c.formats.headers.format}</th>
                <th scope="col">{c.formats.headers.height}</th>
                <th scope="col">{c.formats.headers.tile}</th>
                <th scope="col">{c.formats.headers.kept}</th>
              </tr>
            </thead>
            <tbody>
              {FORMAT_LIST.map((format) => {
                const tile = bestTile(format, TILE_FORMATS);
                const height = heightOf(format);
                return (
                  <tr key={format}>
                    <th scope="row">
                      <span className="gg-table__format">
                        <FormatShape format={format} />
                        {format}
                      </span>
                    </th>
                    <td>
                      {Number.isInteger(height)
                        ? height
                        : height.toFixed(1).replace(".", c.formats.decimal)}
                    </td>
                    <td>{tile}</td>
                    <td>{percent(kept(format, tile))}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="gg-group">
          <h3 className="type-h3">{c.formats.compareTitle}</h3>
          <p className="type-corpo gg-measure">{c.formats.compareBody}</p>
          <div className="gg-scroll" role="region" aria-label={c.formats.compareTitle} tabIndex={0}>
            <table className="gg-table">
              <caption className="sr-only">{c.formats.compareTitle}</caption>
              <thead>
                <tr>
                  <th scope="col">{c.formats.compareHeaders.trio}</th>
                  <th scope="col">{c.formats.compareHeaders.worst}</th>
                  <th scope="col">{c.formats.compareHeaders.closings}</th>
                  <th scope="col">{c.formats.compareHeaders.portrait}</th>
                  <th scope="col">{c.formats.compareHeaders.counts}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">{TALL_TRIO.join(" · ")}</th>
                  <td>{percent(worstCase(TALL_TRIO))}</td>
                  <td>{CLOSINGS.tall.total}</td>
                  <td>{CLOSINGS.tall.portrait}</td>
                  <td>{CLOSINGS.tall.counts.join(", ")}</td>
                </tr>
                <tr>
                  <th scope="row">{TILE_FORMATS.join(" · ")}</th>
                  <td>{percent(worstCase(TILE_FORMATS))}</td>
                  <td>{CLOSINGS.chosen.total}</td>
                  <td>{CLOSINGS.chosen.portrait}</td>
                  <td>{CLOSINGS.chosen.counts.join(", ")}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="type-corpo gg-measure">{c.formats.conclusion}</p>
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
        <LanguageShowcase content={c.languages} translations={TRANSLATIONS} />
        <div className="gg-group">
          <h3 className="type-h3">{c.languages.tableTitle}</h3>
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
        </div>
        <div className="gg-group">
          <h3 className="type-h3">{c.languages.changesTitle}</h3>
          <Columns items={c.languages.changes} />
        </div>
        <div className="gg-group">
          <h3 className="type-h3">{c.languages.staysTitle}</h3>
          <Columns items={c.languages.stays} />
        </div>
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
        <Columns items={c.behaviour.items} />
      </Section>

      <Section id="outcome" kicker={c.outcome.kicker} title={c.outcome.title} tag={tag("context")}>
        <p className="type-lede">{c.outcome.body}</p>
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
