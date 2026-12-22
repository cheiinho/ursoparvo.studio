import Image from "next/image";
import {
  Cards,
  CaseStudy,
  Checklist,
  Limits,
  Section,
  Steps,
} from "@/components/case/blocks";
import MockGuide from "@/components/case/MockGuide";
import type { BuyonContent, BuyonTag } from "@/content/buyon/types";
import type { Lang } from "@/lib/i18n";
import Simulator from "./Simulator";
import "./buyon.css";

const ORIGINALS = ["original-4", "original-9"];
const CURRENT = ["home", "basket"];

function Screen({ src, alt }: { src: string; alt: string }) {
  return (
    <Image
      className="by-shot"
      src={`/images/buyon/${src}.webp`}
      alt={alt}
      width={720}
      height={1280}
      sizes="(min-width: 768px) 24rem, 45vw"
    />
  );
}

export default function BuyonCaseStudy({ content: c, lang }: { content: BuyonContent; lang: Lang }) {
  const tag = (kind: BuyonTag) => ({ kind, label: c.labels[kind] });

  return (
    <CaseStudy
      id="by"
      className="by"
      cover={c.cover}
      contents={c.contents}
      hero={
        <figure className="by-hero case-wide">
          <div>
            <Screen src={`screen-start-${lang}`} alt={c.screens.start} />
            <Screen src={`screen-home-${lang}`} alt={c.screens.home} />
            <Screen src={`screen-basket-${lang}`} alt={c.screens.basket} />
          </div>
          <figcaption className="type-nota text-secondary">{c.screens.caption}</figcaption>
        </figure>
      }
    >
      <Section id="problem" kicker={c.problem.kicker} title={c.problem.title} tag={tag("context")}>
        <p className="type-lede">{c.problem.body}</p>
        <Cards items={c.problem.goals} icons={["repeat", "clock", "plus"]} />
      </Section>

      <Section id="system" kicker={c.system.kicker} title={c.system.title} tag={tag("context")}>
        <p className="type-lede">{c.system.body}</p>
        <Cards items={c.system.parts} icons={["device", "image", "grid"]} />
        <div className="case-group">
          <h3 className="type-h4">{c.system.pathTitle}</h3>
          <Steps items={c.system.path} across={4} />
        </div>
      </Section>

      <Section id="prototype" kicker={c.demo.kicker} title={c.demo.title} tag={tag("exploration")}>
        <p className="type-lede">{c.demo.body}</p>
        <MockGuide title={c.demo.stepsTitle} steps={c.demo.steps} />
        <Simulator t={c.ui} lang={lang} />
      </Section>

      <Section
        id="evolution"
        kicker={c.evolution.kicker}
        title={c.evolution.title}
        tag={tag("exploration")}
      >
        <p className="type-lede">{c.evolution.body}</p>
        {c.evolution.pairs.map((pair, index) => (
          <div key={pair.title} className="case-group">
            <h3 className="type-h3">{pair.title}</h3>
            <p className="case-measure">{pair.detail}</p>
            <div className="by-pair">
              <figure>
                <Screen src={ORIGINALS[index]} alt={pair.beforeAlt} />
                <figcaption className="case-label">{c.evolution.before}</figcaption>
              </figure>
              <figure>
                <Screen src={`screen-${CURRENT[index]}-${lang}`} alt={pair.afterAlt} />
                <figcaption className="case-label">{c.evolution.after}</figcaption>
              </figure>
            </div>
          </div>
        ))}
        <div className="case-group">
          <h3 className="type-h3">{c.evolution.changesTitle}</h3>
          <Cards
            items={c.evolution.changes}
            icons={["component", "replace", "lines", "target", "device", "shield"]}
          />
        </div>
      </Section>

      <Section id="outcome" kicker={c.outcome.kicker} title={c.outcome.title} tag={tag("context")}>
        <p className="type-lede">{c.outcome.body}</p>
        <div className="case-outcome">
          <Checklist {...c.outcome.delivered} icon="check" />
          <Checklist {...c.outcome.added} icon="plus" />
        </div>
        <Limits title={c.outcome.limitsTitle} items={c.outcome.limits} />
      </Section>
    </CaseStudy>
  );
}
