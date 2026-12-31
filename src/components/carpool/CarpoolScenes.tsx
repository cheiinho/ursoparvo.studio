"use client";

import MockGuide from "@/components/case/MockGuide";
import Rich from "@/components/case/Rich";
import { useEffect, useId, useRef, useState } from "react";
import { Badge } from "@/components/mock/ui/badge";
import { Button } from "@/components/mock/ui/button";
import { mockClass } from "@/components/mock/frame";
import type {
  EvidenceKind,
  Finding,
  SceneCopy,
} from "@/content/carpool/types";
import Icon from "@/components/case/Icon";
import {
  AvailabilityExplored,
  CancellationExplored,
  IntentExplored,
  ReadinessExplored,
  RulesExplored,
} from "./CarpoolBoard";

type Mode = "found" | "explored";

type FigureProps = {
  finding: Pick<Finding, "scene" | "captionFound" | "captionExplored" | "explore">;
  ui: SceneCopy;
  labels: Record<EvidenceKind, string>;
  view: { label: string; found: string; explored: string; guide: string };
};

/**
 * One finding's interface: the problem as found (a reconstruction) and the
 * recommendation explored. Both states are plain DOM, so nothing depends on
 * animation, and the label always says which one is on screen.
 */
export function FindingFigure({ finding, ui, labels, view }: FigureProps) {
  const [mode, setMode] = useState<Mode>("found");
  const captionId = useId();
  const kind: EvidenceKind = mode === "found" ? "reconstruction" : "exploration";

  return (
    <figure className={`cp-figure cp-figure--${mode}`} aria-describedby={captionId}>
      <MockGuide title={view.guide} steps={finding.explore} />
      <div className="cp-figure__bar">
        <span className={`evidence-tag evidence-tag--${kind}`}>
          <Rich text={labels[kind]} />
        </span>
        <div className="cp-switch" role="group" aria-label={view.label}>
          {(["found", "explored"] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={mode === option}
              onClick={() => setMode(option)}
            >
              {option === "found" ? view.found : view.explored}
            </button>
          ))}
        </div>
      </div>
      <div className={`cp-figure__stage ${mockClass("carpool")}`}>
        <Scene scene={finding.scene} mode={mode} ui={ui} />
      </div>
      <figcaption id={captionId} className="cp-figure__caption type-nota">
        {mode === "found" ? finding.captionFound : finding.captionExplored}
      </figcaption>
    </figure>
  );
}

function Scene({
  scene,
  mode,
  ui,
}: {
  scene: Finding["scene"];
  mode: Mode;
  ui: SceneCopy;
}) {
  switch (scene) {
    case "availability":
      return mode === "found" ? <AvailabilityFound ui={ui} /> : <AvailabilityExplored ui={ui} />;
    case "intent":
      return mode === "found" ? <IntentFound ui={ui} /> : <IntentExplored ui={ui} />;
    case "readiness":
      return mode === "found" ? <ReadinessFound ui={ui} /> : <ReadinessExplored ui={ui} />;
    case "cancellation":
      return mode === "found" ? <CancellationFound ui={ui} /> : <CancellationExplored ui={ui} />;
    case "rules":
      return mode === "found" ? <RulesFound ui={ui} /> : <RulesExplored ui={ui} />;
  }
}

/* ------------------------------------------------------------ availability */

/** September of a fictional year that starts on a Sunday (Monday-first grid). */
const SEP_OFFSET = 6;
const SEP_DAYS = 30;
const CELLS: readonly (number | null)[] = [
  ...Array.from({ length: SEP_OFFSET }, () => null),
  ...Array.from({ length: SEP_DAYS }, (_, i) => i + 1),
];
/** The only weekday with a free car. Everything else is trial and error. */
const FREE_DAY = 19;

function AvailabilityFound({ ui }: { ui: SceneCopy }) {
  const t = ui.availability.found;
  const v = ui.vehicles;
  const monthId = useId();
  const [selected, setSelected] = useState<number | null>(null);
  const [tried, setTried] = useState<number[]>([]);
  const found = tried.includes(FREE_DAY) ? 1 : 0;

  const pick = (day: number) => {
    setSelected(day);
    setTried((list) => (list.includes(day) ? list : [...list, day]));
  };

  const free = selected === FREE_DAY;

  return (
    <div className="cp-ui">
      <p className="cp-ui__title">{t.title}</p>
      <div className="cp-cal">
        <p className="cp-cal__month" id={monthId}>
          {t.month}
        </p>
        <div className="cp-cal__grid" role="group" aria-labelledby={monthId}>
          {t.weekdays.map((day) => (
            <span key={day} className="cp-cal__wd" aria-hidden="true">
              {day}
            </span>
          ))}
          {CELLS.map((day, index) => {
            if (day === null) return <span key={`blank-${index}`} aria-hidden="true" />;
            const weekend = index % 7 >= 5;
            const wasTried = tried.includes(day);
            return (
              <button
                key={day}
                type="button"
                className={[
                  "cp-cal__day",
                  weekend ? "is-weekend" : "",
                  wasTried ? "is-tried" : "",
                  selected === day ? "is-selected" : "",
                ].join(" ")}
                disabled={weekend}
                aria-pressed={selected === day}
                aria-label={`${day} ${t.month}${weekend ? `, ${t.weekendNote}` : ""}`}
                onClick={() => pick(day)}
              >
                {day}
              </button>
            );
          })}
        </div>
        <p className="cp-ui__hint">{t.weekendNote}</p>
      </div>

      <div className="cp-ui__result" aria-live="polite">
        {selected === null ? (
          <p className="cp-ui__hint">{t.pickDay}</p>
        ) : (
          <ul className="cp-ui__rows">
            <li>
              <span>{v.compact1}</span>
              <Badge variant="destructive">{t.noVehicle}</Badge>
            </li>
            <li>
              <span>{v.compact2}</span>
              {free ? (
                <Badge variant="success">{t.bookable}</Badge>
              ) : (
                <Badge variant="destructive">{t.noVehicle}</Badge>
              )}
            </li>
            <li>
              <span>{v.estate}</span>
              <Badge variant="secondary">{t.noDates}</Badge>
            </li>
          </ul>
        )}
      </div>

      <dl className="cp-ui__counter">
        <div>
          <dt>{t.tried}</dt>
          <dd>{tried.length}</dd>
        </div>
        <div>
          <dt>{t.usable}</dt>
          <dd>{found}</dd>
        </div>
      </dl>
    </div>
  );
}

