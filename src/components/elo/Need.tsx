"use client";

import { useState } from "react";
import MockGuide from "@/components/case/MockGuide";
import Icon from "@/components/case/Icon";
import { Tag } from "@/components/case/blocks";
import { fill } from "@/components/case/fill";
import { timeSpent } from "@/content/elo/pricing";
import type { EloContent } from "@/content/elo/types";
import { Choice, Slider } from "./controls";

type Mode = "before" | "after";

export function Chat({ t }: { t: EloContent["need"]["chat"] }) {
  const [mode, setMode] = useState<Mode>("before");
  const [seen, setSeen] = useState(3);
  const chat = t[mode];
  const shown = chat.slice(0, seen);
  const messages = shown.filter(({ from }) => from !== "system").length;
  const stops = shown.filter(({ from }) => from === "pro").length;
  const over = seen >= chat.length;

  return (
    <div className="el-lab el-lab--split">
      <div className="el-lab__side">
        <MockGuide title={t.guide} steps={t.steps} />
        <Choice
          legend={t.modeLabel}
          options={[
            ["before", t.modes.before],
            ["after", t.modes.after],
          ]}
          value={mode}
          onChange={(next) => {
            setMode(next);
            setSeen(1);
          }}
        />
        <div className="el-count" role="status">
          <p className="type-h3">{over ? fill(t.countDone, { n: messages }) : messages === 1 ? t.countOne : fill(t.count, { n: messages })}</p>
          <p className="text-secondary">{stops === 1 ? t.handsOne : fill(t.hands, { n: stops })}</p>
        </div>
        <button type="button" className="el-key el-key--strong" onClick={() => setSeen(over ? 1 : seen + 1)}>
          <Icon name={over ? "undo" : "arrow"} />
          {over ? t.restart : t.next}
        </button>
        <p className="type-nota text-secondary">{t.note}</p>
      </div>
      <ol className="el-chat" aria-live="polite">
        {shown.map(({ from, text }) => (
          <li key={text} data-from={from}>
            {from === "system" ? (
              <Icon name="check" />
            ) : (
              <span className="el-chat__who">{from === "client" ? t.client : t.pro}</span>
            )}
            <span>{text}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function TimeSpent({ t, tag }: { t: EloContent["need"]["time"]; tag: string }) {
  const [perWeek, setPerWeek] = useState(30);
  const { hours, afternoons } = timeSpent(perWeek);
  return (
    <div className="case-group">
      <div className="case-section__head">
        <h3 className="type-h4">{t.title}</h3>
        <Tag kind="estimate" label={tag} />
      </div>
      <div className="el-lab el-lab--even">
        <Slider label={t.label} value={perWeek} shown={String(perWeek)} min={5} max={80} step={5} onChange={setPerWeek} />
        <p role="status">
          <span className="case-figure">{fill(t.value, { hours })}</span>{" "}
          {afternoons === 0 ? t.resultNone : afternoons === 1 ? t.resultOne : fill(t.result, { afternoons })}
        </p>
      </div>
      <p className="type-nota text-secondary case-measure">{t.note}</p>
    </div>
  );
}
