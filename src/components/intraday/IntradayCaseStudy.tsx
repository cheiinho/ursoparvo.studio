import { Checklist, EstimateSum, More, Part, piecesOf, Quote, Steps } from "@/components/case/blocks";
import { CaseStudy, Points, Questions, Section } from "@/components/case/model";
import DayChart from "@/components/intraday/DayChart";
import Scene from "@/components/intraday/Scene";
import type { IntradayContent } from "@/content/intraday/types";
import "./intraday.css";

export default function IntradayCaseStudy({ content }: { content: IntradayContent }) {
  const { labels, problem, rules, outcome, target, validation, brief, caseUi, whatifs, estimate } = content;

  return (
    <CaseStudy
      id="ix"
      slug="intraday-reforecasting"
      className="intraday"
      opening={content.opening}
      picture={<DayChart content={content} />}
      contents={content.contents}
      pieces={piecesOf(content.contents, "allow")}
    >
      <Part>
        <Section id="problem" head={problem.head} lede={problem.lede} evidence={labels.context}>
          <Points items={problem.situations} />
          <Quote text={problem.story}>{problem.storySource}</Quote>
        </Section>

        <Section id="rules" head={rules.head} lede={rules.lede} evidence={labels.requirement}>
          <Points items={rules.facts} />
          <More title={rules.morningTitle}>
            <Steps items={rules.morning} across={5} />
          </More>
        </Section>
      </Part>

      <Part>
        {content.experience.solutions.map((solution) => (
          <Scene key={solution.id} content={content} solution={solution} />
        ))}
      </Part>

      <Part>
        <Section id="whatifs" head={whatifs.head} lede={whatifs.lede} evidence={labels.exploration}>
          <Questions content={whatifs} />
        </Section>
      </Part>

      <Part>
        <Section id="outcome" head={outcome.head} lede={outcome.lede} evidence={labels.context}>
          <div className="case-outcome">
            <Checklist {...outcome.delivered} />
            <Checklist title={caseUi.notDocumented} items={outcome.unknowns} />
          </div>
          <div className="case-group">
            <h3 className="type-h4">{target.label}</h3>
            <p className="case-measure">{target.body}</p>
          </div>
          <div className="case-questions">
            <More title={caseUi.sessionsMore}>
              <p>{validation.body}</p>
              {validation.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </More>
            <More title={caseUi.briefMore}>
              <ul className="case-limits case-measure">
                {brief.constraints.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p>{brief.note}</p>
            </More>
            <More title={`${estimate.tag}. ${estimate.title}`}>
              <EstimateSum content={estimate} />
            </More>
          </div>
        </Section>
      </Part>
    </CaseStudy>
  );
}
