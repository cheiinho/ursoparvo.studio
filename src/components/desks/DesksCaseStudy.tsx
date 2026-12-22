import {
  Cards,
  CaseStudy,
  Checklist,
  Limits,
  Part,
  piecesOf,
  Section,
  Steps,
} from "@/components/case/blocks";
import Icon from "@/components/case/Icon";
import MockGuide from "@/components/case/MockGuide";
import { mockClass } from "@/components/mock/frame";
import type { Comparison, DesksContent, DesksEvidence } from "@/content/desks/types";
import BookingFound from "./BookingFound";
import BookingImproved from "./BookingImproved";
import Compare from "./Compare";
import { EmailFound, EmailImproved, FixedFound, GuestsFound, PresenceFound, PresenceImproved } from "./screens";
import FixedImproved from "./FixedImproved";
import GuestsImproved from "./GuestsImproved";
import Plan from "./Plan";
import ReportsImproved from "./ReportsImproved";
import "./desks.css";

export default function DesksCaseStudy({ content: c }: { content: DesksContent }) {
  const tag = (kind: DesksEvidence) => ({ kind, label: c.labels[kind] });
  const compare = (topic: Comparison, found: React.ReactNode, improved: React.ReactNode) => (
    <>
      <div className="case-outcome">
        <Checklist title={c.compare.issues} items={topic.issues} icon="cross" />
        <Checklist title={c.compare.changes} items={topic.changes} icon="arrow" />
      </div>
      <Compare
        words={c.compare}
        labels={{ found: c.labels.reconstruction, improved: c.labels.exploration }}
        captions={{ found: topic.captionFound, improved: topic.captionImproved }}
        guide={topic.guide}
        found={found}
        improved={improved}
      />
    </>
  );

  return (
    <CaseStudy
      id="dk"
      className="dk"
      cover={c.cover}
      contents={c.contents}
      pieces={piecesOf(c.contents, "brief", "day", "fixed", "guests")}
      hero={
        <figure className="dk-hero case-wide">
          <div className={`dk-hero__stage ${mockClass("desks")}`} role="img" aria-label={c.hero.alt}>
            <Plan words={c.day.improved} free={["002", "005", "011", "014", "016", "021"]} chosen="014" />
          </div>
          <figcaption className="type-nota text-secondary">{c.hero.caption}</figcaption>
        </figure>
      }
    >
      <Part>
        <Section id="brief" kicker={c.brief.kicker} title={c.brief.headline} tag={tag("context")}>
          <p className="type-lede">{c.brief.body}</p>
          <dl className="dk-shift">
            <div>
              <dt className="type-nota">{c.brief.beforeLabel}</dt>
              <dd className="type-h3">{c.brief.before}</dd>
            </div>
            <div>
              <dt className="type-nota">{c.brief.afterLabel}</dt>
              <dd className="type-h3">{c.brief.after}</dd>
            </div>
          </dl>
        </Section>

        <Section id="scenarios" kicker={c.scenarios.kicker} title={c.scenarios.headline} tag={tag("context")}>
          <p className="type-lede">{c.scenarios.body}</p>
          <Cards
            items={c.scenarios.items}
            icons={["day", "undo", "people", "path", "lines", "alert", "stop", "target", "away"]}
          />
        </Section>
      </Part>

      <Part>
        <Section id="review" kicker={c.review.kicker} title={c.review.headline} tag={tag("inference")}>
          <p className="type-lede">{c.review.body}</p>
          <Cards items={c.review.themes} icons={["repeat", "eye", "shield", "speech"]} />
          <Checklist title={c.review.keepTitle} items={c.review.keep} icon="check" />
        </Section>
      </Part>

      <Part>
        <Section id="day" kicker={c.day.kicker} title={c.day.headline} tag={tag("inference")}>
          <p className="type-lede">{c.day.body}</p>
          {compare(c.day, <BookingFound t={c.day.found} />, <BookingImproved t={c.day.improved} />)}
          <Variants t={c.day.states} />
        </Section>

        <Section id="presence" kicker={c.presence.kicker} title={c.presence.headline} tag={tag("inference")}>
          <p className="type-lede">{c.presence.body}</p>
          {compare(
            c.presence,
            <PresenceFound t={c.presence.found} />,
            <PresenceImproved t={c.presence.improved} />,
          )}
        </Section>
      </Part>

      <Part>
        <Section id="fixed" kicker={c.fixed.kicker} title={c.fixed.headline} tag={tag("requirement")}>
          <p className="type-lede">{c.fixed.body}</p>
          <Steps items={c.fixed.rules} across={4} />
          {compare(
            c.fixed,
            <FixedFound t={c.fixed.found} />,
            <FixedImproved t={c.fixed.improved} locale={c.locale} />,
          )}
        </Section>

        <Section id="messages" kicker={c.messages.kicker} title={c.messages.headline} tag={tag("inference")}>
          <p className="type-lede">{c.messages.body}</p>
          {compare(c.messages, <EmailFound t={c.messages.found} />, <EmailImproved t={c.messages.improved} />)}
          <EmailMap t={c.messages.map} />
        </Section>
      </Part>

      <Part>
        <Section id="guests" kicker={c.guests.kicker} title={c.guests.headline} tag={tag("inference")}>
          <p className="type-lede">{c.guests.body}</p>
          {compare(c.guests, <GuestsFound t={c.guests.found} />, <GuestsImproved t={c.guests.improved} />)}
        </Section>

        <Section id="reports" kicker={c.reports.kicker} title={c.reports.headline} tag={tag("illustrative")}>
          <p className="type-lede">{c.reports.body}</p>
          <Cards items={c.reports.points} icons={["lines", "shield", "device"]} />
          <figure className="dk-figure">
            <MockGuide title={c.compare.guide} steps={c.reports.guide} />
            <span className="evidence-tag">{c.labels.exploration}</span>
            <div className={`dk-stage ${mockClass("desks")}`}>
              <ReportsImproved t={c.reports.ui} locale={c.locale} />
            </div>
            <figcaption className="type-nota text-secondary">{c.reports.caption}</figcaption>
          </figure>
        </Section>
      </Part>

      <Part>
        <Section id="outcome" kicker={c.outcome.kicker} title={c.outcome.headline} tag={tag("inference")}>
          <p className="type-lede">{c.outcome.body}</p>
          <div className="case-outcome">
            <Checklist {...c.outcome.delivered} icon="check" />
            <Checklist {...c.outcome.learned} icon="arrow" />
          </div>
          <Limits title={c.outcome.limitsTitle} items={c.outcome.limits} />
        </Section>
      </Part>
    </CaseStudy>
  );
}

