"use client";

import { useReducer, useRef, useState } from "react";
import Icon from "@/components/case/Icon";
import { fill } from "@/components/case/fill";
import {
  clock,
  freeTimes,
  initial,
  overlaps,
  reduce,
  serviceOf,
  SERVICES,
  type Action,
  type Booking,
  type State,
  type Step,
} from "@/content/elo/agenda";
import { ACCENTS, type AccentId } from "@/content/elo/brand";
import { money } from "@/content/elo/format";
import type { EloContent } from "@/content/elo/types";
import type { Lang } from "@/lib/i18n";
import AccentPicker from "./AccentPicker";
import { Toggle } from "./controls";
import { Mark } from "./Mark";

type Text = EloContent["prototype"];
type Send = (action: Action) => void;

const nameOf = (t: Text, id: string) => t.services[id as keyof Text["services"]];

export default function Prototype({ t, lang }: { t: Text; lang: Lang }) {
  const [state, dispatch] = useReducer(reduce, null, () => initial(t.nameValue, t.regulars));
  const [accent, setAccent] = useState<AccentId>("elo");
  const [round, setRound] = useState(0);
  const service = serviceOf(state.service);
  const waiting = service !== undefined && state.start !== undefined && state.step === "details" && !state.paused;
  const lost = waiting && overlaps(state.bookings, state.day, state.start!, service.minutes);

  return (
    <div className="el-demo" style={{ "--accent": ACCENTS[accent] } as React.CSSProperties}>
      <div className="el-demo__controls">
        <button
          type="button"
          className="el-key"
          disabled={!waiting || lost}
          aria-describedby="el-rival"
          onClick={() => dispatch({ type: "rival", name: t.rivalName })}
        >
          <Icon name="people" />
          {t.controls.rival}
        </button>
        <Toggle label={t.controls.pause} on={state.paused} onChange={(paused) => dispatch({ type: "pause", paused })} />
        <AccentPicker legend={t.controls.accent} names={t.accents} value={accent} onChange={setAccent} />
        <p id="el-rival" className="type-nota text-secondary" role="status">
          {lost ? fill(t.controls.rivalDone, { name: t.rivalName }) : waiting ? "" : t.controls.rivalOff}
        </p>
      </div>
      <Client key={round} t={t} lang={lang} state={state} dispatch={dispatch} />
      <Agenda key={`agenda-${round}`} t={t} lang={lang} state={state} dispatch={dispatch} />
      <button
        type="button"
        className="el-key el-demo__reset"
        onClick={() => {
          dispatch({ type: "reset", name: t.nameValue, regulars: t.regulars });
          setAccent("elo");
          setRound(round + 1);
        }}
      >
        <Icon name="undo" />
        {t.controls.restart}
      </button>
    </div>
  );
}

function Days({ t, value, onChange, legend }: { t: Text; value: number; onChange: (day: number) => void; legend: string }) {
  return (
    <div className="el-days" role="group" aria-label={legend}>
      {t.days.map((day, index) => (
        <button key={day.number} type="button" aria-pressed={index === value} onClick={() => onChange(index)}>
          <span>{day.short} </span>
          {day.number}
          <span className="sr-only">{day.long.split(day.number)[1]}</span>
        </button>
      ))}
    </div>
  );
}

