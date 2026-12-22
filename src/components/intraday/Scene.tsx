import { Section } from "@/components/case/blocks";
import { fill } from "@/components/case/fill";
import MockGuide from "@/components/case/MockGuide";
import type { IntradayContent, Solution } from "@/content/intraday/types";
import WfmApp from "./WfmApp";
import { ExperienceProvider } from "./store";

type Props = {
  content: IntradayContent;
  solution: Solution;
  index: number;
};

/**
 * One solution: what it is, why, and the screen that does it. Each scene keeps
 * its own product state, so the page reads by scrolling and nothing has to be
 * operated to get to the end.
 */
export default function Scene({ content, solution, index }: Props) {
  const { position, solutions } = content.experience;

  return (
    <Section
      id={solution.id}
      kicker={fill(position, { n: index + 1, total: solutions.length })}
      title={solution.label}
      tag={{ kind: "reconstruction", label: content.labels.reconstruction }}
    >
      <div className="case-group">
        <p className="type-lede">{solution.statement}</p>
        <p className="text-secondary case-measure">{solution.line}</p>
      </div>

      <MockGuide title={content.frame.explore} steps={solution.explore} />

      <figure className="case-wide ix-screen">
        <ExperienceProvider view={solution.view}>
          <WfmApp content={content} />
        </ExperienceProvider>
        <figcaption className="type-nota text-secondary">{solution.look}</figcaption>
      </figure>
    </Section>
  );
}