/** How many variants the card had in each situation: one mark for each. */
function Variants({ t }: { t: DesksContent["day"]["states"] }) {
  return (
    <figure className="dk-table">
      <figcaption className="type-h4">{t.title}</figcaption>
      <table>
        <thead>
          <tr>
            <th scope="col">{t.situation}</th>
            {t.columns.map((column) => (
              <th key={column} scope="col">{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {t.rows.map((row) => (
            <tr key={row.name}>
              <th scope="row">{row.name}</th>
              {row.counts.map((count, index) => (
                <td key={t.columns[index]} data-label={t.columns[index]}>
                  {count ? (
                    <span className="dk-count">
                      {count}
                      <span aria-hidden="true">
                        {Array.from({ length: count }, (_, i) => <i key={i} />)}
                      </span>
                    </span>
                  ) : (
                    <span className="text-secondary">{t.none}</span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="type-nota text-secondary">{t.note}</p>
    </figure>
  );
}

function EmailMap({ t }: { t: DesksContent["messages"]["map"] }) {
  return (
    <figure className="dk-table">
      <figcaption className="type-h4">{t.title}</figcaption>
      <table>
        <thead>
          <tr>
            <th scope="col">{t.subject}</th>
            {t.tones.map((tone) => (
              <th key={tone} scope="col">{tone}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {t.rows.map((row) => (
            <tr key={row.name}>
              <th scope="row">{row.name}</th>
              {row.cells.map((cell, index) => (
                <td key={t.tones[index]} data-label={t.tones[index]}>
                  {cell.length ? (
                    <ul>
                      {cell.map((name) => (
                        <li key={name}>
                          <Icon name="mail" inline />
                          {name}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <span className="text-secondary">{t.none}</span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
