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
import type { EloContent } from "@/content/elo/types";
import type { Lang } from "@/lib/i18n";
import { Commits, StayOrGo } from "./AiLog";
import Barriers from "./Barriers";
import { ColourField, LogoPlates, Plate, Posters, Tagline, WrittenMark } from "./Brand";
import { Film, FilmScenes } from "./Film";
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
  return (
    <CaseStudy
      id="elo"
      slug="elo"
      className="elo"
      cover={c.cover}
      contents={c.contents}
      pieces={piecesOf(c.contents, "need", "brand", "start")}
      hero={
        <div className="el-hero case-wide">
          <Film t={c.hero} />
          <WrittenMark />
        </div>
      }
    >
      <Part>
        <Section id="need" kicker={c.need.kicker} title={c.need.title}>
          <p className="type-lede">{c.need.body}</p>
          <Chat t={c.need.chat} />
          <TimeSpent t={c.need.time} tag={c.labels.estimate} />
        </Section>

        <Section id="idea" kicker={c.idea.kicker} title={c.idea.title}>
          <p className="type-lede">{c.idea.body}</p>
          <Barriers t={c.idea.lab} />
        </Section>
      </Part>

      <Part>
        <Section id="brand" kicker={c.brand.kicker} title={c.brand.title}>
          <p className="type-lede">{c.brand.body}</p>
          <Plate src="idea" alt={c.brand.plate} ratio={2} />
          <p className="el-words">{c.brand.system}</p>
          <Tagline note={c.brand.taglineNote} />
        </Section>

        <Section id="name" kicker={c.name.kicker} title={c.name.title}>
          <p className="type-lede">{c.name.body}</p>
          <LogoPlates logo={c.name.logo} crop={c.name.crop} />
        </Section>

        <Section id="look" kicker={c.look.kicker} title={c.look.title}>
          <p className="type-lede">{c.look.body}</p>
          <ColourField names={c.look.names} />
          <Plate src="type" alt={c.look.lettersPlate} ratio={2} />
          <dl className="el-notes">
            {c.look.letters.map(({ title, detail }) => (
              <div key={title}>
                <dt className="type-h4">{title}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="film" kicker={c.film.kicker} title={c.film.title}>
          <p className="type-lede">{c.film.body}</p>
          <FilmScenes t={c.film} label={c.hero} />
          <dl className="el-notes">
            {c.film.notes.map(({ title, detail }) => (
              <div key={title}>
                <dt className="type-h4">{title}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="voice" kicker={c.voice.kicker} title={c.voice.title}>
          <p className="type-lede">{c.voice.body}</p>
          <Posters t={c.voice} lang={lang} />
        </Section>

        <Section id="uses" kicker={c.uses.kicker} title={c.uses.title}>
          <p className="type-lede">{c.uses.body}</p>
          <Plate src={`window-${lang}`} alt={c.uses.windowAlt} ratio={16 / 9} />
          <Plate src={`cards-${lang}`} alt={c.uses.cardsAlt} ratio={16 / 9} />
          <div className="case-group">
            <h3 className="type-h4">{c.uses.labTitle}</h3>
            <Uses t={c.uses.lab} accents={c.prototype.accents} />
          </div>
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
        <Section id="start" kicker={c.start.kicker} title={c.start.title}>
          <p className="type-lede">{c.start.body}</p>
          <Steps items={c.start.steps} across={3} />
          <div className="case-group">
            <h3 className="type-h4">{c.start.importTitle}</h3>
            <p className="case-measure">{c.start.importBody}</p>
            <MenuImport t={c.import} lang={lang} />
          </div>
        </Section>

        <Section id="prototype" kicker={c.prototype.kicker} title={c.prototype.title}>
          <p className="type-lede">{c.prototype.body}</p>
          <MockGuide title={c.prototype.guide} steps={c.prototype.steps} />
          <Prototype t={c.prototype} lang={lang} />
          <Cards items={c.prototype.rules} icons={["shield", "check", "brand"]} />
        </Section>

        <Section id="whatifs" kicker={c.whatifs.kicker} title={c.whatifs.title}>
          <p className="type-lede">{c.whatifs.lede}</p>
          <WhatIfList content={c.whatifs} />
        </Section>

        <Section id="pricing" kicker={c.pricing.kicker} title={c.pricing.title}>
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

        <Section id="site" kicker={c.site.kicker} title={c.site.title}>
          <p className="type-lede">{c.site.body}</p>
          <SiteTour t={c.site.lab} lang={lang} />
          <a className="el-key el-key--strong" href="https://bookwithelo.com">
            <Icon name="external" />
            {c.site.visit}
          </a>
        </Section>
      </Part>

      <Part>
        <Section id="ai" kicker={c.ai.kicker} title={c.ai.title}>
          <p className="type-lede">{c.ai.body}</p>
          <div className="case-group">
            <h3 className="type-h4">{c.ai.stepsTitle}</h3>
            <Steps items={c.ai.steps} across={4} />
          </div>
          <StayOrGo t={c.ai.game} />
          <Commits t={c.ai.log} lang={lang} />
        </Section>
      </Part>

      <Part>
        <Section id="outcome" kicker={c.outcome.kicker} title={c.outcome.title}>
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
