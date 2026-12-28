"use client";

import { useState } from "react";
import Icon from "@/components/case/Icon";
import { More } from "@/components/case/blocks";
import { fill } from "@/components/case/fill";
import { COMMITS, SIGNED_BY_AI, stageDays, sumOf, TOTAL } from "@/content/elo/history";
import type { EloContent } from "@/content/elo/types";
import { HTML_LANG, type Lang } from "@/lib/i18n";

const MOST = Math.max(...COMMITS.map(([, commits]) => commits));

export function Commits({ t, lang }: { t: EloContent["ai"]["log"]; lang: Lang }) {
  const [stage, setStage] = useState<number>();
  const [day, setDay] = useState<string>();
  const dates = new Intl.DateTimeFormat(HTML_LANG[lang], { day: "numeric", month: "long", timeZone: "UTC" });
  /** The site writes the months with a capital, in Portuguese as well. */
  const format = (date: string) =>
    dates.format(new Date(date)).replace(/(?<=de )\p{L}/u, (first) => first.toUpperCase());
  const inStage = (date: string) => stage === undefined || stageDays[stage].some(([other]) => other === date);
  const picked = COMMITS.find(([date]) => date === day);
  const total = stage === undefined ? TOTAL : sumOf(stageDays[stage]);
  const describe = ([date, commits]: (typeof COMMITS)[number]) =>
    fill(commits === 1 ? t.dayOne : t.day, { day: format(date), n: commits });

  return (
    <More title={t.title}>
      <div className="el-lab el-lab--bare">
        <div className="el-stages" role="group" aria-label={t.label}>
          <button type="button" aria-pressed={stage === undefined} onClick={() => setStage(undefined)}>
            {t.all}
          </button>
          {t.stages.map(({ title, when }, index) => (
            <button key={title} type="button" aria-pressed={stage === index} onClick={() => setStage(index)}>
              <span className="type-nota">{when}</span>
              {title}
            </button>
          ))}
        </div>
        <div className="el-commits" onMouseLeave={() => setDay(undefined)}>
          <ul>
            {COMMITS.map((entry) => (
              <li
                key={entry[0]}
                data-off={!inStage(entry[0]) || undefined}
                data-picked={entry[0] === day || undefined}
                onMouseEnter={() => setDay(entry[0])}
              >
                <span style={{ height: `${Math.max(1.5, (entry[1] / MOST) * 100)}%` }} aria-hidden="true" />
                <span className="sr-only">{describe(entry)}</span>
              </li>
            ))}
          </ul>
          <p className="type-nota text-secondary">
            <span>{format(COMMITS[0][0])}</span>
            <span>{format(COMMITS[COMMITS.length - 1][0])}</span>
          </p>
        </div>
        <div role="status" className="el-commits__say">
          <p className="type-h3">{picked ? describe(picked) : fill(t.total, { n: total })}</p>
          {stage === undefined ? null : <p className="case-measure">{t.stages[stage].detail}</p>}
        </div>
      </div>
      <p className="type-nota text-secondary case-measure">
        {t.note} {fill(t.signed, { n: SIGNED_BY_AI, total: TOTAL })}
      </p>
    </More>
  );
}

export function StayOrGo({ t }: { t: EloContent["ai"]["game"] }) {
  const [at, setAt] = useState(0);
  const [answer, setAnswer] = useState<boolean>();
  const [score, setScore] = useState(0);
  const item = t.items[at];
  const over = answer !== undefined && at === t.items.length - 1;

  const reply = (stays: boolean) => {
    setAnswer(stays);
    if (stays === item.stays) setScore(score + 1);
  };

  return (
    <div className="case-group">
      <h3 className="type-h4">{t.title}</h3>
      <p>{t.intro}</p>
      <div className="el-lab el-game">
        <p className="case-label">{fill(t.progress, { n: at + 1, total: t.items.length })}</p>
        <p className="type-h3">{item.idea}</p>
        <div className="el-game__answers">
          {([true, false] as const).map((stays) => (
            <button
              key={String(stays)}
              type="button"
              className="el-key"
              aria-pressed={answer === stays}
              disabled={answer !== undefined && answer !== stays}
              onClick={() => (answer === undefined ? reply(stays) : undefined)}
            >
              <Icon name={stays ? "check" : "cross"} />
              {stays ? t.stay : t.leave}
            </button>
          ))}
        </div>
        <div role="status" className="el-game__reply">
          {answer === undefined ? null : (
            <>
              <p className="el-strong">
                {answer === item.stays ? t.right : t.wrong} {item.stays ? t.stay : t.leave}, {item.when[0].toLowerCase() + item.when.slice(1)}.
              </p>
              <p className="case-measure">{item.why}</p>
              {over ? <p className="type-h4">{fill(t.score, { n: score, total: t.items.length })}</p> : null}
            </>
          )}
        </div>
        {answer === undefined ? null : (
          <button
            type="button"
            className="el-key el-key--strong"
            onClick={() => {
              setAnswer(undefined);
              setAt(over ? 0 : at + 1);
              if (over) setScore(0);
            }}
          >
            <Icon name={over ? "undo" : "arrow"} />
            {over ? t.again : t.next}
          </button>
        )}
      </div>
    </div>
  );
}
