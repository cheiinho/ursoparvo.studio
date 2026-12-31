import { Checklist, EstimateSum, Limits, More, Part, piecesOf, Steps } from "@/components/case/blocks";
import CasePicture from "@/components/case/CasePicture";
import Icon from "@/components/case/Icon";
import { CaseStudy, Points, Questions, Section } from "@/components/case/model";
import Notes from "@/components/case/Notes";
import Rich from "@/components/case/Rich";
import { term } from "@/content/marks";
import { mockClass } from "@/components/mock/frame";
import type { DesksContent } from "@/content/desks/types";
import type { Lang } from "@/lib/i18n";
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

export default function DesksCaseStudy({ content: c, lang }: { content: DesksContent; lang: Lang }) {
  const guide = (steps: readonly string[]) => ({ title: c.guide, steps });
  const { words, days, office, floor } = c.day.ui;
  const blank = { needsDesk: true, desk: "021", booked: null } as const;

  return (
    <CaseStudy
      id="dk"
      slug="desk-booking"
      className="dk"
      lang={lang}
      notes={c.notes}
      opening={c.opening}
      picture={
        <CasePicture
          name="desks"
          height={1350}
          lang={lang}
          alt={c.opening.pictureAlt}
          caption={c.opening.disclosure}
        />
      }
      contents={c.contents}
      pieces={piecesOf(c.contents, "day", "guests")}
    >
      <Part>
        <Section id="brief" head={c.brief.head} lede={c.brief.body} evidence={term("ev-context", c.labels.context)}>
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
          <div className="case-questions">
            <More title={c.scenarios.title}>
              <p>
                <Rich text={c.scenarios.body} />
              </p>
              <Points items={c.scenarios.items} />
            </More>
            <More title={c.requirements.title}>
              <p>
                <Rich text={c.requirements.body} />
              </p>
              <div className="dk-rules">
                {c.requirements.groups.map((group) => (
                  <div key={group.title}>
                    <h3 className="type-h5">{group.title}</h3>
                    <dl>
                      {group.items.map((item) => (
                        <div key={item.title}>
                          <dt>{item.title}</dt>
                          <dd>{item.detail}</dd>
                        </div>
                      ))}
                    </dl>
                    <a href={`#${group.target}`}>
                      {group.link}
                    </a>
                  </div>
                ))}
              </div>
            </More>
          </div>
        </Section>
      </Part>

      <Part>
        <Section id="process" head={c.process.head} lede={c.process.body} evidence={c.labels.context}>
          <Steps items={c.process.steps} across={4} />
          <div className="dk-change">
            <h3 className="type-h4">{c.process.tone.title}</h3>
            <p>
              <Rich text={c.process.tone.detail} />
            </p>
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
            <p>
              <Rich text={c.process.presenceCard.detail} />
            </p>
            <div className={`dk-stage ${mockClass("desks")}`}>
              <CardVersions t={c.process.presenceCard} />
            </div>
          </div>
          <More title={c.flow.title}>
            <p>
              <Rich text={c.flow.body} />
            </p>
            <Steps items={c.flow.steps} across={4} />
            <h3 className="type-h5">{c.flow.crossTitle}</h3>
            <Points items={c.flow.cross} />
          </More>
        </Section>
      </Part>

      <Part>
        <Section id="day" head={c.day.head} lede={c.day.body} evidence={c.labels.context}>
          <Figure guide={guide(c.day.guide)} label={term("ev-reconstruction", c.labels.reconstruction)} caption={c.day.caption}>
            <Booking t={c.day.ui} presence={c.presence.ui} />
          </Figure>
        </Section>

        <Section id="card" head={c.card.head} lede={c.card.body} evidence={c.labels.context}>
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

        <Section id="presence" head={c.presence.head} lede={c.presence.body} evidence={c.labels.context}>
          <Figure label={c.labels.reconstruction} caption={c.presence.caption}>
            <div className="dk-ui">
              <PresenceScreen t={c.presence.ui} />
            </div>
          </Figure>
        </Section>
      </Part>

      <Part>
        <Section id="fixed" head={c.fixed.head} lede={c.fixed.body} evidence={term("ev-requirement", c.labels.requirement)}>
          <Steps items={c.fixed.rules} across={4} />
          <Figure guide={guide(c.fixed.guide)} label={c.labels.reconstruction} caption={c.fixed.caption}>
            <FixedDesk t={c.fixed.ui} office={office.value} floor={floor.value} />
          </Figure>
          <More title={c.vehicle.title}>
            <p>
              <Rich text={c.vehicle.body} />
            </p>
            <Figure guide={guide(c.vehicle.guide)} label={c.labels.reconstruction} caption={c.vehicle.caption}>
              <Vehicle t={c.vehicle.ui} />
            </Figure>
          </More>
        </Section>
      </Part>

      <Part>
        <Section id="messages" head={c.messages.head} lede={c.messages.body} evidence={c.labels.context}>
          <Figure guide={guide(c.messages.guide)} label={c.labels.reconstruction} caption={c.messages.caption}>
            <Emails t={c.messages} />
          </Figure>
          <More title={c.notices.title}>
            <p>
              <Rich text={c.notices.body} />
            </p>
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
          </More>
        </Section>
      </Part>

      <Part>
        <Section id="guests" head={c.guests.head} lede={c.guests.body} evidence={c.labels.context}>
          <Figure guide={guide(c.guests.guide)} label={c.labels.reconstruction} caption={c.guests.caption}>
            <Guests t={c.guests.ui} restart={c.guests.restart} office={office.value} floor={floor.value} />
          </Figure>
        </Section>

        <Section id="reports" head={c.reports.head} lede={c.reports.body} evidence={c.labels.context}>
          <Figure guide={guide(c.reports.guide)} label={c.labels.reconstruction} caption={c.reports.caption}>
            <Reports t={c.reports.ui} locale={c.locale} />
          </Figure>
        </Section>
      </Part>

      <Part>
        <Section id="whatifs" head={c.whatifs.head} lede={c.whatifs.lede} evidence={term("ev-exploration", c.labels.exploration)}>
          <Questions content={c.whatifs} />
        </Section>
      </Part>

      <Part>
        <Section id="outcome" head={c.outcome.head} lede={c.outcome.body} evidence={c.labels.context}>
          <div className="case-outcome">
            <Checklist {...c.outcome.delivered} />
            <Checklist {...c.outcome.learned} />
          </div>
          <div className="case-questions">
            <More title={c.standards.title}>
              <p>
                <Rich text={c.standards.body} />
              </p>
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
            </More>
            <More title={`${c.estimate.tag}. ${c.estimate.title}`}>
              <EstimateSum content={c.estimate} />
            </More>
          </div>
          <Limits title={c.outcome.limitsTitle} items={c.outcome.limits} />
          <Notes items={c.notes} lang={lang} />
        </Section>
      </Part>
    </CaseStudy>
  );
}
