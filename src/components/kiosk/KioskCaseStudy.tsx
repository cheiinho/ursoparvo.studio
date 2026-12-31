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
import MockGuide from "@/components/case/MockGuide";
import type { KioskContent, KioskTag } from "@/content/kiosk/types";
import type { Lang } from "@/lib/i18n";
import AdManager from "./AdManager";
import Phone from "./Phone";
import Process from "./Process";
import ProductEditor from "./ProductEditor";
import Showcase from "./Showcase";
import Simulator from "./Simulator";
import KioskProvider from "./store";
import Reach from "./Reach";
import Ecosystem from "./Ecosystem";
import "./case.css";
import "./kiosk.css";
import "./shelf.css";
import "./brands.css";
import Icon from "@/components/case/Icon";

export default function KioskCaseStudy({ content: c, lang }: { content: KioskContent; lang: Lang }) {
  const tag = (kind: KioskTag) => ({ kind, label: c.labels[kind] });

  return (
    <CaseStudy
      id="by"
      slug="kiosk"
      className="by"
      cover={c.cover}
      contents={c.contents}
      pieces={piecesOf(c.contents, "process", "prototype")}
      hero={<Showcase text={c.hero} steps={c.process.steps} lang={lang} />}
    >
      <Part>
        <Section id="ecosystem" kicker={c.ecosystem.kicker} title={c.ecosystem.title} tag={tag("context")}>
          <p className="type-lede">{c.ecosystem.body}</p>
          <Ecosystem text={c.ecosystem} lang={lang} />
        </Section>

        <Section id="problem" kicker={c.problem.kicker} title={c.problem.title} tag={tag("context")}>
          <p className="type-lede">{c.problem.body}</p>
          <Cards items={c.problem.goals} icons={["repeat", "component", "people"]} />
          <p className="case-measure">{c.problem.origin}</p>
          <div className="case-group">
            <h3 className="type-h4">{c.problem.compareTitle}</h3>
            <Cards items={c.problem.changes} icons={["check", "replace", "plus"]} />
          </div>
        </Section>
      </Part>

      <Part>
        <Section id="process" kicker={c.process.kicker} title={c.process.title} tag={tag("exploration")}>
          <p className="type-lede">{c.process.body}</p>
          <Process text={c.process} formats={c.ui.formats} lang={lang} />
          <div className="case-group">
            <h3 className="type-h4">{c.process.tailored.title}</h3>
            <p className="case-measure">{c.process.tailored.body}</p>
            <div className="case-outcome">
              <Checklist {...c.process.tailored.fixed} icon="check" />
              <Checklist {...c.process.tailored.open} icon="replace" />
            </div>
          </div>
          <div className="case-group">
            <h3 className="type-h4">{c.process.decisionsTitle}</h3>
            <Cards items={c.process.decisions} icons={["replace", "focus", "stop"]} />
          </div>
        </Section>

        <Section id="accessibility" kicker={c.access.kicker} title={c.access.title} tag={tag("exploration")}>
          <p className="type-lede">{c.access.body}</p>
          <div className="by-reachable">
            <div className="case-group">
              <h3 className="type-h4">{c.access.reach.title}</h3>
              <p>{c.access.reach.detail}</p>
            </div>
            <Reach names={c.ui.formats} {...c.access.reach} />
          </div>
          <div className="case-group">
            <h3 className="type-h4">{c.access.placesTitle}</h3>
            <Cards items={c.access.places} icons={["device", "expand", "people", "person"]} />
          </div>
          <div className="case-group">
            <h3 className="type-h4">{c.access.normsTitle}</h3>
            <table className="by-norms">
              <thead>
                <tr>
                  <th scope="col">{c.access.columns.norm}</th>
                  <th scope="col">{c.access.columns.asks}</th>
                  <th scope="col">{c.access.columns.does}</th>
                </tr>
              </thead>
              <tbody>
                {c.access.norms.map((norm) => (
                  <tr key={norm.name}>
                    <th scope="row">
                      <a href={norm.href}>
                        {norm.name} <Icon name="external" inline />
                      </a>
                    </th>
                    <td>{norm.asks}</td>
                    <td>{norm.does}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="case-group">
            <h3 className="type-h4">{c.access.beyondTitle}</h3>
            <Cards items={c.access.beyond} icons={["target", "path", "eye", "speech", "lines", "shield"]} />
          </div>
        </Section>
      </Part>

      <Part>
        <KioskProvider t={c.ui} lang={lang}>
          <Section id="prototype" kicker={c.demo.kicker} title={c.demo.title} tag={tag("exploration")}>
            <p className="type-lede">{c.demo.body}</p>
            <MockGuide title={c.demo.stepsTitle} steps={c.demo.steps} />
            <Simulator />
          </Section>

          <Section id="backoffice" kicker={c.backoffice.kicker} title={c.backoffice.title} tag={tag("exploration")}>
            <p className="type-lede">{c.backoffice.body}</p>
            <ProductEditor />
            <Cards items={c.backoffice.rules} icons={["shield", "repeat", "device"]} />
          </Section>

          <Section id="ads" kicker={c.ads.kicker} title={c.ads.title} tag={tag("exploration")}>
            <p className="type-lede">{c.ads.body}</p>
            <AdManager />
            <Cards items={c.ads.rules} icons={["text", "pause", "people"]} />
          </Section>

          <Section id="anywhere" kicker={c.anywhere.kicker} title={c.anywhere.title} tag={tag("exploration")}>
            <p className="type-lede">{c.anywhere.body}</p>
            <div className="by-anywhere">
              <Phone />
              <div className="case-group">
                <h3 className="type-h4">{c.anywhere.pathTitle}</h3>
                <Steps items={c.anywhere.path} across={1} />
              </div>
            </div>
          </Section>
        </KioskProvider>
      </Part>

      <Part>
        <Section id="whatifs" kicker={c.whatifs.kicker} title={c.whatifs.title} tag={tag("exploration")}>
          <p className="type-lede">{c.whatifs.lede}</p>
          <WhatIfList content={c.whatifs} />
        </Section>
      </Part>

      <Part>
        <Section id="outcome" kicker={c.outcome.kicker} title={c.outcome.title} tag={tag("context")}>
          <p className="type-lede">{c.outcome.body}</p>
          <div className="case-outcome">
            <Checklist {...c.outcome.delivered} icon="check" />
            <Checklist {...c.outcome.added} icon="plus" />
          </div>
          <EstimateBox content={c.estimate} />
          <Limits title={c.outcome.limitsTitle} items={c.outcome.limits} />
        </Section>
      </Part>
    </CaseStudy>
  );
}
