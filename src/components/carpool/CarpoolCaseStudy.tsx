import {
  Cards,
  CaseStudy,
  Checklist,
  EstimateBox,
  Limits,
  Part,
  Quote,
  Section,
  Steps,
  Tag,
  WhatIfList,
} from "@/components/case/blocks";
import CasePhoto from "@/components/case/CasePhoto";
import { fill } from "@/components/case/fill";
import "./carpool.css";

import { FindingFigure } from "@/components/carpool/CarpoolScenes";
import type { CarpoolContent, EvidenceKind, Finding } from "@/content/carpool/types";

export default function CarpoolCaseStudy({ content: c }: { content: CarpoolContent }) {
  const tag = (kind: EvidenceKind) => ({ kind, label: c.labels[kind] });

  return (
    <CaseStudy
      id="cp"
      slug="carpool"
      className="cp"
      cover={c.cover}
      contents={c.contents}
      pieces={{
        findings: [
          ...c.findings.items.map(({ id, title }) => ({ id: `finding-${id}`, label: title })),
          ...c.contents.items.filter(({ id }) => id === "review"),
        ],
      }}
      hero={
        <CasePhoto
          src="/images/photos/parking.webp"
          alt={c.photos.parking}
          credit={c.photos.credit}
          className="case-wide"
        />
      }
    >
      <Part>
        <Section id="brief" kicker={c.brief.kicker} title={c.brief.statement} tag={tag("context")}>
          <p className="type-lede">{c.brief.body}</p>
          <Steps items={c.brief.chain.map((title) => ({ title }))} across={3} />
        </Section>

        <Section
          id="research"
          kicker={c.research.kicker}
          title={c.research.headline}
          tag={tag("research")}
        >
          <p className="type-lede">{c.research.intro}</p>
          <Cards items={c.research.activities} icons={["car", "speech", "review", "people"]} />
          <ParticipantTable c={c} />
        </Section>
      </Part>

      <Part>
        <Section id="findings" kicker={c.findings.kicker} title={c.findings.headline}>
          <p className="type-lede">{c.findings.intro}</p>
          {c.findings.items.map((finding, index) => (
            <FindingItem key={finding.id} c={c} finding={finding} index={index} />
          ))}
        </Section>

        <Section
          id="review"
          kicker={c.review.kicker}
          title={c.review.headline}
          tag={tag("research")}
        >
          <p className="type-lede">{c.review.intro}</p>
          <Cards items={c.review.themes} icons={["eye", "shield", "path", "text"]} />
        </Section>
      </Part>

      <Part>
        <Section
          id="turning"
          kicker={c.turning.kicker}
          title={c.turning.statement}
          tag={tag("research")}
        >
          <p className="type-lede">{c.turning.body}</p>
          <Quote text={c.turning.quote} lang={c.turning.quoteLang} strong>
            {c.turning.quoteSource}
          </Quote>
        </Section>

        <Section
          id="service"
          kicker={c.service.kicker}
          title={c.service.statement}
          tag={tag("inference")}
        >
          <p className="type-lede">{c.service.body}</p>
          <Steps
            items={c.service.steps.map((title, index) =>
              index === c.service.screenIndex
                ? { title, detail: c.service.screenLabel, marked: true }
                : { title },
            )}
            across={6}
          />
          <p className="type-nota text-secondary">{c.service.note}</p>
          <div className="case-outcome">
            <Checklist {...c.service.could} icon="check" />
            <Checklist {...c.service.couldNot} icon="cross" />
          </div>
        </Section>

        <Section
          id="investment"
          kicker={c.investment.kicker}
          title={c.investment.statement}
          tag={tag("context")}
        >
          <p className="type-lede">{c.investment.body}</p>
          <Steps items={c.investment.chain} across={5} />
          <p className="type-nota text-secondary case-measure">{c.investment.note}</p>
        </Section>
      </Part>

      <Part>
        <Section id="whatifs" kicker={c.whatifs.kicker} title={c.whatifs.title} tag={tag("exploration")}>
          <p className="type-lede">{c.whatifs.lede}</p>
          <WhatIfList content={c.whatifs} />
        </Section>
      </Part>

      <Part>
        <Section
          id="outcome"
          kicker={c.outcome.kicker}
          title={c.outcome.statement}
          tag={tag("context")}
        >
          <p className="type-lede">{c.outcome.body}</p>
          <dl className="cp-shift">
            <div>
              <dt className="type-nota">{c.outcome.beforeLabel}</dt>
              <dd className="type-h3">{c.outcome.before}</dd>
            </div>
            <div>
              <dt className="type-nota">{c.outcome.afterLabel}</dt>
              <dd className="type-h3">{c.outcome.after}</dd>
            </div>
          </dl>
          <div className="case-outcome">
            <Checklist {...c.outcome.delivered} icon="check" />
            <Checklist {...c.outcome.next} icon="arrow" />
          </div>
          <EstimateBox content={c.estimate} />
          <Limits title={c.outcome.limitsTitle} items={c.outcome.limits} />
        </Section>
      </Part>
    </CaseStudy>
  );
}

