import "./evidence-tag.css";
import "./case.css";

import type { CaseContents, Estimate } from "@/content/case";
import Icon from "./Icon";
import Rich from "./Rich";

/** Pieces the chapters of every case are made of. The page itself is in `model.tsx`. */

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
            {step.detail ? (
              <p>
                <Rich text={step.detail} />
              </p>
            ) : null}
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
}: {
  title: string;
  items: readonly string[];
}) {
  return (
    <div className="case-checklist">
      <h3 className="type-h4">{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>
            <span>
              <Rich text={item} />
            </span>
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

/** A sum the project never made: what it assumes, then what it comes to. */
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
      <p className="type-nota text-secondary">
        <Rich text={c.note} />
      </p>
    </>
  );
}

export function Limits({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <div className="case-group">
      <h3 className="type-h4">{title}</h3>
      <ul className="case-limits case-measure">
        {items.map((item) => (
          <li key={item}>
            <span>
              <Rich text={item} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