function Client({ t, lang, state, dispatch }: { t: Text; lang: Lang; state: State; dispatch: Send }) {
  const title = useRef<HTMLHeadingElement>(null);
  const service = serviceOf(state.service);
  const mine = state.bookings.find(({ id }) => id === state.mine);

  /** The step changes under the button that was pressed, so focus goes to the new title. */
  const go: Send = (action) => {
    dispatch(action);
    requestAnimationFrame(() => title.current?.focus({ preventScroll: true }));
  };

  const heading: Record<Step, string> = {
    service: t.ui.chooseService,
    time: t.ui.chooseTime,
    details: t.ui.details,
    done: mine?.status === "cancelled" ? t.agenda.statuses.cancelled : t.ui.done,
  };
  const step: Step | "paused" = state.paused && state.step !== "done" ? "paused" : state.step;
  const times = service ? freeTimes(state.bookings, state.day, service.minutes) : [];

  return (
    <section className="el-phone" aria-label={t.client}>
      <header>
        <span className="el-avatar" aria-hidden="true">
          {t.business[0]}
        </span>
        <div>
          <p className="el-strong">{t.business}</p>
          <p className="type-nota">{t.trade}</p>
        </div>
      </header>

      <div className="el-phone__body">
        <h3 ref={title} tabIndex={-1} className="type-h4">
          {step === "paused" ? t.ui.paused : heading[step]}
        </h3>

        {step === "service"
          ? SERVICES.map(({ id, minutes, price }) => (
              <button key={id} type="button" className="el-service" onClick={() => go({ type: "service", id })}>
                <span>
                  {nameOf(t, id)}
                  <span className="type-nota">{fill(t.ui.minutes, { n: minutes })}</span>
                </span>
                <span className="el-strong">{money(price, lang)}</span>
              </button>
            ))
          : null}

        {step === "time" && service ? (
          <>
            {state.taken ? (
              <p className="el-notice" role="alert">
                <Icon name="alert" />
                {t.ui.taken}
              </p>
            ) : null}
            <Days t={t} value={state.day} legend={t.agenda.day} onChange={(day) => dispatch({ type: "day", day })} />
            {times.length ? (
              <div className="el-times">
                {times.map((start) => (
                  <button key={start} type="button" onClick={() => go({ type: "time", start })}>
                    {clock(start)}
                  </button>
                ))}
              </div>
            ) : (
              <p>{t.ui.noTimes}</p>
            )}
          </>
        ) : null}

        {step === "details" && service && state.start !== undefined ? (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (state.name.trim()) go({ type: "book" });
            }}
          >
            <Summary t={t} lang={lang} service={service.id} day={state.day} start={state.start} price={service.price} />
            <label className="el-field">
              <span className="type-nota">{t.ui.name}</span>
              <input
                type="text"
                value={state.name}
                maxLength={30}
                autoComplete="off"
                onChange={(event) => dispatch({ type: "name", name: event.target.value })}
              />
            </label>
            {state.name.trim() ? null : <p className="type-nota">{t.ui.noName}</p>}
            <button type="submit" className="el-cta" disabled={!state.name.trim()}>
              {t.ui.book}
            </button>
          </form>
        ) : null}

        {step === "done" && mine ? (
          mine.status === "cancelled" ? (
            <p>{t.ui.cancelledMine}</p>
          ) : (
            <>
              <Summary t={t} lang={lang} service={mine.service} day={mine.day} start={mine.start} price={mine.price} />
              <p>{t.ui.doneDetail}</p>
              {mine.status === "confirmed" ? (
                <button type="button" className="el-quiet" onClick={() => go({ type: "status", id: mine.id, status: "cancelled" })}>
                  {t.ui.cancelMine}
                </button>
              ) : null}
            </>
          )
        ) : null}

        {step === "done" ? (
          <button type="button" className="el-cta" onClick={() => go({ type: "again" })}>
            {t.ui.again}
          </button>
        ) : step === "time" || step === "details" ? (
          <button type="button" className="el-quiet" onClick={() => go({ type: "back" })}>
            {t.ui.back}
          </button>
        ) : null}
      </div>

      <footer>
        <Mark label="elo" />
      </footer>
    </section>
  );
}

function Summary({
  t,
  lang,
  service,
  day,
  start,
  price,
}: {
  t: Text;
  lang: Lang;
  service: string;
  day: number;
  start: number;
  price: number;
}) {
  return (
    <div className="el-summary">
      <p>
        <span className="el-strong">{nameOf(t, service)}</span>
        <span className="el-strong">{money(price, lang)}</span>
      </p>
      <p>
        {t.days[day].long}, {clock(start)}
      </p>
    </div>
  );
}

function Agenda({ t, lang, state, dispatch }: { t: Text; lang: Lang; state: State; dispatch: Send }) {
  const [day, setDay] = useState(0);
  const [seen, setSeen] = useState<number>();
  // The diary goes to the day of a booking that has just come in
  const newest = state.bookings[state.bookings.length - 1];
  if (newest.id !== seen) {
    setSeen(newest.id);
    if (seen !== undefined && newest.id > 3) setDay(newest.day);
  }

  const today = state.bookings.filter((b) => b.day === day).sort((a, b) => a.start - b.start);
  const expected = today.filter(({ status }) => status === "confirmed" || status === "done").reduce((sum, b) => sum + b.price, 0);

  const act = (booking: Booking, status: Booking["status"], label: string, blocked = false) => (
    <button
      type="button"
      disabled={blocked}
      aria-label={fill(t.agenda.actionFor, { action: label, name: booking.name, time: clock(booking.start) })}
      onClick={() => dispatch({ type: "status", id: booking.id, status })}
    >
      {label}
    </button>
  );

  return (
    <section className="el-agenda" aria-label={t.pro}>
      <header>
        <p className="type-h4">{t.pro}</p>
        <Days t={t} value={day} onChange={setDay} legend={t.agenda.day} />
      </header>
      {today.length ? (
        <ul>
          {today.map((booking) => {
            const { id, start, minutes, name, service, status } = booking;
            const blocked =
              status === "cancelled" &&
              overlaps(state.bookings.filter((other) => other.id !== id), day, start, minutes);
            return (
              <li key={id} data-status={status}>
                <span className="el-agenda__time">{clock(start)}</span>
                <div>
                  <p className="el-strong">{name}</p>
                  <p className="type-nota">
                    {nameOf(t, service)} · {money(booking.price, lang)}
                  </p>
                </div>
                <span className="el-status">{t.agenda.statuses[status]}</span>
                <div className="el-agenda__actions">
                  {status === "confirmed" ? (
                    <>
                      {act(booking, "done", t.agenda.done)}
                      {act(booking, "missed", t.agenda.missed)}
                      {act(booking, "cancelled", t.agenda.cancel)}
                    </>
                  ) : (
                    act(booking, "confirmed", t.agenda.undo, blocked)
                  )}
                  {blocked ? <span className="type-nota">{t.agenda.undoBlocked}</span> : null}
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <p>{t.agenda.empty}</p>
      )}
      <p className="el-agenda__total" role="status">
        {fill(t.agenda.expected, { total: money(expected, lang) })}
      </p>
    </section>
  );
}
