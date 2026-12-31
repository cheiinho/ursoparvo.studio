"use client";

import { useState } from "react";
import { More } from "@/components/case/blocks";
import { fill } from "@/components/case/fill";
import Rich from "@/components/case/Rich";
import { Points } from "@/components/case/model";
import { COMMITS, stageDays, sumOf, TOTAL } from "@/content/elo/history";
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
          {stage === undefined ? null : (
            <p className="case-measure">
              <Rich text={t.stages[stage].detail} />
            </p>
          )}
        </div>
      </div>
      <p className="type-nota text-secondary case-measure">
        <Rich text={t.note} />
      </p>
    </More>
  );
}

/** What stayed in the product and what came out, with the day and the reason. */
export function Decisions({ t }: { t: EloContent["ai"]["game"] }) {
  return (
    <More title={t.title}>
      <Points
        items={t.items.map(({ idea, stays, when, why }) => ({
          title: idea,
          detail: `${stays ? t.stay : t.leave}, ${when[0].toLowerCase()}${when.slice(1)}. ${why}`,
        }))}
      />
    </More>
  );
}
