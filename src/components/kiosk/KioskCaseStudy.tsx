import { Checklist, EstimateSum, Limits, More, Part, piecesOf, Steps } from "@/components/case/blocks";
import { CaseStudy, Points, Questions, Section } from "@/components/case/model";
import MockGuide from "@/components/case/MockGuide";
import type { KioskContent } from "@/content/kiosk/types";
import type { Lang } from "@/lib/i18n";
import AdManager from "./AdManager";
import Phone from "./Phone";
import Process from "./Process";
import ProductEditor from "./ProductEditor";
import Simulator from "./Simulator";
import KioskProvider from "./store";
import Reach from "./Reach";
import Ecosystem from "./Ecosystem";
import "./case.css";
import "./kiosk.css";
import "./shelf.css";

/** The restaurant screen on a desktop, the vending one, which is portrait, on a phone. */
function Picture({ c, lang }: { c: KioskContent; lang: Lang }) {
  return (
    <figure className="case-picture by-picture">
      <picture>
        <source media="(max-width: 719px)" srcSet={`/images/kiosk/kiosk-vending-${lang}.webp`} width={810} height={1440} />
        <img
          src={`/images/kiosk/kiosk-restaurant-${lang}.webp`}
          width={1600}
          height={900}
          alt={c.opening.pictureAlt}
          fetchPriority="high"
          decoding="async"
        />
      </picture>
      <figcaption className="type-nota text-secondary">{c.opening.disclosure}</figcaption>
    </figure>
  );
}

export default function KioskCaseStudy({ content: c, lang }: { content: KioskContent; lang: Lang }) {
  return (
    <CaseStudy
      id="by"
      slug="kiosk"
      className="by"
      opening={c.opening}
      picture={<Picture c={c} lang={lang} />}
      contents={c.contents}
      pieces={piecesOf(c.contents, "problem", "process", "prototype")}
    >
      <Part>
        <Section id="problem" head={c.problem.head} lede={c.problem.body} evidence={c.labels.context}>
          <Points items={c.problem.goals} />
          <p className="case-measure">{c.problem.origin}</p>
          <div className="case-group">
            <h3 className="type-h4">{c.problem.compareTitle}</h3>
            <Points items={c.problem.changes} />
          </div>
        </Section>

        <Section id="ecosystem" head={c.ecosystem.head} lede={c.ecosystem.body} evidence={c.labels.context}>
          <Ecosystem text={c.ecosystem} lang={lang} />
        </Section>
      </Part>

      <Part>
        <Section id="process" head={c.process.head} lede={c.process.body} evidence={c.labels.exploration}>
          <Process text={c.process} formats={c.ui.formats} lang={lang} />
          <div className="case-group">
            <h3 className="type-h4">{c.process.decisionsTitle}</h3>
            <Points items={c.process.decisions} />
          </div>
        </Section>

        <Section id="accessibility" head={c.access.head} lede={c.access.body} evidence={c.labels.exploration}>
          <div className="by-reachable">
            <div className="case-group">
              <h3 className="type-h4">{c.access.reach.title}</h3>
              <p>{c.access.reach.detail}</p>
            </div>
            <Reach names={c.ui.formats} lang={lang} {...c.access.reach} />
          </div>
          <div className="case-questions">
            <More title={c.access.placesTitle}>
              <div className="by-places">
                {c.access.places.map((place) => (
                  <div key={place.title}>
                    <h3 className="type-h5">{place.title}</h3>
                    <ul>
                      {place.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </More>
            <More title={c.access.normsTitle}>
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
                          {norm.name}
                        </a>
                      </th>
                      <td>{norm.asks}</td>
                      <td>{norm.does}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </More>
            <More title={c.access.beyondTitle}>
              <Points items={c.access.beyond} />
            </More>
          </div>
        </Section>
      </Part>

      <Part>
        <KioskProvider t={c.ui} lang={lang}>
          <Section id="prototype" head={c.demo.head} lede={c.demo.body} evidence={c.labels.exploration}>
            <MockGuide title={c.demo.stepsTitle} steps={c.demo.steps} />
            <Simulator />
          </Section>

          <Section id="backoffice" head={c.backoffice.head} lede={c.backoffice.body} evidence={c.labels.exploration}>
            <ProductEditor />
            <Points items={c.backoffice.rules} />
          </Section>

          <Section id="ads" head={c.ads.head} lede={c.ads.body} evidence={c.labels.exploration}>
            <AdManager />
            <Points items={c.ads.rules} />
          </Section>

          <Section id="anywhere" head={c.anywhere.head} lede={c.anywhere.body} evidence={c.labels.exploration}>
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
        <Section id="whatifs" head={c.whatifs.head} lede={c.whatifs.lede} evidence={c.labels.exploration}>
          <Questions content={c.whatifs} />
        </Section>
      </Part>

      <Part>
        <Section id="outcome" head={c.outcome.head} lede={c.outcome.body} evidence={c.labels.context}>
          <div className="case-outcome">
            <Checklist {...c.outcome.delivered} />
            <Checklist {...c.outcome.added} />
          </div>
          <More title={`${c.estimate.tag}. ${c.estimate.title}`}>
            <EstimateSum content={c.estimate} />
          </More>
          <Limits title={c.outcome.limitsTitle} items={c.outcome.limits} />
        </Section>
      </Part>
    </CaseStudy>
  );
}
