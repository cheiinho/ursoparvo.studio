import "./carpool.css";

import { FindingFigure } from "@/components/carpool/CarpoolScenes";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/carbon";
import ParticipantChartLazy from "@/components/carpool/ParticipantChartLazy";
import type { CarpoolContent, EvidenceKind } from "@/content/carpool/types";

type Props = { content: CarpoolContent };

function Tag({
  kind,
  labels,
}: {
  kind: EvidenceKind;
  labels: Record<EvidenceKind, string>;
}) {
  return <span className={`cp-tag cp-tag--${kind}`}>{labels[kind]}</span>;
}

function Section({
  id,
  kicker,
  title,
  titleClass = "cp-statement",
  tag,
  children,
  className = "",
}: {
  id: string;
  kicker: string;
  title: string;
  titleClass?: string;
  tag?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`cp-section ${className}`} aria-labelledby={`${id}-title`}>
      <div className="cp-section__head">
        <p className="cp-kicker type-meta">{kicker}</p>
        {tag}
      </div>
      <h2 id={`${id}-title`} className={titleClass}>
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function CarpoolCaseStudy({ content: c }: Props) {
  const L = c.labels;

  return (
    <article className="cp site-container" aria-labelledby="cp-title">
      {/* Cover */}
      <header className="cp-cover">
        <p className="cp-kicker type-meta">{c.cover.kicker}</p>
        <h1 id="cp-title" className="cp-cover__title">
          {c.cover.title}
          <span className="cp-cover__subtitle">{c.cover.subtitle}</span>
        </h1>
        <p className="cp-cover__lead type-lede">{c.cover.lead}</p>

        <dl className="cp-facts">
          {c.cover.facts.map((fact) => (
            <div key={fact.term}>
              <dt className="type-meta">{fact.term}</dt>
              <dd>{fact.detail}</dd>
            </div>
          ))}
        </dl>

        <div className="cp-result">
          <p className="cp-result__label type-meta">{c.cover.resultLabel}</p>
          <p className="cp-result__text">{c.cover.result}</p>
        </div>

        <p className="cp-disclosure type-nota">{c.cover.disclosure}</p>

        <nav className="cp-contents" aria-label={c.contents.label}>
          <p className="type-meta" aria-hidden="true">
            {c.contents.label}
          </p>
          <ol>
            {c.contents.items.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ol>
        </nav>
      </header>

      {/* 01 Brief */}
      <Section
        id="brief"
        kicker={c.brief.kicker}
        title={c.brief.statement}
        tag={<Tag kind="context" labels={L} />}
      >
        <p className="cp-body type-lede">{c.brief.body}</p>
        <figure className="cp-chain" aria-labelledby="brief-chain">
          <figcaption id="brief-chain" className="type-meta">
            {c.brief.chainLabel}
          </figcaption>
          <ol>
            {c.brief.chain.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </figure>
        <p className="cp-body cp-emphasis">{c.brief.turn}</p>
      </Section>

      {/* 02 Research */}
      <Section
        id="research"
        kicker={c.research.kicker}
        title={c.research.headline}
        titleClass="cp-heading"
        tag={<Tag kind="research" labels={L} />}
      >
        <p className="cp-body type-lede">{c.research.intro}</p>
        <ol className="cp-methods">
          {c.research.activities.map((activity, index) => (
            <li key={activity.title}>
              <span className="cp-methods__index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="cp-methods__title">{activity.title}</h3>
              <p>{activity.detail}</p>
            </li>
          ))}
        </ol>

        <ParticipantTable c={c} />
      </Section>

      {/* 03 Turning point */}
      <Section
        id="turning"
        className="cp-turning"
        titleClass="cp-display"
        kicker={c.turning.kicker}
        title={c.turning.statement}
        tag={<Tag kind="research" labels={L} />}
      >
        <figure className="cp-quote">
          <blockquote lang={c.turning.quoteLang}>
            <p>“{c.turning.quote}”</p>
          </blockquote>
          <figcaption className="type-nota">{c.turning.quoteSource}</figcaption>
        </figure>
        <p className="cp-body type-lede">{c.turning.body}</p>
      </Section>

      {/* 04 Findings */}
      <Section
        id="findings"
        kicker={c.findings.kicker}
        title={c.findings.headline}
        titleClass="cp-heading"
      >
        <p className="cp-body type-lede">{c.findings.intro}</p>
        <ol className="cp-findings">
          {c.findings.items.map((finding, index) => (
            <li key={finding.id} id={`finding-${finding.id}`} className="cp-finding">
              <article aria-labelledby={`finding-${finding.id}-title`}>
                <p className="cp-finding__num" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 id={`finding-${finding.id}-title`} className="cp-finding__title">
                  {finding.title}
                </h3>

                <div className="cp-finding__grid">
                  <div className="cp-finding__text">
                    <div className="cp-finding__block">
                      <h4 className="type-meta">
                        {c.findings.evidenceLabel} <Tag kind="research" labels={L} />
                      </h4>
                      <ul className="cp-list">
                        {finding.evidence.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>

                    {finding.quote ? (
                      <figure className="cp-quote cp-quote--small">
                        <blockquote lang={finding.quote.lang}>
                          <p>“{finding.quote.text}”</p>
                        </blockquote>
                        {finding.quote.note ? (
                          <figcaption className="type-nota">{finding.quote.note}</figcaption>
                        ) : null}
                      </figure>
                    ) : null}

                    <div className="cp-finding__block">
                      <h4 className="type-meta">
                        {c.findings.implicationLabel} <Tag kind="inference" labels={L} />
                      </h4>
                      <p>{finding.implication}</p>
                    </div>
                    <div className="cp-finding__block">
                      <h4 className="type-meta">
                        {c.findings.recommendationLabel} <Tag kind="research" labels={L} />
                      </h4>
                      <p>{finding.recommendation}</p>
                    </div>
                  </div>

                  <FindingFigure
                    finding={{
                      scene: finding.scene,
                      captionFound: finding.captionFound,
                      captionExplored: finding.captionExplored,
                    }}
                    ui={c.ui}
                    labels={L}
                    view={{
                      label: `${c.findings.viewLabel}: ${finding.title}`,
                      found: c.findings.viewFound,
                      explored: c.findings.viewExplored,
                    }}
                  />
                </div>
              </article>
            </li>
          ))}
        </ol>
      </Section>

      {/* 05 Expert review */}
      <Section
        id="review"
        kicker={c.review.kicker}
        title={c.review.headline}
        titleClass="cp-heading"
        tag={<Tag kind="research" labels={L} />}
      >
        <p className="cp-body type-lede">{c.review.intro}</p>
        <div className="cp-themes">
          {c.review.themes.map((theme) => (
            <section key={theme.title} aria-label={theme.title}>
              <h3 className="cp-themes__title">{theme.title}</h3>
              <ul className="cp-list">
                {theme.examples.map((example) => (
                  <li key={example}>{example}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Section>

      {/* 06 Service model */}
      <Section
        id="service"
        kicker={c.service.kicker}
        title={c.service.statement}
        tag={<Tag kind="inference" labels={L} />}
      >
        <p className="cp-body type-lede">{c.service.body}</p>
        <figure className="cp-service">
          <ol>
            {c.service.steps.map((step, index) => (
              <li
                key={step}
                className={index === c.service.screenIndex ? "is-screen" : undefined}
              >
                <span className="cp-service__index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="cp-service__step">{step}</span>
                {index === c.service.screenIndex ? (
                  <span className="cp-service__flag">{c.service.screenLabel}</span>
                ) : null}
              </li>
            ))}
          </ol>
          <figcaption className="type-nota">{c.service.note}</figcaption>
        </figure>
      </Section>

      {/* 07 Boundaries */}
      <Section
        id="scope"
        kicker={c.scope.kicker}
        title={c.scope.headline}
        titleClass="cp-heading"
        tag={<Tag kind="inference" labels={L} />}
      >
        <div className="cp-scope">
          <div className="cp-scope__col cp-scope__col--can">
            <h3 className="type-meta">{c.scope.could.title}</h3>
            <ul>
              {c.scope.could.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="cp-scope__col cp-scope__col--cannot">
            <h3 className="type-meta">{c.scope.couldNot.title}</h3>
            <ul>
              {c.scope.couldNot.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* 08 Investment */}
      <Section
        id="investment"
        kicker={c.investment.kicker}
        title={c.investment.statement}
        titleClass="cp-heading cp-heading--large"
        tag={<Tag kind="context" labels={L} />}
      >
        <ol className="cp-invest">
          {c.investment.chain.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p className="cp-note type-nota">{c.investment.note}</p>
      </Section>

      {/* 09 Outcome */}
      <section id="outcome" className="cp-section cp-outcome" aria-labelledby="outcome-title">
        <p className="cp-kicker type-meta">{c.outcome.kicker}</p>
        <h2 id="outcome-title" className="cp-display">
          {c.outcome.statement}
        </h2>
        <div className="cp-shift">
          <div>
            <p className="type-meta">{c.outcome.beforeLabel}</p>
            <p className="cp-shift__q cp-shift__q--before">{c.outcome.before}</p>
          </div>
          <span className="cp-shift__arrow" aria-hidden="true">
            →
          </span>
          <div>
            <p className="type-meta">{c.outcome.afterLabel}</p>
            <p className="cp-shift__q">{c.outcome.after}</p>
          </div>
        </div>
        <p className="cp-body type-lede">{c.outcome.body}</p>

        <div className="cp-outcome__cols">
          <div>
            <h3 className="type-meta">{c.outcome.deliveredTitle}</h3>
            <ul className="cp-list cp-list--check">
              {c.outcome.delivered.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="type-meta">{c.outcome.nextTitle}</h3>
            <ul className="cp-list">
              {c.outcome.next.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="cp-note type-nota">{c.outcome.nextNote}</p>
          </div>
        </div>
      </section>

      {/* Reflection */}
      <section id="reflection" className="cp-section cp-reflection" aria-labelledby="reflection-title">
        <h2 id="reflection-title" className="cp-kicker type-meta">
          {c.reflection.kicker}
        </h2>
        {c.reflection.paragraphs.map((paragraph) => (
          <p key={paragraph} className="cp-body type-lede">
            {paragraph}
          </p>
        ))}
        <h3 className="type-meta">{c.reflection.limitsTitle}</h3>
        <ul className="cp-list">
          {c.reflection.limits.map((limit) => (
            <li key={limit}>{limit}</li>
          ))}
        </ul>
        <p className="cp-disclosure type-nota">{c.cover.disclosure}</p>
      </section>
    </article>
  );
}

function ParticipantTable({ c }: { c: CarpoolContent }) {
  const r = c.research;

  return (
    <figure className="cp-people">
      <figcaption>
        <span className="cp-people__title">{r.participantsTitle}</span>
        <span className="type-nota"> {r.participantsIntro}</span>
      </figcaption>
      <ParticipantChartLazy
        rows={r.participants.map(({ id, bookings, cancellations }) => ({ id, bookings, cancellations }))}
        prefix={r.participantPrefix}
        bookingsLabel={r.headers.bookings}
        cancellationsLabel={r.headers.cancellations}
        axisLabel={r.headers.count}
        title={r.participantsTitle}
      />
      <p className="cp-note type-nota">{r.chartNote}</p>
      <TableContainer className="cp-people__table">
        <Table size="md" useZebraStyles={false} tabIndex={0} aria-label={r.participantsTitle}>
          <TableHead>
            <TableRow>
              <TableHeader scope="col">{r.headers.participant}</TableHeader>
              <TableHeader scope="col">{r.headers.bookings}</TableHeader>
              <TableHeader scope="col">{r.headers.cancellations}</TableHeader>
              <TableHeader scope="col">{r.headers.fines}</TableHeader>
            </TableRow>
          </TableHead>
          <TableBody>
            {r.participants.map((p) => (
              <TableRow key={p.id}>
                <TableHeader scope="row">
                  {r.participantPrefix} {p.id}
                </TableHeader>
                <TableCell>{p.bookings ?? p.bookingsText}</TableCell>
                <TableCell>{p.cancellations}</TableCell>
                <TableCell>{p.fines}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <p className="cp-people__summary">{r.participantsSummary}</p>
      <p className="cp-note type-nota">{r.caveat}</p>
    </figure>
  );
}
