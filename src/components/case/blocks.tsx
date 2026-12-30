import "./evidence-tag.css";
import "./case.css";

import { ViewTransition } from "react";
import type { CaseContents, CaseItem, Estimate, WhatIfs } from "@/content/case";
import { caseTitle } from "@/lib/motion";
import CaseIndex from "./CaseIndex";
import CaseSpec from "./CaseSpec";
import Icon, { type IconName } from "./Icon";

/**
 * The parts every case study is made of. The page order lives here too, so the
 * cases open, navigate and read in the same way.
 */

type CaseStudyProps = {
  id: string;
  /** Slug of the project, which ties the title to its entry in the list of cases. */
  slug: string;
  className?: string;
  cover: {
    kicker: string;
    title: string;
    subtitle: string;
    lead: string;
    disclosure: string;
    resultLabel: string;
    result: string;
    /** Only figures the case documents. */
    numbers: readonly { value: string; label: string }[];
    facts: readonly { term: string; detail: string; tags?: boolean }[];
  };
  contents: CaseContents;
  /** The topics of the parts that have several, by id of the part. */
  pieces: Record<string, readonly CaseItem[]>;
  /** The picture that opens the overview. */
  hero: React.ReactNode;
  /** One `Part` for each of `contents.parts`, in order. */
  children: React.ReactNode;
};

export function CaseStudy({
  id,
  slug,
  className = "",
  cover,
  contents,
  pieces,
  hero,
  children,
}: CaseStudyProps) {
  const overview = (
    <div id="overview" className="case-overview">
      {hero}

        <div className="case-summary">
          <div className="case-result">
            <p className="type-meta text-secondary">{cover.resultLabel}</p>
            <p className="type-h3">{cover.result}</p>
          </div>
          <ul className="case-numbers">
            {cover.numbers.map((item) => (
              <li key={item.label}>
                <span className="case-figure">{item.value}</span>
                {item.label}
              </li>
            ))}
          </ul>
          <CaseSpec rows={cover.facts} />
        </div>
    </div>
  );

  return (
    <article
      className={`case-study ${className} site-container site-container--wide`}
      aria-labelledby={`${id}-title`}
    >
      <header className="case-cover">
        <p className="type-meta text-secondary">{cover.kicker}</p>
        <h1 id={`${id}-title`} className="type-display">
          <ViewTransition name={caseTitle(slug)} share="case-title" default="none">
            <span className="case-name">{cover.title}</span>
          </ViewTransition>
        </h1>
        <p className="case-cover__subtitle type-h2">{cover.subtitle}</p>
        <div className="case-cover__lead">
          <p className="type-lede">{cover.lead}</p>
          <p className="type-nota text-secondary case-measure">{cover.disclosure}</p>
        </div>
      </header>

      <div className="case-body">
        <CaseIndex
          label={contents.label}
          parts={[
            { id: "overview", label: contents.overview, icon: "eye" },
            ...contents.parts.map((part) => ({ ...part, pieces: pieces[part.id] })),
          ]}
        />
        <div className="case-main">
          {overview}
          {children}
        </div>
      </div>
    </article>
  );
}

