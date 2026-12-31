import { Checklist, Limits, More, Part, piecesOf, Steps } from "@/components/case/blocks";
import Icon from "@/components/case/Icon";
import MockGuide from "@/components/case/MockGuide";
import { CaseStudy, Points, Questions, Section } from "@/components/case/model";
import Notes from "@/components/case/Notes";
import Rich from "@/components/case/Rich";
import type { EloContent } from "@/content/elo/types";
import type { Lang } from "@/lib/i18n";
import { Commits, Decisions } from "./AiLog";
import Barriers from "./Barriers";
import { ColourField, LogoPlates, Plate, Posters, Tagline, WrittenMark } from "./Brand";
import { Film, FilmScenes } from "./Film";
import { Mark } from "./Mark";
import MenuImport from "./MenuImport";
import { DepositLab, Plans, PriceLab } from "./Money";
import { Chat, TimeSpent } from "./Need";
import Prototype from "./Prototype";
import Uses from "./Uses";
import "./elo.css";
import "./product.css";

export default function EloCaseStudy({ content: c, lang }: { content: EloContent; lang: Lang }) {
  return (
    <CaseStudy
      id="elo"
      slug="elo"
      className="elo"
      lang={lang}
      notes={c.notes}
      opening={c.opening}
      picture={
        <figure className="case-picture">
          <div className="el-hero">
            <Film t={c.hero} />
            <WrittenMark />
          </div>
          <figcaption className="type-nota text-secondary">
            <Rich text={c.opening.disclosure} />
          </figcaption>
        </figure>
      }
      contents={c.contents}
      pieces={piecesOf(c.contents, "need", "brand", "start")}
    >
      <Part>
        <Section id="need" head={c.need.head} lede={c.need.body}>
          <Chat t={c.need.chat} />
          <TimeSpent t={c.need.time} tag={c.labels.estimate} />
        </Section>

        <Section id="idea" head={c.idea.head} lede={c.idea.body}>
          <Barriers t={c.idea.lab} />
        </Section>
      </Part>

      <Part>
        <Section id="brand" head={c.brand.head} lede={c.brand.body}>
          <Plate src="idea" alt={c.brand.plate} ratio={2} />
          <p className="el-words">
            <Rich text={c.brand.system} />
          </p>
          <Tagline note={c.brand.taglineNote} />
        </Section>

        <Section id="name" head={c.name.head} lede={c.name.body}>
          <LogoPlates logo={c.name.logo} crop={c.name.crop} />
        </Section>

        <Section id="look" head={c.look.head} lede={c.look.body}>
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

        <Section id="film" head={c.film.head} lede={c.film.body}>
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

        <Section id="voice" head={c.voice.head} lede={c.voice.body}>
          <Posters t={c.voice} lang={lang} />
        </Section>

        <Section id="uses" head={c.uses.head} lede={c.uses.body}>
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
        <Section id="start" head={c.start.head} lede={c.start.body}>
          <Steps items={c.start.steps} across={3} />
          <div className="case-group">
            <h3 className="type-h4">{c.start.importTitle}</h3>
            <p className="case-measure">
              <Rich text={c.start.importBody} />
            </p>
            <MenuImport t={c.import} lang={lang} />
          </div>
        </Section>

        <Section id="prototype" head={c.prototype.head} lede={c.prototype.body}>
          <MockGuide title={c.prototype.guide} steps={c.prototype.steps} />
          <Prototype t={c.prototype} lang={lang} />
          <p className="case-measure">
            <Rich text={c.prototype.accentNote} />
          </p>
        </Section>

        <Section id="whatifs" head={c.whatifs.head} lede={c.whatifs.lede}>
          <Questions content={c.whatifs} />
        </Section>

        <Section id="pricing" head={c.pricing.head} lede={c.pricing.body}>
          <PriceLab t={c.pricing.lab} lang={lang} />
          <Plans t={c.pricing} lang={lang} />
          <div className="case-group">
            <h3 className="type-h4">{c.payments.title}</h3>
            <p className="case-measure">
              <Rich text={c.payments.body} />
            </p>
            <ul className="el-states">
              {c.payments.states.map(({ title, detail, state }) => (
                <li key={title}>
                  <p className="el-strong">{title}</p>
                  <p>
                    <Rich text={detail} />
                  </p>
                  <span className="type-nota">{state}</span>
                </li>
              ))}
            </ul>
          </div>
          <More title={c.payments.lab.title}>
            <DepositLab t={c.payments.lab} lang={lang} />
          </More>
        </Section>

        <Section id="site" head={c.site.head} lede={c.site.body}>
          <Points items={c.site.parts} />
          <a className="el-key el-key--strong" href="https://bookwithelo.com">
            <Icon name="external" />
            {c.site.visit}
          </a>
        </Section>
      </Part>

      <Part>
        <Section id="ai" head={c.ai.head} lede={c.ai.body}>
          <div className="case-group">
            <h3 className="type-h4">{c.ai.stepsTitle}</h3>
            <Steps items={c.ai.steps} across={4} />
          </div>
          <div className="case-questions">
            <Decisions t={c.ai.game} />
            <Commits t={c.ai.log} lang={lang} />
          </div>
        </Section>
      </Part>

      <Part>
        <Section id="outcome" head={c.outcome.head} lede={c.outcome.body}>
          <div className="case-outcome">
            <Checklist {...c.outcome.done} />
            <Checklist {...c.outcome.next} />
          </div>
          <Limits title={c.outcome.limitsTitle} items={c.outcome.limits} />
          <Notes items={c.notes} lang={lang} />
        </Section>
      </Part>
    </CaseStudy>
  );
}
