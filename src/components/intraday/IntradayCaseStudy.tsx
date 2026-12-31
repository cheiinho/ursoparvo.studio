import { Checklist, EstimateSum, More, Part, piecesOf, Quote, Steps } from "@/components/case/blocks";
import { CaseStudy, Points, Questions, Section } from "@/components/case/model";
import Notes from "@/components/case/Notes";
import Rich from "@/components/case/Rich";
import { term } from "@/content/marks";
import DayChart from "@/components/intraday/DayChart";
import Scene from "@/components/intraday/Scene";
import type { IntradayContent } from "@/content/intraday/types";
import type { Lang } from "@/lib/i18n";
import "./intraday.css";

export default function IntradayCaseStudy({ content, lang }: { content: IntradayContent; lang: Lang }) {
  const { labels, problem, rules, outcome, target, validation, brief, caseUi, whatifs, estimate } = content;

  return (
    <CaseStudy
      id="ix"
      slug="intraday-reforecasting"
      className="intraday"
      lang={lang}
      notes={content.notes}
      opening={content.opening}
      picture={<DayChart content={content} />}
      contents={content.contents}
      pieces={piecesOf(content.contents, "allow")}
    >
      <Part>
        <Section id="problem" head={problem.head} lede={problem.lede} evidence={term("ev-context", labels.context)}>
          <Points items={problem.situations} />
          <Quote text={problem.story}>{problem.storySource}</Quote>
        </Section>

        <Section id="rules" head={rules.head} lede={rules.lede} evidence={term("ev-requirement", labels.requirement)}>
          <Points items={rules.facts} />
          <More title={rules.morningTitle}>
            <Steps items={rules.morning} across={5} />
          </More>
        </Section>
      </Part>

      <Part>
        {content.experience.solutions.map((solution, index) => (
          <Scene key={solution.id} content={content} solution={solution} first={index === 0} />
        ))}
      </Part>

      <Part>
        <Section id="whatifs" head={whatifs.head} lede={whatifs.lede} evidence={term("ev-exploration", labels.exploration)}>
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
            <p className="case-measure">
              <Rich text={target.body} />
            </p>
          </div>
          <div className="case-questions">
            <More title={caseUi.sessionsMore}>
              <p>
                <Rich text={validation.body} />
              </p>
              {validation.paragraphs.map((paragraph) => (
                <p key={paragraph}>
                  <Rich text={paragraph} />
                </p>
              ))}
            </More>
            <More title={caseUi.briefMore}>
              <ul className="case-limits case-measure">
                {brief.constraints.map((item) => (
                  <li key={item}>
                    <Rich text={item} />
                  </li>
                ))}
              </ul>
              <p>
                <Rich text={brief.note} />
              </p>
            </More>
            <More title={`${estimate.tag}. ${estimate.title}`}>
              <EstimateSum content={estimate} />
            </More>
          </div>
          <Notes items={content.notes} lang={lang} />
        </Section>
      </Part>
    </CaseStudy>
  );
}
