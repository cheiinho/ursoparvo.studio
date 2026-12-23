import {
  Cards,
  CaseStudy,
  Checklist,
  EstimateBox,
  More,
  Part,
  piecesOf,
  Quote,
  Section,
  Steps,
  Tag,
  WhatIfList,
} from "@/components/case/blocks";
import DayChart from "@/components/intraday/DayChart";
import Scene from "@/components/intraday/Scene";
import type { EvidenceKind, IntradayContent } from "@/content/intraday/types";
import "./intraday.css";

export default function IntradayCaseStudy({ content }: { content: IntradayContent }) {
  const { labels, problem, rules, outcome, target, validation, brief, caseUi } = content;
  const tag = (kind: EvidenceKind) => ({ kind, label: labels[kind] });

  return (
    <CaseStudy
      id="ix"
      slug="intraday-reforecasting"
      className="intraday"
      cover={content.cover}
      contents={content.contents}
      pieces={piecesOf(content.contents, "allow")}
      hero={<DayChart content={content} />}
    >
      <Part>
        <Section id="problem" kicker={problem.kicker} title={problem.title} tag={tag("context")}>
          <p className="type-lede">{problem.lede}</p>
          <Cards items={problem.situations} icons={["away", "peak", "more"]} />
          <Quote text={problem.story}>
            {problem.storySource} <Tag {...tag("requirement")} />
          </Quote>
        </Section>

        <Section id="rules" kicker={rules.kicker} title={rules.title} tag={tag("requirement")}>
          <p className="type-lede">{rules.lede}</p>
          <Cards items={rules.facts} icons={["day", "clock", "gap", "replace"]} />
          <div className="case-group">
            <div className="case-section__head">
              <h3 className="type-h3">{rules.morningTitle}</h3>
              <Tag {...tag("illustrative")} />
            </div>
            <Steps items={rules.morning} across={5} />
          </div>
          <p className="type-nota text-secondary case-measure">{content.frame.sentence}</p>
        </Section>
      </Part>

      <Part>
        {content.experience.solutions.map((solution, index) => (
          <Scene key={solution.id} content={content} solution={solution} index={index} />
        ))}
      </Part>

      <Part>
        <Section id="whatifs" kicker={content.whatifs.kicker} title={content.whatifs.title} tag={tag("exploration")}>
          <p className="type-lede">{content.whatifs.lede}</p>
          <WhatIfList content={content.whatifs} />
        </Section>
      </Part>

      <Part>
        <Section id="outcome" kicker={outcome.kicker} title={outcome.title} tag={tag("context")}>
          <p className="type-lede">{outcome.lede}</p>
          <div className="case-outcome">
            <Checklist {...outcome.delivered} icon="check" />
            <Checklist title={caseUi.notDocumented} items={outcome.unknowns} icon="unknown" />
          </div>
          <Cards
            items={[
              { title: target.label, detail: target.body },
              { title: validation.heading, detail: validation.body },
              { title: content.reflection.heading, detail: content.reflection.body },
            ]}
            icons={["target", "speech", "stop"]}
          />
          <EstimateBox content={content.estimate} />
          <div>
            <More title={caseUi.sessionsMore}>
              {validation.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </More>
            <More title={caseUi.briefMore}>
              <ul className="case-limits case-measure">
                {brief.constraints.map((item) => (
                  <li key={item.summary}>{item.body}</li>
                ))}
              </ul>
              <p>{brief.note}</p>
              <p>{content.decisionOne.conflict}</p>
            </More>
          </div>
        </Section>
      </Part>
    </CaseStudy>
  );
}
