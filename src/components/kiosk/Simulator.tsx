"use client";

import { FORMATS, VENUES } from "@/content/kiosk/machine";
import { Choice } from "./Controls";
import Device from "./Device";
import Hardware from "./Hardware";
import Remote from "./Remote";
import { useStore } from "./store";

/** The equipment, what surrounds it, and the panel that manages it. */
export default function Simulator() {
  const { machine: m, dispatch, t } = useStore();
  const scenario = t.scenarios[m.venue][m.format];
  return (
    <div className="by-sim case-wide" data-format={m.format}>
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
        <Hardware />
        <Remote />
      </div>
    </div>
  );
}
