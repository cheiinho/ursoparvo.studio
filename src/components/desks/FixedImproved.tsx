"use client";

import { useId, useState } from "react";
import { fill } from "@/components/case/fill";
import { Button } from "@/components/mock/ui/button";
import { afterThirtyDays, deskStatus, TO_GET, TO_KEEP, type DeskStage } from "@/content/desks/rules";
import type { DesksContent } from "@/content/desks/types";

export default function FixedImproved({
  t,
  locale,
}: {
  t: DesksContent["fixed"]["improved"];
  locale: string;
}) {
  const id = useId();
  const [presence, setPresence] = useState(2.4);
  const [stage, setStage] = useState<DeskStage>("none");
  const status = deskStatus(stage, presence);
  const words = t.status[status];
  const value = fill(t.value, {
    n: presence.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
  });

  const act = () => {
    if (status === "eligible") setStage("assigned");
    else if (status === "warned") setStage(afterThirtyDays(stage, presence));
    else if (status === "removed" || status === "kept") setStage("none");
  };

  return (
    <div className="dk-ui dk-ui--narrow">
      <div className="dk-range">
        <div className="dk-ui__row">
          <label htmlFor={id}>{t.label}</label>
          <output htmlFor={id}>{value}</output>
        </div>
        <input
          id={id}
          type="range"
          min={0}
          max={5}
          step={0.1}
          value={presence}
          aria-valuetext={value}
          onChange={(e) => setPresence(Number(e.target.value))}
        />
        <div className="dk-range__marks">
          <span data-met={presence >= TO_GET || undefined} style={{ "--at": TO_GET / 5 } as React.CSSProperties}>
            {t.toGet}
          </span>
          <span data-met={presence >= TO_KEEP || undefined} style={{ "--at": TO_KEEP / 5 } as React.CSSProperties}>
            {t.toKeep}
          </span>
        </div>
      </div>
      <div className="dk-verdict" data-status={status} role="status">
        <p className="dk-ui__title">{words.title}</p>
        <p>{words.detail}</p>
        {status === "eligible" && presence < TO_KEEP ? <p className="dk-verdict__gap">{t.gap}</p> : null}
      </div>
      <Button size="lg" variant={status === "kept" ? "outline" : "default"} disabled={status === "notEligible"} onClick={act}>
        {words.action}
      </Button>
    </div>
  );
}
