"use client";

import { Button } from "@/components/mock/ui/button";
import { Badge } from "@/components/mock/ui/badge";
import { dataset } from "@/content/intraday/dataset";
import { periodSpan } from "@/content/intraday/derive";
import type { IntradayContent } from "@/content/intraday/types";
import { Glyph } from "./icons";
import { useAnnounce } from "./Announcer";
import { useExperience } from "./store";

export default function IssuesSurface({ content }: { content: IntradayContent }) {
  const { openPeriod, titleId } = useExperience();
  const announce = useAnnounce();
  const ui = content.ui;
  const span = periodSpan(dataset.affected.start, dataset.affected.end, ui.to);
  const three = content.decisionThree;

  function open(destination: "forecast" | "schedule") {
    openPeriod(destination);
    announce(destination === "forecast" ? three.showForecast : three.showSchedule);
  }

  return (
    <div className="psurface">
      <header className="psurface__head">
        <div className="psurface__title">
          <p className="peyebrow">
            {ui.dateLabel}. {dataset.timeZone}
          </p>
          <h3 id={titleId} tabIndex={-1}>
            {ui.places.issues}
          </h3>
        </div>
        <div className="psurface__scope">
          <div className="pseg" aria-hidden="true">
            <span className="is-on">{ui.open}</span>
            <span>{ui.all}</span>
          </div>
        </div>
      </header>

      <article className="pissue">
        <div className="pissue__head">
          <p className="pissue__queue">{ui.queue}</p>
          <Badge variant="outline">{span}</Badge>
          <Badge variant="secondary">{ui.contactVolume}</Badge>
        </div>
        <p className="pissue__body">{three.issue}</p>
        <dl className="pfacts">
          <div>
            <dt>{content.decisionOne.queueLabel}</dt>
            <dd>{ui.queue}</dd>
          </div>
          <div>
            <dt>{three.columns.time}</dt>
            <dd>{span}</dd>
          </div>
          <div>
            <dt>{ui.signal}</dt>
            <dd>{ui.contactVolume}</dd>
          </div>
        </dl>
        <div className="pactions">
          <Button type="button" onClick={() => open("forecast")}>
            {three.showForecast}
            <Glyph name="forecast" />
          </Button>
          <Button type="button" variant="outline" onClick={() => open("schedule")}>
            {three.showSchedule}
            <Glyph name="teamSchedule" />
          </Button>
        </div>
      </article>

      <p className="pnote">{three.severity}</p>
    </div>
  );
}
