"use client";

import { useId, useState, type CSSProperties } from "react";
import { Button } from "@/components/mock/ui/button";
import Icon from "@/components/case/Icon";
import type { SceneCopy } from "@/content/carpool/types";
import {
  DAYS,
  FIRST_DAY,
  FLEET,
  LAST_START,
  LATE_BY,
  NEXT_TRIP,
  TRIP_DAYS,
  afternoon,
  carStatus,
  chargeState,
  clock,
  duration,
  freeCars,
  isWeekend,
  nearestStart,
  type CarId,
} from "@/content/carpool/board";
import "./carpool-board.css";

/**
 * The explored screens. One idea runs through all five: the key cabinet.
 * Every car is a tag with its own colour and number; when the car is out,
 * its key leaves a silhouette on the hook.
 */

type Vars = CSSProperties & Record<`--${string}`, string | number>;

const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));

const CODE: Record<CarId, readonly [string, string]> = {
  compact1: ["EV", "01"],
  compact2: ["EV", "02"],
  estate: ["H", "01"],
  car07: ["EV", "07"],
};

/** The key on its hook, or the silhouette it leaves. Decorative: names and states are text. */
function KeyOnHook({ car, out = false }: { car: CarId; out?: boolean }) {
  return (
    <svg
      className={`kb-key kb-key--${car} ${out ? "is-out" : ""}`}
      viewBox="0 0 88 124"
      aria-hidden="true"
      focusable="false"
    >
      <g className="kb-key__shadow">
        <KeyShape />
      </g>
      <g className="kb-key__real">
        <KeyShape />
        <rect className="kb-key__label" x="21" y="55" width="28" height="36" rx="2" />
        <text x="35" y="69" textAnchor="middle" fontSize="11">
          {CODE[car][0]}
        </text>
        <text x="35" y="85" textAnchor="middle" fontSize="15">
          {CODE[car][1]}
        </text>
      </g>
      <path className="kb-key__hook" d="M44 3v11a5 5 0 0 0 10 0" />
    </svg>
  );
}

function KeyShape() {
  return (
    <>
      <path
        className="kb-key__blade"
        transform="rotate(-24 46 22)"
        d="M46 26a11 11 0 0 1 5 20.800V92l-5 6-5-6v-5l3-3-3-3v-6l3-3-3-3V46.800A11 11 0 0 1 46 26Zm0 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"
      />
      <circle className="kb-key__ring" cx="46" cy="25" r="11" />
      <path className="kb-key__tag" d="M28 34h14l13 14v45a5 5 0 0 1-5 5H20a5 5 0 0 1-5-5V48Z" />
    </>
  );
}

/** The same tag, small, for rows and lists. */
function TagChip({ car }: { car: CarId }) {
  return (
    <span className={`kb-chip kb-key--${car}`} aria-hidden="true">
      <span>{CODE[car].join(" ")}</span>
    </span>
  );
}

function Hook({ car, name, status, out = false }: { car: CarId; name: string; status: string; out?: boolean }) {
  return (
    <li className="kb-hook">
      <KeyOnHook car={car} out={out} />
      <span className="kb-hook__name">{name}</span>
      <span className="kb-hook__status">{status}</span>
    </li>
  );
}

/* ------------------------------------------------------------ availability */

