import Image from "next/image";
import {
  Cards,
  CaseStudy,
  Checklist,
  Limits,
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
import { ContrastLab, LogoLab, Meanings, Palette, Rewrites, TypeStory, VoiceLab } from "./Identity";
import { Drawn, Mark } from "./Mark";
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
      pieces={piecesOf(c.contents, "need", "name", "prototype", "pricing", "ai")}
      hero={
        <figure className="el-hero case-wide">
          <div>
            <div className="el-hero__mark">
              <Mark label={c.hero.logo} />
            </div>
            <Image
              src={`/images/elo/hero-${lang}.webp`}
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
          <div className="case-group">
            <h3 className="type-h4">{c.need.peopleTitle}</h3>
            <Cards items={c.need.people} icons={["person", "people", "device"]} />
            <p className="type-nota text-secondary">{c.need.peopleNote}</p>
          </div>
        </Section>

        <Section id="hypothesis" kicker={c.hypothesis.kicker} title={c.hypothesis.title} tag={tag("interpretation")}>
          <p className="type-lede">{c.hypothesis.body}</p>
          <Barriers t={c.hypothesis.lab} />
          <div className="case-group">
            <h3 className="type-h4">{c.hypothesis.decisionsTitle}</h3>
            <Cards items={c.hypothesis.decisions} icons={["person", "clock", "focus", "target"]} />
          </div>
        </Section>
      </Part>

      <Part>
        <Section id="name" kicker={c.name.kicker} title={c.name.title} tag={tag("context")}>
          <p className="type-lede">{c.name.body}</p>
          <Meanings t={c.name.lab} />
          <div className="el-tagline">
            <p className="case-label">{c.name.taglineLabel}</p>
            <Drawn name="tagline1" />
            <Drawn name="tagline2" />
            <p>{c.name.taglineNote}</p>
          </div>
        </Section>

        <Section id="logo" kicker={c.logo.kicker} title={c.logo.title} tag={tag("context")}>
          <p className="type-lede">{c.logo.body}</p>
          <LogoLab t={c.logo.lab} />
          <Cards items={c.logo.rules} icons={["expand", "focus", "brand"]} />
          <p className="type-nota text-secondary">{c.logo.rulesNote}</p>
        </Section>

        <Section id="colour" kicker={c.colour.kicker} title={c.colour.title} tag={tag("context")}>
          <p className="type-lede">{c.colour.body}</p>
          <Palette t={c.colour} />
          <ContrastLab t={c.colour} lang={lang} />
        </Section>

        <Section id="type" kicker={c.type.kicker} title={c.type.title} tag={tag("context")}>
          <p className="type-lede">{c.type.body}</p>
          <div className="el-types">
            <div>
              <p className="case-label">
                {c.type.brand.name} · {c.type.brand.role}
              </p>
              <Drawn name="sfiziaAa" className="el-types__big" />
              <Drawn name="titleSfizia" />
            </div>
            <div>
              <p className="case-label">
                {c.type.product.name} · {c.type.product.role}
              </p>
              <Drawn name="nudicaAa" className="el-types__big" />
              <Drawn name="uiNudica" className="el-types__ui" />
              <Drawn name="slotNudica" className="el-types__slot" />
            </div>
          </div>
          <p className="type-nota text-secondary">{c.type.note}</p>
          <TypeStory t={c.type.timeline} />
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
        <Section id="prototype" kicker={c.prototype.kicker} title={c.prototype.title} tag={tag("reconstruction")}>
          <p className="type-lede">{c.prototype.body}</p>
          <MockGuide title={c.prototype.guide} steps={c.prototype.steps} />
          <Prototype t={c.prototype} lang={lang} />
          <Cards items={c.prototype.rules} icons={["shield", "check", "brand"]} />
        </Section>

        <Section id="site" kicker={c.site.kicker} title={c.site.title} tag={tag("context")}>
          <p className="type-lede">{c.site.body}</p>
          <SiteTour t={c.site.lab} lang={lang} />
          <p className="type-nota text-secondary">{c.site.note}</p>
        </Section>
      </Part>

      <Part>
        <Section id="pricing" kicker={c.pricing.kicker} title={c.pricing.title} tag={tag("illustrative")}>
          <p className="type-lede">{c.pricing.body}</p>
          <PriceLab t={c.pricing.lab} lang={lang} />
          <Plans t={c.pricing} lang={lang} />
        </Section>

        <Section id="payments" kicker={c.payments.kicker} title={c.payments.title} tag={tag("context")}>
          <p className="type-lede">{c.payments.body}</p>
          <div className="case-group">
            <h3 className="type-h4">{c.payments.statesTitle}</h3>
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
          <div className="case-group">
            <h3 className="type-h4">{c.payments.why.title}</h3>
            <Cards items={c.payments.why.items} icons={["repeat", "device", "cross"]} />
          </div>
        </Section>
      </Part>

      <Part>
        <Section id="ai" kicker={c.ai.kicker} title={c.ai.title} tag={tag("measured")}>
          <p className="type-lede">{c.ai.body}</p>
          <Commits t={c.ai.log} lang={lang} />
          <div className="case-group">
            <h3 className="type-h4">{c.ai.stepsTitle}</h3>
            <Steps items={c.ai.steps} across={4} />
          </div>
          <StayOrGo t={c.ai.game} />
          <div className="case-group">
            <h3 className="type-h4">{c.ai.splitTitle}</h3>
            <div className="case-outcome">
              <Checklist {...c.ai.split.ai} icon="code" />
              <Checklist {...c.ai.split.person} icon="person" />
            </div>
          </div>
        </Section>

        <Section id="import" kicker={c.import.kicker} title={c.import.title} tag={tag("reconstruction")}>
          <p className="type-lede">{c.import.body}</p>
          <MenuImport t={c.import} lang={lang} />
        </Section>
      </Part>

      <Part>
        <Section id="whatifs" kicker={c.whatifs.kicker} title={c.whatifs.title} tag={tag("exploration")}>
          <p className="type-lede">{c.whatifs.lede}</p>
          <WhatIfList content={c.whatifs} />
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
