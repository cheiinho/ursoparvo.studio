"use client";

import { Badge } from "@/components/mock/ui/badge";
import type { IntradayContent } from "@/content/intraday/types";
import WfmSwitch from "./WfmSwitch";
import { useExperience } from "./store";

export default function ConfigSurface({ content }: { content: IntradayContent }) {
  const { reforecastOn, setReforecast } = useExperience();
  const one = content.decisionOne;
  const ui = content.ui;
  const [serviceLevel, patience, shrinkage] = one.fields;

  return (
    <div className="psurface">
      <header className="psurface__head">
        <div className="psurface__title">
          <p className="peyebrow">{ui.places.configurations}. {one.queueLabel}</p>
          <h3>{ui.queue}</h3>
        </div>
        <Badge variant="secondary">{reforecastOn ? ui.reforecastOn : ui.reforecastOff}</Badge>
      </header>

      <form className="pform" onSubmit={(event) => event.preventDefault()}>
        <div className={`phero${reforecastOn ? " is-on" : ""}`}>
          <div>
            <p className="peyebrow">{ui.reforecast}</p>
            <p id="reforecast-label" className="phero__label">
              {one.control}
            </p>
            <p id="reforecast-helper" className="phelp">
              {one.helper}
            </p>
          </div>
          <WfmSwitch
            checked={reforecastOn}
            onChange={setReforecast}
            label={one.control}
            labelledBy="reforecast-label"
            describedBy="reforecast-helper"
          />
        </div>

        <details className="psecondary">
          <summary>{one.disclosure}</summary>
          <div className="psettings">
            <p className="phelp">{one.existingNote}</p>
            {[serviceLevel, patience, shrinkage].map((field) => (
              <label key={field} className="psetting">
                <span className="psetting__label">{field}</span>
                <input disabled readOnly value={one.existingValue} />
              </label>
            ))}
            {ui.queueOptions.map((option) => (
              <div key={option.title} className="psetting">
                <span className="psetting__label">{option.title}</span>
                <p className="phelp">{option.helper}</p>
                <WfmSwitch checked={false} onChange={() => {}} label={option.control} disabled />
              </div>
            ))}
          </div>
        </details>
      </form>
    </div>
  );
}