/** What one part of the case holds: its sections, one after the other. */
export function Part({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

/** The sections of each part, from its first to the start of the next. */
export function piecesOf({ parts, items }: CaseContents, ...ids: string[]) {
  return Object.fromEntries(
    ids.map((id) => {
      const at = parts.findIndex((part) => part.id === id);
      const start = items.findIndex((item) => item.id === id);
      const end = items.findIndex((item) => item.id === parts[at + 1]?.id);
      return [id, items.slice(start, end < 0 ? undefined : end)];
    }),
  );
}

/** What kind of evidence stands behind a block, in words. */
export type EvidenceTag = { kind: string; label: string };

export function Tag({ kind, label }: EvidenceTag) {
  return <span className={`evidence-tag evidence-tag--${kind}`}>{label}</span>;
}

export function Section({
  id,
  kicker,
  title,
  tag,
  children,
}: {
  id: string;
  kicker: string;
  title: string;
  tag?: EvidenceTag;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="case-section" aria-labelledby={`${id}-title`}>
      <div className="case-section__head">
        <p className="type-meta text-secondary">{kicker}</p>
        {tag ? <Tag {...tag} /> : null}
      </div>
      <h2 id={`${id}-title`} className="type-h1">
        {title}
      </h2>
      {children}
    </section>
  );
}

type CardItem = { title: string; detail?: string; points?: readonly string[] };

/** One idea per card: an icon, a name and a line, or a few short points. */
export function Cards({
  items,
  icons,
  strong = false,
}: {
  items: readonly CardItem[];
  icons: readonly IconName[];
  /** Ink background, for what has to stand out from the cards around it. */
  strong?: boolean;
}) {
  return (
    <ul className={`case-cards ${strong ? "case-cards--strong" : ""}`} data-count={items.length}>
      {items.map((item, index) => (
        <li key={item.title}>
          <Icon name={icons[index]} />
          <div>
            <h3 className="type-h5">{item.title}</h3>
            {item.detail ? <p>{item.detail}</p> : null}
            {item.points ? (
              <ul className="case-points">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}

type Step = {
  title: string;
  detail?: string;
  /** Filled mark, for the steps the text is about. */
  marked?: boolean;
};

/** Steps in order, joined by a line: down on a phone, across on a desktop. */
export function Steps({ items, across }: { items: readonly Step[]; across: number }) {
  return (
    <ol className="case-steps" style={{ "--across": across } as React.CSSProperties}>
      {items.map((step, index) => (
        <li key={step.title} data-marked={step.marked || undefined}>
          <span className="case-steps__mark" aria-hidden="true">
            {index + 1}
          </span>
          <div className="case-steps__text">
            <p className="case-steps__title">{step.title}</p>
            {step.detail ? <p>{step.detail}</p> : null}
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Quote({
  text,
  lang,
  strong = false,
  children,
}: {
  text: string;
  /** Set when the quote is not in the page language. */
  lang?: string;
  strong?: boolean;
  /** Where the words come from. */
  children: React.ReactNode;
}) {
  return (
    <figure className={`case-quote ${strong ? "case-quote--strong" : ""}`}>
      <blockquote lang={lang}>
        <p className={strong ? "type-h1" : "type-h4"}>{text}</p>
      </blockquote>
      <figcaption className="type-nota">{children}</figcaption>
    </figure>
  );
}

export function Checklist({
  title,
  items,
  icon,
}: {
  title: string;
  items: readonly string[];
  icon?: IconName;
}) {
  return (
    <div className="case-checklist">
      <h3 className="type-h4">{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>
            {icon ? <Icon name={icon} /> : null}
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Detail for whoever wants it, one press away. */
export function More({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="case-more">
      <summary>
        {title}
        <Icon name="plus" />
      </summary>
      <div>{children}</div>
    </details>
  );
}

/** Questions the project left open: what would go wrong, and what the design would do. */
export function WhatIfList({ content: c }: { content: WhatIfs }) {
  return (
    <ul className="case-whatifs">
      {c.items.map((item) => (
        <li key={item.title}>
          <h3 className="type-h4">{item.title}</h3>
          <dl>
            <div>
              <dt className="type-nota">{c.riskLabel}</dt>
              <dd>{item.risk}</dd>
            </div>
            <div>
              <dt className="type-nota">{c.answerLabel}</dt>
              <dd>{item.answer}</dd>
            </div>
          </dl>
          {item.look ? (
            <a href={`#${item.look.target}`}>
              {item.look.label} <Icon name="arrow" inline />
            </a>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

/** A sum the project never made: what it assumes, then what it comes to. */
export function EstimateBox({ content: c }: { content: Estimate }) {
  return (
    <div className="case-group">
      <div className="case-section__head">
        <h3 className="type-h4">{c.title}</h3>
        <Tag kind="estimate" label={c.tag} />
      </div>
      <EstimateSum content={c} />
    </div>
  );
}

export function EstimateSum({ content: c }: { content: Estimate }) {
  return (
    <>
      <div className="case-estimate">
        <div>
          <p className="type-nota text-secondary">{c.assumptionsLabel}</p>
          <dl>
            {c.assumptions.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p>
          <span className="case-figure">{c.value}</span> {c.result}
        </p>
      </div>
      <p className="type-nota text-secondary">{c.note}</p>
    </>
  );
}

export function Limits({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <div className="case-group">
      <h3 className="type-h4">{title}</h3>
      <ul className="case-limits case-measure">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
