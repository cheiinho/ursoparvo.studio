import {
  Cards,
  CaseStudy,
  Checklist,
  EstimateBox,
  Limits,
  Part,
  piecesOf,
  Section,
  Steps,
  WhatIfList,
} from "@/components/case/blocks";
import Icon from "@/components/case/Icon";
import { mockClass } from "@/components/mock/frame";
import type { DesksContent, DesksEvidence } from "@/content/desks/types";
import Booking from "./Booking";
import DayCard from "./DayCard";
import Emails from "./Emails";
import Figure from "./Figure";
import FixedDesk from "./FixedDesk";
import Guests from "./Guests";
import Reports from "./Reports";
import Vehicle from "./Vehicle";
import { Alert, CardVersions, PresenceScreen } from "./parts";
import "./desks.css";

const NOTICE_ICON = { info: "speech", alert: "alert", stop: "shield" } as const;

export default function DesksCaseStudy({ content: c }: { content: DesksContent }) {
  const tag = (kind: DesksEvidence) => ({ kind, label: c.labels[kind] });
  const guide = (steps: readonly string[]) => ({ title: c.guide, steps });
  const { words, days, office, floor } = c.day.ui;
  const blank = { needsDesk: true, desk: "021", booked: null } as const;

  return (
    <CaseStudy
      id="dk"
      slug="desk-booking"
      className="dk"
      cover={c.cover}
      contents={c.contents}
      pieces={piecesOf(c.contents, "brief", "process", "day", "fixed", "messages", "guests")}
      hero={
        <figure className="dk-hero case-wide">
          <div className={`dk-hero__stage ${mockClass("desks")}`} role="img" aria-label={c.hero.alt}>
            <div className="dk-hero__cards" inert>
              {days.slice(0, 4).map((info, index) => (
                <DayCard
                  key={info.date}
                  t={words}
                  info={info}
                  day={{ ...blank, place: info.place, booked: index === 1 ? "desk" : null }}
                />
              ))}
            </div>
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
            icons={["day", "undo", "people", "path", "lines", "alert", "cross", "target", "away"]}
          />
        </Section>

        <Section
          id="requirements"
          kicker={c.requirements.kicker}
          title={c.requirements.headline}
          tag={tag("requirement")}
        >
          <p className="type-lede">{c.requirements.body}</p>
          <div className="dk-rules">
            {c.requirements.groups.map((group) => (
              <section key={group.target} aria-labelledby={`rules-${group.target}`}>
                <h3 id={`rules-${group.target}`} className="type-h4">{group.title}</h3>
                <dl>
                  {group.items.map((item) => (
                    <div key={item.title}>
                      <dt>{item.title}</dt>
                      <dd>{item.detail}</dd>
                    </div>
                  ))}
                </dl>
                <a href={`#${group.target}`}>
                  {group.link} <Icon name="arrow" inline />
                </a>
              </section>
            ))}
          </div>
        </Section>
      </Part>

      <Part>
        <Section id="process" kicker={c.process.kicker} title={c.process.headline} tag={tag("context")}>
          <p className="type-lede">{c.process.body}</p>
          <Steps items={c.process.steps} across={4} />
          <div className="dk-change">
            <h3 className="type-h4">{c.process.tone.title}</h3>
            <p>{c.process.tone.detail}</p>
            <dl className={`dk-stage dk-tone-shift ${mockClass("desks")}`}>
              <div>
                <dt className="dk-hint">{c.process.tone.before}</dt>
                <dd><Alert tone="danger">{c.process.tone.message}</Alert></dd>
              </div>
              <div>
                <dt className="dk-hint">{c.process.tone.after}</dt>
                <dd><Alert tone="neutral">{c.process.tone.message}</Alert></dd>
              </div>
            </dl>
          </div>
          <div className="dk-change">
            <h3 className="type-h4">{c.process.presenceCard.title}</h3>
            <p>{c.process.presenceCard.detail}</p>
            <div className={`dk-stage ${mockClass("desks")}`}>
              <CardVersions t={c.process.presenceCard} />
            </div>
          </div>
        </Section>

        <Section id="flow" kicker={c.flow.kicker} title={c.flow.headline} tag={tag("inference")}>
          <p className="type-lede">{c.flow.body}</p>
          <Steps items={c.flow.steps} across={4} />
          <h3 className="type-h4">{c.flow.crossTitle}</h3>
          <Cards items={c.flow.cross} icons={["check", "alert", "unknown", "dot"]} />
          <h3 className="type-h4">{c.flow.rolesTitle}</h3>
          <Cards items={c.flow.roles} icons={["person", "people", "review"]} />
        </Section>
      </Part>

      <Part>
        <Section id="day" kicker={c.day.kicker} title={c.day.headline} tag={tag("context")}>
          <p className="type-lede">{c.day.body}</p>
          <Figure guide={guide(c.day.guide)} label={c.labels.reconstruction} caption={c.day.caption}>
            <Booking t={c.day.ui} presence={c.presence.ui} />
          </Figure>
        </Section>

        <Section id="card" kicker={c.card.kicker} title={c.card.headline} tag={tag("context")}>
          <p className="type-lede">{c.card.body}</p>
          <h3 className="type-h4">{c.card.anatomyTitle}</h3>
          <figure className="dk-figure">
            <div className="dk-anatomy">
              <div className={`dk-stage ${mockClass("desks")}`} aria-hidden="true" inert>
                <DayCard marks t={words} info={days[0]} day={{ ...blank, place: "open" }} />
              </div>
              <ol>
                {c.card.anatomy.map((part, index) => (
                  <li key={part.title}>
                    <span className="dk-mark" aria-hidden="true">{index + 1}</span>
                    <p>
                      <strong>{part.title}</strong>
                      {part.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
            <figcaption className="type-nota text-secondary">{c.card.anatomyCaption}</figcaption>
          </figure>
          <h3 className="type-h4">{c.card.colourTitle}</h3>
          <ul className={`dk-colours ${mockClass("desks")}`}>
            {c.card.colours.map((colour) => (
              <li key={colour.role}>
                <i data-role={colour.role} aria-hidden="true" />
                <strong>{colour.title}</strong>
                <span>{colour.detail}</span>
              </li>
            ))}
          </ul>
          <h3 className="type-h4">{c.card.statesTitle}</h3>
          <figure className="dk-figure">
            <ul className={`dk-stage dk-states ${mockClass("desks")}`}>
              {c.card.items.map((item) => (
                <li key={item.title}>
                  <p className="dk-title">{item.title}</p>
                  <p className="dk-hint">{item.detail}</p>
                  <div aria-hidden="true" inert>
                    <DayCard
                      t={words}
                      day={item.day}
                      info={{ ...days[1], place: item.day.place, occupancy: item.day.place === "full" ? 100 : 75 }}
                    />
                  </div>
                </li>
              ))}
            </ul>
            <figcaption className="type-nota text-secondary">{c.card.caption}</figcaption>
          </figure>
        </Section>

        <Section id="presence" kicker={c.presence.kicker} title={c.presence.headline} tag={tag("context")}>
          <p className="type-lede">{c.presence.body}</p>
          <Figure label={c.labels.reconstruction} caption={c.presence.caption}>
            <div className="dk-ui">
              <PresenceScreen t={c.presence.ui} />
            </div>
          </Figure>
        </Section>
      </Part>

      <Part>
        <Section id="fixed" kicker={c.fixed.kicker} title={c.fixed.headline} tag={tag("requirement")}>
          <p className="type-lede">{c.fixed.body}</p>
          <Steps items={c.fixed.rules} across={4} />
          <Figure guide={guide(c.fixed.guide)} label={c.labels.reconstruction} caption={c.fixed.caption}>
            <FixedDesk t={c.fixed.ui} office={office.value} floor={floor.value} />
          </Figure>
        </Section>

        <Section id="vehicle" kicker={c.vehicle.kicker} title={c.vehicle.headline} tag={tag("requirement")}>
          <p className="type-lede">{c.vehicle.body}</p>
          <Figure guide={guide(c.vehicle.guide)} label={c.labels.reconstruction} caption={c.vehicle.caption}>
            <Vehicle t={c.vehicle.ui} />
          </Figure>
        </Section>
      </Part>

      <Part>
        <Section id="messages" kicker={c.messages.kicker} title={c.messages.headline} tag={tag("context")}>
          <p className="type-lede">{c.messages.body}</p>
          <Figure guide={guide(c.messages.guide)} label={c.labels.reconstruction} caption={c.messages.caption}>
            <Emails t={c.messages} />
          </Figure>
        </Section>

        <Section id="notices" kicker={c.notices.kicker} title={c.notices.headline} tag={tag("reconstruction")}>
          <p className="type-lede">{c.notices.body}</p>
          <ul className={`dk-stage dk-notices ${mockClass("desks")}`}>
            {c.notices.items.map((item) => (
              <li key={item.title}>
                <p className="dk-hint">{item.when}</p>
                <div className="dk-ui">
                  <Icon name={NOTICE_ICON[item.tone]} />
                  <p className="dk-title">{item.title}</p>
                  <p>{item.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>
      </Part>

      <Part>
        <Section id="guests" kicker={c.guests.kicker} title={c.guests.headline} tag={tag("context")}>
          <p className="type-lede">{c.guests.body}</p>
          <Figure guide={guide(c.guests.guide)} label={c.labels.reconstruction} caption={c.guests.caption}>
            <Guests t={c.guests.ui} restart={c.guests.restart} office={office.value} floor={floor.value} />
          </Figure>
        </Section>

        <Section id="reports" kicker={c.reports.kicker} title={c.reports.headline} tag={tag("context")}>
          <p className="type-lede">{c.reports.body}</p>
          <Steps items={c.reports.steps} across={4} />
          <Figure guide={guide(c.reports.guide)} label={c.labels.reconstruction} caption={c.reports.caption}>
            <Reports t={c.reports.ui} locale={c.locale} />
          </Figure>
        </Section>
      </Part>

      <Part>
        <Section id="standards" kicker={c.standards.kicker} title={c.standards.headline} tag={tag("inference")}>
          <p className="type-lede">{c.standards.body}</p>
          <table className="dk-table">
            <thead>
              <tr>
                <th scope="col">{c.standards.criterion}</th>
                <th scope="col">{c.standards.how}</th>
              </tr>
            </thead>
            <tbody>
              {c.standards.items.map((item) => (
                <tr key={item.ref}>
                  <th scope="row">
                    <span className="text-secondary">{item.ref}</span> {item.title}
                  </th>
                  <td>{item.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="type-nota text-secondary">{c.standards.note}</p>
        </Section>
      </Part>

      <Part>
        <Section id="whatifs" kicker={c.whatifs.kicker} title={c.whatifs.title} tag={tag("exploration")}>
          <p className="type-lede">{c.whatifs.lede}</p>
          <WhatIfList content={c.whatifs} />
        </Section>
      </Part>

      <Part>
        <Section id="outcome" kicker={c.outcome.kicker} title={c.outcome.headline} tag={tag("context")}>
          <p className="type-lede">{c.outcome.body}</p>
          <div className="case-outcome">
            <Checklist {...c.outcome.delivered} icon="check" />
            <Checklist {...c.outcome.learned} icon="unknown" />
          </div>
          <EstimateBox content={c.estimate} />
          <Limits title={c.outcome.limitsTitle} items={c.outcome.limits} />
        </Section>
      </Part>
    </CaseStudy>
  );
}