/** One finding: what it means, what backs it and what to do, then the screen. */
function FindingItem({ c, finding, index }: { c: CarpoolContent; finding: Finding; index: number }) {
  const f = c.findings;
  const titleId = `finding-${finding.id}-title`;
  const tag = (kind: EvidenceKind) => ({ kind, label: c.labels[kind] });

  return (
    <article id={`finding-${finding.id}`} className="cp-finding" aria-labelledby={titleId}>
      <header>
        <div className="case-section__head">
          <p className="type-meta text-secondary">
            {fill(f.position, { n: index + 1, total: f.items.length })}
          </p>
          <Tag {...tag("research")} />
        </div>
        <h3 id={titleId} className="type-h2">
          {finding.title}
        </h3>
        <p className="type-lede">
          {finding.implication} <Tag {...tag("inference")} />
        </p>
      </header>

      <div className="case-outcome">
        <Checklist title={f.evidenceLabel} items={finding.evidence} icon="dot" />
        <Checklist title={f.recommendationLabel} items={finding.recommendation} icon="arrow" />
      </div>

      {finding.quote ? (
        <Quote text={finding.quote.text} lang={finding.quote.lang}>
          {finding.quote.note}
        </Quote>
      ) : null}

      <FindingFigure
        finding={{
          scene: finding.scene,
          captionFound: finding.captionFound,
          captionExplored: finding.captionExplored,
          explore: finding.explore,
        }}
        ui={c.ui}
        labels={c.labels}
        view={{
          label: `${f.viewLabel}: ${finding.title}`,
          found: f.viewFound,
          explored: f.viewExplored,
          guide: f.exploreTitle,
        }}
      />
    </article>
  );
}

function ParticipantTable({ c }: { c: CarpoolContent }) {
  const r = c.research;
  const max = Math.max(
    ...r.participants.map((p) => Math.max(p.bookings ?? 0, p.cancellations)),
  );

  return (
    <figure className="cp-people">
      <figcaption className="type-h3">{r.participantsTitle}</figcaption>
      <table>
        <thead>
          <tr>
            <th scope="col">{r.headers.participant}</th>
            <th scope="col">{r.headers.bookings}</th>
            <th scope="col">{r.headers.cancellations}</th>
            <th scope="col">{r.headers.fines}</th>
          </tr>
        </thead>
        <tbody>
          {r.participants.map((p) => (
            <tr key={p.id}>
              <th scope="row">
                {r.participantPrefix} {p.id}
              </th>
              <td>
                <span className="cp-people__cell">
                  <span className="cp-people__num">{p.bookings ?? p.bookingsText}</span>
                  {p.bookings !== null ? (
                    <Marks count={p.bookings} max={max} kind="booking" />
                  ) : null}
                </span>
              </td>
              <td>
                <span className="cp-people__cell">
                  <span className="cp-people__num">{p.cancellations}</span>
                  <Marks count={p.cancellations} max={max} kind="cancel" />
                </span>
              </td>
              <td>
                <span className="cp-people__num">{p.fines}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="type-nota text-secondary">{r.caveat}</p>
    </figure>
  );
}

/** Decorative tally: the number beside it carries the value. */
function Marks({
  count,
  max,
  kind,
}: {
  count: number;
  max: number;
  kind: "booking" | "cancel";
}) {
  if (count === 0) return null;
  return (
    <span
      className={`cp-marks cp-marks--${kind}`}
      aria-hidden="true"
      style={{ "--cp-max": max } as React.CSSProperties}
    >
      {Array.from({ length: count }, (_, i) => (
        <span key={i} />
      ))}
    </span>
  );
}
