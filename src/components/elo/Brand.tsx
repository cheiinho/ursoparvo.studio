import Icon from "@/components/case/Icon";
import { COLOURS, LOGO, LOGO_BOX } from "@/content/elo/brand";
import type { EloContent } from "@/content/elo/types";
import { Drawn, Mark } from "./Mark";

/** What the brand promises, then who it is, in four answers. */
export function Promise({ t }: { t: EloContent["brand"] }) {
  return (
    <>
      <div className="el-tagline">
        <p className="case-label">{t.taglineLabel}</p>
        <Drawn name="tagline1" />
        <Drawn name="tagline2" />
        <p>{t.taglineNote}</p>
      </div>
      <dl className="el-answers">
        {t.answers.map(({ title, detail }) => (
          <div key={title}>
            <dt className="type-h4">{title}</dt>
            <dd>{detail}</dd>
          </div>
        ))}
      </dl>
      <p className="type-nota text-secondary case-measure">{t.note}</p>
    </>
  );
}

const RIGHT = [
  [COLOURS.canvas, COLOURS.ink],
  [COLOURS.coral, COLOURS.ink],
  [COLOURS.espresso, COLOURS.coral],
] as const;

/** The logo as it should be, above the logo as it should not. */
export function LogoUse({ t }: { t: EloContent["name"]["use"] }) {
  const wrong = [
    <svg key="stretch" viewBox={LOGO_BOX} preserveAspectRatio="none" className="el-use__stretch">
      <path d={LOGO} fill="currentColor" />
    </svg>,
    <Mark key="turn" className="el-use__turn" />,
    <svg key="outline" viewBox="-6 -6 344.62 221.34">
      <path d={LOGO} fill="none" stroke="currentColor" strokeWidth="5" />
    </svg>,
  ];
  return (
    <div className="el-use">
      <h4 className="type-h5">
        <Icon name="check" />
        {t.right}
      </h4>
      <ul>
        {RIGHT.map(([background, color], index) => (
          <li key={background}>
            <span style={{ background, color }} aria-hidden="true">
              <Mark />
            </span>
            {t.rights[index]}
          </li>
        ))}
      </ul>
      <h4 className="type-h5">
        <Icon name="cross" />
        {t.wrong}
      </h4>
      <ul>
        {wrong.map((drawing, index) => (
          <li key={t.wrongs[index]}>
            <span aria-hidden="true">{drawing}</span>
            {t.wrongs[index]}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Letters({ t }: { t: EloContent["look"] }) {
  return (
    <div className="case-group">
      <h3 className="type-h4">{t.lettersTitle}</h3>
      <div className="el-types">
        {t.letters.map(({ name, role, detail }, index) => (
          <div key={name}>
            <p className="case-label">
              {role} · {name}
            </p>
            {index === 0 ? (
              <>
                <Drawn name="sfiziaAa" className="el-types__big" />
                <Drawn name="titleSfizia" />
              </>
            ) : (
              <>
                <Drawn name="nudicaAa" className="el-types__big" />
                <Drawn name="uiNudica" className="el-types__ui" />
                <Drawn name="slotNudica" className="el-types__slot" />
              </>
            )}
            <p>{detail}</p>
          </div>
        ))}
      </div>
      <p className="type-nota text-secondary">{t.note}</p>
    </div>
  );
}

/** The same sentence before and after the voice guide, side by side. */
export function Rewrites({ t }: { t: EloContent["voice"]["pairs"] }) {
  return (
    <ul className="el-rewrites" aria-label={t.label}>
      {t.items.map(({ before, after }) => (
        <li key={before}>
          <p>
            <span className="case-label">{t.before}</span>
            {before}
          </p>
          <p className="type-h4">
            <span className="case-label">{t.after}</span>
            {after}
          </p>
        </li>
      ))}
    </ul>
  );
}
