import { Section } from "@/components/case/model";
import MockGuide from "@/components/case/MockGuide";
import type { IntradayContent, Solution } from "@/content/intraday/types";
import WfmApp from "./WfmApp";
import { ExperienceProvider } from "./store";

type Props = {
  content: IntradayContent;
  solution: Solution;
};

/**
 * One solution: what it is, why, and the screen that does it. Each scene keeps
 * its own product state, so the page reads by scrolling and nothing has to be
 * operated to get to the end.
 */
export default function Scene({ content, solution }: Props) {
  return (
    <Section id={solution.id} head={solution.head} lede={solution.statement} evidence={content.labels.reconstruction}>
      <p className="case-measure">{solution.line}</p>
      {solution.id === "allow" ? (
        <p className="type-nota text-secondary case-measure">{content.decisionOne.message}</p>
      ) : null}

      <figure className="ix-screen">
        <MockGuide title={content.frame.explore} steps={solution.explore} />
        <ExperienceProvider view={solution.view}>
          <WfmApp content={content} />
        </ExperienceProvider>
        <figcaption className="type-nota text-secondary">{solution.look}</figcaption>
      </figure>
    </Section>
  );
}
