import CasePhoto from "@/components/case/CasePhoto";
import type { ReactNode } from "react";
import EvidenceLabel from "@/components/intraday/EvidenceLabel";
import Scene from "@/components/intraday/Scene";
import type { IntradayContent } from "@/content/intraday/types";
import "../case/evidence-tag.css";
import "./intraday.css";

type Props = { content: IntradayContent };

function More({ label, children }: { label: string; children: ReactNode }) {
  return (
    <details className="ix-more">
      <summary>{label}</summary>
      <div className="ix-more__body">{children}</div>
    </details>
  );
}

export default function IntradayCaseStudy({ content }: Props) {
  return (
    <article className="intraday">
      <header id="cover" className="intraday-field intraday-field--system ix-hero">
        <div className="ix-hero__inner">
          <p className="ix-hero__kicker">{content.cover.kicker}</p>
          <h1 className="ix-hero__title">{content.cover.title}</h1>
          <p className="ix-hero__thesis">{content.cover.thesis}</p>
          <dl className="ix-summary">
            {content.cover.summary.map((item) => (
              <div key={item.term}>
                <dt>{item.term}</dt>
                <dd>{item.detail}</dd>
              </div>
            ))}
          </dl>
          <dl className="ix-hero__meta">
            <div>
              <dt>{content.caseUi.domain}</dt>
              <dd>{content.cover.domain}</dd>
            </div>
            <div>
              <dt>{content.caseUi.surfaces}</dt>
              <dd>{content.caseUi.surfacesValue}</dd>
            </div>
            <div>
              <dt>{content.caseUi.anonymity}</dt>
              <dd>{content.cover.anonymity}</dd>
            </div>
          </dl>
          <nav className="ix-toc" aria-label={content.experience.label}>
            <p className="ix-toc__label">{content.experience.label}</p>
            <ol className="ix-toc__list">
              {content.experience.solutions.map((solution, index) => (
                <li key={solution.id}>
                  <a href={`#${solution.id}`}>
                    <span className="ix-toc__num" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {solution.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </header>

      <section id="problem" className="ix-problem" aria-labelledby="problem-heading">
        <div className="ix-problem__inner">
          <div className="ix-problem__head">
            <h2 id="problem-heading" className="ix-notes__kicker">
              {content.problem.heading}
            </h2>
            <p className="ix-problem__lede">{content.problem.lede}</p>
          </div>
          <blockquote className="ix-story">
            <p>{content.problem.story}</p>
            <cite>
              <EvidenceLabel kind="requirement" text={content.labels.requirement} />
            </cite>
          </blockquote>
          <dl className="ix-facts">
            {content.problem.facts.map((fact) => (
              <div key={fact.term}>
                <dt>{fact.term}</dt>
                <dd>{fact.detail}</dd>
              </div>
            ))}
          </dl>
          <p className="ix-problem__note">{content.problem.undefinedNote}</p>
        </div>
      </section>

      <CasePhoto
        src="/images/photos/sea.webp"
        alt={content.photos.sea}
        credit={content.photos.credit}
        className="ix-photo"
      />

      <section id="product" className="ix-stage" aria-labelledby="solutions-heading">
        <div className="ix-stage__inner">
          <div className="ix-stage__head">
            <h2 id="solutions-heading" className="ix-stage__heading">
              {content.experience.heading}
            </h2>
            <p className="ix-stage__lede">{content.experience.lede}</p>
            <p className="ix-recon">
              <span className="evidence-tag evidence-tag--reconstruction">{content.labels.reconstruction}</span>
              <span>{content.frame.sentence}</span>
            </p>
          </div>

          {content.experience.solutions.map((solution, index) => (
            <Scene key={solution.id} content={content} solution={solution} position={index + 1} />
          ))}
        </div>
      </section>

      <CasePhoto
        src="/images/photos/waves.webp"
        alt={content.photos.waves}
        credit={content.photos.credit}
        className="ix-photo"
      />

      <section id="decisions" className="ix-notes" aria-labelledby="decisions-heading">
        <div className="ix-notes__inner">
          <div className="ix-notes__head">
            <h2 id="decisions-heading" className="ix-notes__kicker">
              {content.outcome.heading}
            </h2>
            <p className="ix-notes__lede">{content.outcome.lede}</p>
          </div>
          <div className="ix-ledger">
            <div className="ix-ledger__row">
              <div className="ix-ledger__label">
                <h3>{content.target.label}</h3>
                <EvidenceLabel kind="requirement" text={content.labels.requirement} />
              </div>
              <div className="ix-ledger__body">
                <p>{content.target.body}</p>
              </div>
            </div>
            <div className="ix-ledger__row">
              <div className="ix-ledger__label">
                <h3>{content.validation.heading}</h3>
              </div>
              <div className="ix-ledger__body">
                <p>{content.validation.paragraphs[0]}</p>
                <More label={content.caseUi.sessionsMore}>
                  <EvidenceLabel kind="context" text={content.labels.context} />
                  <p>{content.validation.paragraphs[1]}</p>
                  <p>{content.validation.paragraphs[2]}</p>
                </More>
              </div>
            </div>
            <div className="ix-ledger__row">
              <div className="ix-ledger__label">
                <h3>{content.reflection.heading}</h3>
              </div>
              <div className="ix-ledger__body">
                <p>{content.reflection.body}</p>
              </div>
            </div>
            <div className="ix-ledger__row">
              <div className="ix-ledger__label">
                <h3>{content.caseUi.notDocumented}</h3>
              </div>
              <div className="ix-ledger__body">
                <ul className="ix-ledger__list">
                  {content.outcome.unknowns.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <More label={content.caseUi.briefMore}>
            <EvidenceLabel kind="designDecision" text={content.labels.designDecision} />
            <p>{content.outcome.design}</p>
            <EvidenceLabel kind="requirement" text={content.labels.requirement} />
            <p className="ix-more__story">{content.brief.story}</p>
            <ul className="ix-more__list">
              {content.brief.constraints.map((item) => (
                <li key={item.summary}>{item.body}</li>
              ))}
            </ul>
            <p>{content.brief.note}</p>
            <EvidenceLabel kind="inference" text={content.labels.inference} />
            <p>{content.system.message}</p>
            <p>{content.system.algorithm}</p>
            <p>{content.system.lowVolume}</p>
            <p>{content.decisionOne.conflict}</p>
            <p>{content.decisionTwo.message}</p>
            <p>{content.decisionThree.message}</p>
            <p>{content.plan.body[1]}</p>
          </More>
        </div>
      </section>
    </article>
  );
}
