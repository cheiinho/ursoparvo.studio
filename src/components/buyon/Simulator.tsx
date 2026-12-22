"use client";

import { useState } from "react";
import { FORMATS, VENUE, VENUES } from "@/content/buyon/machine";
import { Choice } from "./Controls";
import Device from "./Device";
import Hardware from "./Hardware";
import { litBy } from "./Photo";
import Remote from "./Remote";
import { useStore } from "./store";

/** The equipment, what surrounds it, and the panel that manages it. */
export default function Simulator() {
  const { machine: m, dispatch, t } = useStore();
  const [side, setSide] = useState<"hardware" | "remote">("hardware");
  // The room takes the light of the last thing chosen
  const shown = "id" in m.screen && m.screen.name === "product" ? m.screen.id : (m.lines.at(-1)?.id ?? VENUE[m.venue].popular[0]);
  const scenario = t.scenarios[m.venue][m.format];
  return (
    <div className="by-sim by-room case-wide" data-format={m.format} style={litBy(m.config, shown)}>
      <div className="by-scenario">
        <div className="by-scenario__choices">
          <Choice
            legend={t.venue}
            options={VENUES}
            names={t.venues}
            value={m.venue}
            onChange={(venue) => dispatch({ type: "venue", venue })}
          />
          <Choice
            legend={t.format}
            options={FORMATS}
            names={t.formats}
            value={m.format}
            onChange={(format) => dispatch({ type: "format", format })}
          />
        </div>
        <p role="status">
          <strong>{scenario.title}</strong> {scenario.detail}
        </p>
      </div>
      <Device />
      <div className="by-side">
        <div className="by-choice" role="group" aria-label={t.sides}>
          {(["hardware", "remote"] as const).map((id) => (
            <button key={id} type="button" aria-pressed={side === id} onClick={() => setSide(id)}>
              {t[id]}
            </button>
          ))}
        </div>
        {side === "hardware" ? <Hardware /> : <Remote />}
      </div>
    </div>
  );
}
