import { Checklist, EstimateSum, Limits, More, Part, piecesOf } from "@/components/case/blocks";
import { CaseStudy, Section } from "@/components/case/model";
import Notes from "@/components/case/Notes";
import Rich from "@/components/case/Rich";
import { term } from "@/content/marks";
import type { KioskContent } from "@/content/kiosk/types";
import type { Lang } from "@/lib/i18n";
import Aids from "./Aids";
import Dress from "./Dress";
import Elevation from "./Elevation";
import Film from "./Film";
import Office from "./Office";
import Purchase from "./Purchase";
import Timeline from "./Timeline";
import "./case.css";
import "./screen.css";
import "./brands.css";

/** One idea, one drawing and at most one thing to open in each chapter. */
export default function KioskCaseStudy({ content: c, lang }: { content: KioskContent; lang: Lang }) {
  return (
    <CaseStudy
      id="by"
      slug="kiosk"
      className="by"
      lang={lang}
      notes={c.notes}
      opening={c.opening}
      picture={
        <Film
          className="case-picture"
          schemes={["machine", "counter"]}
          steps={c.hero.steps}
          look={2}
          alt={c.opening.pictureAlt}
          text={c.play}
          caption={`${c.hero.caption} ${c.opening.disclosure}`}
        />
      }
      contents={c.contents}
      pieces={piecesOf(c.contents, "process", "platform")}
    >
      <Part>
        <Section id="problem" head={c.problem.head} lede={c.problem.body} evidence={term("ev-context", c.labels.context)}>
          <Timeline text={c.problem.drawing} play={c.play} />
          <More title={`${c.estimate.tag}. ${c.estimate.title}`}>
            <EstimateSum content={c.estimate} />
          </More>
        </Section>
      </Part>

      <Part>
        <Section id="prototype" head={c.demo.head} lede={c.demo.body} evidence={term("ev-exploration", c.labels.exploration)}>
          <Purchase text={c.demo} play={c.play} lang={lang} />
        </Section>
      </Part>

      <Part>
        <Section id="process" head={c.process.head} lede={c.process.body} evidence={c.labels.exploration}>
          <Elevation text={c.process.drawing} play={c.play} lang={lang} />
        </Section>

        <Section id="accessibility" head={c.access.head} lede={c.access.body} evidence={c.labels.exploration}>
          <Aids text={c.access.drawing} play={c.play} lang={lang} />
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
                      <a href={norm.href}>{norm.name}</a>
                    </th>
                    <td>
                      <Rich text={norm.asks} />
                    </td>
                    <td>
                      <Rich text={norm.does} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </More>
        </Section>

        <Section id="brand" head={c.brand.head} lede={c.brand.body} evidence={c.labels.exploration}>
          <Dress text={c.brand.drawing} play={c.play} />
          <div className="case-outcome">
            <Checklist {...c.brand.fixed} />
            <Checklist {...c.brand.open} />
          </div>
        </Section>
      </Part>

      <Part>
        <Section id="platform" head={c.platform.head} lede={c.platform.body} evidence={c.labels.exploration}>
          <Office text={c.platform.drawing} play={c.play} lang={lang} />
        </Section>

        <Section id="anywhere" head={c.anywhere.head} lede={c.anywhere.body} evidence={c.labels.exploration}>
          <Film schemes={["handover"]} steps={c.anywhere.steps} look={2} alt={c.anywhere.alt} text={c.play} />
          <More title={c.anywhere.question.title}>
            <p>
              <Rich text={c.anywhere.question.detail} />
            </p>
          </More>
        </Section>
      </Part>

      <Part>
        <Section id="outcome" head={c.outcome.head} lede={c.outcome.body} evidence={c.labels.context}>
          <div className="case-outcome">
            <Checklist {...c.outcome.delivered} />
            <Checklist {...c.outcome.added} />
          </div>
          <Limits title={c.outcome.limitsTitle} items={c.outcome.limits} />
          <Notes items={c.notes} lang={lang} />
        </Section>
      </Part>
    </CaseStudy>
  );
}
