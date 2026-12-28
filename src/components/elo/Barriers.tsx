"use client";

import { useState } from "react";
import MockGuide from "@/components/case/MockGuide";
import Icon from "@/components/case/Icon";
import { fill } from "@/components/case/fill";
import type { EloContent } from "@/content/elo/types";
import { Toggle } from "./controls";

/** Barriers that come before the time is chosen; paying comes last. */
const AT_THE_END = "card";

export default function Barriers({ t }: { t: EloContent["hypothesis"]["lab"] }) {
  const [on, setOn] = useState<readonly string[]>(["app", "account"]);
  const active = t.barriers.filter(({ id }) => on.includes(id));
  const steps = [
    { text: t.start, extra: false },
    ...active.filter(({ id }) => id !== AT_THE_END).map(({ step }) => ({ text: step, extra: true })),
    ...t.base.slice(0, -1).map((text) => ({ text, extra: false })),
    ...active.filter(({ id }) => id === AT_THE_END).map(({ step }) => ({ text: step, extra: true })),
    { text: t.base[t.base.length - 1], extra: false },
  ];

  return (
    <div className="el-lab el-lab--split">
      <div className="el-lab__side">
        <MockGuide title={t.guide} steps={t.steps} />
        <fieldset className="el-toggles">
          <legend className="case-label">{t.barriersLabel}</legend>
          {t.barriers.map(({ id, label }) => (
            <Toggle
              key={id}
              label={label}
              on={on.includes(id)}
              onChange={(now) => setOn(now ? [...on, id] : on.filter((other) => other !== id))}
            />
          ))}
        </fieldset>
        <button type="button" className="el-key" disabled={!on.length} onClick={() => setOn([])}>
          <Icon name="undo" />
          {t.reset}
        </button>
      </div>
      <div className="el-path">
        <div role="status">
          <p className="case-label">{t.path}</p>
          <p className="type-h3">{fill(t.count, { n: steps.length })}</p>
          <p className="text-secondary">
            {active.length === 0 ? t.clear : active.length === 1 ? t.extraOne : fill(t.extra, { n: active.length })}
          </p>
        </div>
        <ol>
          {steps.map(({ text, extra }, index) => (
            <li key={text} data-extra={extra || undefined}>
              <span aria-hidden="true">
                {extra ? <Icon name="stop" /> : index === steps.length - 1 ? <Icon name="check" /> : <Icon name="dot" />}
              </span>
              {text}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
