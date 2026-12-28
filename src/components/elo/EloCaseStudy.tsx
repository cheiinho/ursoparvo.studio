import Image from "next/image";
import {
  Cards,
  CaseStudy,
  Checklist,
  Limits,
  More,
  Part,
  piecesOf,
  Section,
  Steps,
  WhatIfList,
} from "@/components/case/blocks";
import Icon from "@/components/case/Icon";
import MockGuide from "@/components/case/MockGuide";
import type { EloContent, EloTag } from "@/content/elo/types";
import type { Lang } from "@/lib/i18n";
import { Commits, StayOrGo } from "./AiLog";
import Barriers from "./Barriers";
import { Letters, LogoUse, Promise, Rewrites } from "./Brand";
import { ColourInPlace, Meanings, VoiceLab } from "./Identity";
import { Mark } from "./Mark";
import MenuImport from "./MenuImport";
import { DepositLab, Plans, PriceLab } from "./Money";
import { Chat, TimeSpent } from "./Need";
import Prototype from "./Prototype";
import SiteTour from "./SiteTour";
import Uses from "./Uses";
import "./elo.css";
import "./product.css";

export default function EloCaseStudy({ content: c, lang }: { content: EloContent; lang: Lang }) {
  const tag = (kind: EloTag) => ({ kind, label: c.labels[kind] });

  return (
    <CaseStudy
      id="elo"
      slug="elo"
      className="elo"
      cover={c.cover}
      contents={c.contents}
      pieces={piecesOf(c.contents, "need", "brand", "start")}
      hero={
        <figure className="el-hero case-wide">
          <div>
            <div className="el-hero__mark">
              <Mark label={c.hero.logo} />
            </div>
            <Image
              src={`/images/elo/home-${lang}.webp`}
              alt={c.hero.site}
              width={1280}
              height={800}
              sizes="(min-width: 768px) 60vw, 100vw"
              priority
            />
          </div>
          <figcaption className="type-nota text-secondary">{c.hero.caption}</figcaption>
        </figure>
      }
    >
      <Part>
        <Section id="need" kicker={c.need.kicker} title={c.need.title} tag={tag("illustrative")}>
          <p className="type-lede">{c.need.body}</p>
          <Chat t={c.need.chat} />
          <TimeSpent t={c.need.time} tag={c.labels.estimate} />
          <More title={c.need.peopleTitle}>
            <dl className="el-people">
              {c.need.people.map(({ title, detail }) => (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd>{detail}</dd>
                </div>
              ))}
            </dl>
            <p className="type-nota text-secondary">{c.need.peopleNote}</p>
          </More>
        </Section>

        <Section id="idea" kicker={c.idea.kicker} title={c.idea.title} tag={tag("interpretation")}>
          <p className="type-lede">{c.idea.body}</p>
          <Barriers t={c.idea.lab} />
        </Section>
      </Part>

      <Part>
        <Section id="brand" kicker={c.brand.kicker} title={c.brand.title} tag={tag("interpretation")}>
          <p className="type-lede">{c.brand.body}</p>
          <Promise t={c.brand} />
        </Section>

        <Section id="name" kicker={c.name.kicker} title={c.name.title} tag={tag("context")}>
          <p className="type-lede">{c.name.body}</p>
          <Meanings t={c.name.lab} />
          <div className="case-group">
            <h3 className="type-h4">{c.name.logoTitle}</h3>
            <p className="case-measure">{c.name.logoBody}</p>
            <LogoUse t={c.name.use} />
            <Cards items={c.name.rules} icons={["expand", "focus"]} />
            <p className="type-nota text-secondary">{c.name.rulesNote}</p>
          </div>
        </Section>

        <Section id="look" kicker={c.look.kicker} title={c.look.title} tag={tag("context")}>
          <p className="type-lede">{c.look.body}</p>
          <ColourInPlace t={c.look} />
          <Letters t={c.look} />
        </Section>

        <Section id="voice" kicker={c.voice.kicker} title={c.voice.title} tag={tag("context")}>
          <p className="type-lede">{c.voice.body}</p>
          <Rewrites t={c.voice.pairs} />
          <VoiceLab t={c.voice.lab} />
        </Section>

        <Section id="uses" kicker={c.uses.kicker} title={c.uses.title} tag={tag("illustrative")}>
          <p className="type-lede">{c.uses.body}</p>
          <Uses t={c.uses.lab} accents={c.prototype.accents} />
          <div className="el-book">
            <Mark />
            <div>
              <h3 className="type-h4">{c.uses.book.title}</h3>
              <p>{c.uses.book.detail}</p>
            </div>
            <a className="el-key" href={c.uses.book.href}>
              <Icon name="external" />
              {c.uses.book.action}
              <span className="type-nota">({c.uses.book.format})</span>
            </a>
          </div>
        </Section>
      </Part>

      <Part>
        <Section id="start" kicker={c.start.kicker} title={c.start.title} tag={tag("reconstruction")}>
          <p className="type-lede">{c.start.body}</p>
          <Steps items={c.start.steps} across={3} />
          <div className="case-group">
            <h3 className="type-h4">{c.start.importTitle}</h3>
            <p className="case-measure">{c.start.importBody}</p>
            <MenuImport t={c.import} lang={lang} />
          </div>
        </Section>

        <Section id="prototype" kicker={c.prototype.kicker} title={c.prototype.title} tag={tag("reconstruction")}>
          <p className="type-lede">{c.prototype.body}</p>
          <MockGuide title={c.prototype.guide} steps={c.prototype.steps} />
          <Prototype t={c.prototype} lang={lang} />
          <Cards items={c.prototype.rules} icons={["shield", "check", "brand"]} />
        </Section>

        <Section id="whatifs" kicker={c.whatifs.kicker} title={c.whatifs.title} tag={tag("exploration")}>
          <p className="type-lede">{c.whatifs.lede}</p>
          <WhatIfList content={c.whatifs} />
        </Section>

        <Section id="pricing" kicker={c.pricing.kicker} title={c.pricing.title} tag={tag("illustrative")}>
          <p className="type-lede">{c.pricing.body}</p>
          <PriceLab t={c.pricing.lab} lang={lang} />
          <Plans t={c.pricing} lang={lang} />
          <div className="case-group">
            <h3 className="type-h4">{c.payments.title}</h3>
            <p className="case-measure">{c.payments.body}</p>
            <ul className="el-states">
              {c.payments.states.map(({ title, detail, state }) => (
                <li key={title}>
                  <p className="el-strong">{title}</p>
                  <p>{detail}</p>
                  <span className="type-nota">{state}</span>
                </li>
              ))}
            </ul>
          </div>
          <DepositLab t={c.payments.lab} lang={lang} />
        </Section>

        <Section id="site" kicker={c.site.kicker} title={c.site.title} tag={tag("context")}>
          <p className="type-lede">{c.site.body}</p>
          <SiteTour t={c.site.lab} lang={lang} />
          <p className="type-nota text-secondary">{c.site.note}</p>
        </Section>
      </Part>

      <Part>
        <Section id="ai" kicker={c.ai.kicker} title={c.ai.title} tag={tag("context")}>
          <p className="type-lede">{c.ai.body}</p>
          <div className="case-group">
            <h3 className="type-h4">{c.ai.splitTitle}</h3>
            <div className="case-outcome">
              <Checklist {...c.ai.split.person} icon="person" />
              <Checklist {...c.ai.split.ai} icon="code" />
            </div>
          </div>
          <div className="case-group">
            <h3 className="type-h4">{c.ai.stepsTitle}</h3>
            <Steps items={c.ai.steps} across={4} />
          </div>
          <StayOrGo t={c.ai.game} />
          <Commits t={c.ai.log} lang={lang} />
        </Section>
      </Part>

      <Part>
        <Section id="outcome" kicker={c.outcome.kicker} title={c.outcome.title} tag={tag("context")}>
          <p className="type-lede">{c.outcome.body}</p>
          <div className="case-outcome">
            <Checklist {...c.outcome.done} icon="check" />
            <Checklist {...c.outcome.next} icon="plus" />
          </div>
          <Limits title={c.outcome.limitsTitle} items={c.outcome.limits} />
        </Section>
      </Part>
    </CaseStudy>
  );
}