/* ------------------------------------------------------------------ intent */

function IntentFound({ ui }: { ui: SceneCopy }) {
  const t = ui.intent.found;
  return (
    <div className="cp-ui">
      <div className="cp-ui__needs">
        <p>{t.workNeed}</p>
        <p>{t.leisureNeed}</p>
      </div>
      <p className="cp-ui__title">{t.title}</p>
      <ul className="cp-ui__form" aria-label={t.title}>
        {t.fields.map((field) => (
          <li key={field}>
            <span>{field}</span>
            <span className="block h-9 rounded-md border border-input bg-background shadow-xs" aria-hidden="true" />
          </li>
        ))}
      </ul>
      <p className="cp-ui__flag">{t.mismatch}</p>
    </div>
  );
}

/* --------------------------------------------------------------- readiness */

function ReadinessFound({ ui }: { ui: SceneCopy }) {
  const t = ui.readiness.found;
  return (
    <div className="cp-ui">
      <p className="cp-ui__title">{t.title}</p>
      <div className="cp-day" aria-hidden="true">
        <span className="cp-day__busy" />
        <span className="cp-day__free" />
      </div>
      <div className="cp-day__labels" aria-hidden="true">
        <span>08:00</span>
        <span>16:00</span>
        <span>22:00</span>
      </div>
      <p className="cp-ui__answer-main">{t.free}</p>
      <p className="cp-ui__flag">{t.note}</p>
    </div>
  );
}

/* ------------------------------------------------------------ cancellation */

/** The timeline step at which the booking is cancelled. */
const BREAK_STEP = 2;

function CancellationFound({ ui }: { ui: SceneCopy }) {
  const t = ui.cancellation;
  const last = t.timeline.length - 1;
  const [step, setStep] = useState(0);
  const cancelled = step >= BREAK_STEP;

  return (
    <div className="cp-ui">
      <ol className="cp-timeline">
        {t.timeline.map((item, index) => (
          <li
            key={item.when}
            className={[
              index <= step ? "is-reached" : "",
              index === BREAK_STEP ? "is-break" : "",
            ].join(" ")}
            aria-current={index === step ? "step" : undefined}
          >
            <span className="cp-timeline__when">{item.when}</span>
            <span className="cp-timeline__text">{item.text}</span>
          </li>
        ))}
      </ol>

      <Button type="button" className="self-start" onClick={() => setStep((s) => (s >= last ? 0 : s + 1))}>
        <Icon name={step >= last ? "repeat" : "arrow"} inline />
        {step >= last ? t.restart : t.next}
      </Button>

      <div aria-live="polite">
        {cancelled ? (
          <div className="cp-msg cp-msg--bad">
            <p className="cp-msg__title">{t.found.message}</p>
            <ul className="cp-msg__missing">
              {t.found.missing.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------- rules */

function RulesFound({ ui }: { ui: SceneCopy }) {
  const t = ui.rules.found;
  const [pressed, setPressed] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const toggled = useRef(false);

  // Reserve and Reset swap places; keep keyboard focus on whichever is shown.
  useEffect(() => {
    if (toggled.current) button.current?.focus();
  }, [pressed]);

  const toggle = (next: boolean) => {
    toggled.current = true;
    setPressed(next);
  };

  return (
    <div className="cp-ui">
      <div className="cp-ui__panel">
        <p className="cp-ui__title">{t.reserveTitle}</p>
        {pressed ? (
          <>
            <p className="cp-msg cp-msg--bad cp-msg__title" role="alert">
              {t.error}
            </p>
            <Button ref={button} type="button" variant="outline" className="self-start" onClick={() => toggle(false)}>
              {t.reset}
            </Button>
          </>
        ) : (
          <Button ref={button} type="button" className="self-start" onClick={() => toggle(true)}>
            {t.reserve}
          </Button>
        )}
      </div>

      <div className="cp-ui__panel">
        <p className="cp-ui__title">{t.historyTitle}</p>
        <p className="cp-ui__chip">{t.filter}</p>
        <p className="cp-ui__empty">{t.empty}</p>
        <p className="cp-ui__ghost">{t.hidden}</p>
      </div>
    </div>
  );
}
