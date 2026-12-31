import { Checklist, EstimateSum, Limits, More, Part, Quote, Steps } from "@/components/case/blocks";
import CasePicture from "@/components/case/CasePicture";
import { CaseStudy, Points, Questions, Section } from "@/components/case/model";
import Notes from "@/components/case/Notes";
import Rich from "@/components/case/Rich";
import { term } from "@/content/marks";
import { fill } from "@/components/case/fill";
import "./carpool.css";

import { FindingFigure } from "@/components/carpool/CarpoolScenes";
import type { CarpoolContent, Finding } from "@/content/carpool/types";
import type { Lang } from "@/lib/i18n";

export default function CarpoolCaseStudy({ content: c, lang }: { content: CarpoolContent; lang: Lang }) {
  return (
    <CaseStudy
      id="cp"
      slug="carpool"
      className="cp"
      lang={lang}
      notes={c.notes}
      opening={c.opening}
      picture={
        <CasePicture
          name="carpool"
          height={1350}
          lang={lang}
          alt={c.opening.pictureAlt}
          caption={c.opening.disclosure}
        />
      }
      contents={c.contents}
      pieces={{
        findings: c.findings.items.map(({ id, title }) => ({ id: `finding-${id}`, label: title })),
      }}
    >
      <Part>
        <Section id="brief" head={c.brief.head} lede={c.brief.body} evidence={term("ev-context", c.labels.context)}>
          <Steps items={c.brief.chain.map((title) => ({ title }))} across={3} />
        </Section>

        <Section id="research" head={c.research.head} lede={c.research.intro} evidence={term("ev-research", c.labels.research)}>
          <Points items={c.research.activities} />
          <More title={c.research.participantsTitle}>
            <ParticipantTable c={c} />
          </More>
        </Section>
      </Part>

      <Part>
        <Section id="findings" head={c.findings.head} lede={c.findings.intro} evidence={c.labels.research}>
          {c.findings.items.map((finding, index) => (
            <FindingItem key={finding.id} c={c} finding={finding} index={index} />
          ))}
          <More title={c.review.title}>
            <p>
              <Rich text={c.review.intro} />
            </p>
            <div className="cp-themes">
              {c.review.themes.map((theme) => (
                <div key={theme.title}>
                  <h3 className="type-h5">{theme.title}</h3>
                  <ul>
                    {theme.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </More>
        </Section>
      </Part>

      <Part>
        <Section id="turning" head={c.turning.head} lede={c.turning.body} evidence={c.labels.research}>
          <Quote text={c.turning.quote} lang={c.turning.quoteLang} strong>
            {c.turning.quoteSource}
          </Quote>
          <div className="case-group">
            <h3 className="type-h4">{c.investment.title}</h3>
            <Steps items={c.investment.chain} across={5} />
            <p className="type-nota text-secondary case-measure">
              <Rich text={c.investment.note} />
            </p>
          </div>
        </Section>

        <Section id="service" head={c.service.head} lede={c.service.body} evidence={term("ev-inference", c.labels.inference)}>
          <Steps
            items={c.service.steps.map((title, index) =>
              index === c.service.screenIndex
                ? { title, detail: c.service.screenLabel, marked: true }
                : { title },
            )}
            across={6}
          />
          <p className="type-nota text-secondary">
            <Rich text={c.service.note} />
          </p>
          <div className="case-outcome">
            <Checklist {...c.service.could} />
            <Checklist {...c.service.couldNot} />
          </div>
        </Section>
      </Part>

      <Part>
        <Section id="whatifs" head={c.whatifs.head} lede={c.whatifs.lede} evidence={term("ev-exploration", c.labels.exploration)}>
          <Questions content={c.whatifs} />
        </Section>
      </Part>

      <Part>
        <Section id="outcome" head={c.outcome.head} lede={c.outcome.body} evidence={c.labels.context}>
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
            <Checklist {...c.outcome.delivered} />
            <Checklist {...c.outcome.next} />
          </div>
          <More title={`${c.estimate.tag}. ${c.estimate.title}`}>
            <EstimateSum content={c.estimate} />
          </More>
          <Limits title={c.outcome.limitsTitle} items={c.outcome.limits} />
          <Notes items={c.notes} lang={lang} />
        </Section>
      </Part>
    </CaseStudy>
  );
}

/** One finding: what it means, what backs it and what to do, then the screen. */
function FindingItem({ c, finding, index }: { c: CarpoolContent; finding: Finding; index: number }) {
  const f = c.findings;
  const titleId = `finding-${finding.id}-title`;

  return (
    <article id={`finding-${finding.id}`} className="cp-finding" aria-labelledby={titleId}>
      <header>
        <p className="type-nota text-secondary">
          {fill(f.position, { n: index + 1, total: f.items.length })}
        </p>
        <h3 id={titleId} className="type-h2">
          {finding.title}
        </h3>
        <p className="type-lede">
          <Rich text={finding.implication} />
        </p>
      </header>

      <div className="case-outcome">
        <Checklist title={f.evidenceLabel} items={finding.evidence} />
        <Checklist title={f.recommendationLabel} items={finding.recommendation} />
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
        labels={index === 0 ? { ...c.labels, reconstruction: term("ev-reconstruction", c.labels.reconstruction) } : c.labels}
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
    <div className="cp-people">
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
      <p className="type-nota text-secondary">
        <Rich text={r.caveat} />
      </p>
    </div>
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