export function AvailabilityExplored({ ui }: { ui: SceneCopy }) {
  const t = ui.availability.explored;
  const id = useId();
  const [start, setStart] = useState(12);
  const [done, setDone] = useState("");

  const trip = { from: start, to: start + TRIP_DAYS - 1 };
  const free = freeCars(start);
  const next = nearestStart(start);
  const nextTrip = { from: next, to: next + TRIP_DAYS - 1 };

  const move = (day: number) => {
    setStart(day);
    setDone("");
  };

  const answer = free.length
    ? fill(t.free, { ...trip, car: ui.vehicles[free[0]] })
    : fill(t.none, trip);

  return (
    <div className="cp-ui kb">
      <div className="kb-head">
        <p className="kb-title">{t.title}</p>
        <p className="cp-ui__hint">{t.question}</p>
      </div>

      <ul className="kb-rail">
        {FLEET.map(({ id: car }) => {
          const status = carStatus(car, start);
          return (
            <Hook
              key={car}
              car={car}
              name={ui.vehicles[car]}
              out={status.kind !== "free"}
              status={fill(t.status[status.kind], { day: status.day ?? "" })}
            />
          );
        })}
      </ul>

      <div className="kb-strip">
        <div className="kb-strip__chips" aria-hidden="true">
          {FLEET.map(({ id: car }) => (
            <TagChip key={car} car={car} />
          ))}
        </div>
        <div
          className="kb-days"
          style={{ "--days": DAYS.length, "--start": start - FIRST_DAY, "--trip": TRIP_DAYS } as Vars}
        >
          <label className="kb-days__month" htmlFor={`${id}-trip`}>
            <span className="kb-days__name">{t.month}</span>
            <span className="kb-days__range">{fill(t.range, trip)}</span>
          </label>
          <div className="kb-days__numbers" aria-hidden="true">
            {DAYS.map((day) => (
              <span key={day} className={isWeekend(day) ? "is-weekend" : ""}>
                {day}
              </span>
            ))}
          </div>
          <div className="kb-days__slider">
            <input
              id={`${id}-trip`}
              type="range"
              min={FIRST_DAY}
              max={LAST_START}
              value={start}
              aria-valuetext={`${fill(t.range, trip)}. ${answer}`}
              onChange={(event) => move(Number(event.target.value))}
            />
            <span className="kb-days__trip" aria-hidden="true">
              {trip.from}–{trip.to}
            </span>
          </div>
          <div className="kb-days__tracks" aria-hidden="true">
            {FLEET.map(({ id: car, busy }) => (
              <div key={car} className="kb-track">
                {busy.map(([from, to]) => (
                  <span
                    key={from}
                    className="kb-track__busy"
                    style={{ "--from": from - FIRST_DAY, "--len": to - from + 1 } as Vars}
                  />
                ))}
                {free.includes(car) ? (
                  <span
                    className={`kb-track__trip kb-key--${car}`}
                    style={{ "--from": start - FIRST_DAY, "--len": TRIP_DAYS } as Vars}
                  />
                ) : null}
              </div>
            ))}
            <span className="kb-days__bracket" />
          </div>
          <p className="kb-days__legend" aria-hidden="true">
            <span className="kb-track__busy" /> {t.busy}
          </p>
        </div>
      </div>

      <div className="kb-answer">
        <div aria-live="polite">
          <p className="kb-answer__main">{answer}</p>
          {free.length ? null : <p>{fill(t.next, nextTrip)}</p>}
        </div>
        <div className="cp-ui__tags">
          {/* One button in both states, so keyboard focus survives the change */}
          <Button
            type="button"
            onClick={() =>
              free.length ? setDone(fill(t.booked, { ...trip, car: ui.vehicles[free[0]] })) : move(next)
            }
          >
            <Icon name={free.length ? "car" : "arrow"} inline />
            {free.length ? fill(t.book, trip) : fill(t.show, nextTrip)}
          </Button>
          {free.length ? null : (
            <Button type="button" variant="outline" onClick={() => setDone(fill(t.waitlistOn, trip))}>
              <Icon name="clock" inline />
              {t.waitlist}
            </Button>
          )}
        </div>
        <p className="kb-done" role="status">
          {done}
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ intent */

const WORK_HOURS = Array.from({ length: 13 }, (_, i) => 8 + i);

export function IntentExplored({ ui }: { ui: SceneCopy }) {
  const t = ui.intent.explored;
  const [intent, setIntent] = useState<"work" | "leisure">("leisure");
  const name = useId();

  return (
    <div className="cp-ui kb">
      <fieldset className="kb-choice">
        <legend className="kb-title">{t.question}</legend>
        {(["work", "leisure"] as const).map((option) => (
          <label key={option}>
            <input
              type="radio"
              name={name}
              value={option}
              checked={intent === option}
              onChange={() => setIntent(option)}
            />
            <span>{option === "work" ? t.work : t.leisure}</span>
          </label>
        ))}
      </fieldset>

      <div aria-live="polite">
        {intent === "work" ? (
          <div className="kb-stack">
            <p className="kb-answer__main">{t.workWhen}</p>
            <div className="kb-hours" aria-hidden="true">
              <div className="kb-hours__scale">
                {WORK_HOURS.map((hour) => (
                  <span key={hour}>{hour}</span>
                ))}
              </div>
              <div className="kb-hours__track">
                <span className="kb-hours__slot">09:00–14:00</span>
              </div>
            </div>
            <ul className="kb-rail">
              <Hook car="compact1" name={ui.vehicles.compact1} status={t.free} />
              <Hook car="compact2" name={ui.vehicles.compact2} status={t.free} />
              <Hook car="estate" name={ui.vehicles.estate} status={t.out} out />
            </ul>
            <p className="kb-answer__main">{t.workResult}</p>
          </div>
        ) : (
          <div className="kb-stack">
            <p className="kb-answer__main">{t.leisureQuery}</p>
            <ul className="kb-weekends">
              {t.weekends.map((weekend) => (
                <li key={weekend.label}>
                  <TagChip car={weekend.car} />
                  <span className="kb-weekends__text">
                    <span>{weekend.label}</span>
                    <span className="cp-ui__hint">{ui.vehicles[weekend.car]}</span>
                  </span>
                  <span className="kb-weekends__days" aria-hidden="true">
                    {weekend.days.map((day, index) => (
                      <span key={day}>
                        <span>{t.weekdays[index]}</span>
                        <strong>{day}</strong>
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- readiness */

export function ReadinessExplored({ ui }: { ui: SceneCopy }) {
  const t = ui.readiness.explored;
  const id = useId();
  const [late, setLate] = useState(false);
  const [done, setDone] = useState("");
  const day = afternoon(late ? LATE_BY : 0);
  const [now, setNow] = useState<number>(day.returned);
  const state = chargeState(now, day);
  const copy = t.states[state];
  const detail = fill(copy.detail, {
    ready: clock(day.ready),
    left: duration(day.ready - now),
  });
  const ready = state === "ready";
  const share = (time: number) => (time - day.returned) / (day.end - day.returned);
  const next = { next: clock(NEXT_TRIP), ready: clock(day.ready), car: ui.vehicles.compact1 };

  return (
    <div className="cp-ui kb">
      <div className="kb-ready">
        <div className={`kb-rail kb-ready__hook ${ready ? "is-open" : ""}`}>
          <KeyOnHook car="car07" />
          <span className="kb-ready__latch" aria-hidden="true" />
        </div>
        <div className="kb-ready__text">
          <p>{ui.vehicles.car07}</p>
          <p className="kb-ready__time">{clock(now)}</p>
          <div aria-live="polite">
            <p className="kb-answer__main">{copy.name}</p>
            <p>{detail}</p>
          </div>
        </div>
      </div>

      <div
        className="kb-charge"
        style={
          {
            "--now": share(now),
            "--plug": share(day.plugged),
            "--full": share(day.ready),
          } as Vars
        }
      >
        <label htmlFor={`${id}-time`}>{t.time}</label>
        <div className="kb-charge__track">
          <span className="kb-charge__inspect" aria-hidden="true" />
          <span className="kb-charge__plan" aria-hidden="true" />
          <span className="kb-charge__level" aria-hidden="true" />
          <span className="kb-charge__free" aria-hidden="true" />
          <input
            id={`${id}-time`}
            type="range"
            min={day.returned}
            max={day.end}
            step={10}
            value={now}
            aria-valuetext={`${clock(now)}, ${copy.name}. ${detail}`}
            onChange={(event) => setNow(Number(event.target.value))}
          />
        </div>
        <ol className="kb-charge__marks">
          {(["returned", "plugged", "ready"] as const).map((mark) => (
            <li key={mark}>
              <strong>{clock(day[mark])}</strong> {t.marks[mark]}
            </li>
          ))}
        </ol>
      </div>
      <p className="kb-answer__main">{fill(t.readyAt, next)}</p>

      <div className="kb-answer kb-next">
        <label className="kb-check">
          <input
            type="checkbox"
            checked={late}
            onChange={(event) => {
              // The afternoon moves whole, so the point in it stays the same
              setNow(now + (event.target.checked ? LATE_BY : -LATE_BY));
              setLate(event.target.checked);
              setDone("");
            }}
          />
          {t.late}
        </label>
        <p aria-live="polite">{fill(late ? t.next.late : t.next.onTime, next)}</p>
        {late ? (
          <div className="cp-ui__tags">
            <Button type="button" onClick={() => setDone(fill(t.next.swapped, next))}>
              <Icon name="car" inline />
              {fill(t.next.swap, next)}
            </Button>
            <Button type="button" variant="outline" onClick={() => setDone(fill(t.next.waiting, next))}>
              <Icon name="clock" inline />
              {fill(t.next.wait, next)}
            </Button>
          </div>
        ) : null}
        <p className="kb-done" role="status">
          {done}
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ cancellation */

const BREAK_STEP = 2;

export function CancellationExplored({ ui }: { ui: SceneCopy }) {
  const t = ui.cancellation;
  const x = t.explored;
  const name = useId();
  const last = t.timeline.length - 1;
  const [step, setStep] = useState(0);
  const [pick, setPick] = useState(0);
  const [done, setDone] = useState("");
  const cancelled = step >= BREAK_STEP;
  const offer = x.alternatives[pick];
  const car = ui.vehicles[offer.car];

  const advance = () => {
    setDone("");
    setPick(0);
    setStep((s) => (s >= last ? 0 : s + 1));
  };

  return (
    <div className="cp-ui kb">
      <ol className="kb-months">
        {t.timeline.map((item, index) => (
          <li
            key={item.when}
            className={index <= step ? "is-reached" : ""}
            aria-current={index === step ? "step" : undefined}
          >
            {item.when}
          </li>
        ))}
      </ol>

      <div className="kb-cancel">
        <ul className="kb-rail">
          <Hook
            car="car07"
            name={ui.vehicles.car07}
            status={cancelled ? x.repair : x.held}
            out={cancelled}
          />
        </ul>
        <div className="kb-stack" aria-live="polite">
          <p className="kb-answer__main">{cancelled ? x.message : t.timeline[step].text}</p>
          {cancelled ? <p>{x.reason}</p> : null}
        </div>
      </div>

      {cancelled ? (
        <div className="kb-stack">
          <fieldset className="kb-offers">
            <legend>{x.alternativesTitle}</legend>
            {x.alternatives.map((alternative, index) => (
              <label key={alternative.car}>
                <input
                  type="radio"
                  name={name}
                  checked={pick === index}
                  onChange={() => {
                    setPick(index);
                    setDone("");
                  }}
                />
                <span className="kb-offers__card">
                  <KeyOnHook car={alternative.car} />
                  <span>
                    <strong>{ui.vehicles[alternative.car]}</strong>
                    <span>{alternative.when}</span>
                  </span>
                </span>
              </label>
            ))}
          </fieldset>
          <div className="cp-ui__tags">
            <Button type="button" onClick={() => setDone(fill(x.chosen, { car, dates: offer.dates }))}>
              <Icon name="car" inline />
              {fill(x.choose, { car })}
            </Button>
            <Button type="button" variant="outline" onClick={() => setDone(x.waitlistOn)}>
              <Icon name="clock" inline />
              {x.waitlist}
            </Button>
          </div>
          <p className="kb-done" role="status">
            {done}
          </p>
        </div>
      ) : null}

      <Button type="button" variant={cancelled ? "outline" : "default"} className="self-start" onClick={advance}>
        <Icon name={step >= last ? "repeat" : "arrow"} inline />
        {step >= last ? t.restart : t.next}
      </Button>
    </div>
  );
}

/* ------------------------------------------------------------------- rules */

const JANUARY = Array.from({ length: 14 }, (_, i) => 13 + i);

/** Position on a bar that runs from 08:00 to 18:00. */
const onDay = (hour: number, minute = 0) => (hour + minute / 60 - 8) / 10;

export function RulesExplored({ ui }: { ui: SceneCopy }) {
  const t = ui.rules.explored;
  const noticeId = useId();
  const trips = [
    { label: t.planned, from: "09:00", to: "17:00", a: onDay(9), b: onDay(17) },
    { label: t.actual, from: "09:07", to: "16:42", a: onDay(9, 7), b: onDay(16, 42) },
  ];

  return (
    <div className="cp-ui kb">
      <div className="kb-cancel">
        <ul className="kb-rail">
          <Hook car="compact2" name={ui.vehicles.compact2} status={t.status} />
        </ul>
        <div className="kb-stack">
          <p className="kb-title">{t.upcoming}</p>
          <p className="kb-answer__main">{t.upcomingDates}</p>
          <div className="kb-january" aria-hidden="true">
            {JANUARY.map((day) => (
              <span key={day} className={day < 17 ? "" : day <= 20 ? "is-yours" : "is-open"}>
                {day}
              </span>
            ))}
          </div>
          <p id={noticeId}>{t.notice}</p>
          <Button type="button" className="kb-later" aria-disabled="true" aria-describedby={noticeId}>
            {t.reserve}
          </Button>
        </div>
      </div>

      <div className="kb-stack">
        <p className="kb-title">{t.timesTitle}</p>
        <table className="kb-trips">
          <thead>
            <tr>
              <td />
              <th scope="col">{t.pickup}</th>
              <th scope="col">{t.dropoff}</th>
            </tr>
          </thead>
          <tbody>
            {trips.map((trip) => (
              <tr key={trip.label}>
                <th scope="row">{trip.label}</th>
                <td>{trip.from}</td>
                <td>{trip.to}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="kb-trips__bars" aria-hidden="true">
          {trips.map((trip) => (
            <span key={trip.label} style={{ "--a": trip.a, "--b": trip.b } as Vars} />
          ))}
        </div>
      </div>
    </div>
  );
}
