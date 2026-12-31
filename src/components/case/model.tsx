import { ViewTransition } from "react";
import Headline from "@/components/Headline";
import type { CaseContents, CaseItem, CaseNote, CaseOpening, WhatIfs } from "@/content/case";
import type { TwoTone } from "@/content/dict/types";
import type { Lang } from "@/lib/i18n";
import { caseTitle } from "@/lib/motion";
import { More } from "./blocks";
import CaseIndex from "./CaseIndex";
import { CaseTextProvider } from "./CaseText";
import Rich from "./Rich";
import "./model.css";
import "./term.css";

/**
 * The page of a case: headline and picture, a summary to read in 30 seconds, then the
 * whole case with its index. All six cases use it.
 */
type CaseStudyProps = {
  id: string;
  /** Slug of the project, which ties the title to its entry in the list of cases. */
  slug: string;
  className?: string;
  lang: Lang;
  /** The notes of the case, in the order the text calls them. */
  notes: readonly CaseNote[];
  opening: CaseOpening;
  picture: React.ReactNode;
  contents: CaseContents;
  /** The topics of the parts that have several, by id of the part. */
  pieces: Record<string, readonly CaseItem[]>;
  /** One `Part` for each of `contents.parts`, in order. */
  children: React.ReactNode;
};

export function CaseStudy({
  id,
  slug,
  className = "",
  lang,
  notes,
  opening,
  picture,
  contents,
  pieces,
  children,
}: CaseStudyProps) {
  return (
    <CaseTextProvider lang={lang} notes={notes.map((note) => note.id)}>
      <article
        className={`case-study case-model ${className} site-container site-container--full`}
        aria-labelledby={`${id}-title`}
      >
        <div id="overview" className="case-opening">
          <Headline
            as="h1"
            id={`${id}-title`}
            subject={
              <ViewTransition name={caseTitle(slug)} share="case-title" default="none">
                <span className="case-name">{opening.subject}</span>
              </ViewTransition>
            }
            detail={opening.detail}
          />
          {picture}
          <dl className="case-brief">
            {opening.summary.map(({ term, detail }) => (
              <div key={term}>
                <dt className="type-nota text-secondary">{term}</dt>
                <dd className="type-corpo">
                  <Rich text={detail} />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="case-body">
          <CaseIndex
            label={contents.label}
            parts={[
              { id: "overview", label: contents.overview },
              ...contents.parts.map((part) => ({
                id: part.id,
                label: part.label,
                pieces: pieces[part.id],
              })),
            ]}
          />
          <div className="case-main">{children}</div>
        </div>
      </article>
    </CaseTextProvider>
  );
}

type SectionProps = {
  id: string;
  head: TwoTone;
  lede: string;
  /** What kind of evidence stands behind the section, in words. */
  evidence?: string;
  children?: React.ReactNode;
};

export function Section({ id, head, lede, evidence, children }: SectionProps) {
  return (
    <section id={id} className="case-chapter" aria-labelledby={`${id}-title`}>
      <Headline id={`${id}-title`} {...head} />
      <div className="case-chapter__intro">
        <p className="type-lede">
          <Rich text={lede} />
        </p>
        {evidence ? (
          <p className="type-nota text-secondary">
            <Rich text={evidence} />
          </p>
        ) : null}
      </div>
      {children}
    </section>
  );
}

/** Short points side by side: a name and a line each, with no box and no icon. */
export function Points({ items }: { items: readonly { title: string; detail: string }[] }) {
  return (
    <ul className="case-notes" data-count={items.length}>
      {items.map((item) => (
        <li key={item.title}>
          <h3 className="type-h5">{item.title}</h3>
          <p className="type-corpo text-secondary">
            <Rich text={item.detail} />
          </p>
        </li>
      ))}
    </ul>
  );
}

/** What could still go wrong, one case per block that opens. */
export function Questions({
  content: c,
}: {
  content: Pick<WhatIfs, "items" | "riskLabel" | "answerLabel">;
}) {
  return (
    <div className="case-questions">
      {c.items.map((item) => (
        <More key={item.title} title={item.title}>
          <dl>
            <dt className="type-nota text-secondary">{c.riskLabel}</dt>
            <dd>
              <Rich text={item.risk} />
            </dd>
            <dt className="type-nota text-secondary">{c.answerLabel}</dt>
            <dd>
              <Rich text={item.answer} />
            </dd>
          </dl>
          {item.look ? (
            <a href={`#${item.look.target}`} className="text-link">
              {item.look.label}
            </a>
          ) : null}
        </More>
      ))}
    </div>
  );
}
