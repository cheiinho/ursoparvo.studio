import { Section } from "@/components/case/model";
import MockGuide from "@/components/case/MockGuide";
import Rich from "@/components/case/Rich";
import { term } from "@/content/marks";
import type { IntradayContent, Solution } from "@/content/intraday/types";
import WfmApp from "./WfmApp";
import { ExperienceProvider } from "./store";

type Props = {
  content: IntradayContent;
  solution: Solution;
  /** The first scene explains what a reconstructed screen is. */
  first: boolean;
};

/**
 * One solution: what it is, why, and the screen that does it. Each scene keeps
 * its own product state, so the page reads by scrolling and nothing has to be
 * operated to get to the end.
 */
export default function Scene({ content, solution, first }: Props) {
  const label = content.labels.reconstruction;
  return (
    <Section id={solution.id} head={solution.head} lede={solution.statement} evidence={first ? term("ev-reconstruction", label) : label}>
      <p className="case-measure">
        <Rich text={solution.line} />
      </p>
      {solution.id === "allow" ? (
        <p className="type-nota text-secondary case-measure">
          <Rich text={content.decisionOne.message} />
        </p>
      ) : null}

      <figure className="ix-screen">
        <MockGuide title={content.frame.explore} steps={solution.explore} />
        <ExperienceProvider view={solution.view}>
          <WfmApp content={content} />
        </ExperienceProvider>
        <figcaption className="type-nota text-secondary">
          <Rich text={solution.look} />
        </figcaption>
      </figure>
    </Section>
  );
}
