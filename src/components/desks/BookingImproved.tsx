"use client";

import { useRef, useState } from "react";
import { fill } from "@/components/case/fill";
import { Button } from "@/components/mock/ui/button";
import { freeOn } from "@/content/desks/rules";
import type { DesksContent } from "@/content/desks/types";
import Plan from "./Plan";

/** What was booked for a day: a desk, or `null` for access only. */
type Bookings = Record<number, string | null>;

/** Days first, then one place for all of them, then one confirmation. */
export default function BookingImproved({ t }: { t: DesksContent["day"]["improved"] }) {
  const [chosen, setChosen] = useState<number[]>([0]);
  const [desk, setDesk] = useState<string | null>(null);
  const [bookings, setBookings] = useState<Bookings>({});
  const [said, setSaid] = useState("");
  const heading = useRef<HTMLParagraphElement>(null);

  const days = chosen.map((index) => t.list[index]);
  const free = freeOn(days);
  const list = (names: readonly string[]) =>
    names.length < 2 ? names.join("") : `${names.slice(0, -1).join("; ")} ${t.and} ${names.at(-1)}`;
  const names = list(days.map((day) => day.name));
  const full = days.filter((day) => day.place === "full").map((day) => day.name);
  const none = days.length > 0 && free.length === 0;

  const toggle = (index: number) => {
    const next = chosen.includes(index)
      ? chosen.filter((i) => i !== index)
      : [...chosen, index].sort((a, b) => a - b);
    setChosen(next);
    setSaid("");
    if (desk && !freeOn(next.map((i) => t.list[i])).includes(desk)) setDesk(null);
  };

  const confirm = () => {
    setBookings((now) => ({ ...now, ...Object.fromEntries(chosen.map((i) => [i, none ? null : desk])) }));
    setSaid(fill(t.said.booked, { days: names }));
    setChosen([]);
    setDesk(null);
  };

  const release = (index: number) => {
    setBookings((now) => Object.fromEntries(Object.entries(now).filter(([key]) => Number(key) !== index)));
    setSaid(fill(t.said.cancelled, { days: t.list[index].name }));
    // The row that had the focus goes away
    heading.current?.focus({ preventScroll: true });
  };

  const note = !days.length
    ? t.pickDay
    : none
      ? full.length
        ? fill(t.noneFull, { days: list(full) })
        : t.noneCommon
      : desk
        ? fill(t.ready, { desk, days: names })
        : fill(t.pickDesk, { n: free.length, days: names });
  const booked = Object.keys(bookings).map(Number);

  return (
    <div className="dk-ui dk-book">
      <div className="dk-book__side">
        <p ref={heading} tabIndex={-1} className="dk-ui__title">{t.days}</p>
        {t.weeks.map((week, w) => (
          <div key={week} role="group" aria-label={week} className="dk-week">
            <p className="dk-ui__hint">{week}</p>
            <div>
              {t.list.slice(w * 5, w * 5 + 5).map((day, i) => {
                const index = w * 5 + i;
                const isBooked = index in bookings;
                const state = isBooked
                  ? (bookings[index] ?? "✓")
                  : day.place === "open"
                    ? fill(t.free, { n: freeOn([day]).length })
                    : t[day.place];
                return (
                  <button
                    key={day.name}
                    type="button"
                    aria-pressed={chosen.includes(index)}
                    data-booked={isBooked || undefined}
                    disabled={isBooked || day.place === "closed" || day.place === "elsewhere"}
                    onClick={() => toggle(index)}
                  >
                    <strong>{day.short}</strong>
                    <span>{state}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
        {booked.length ? (
          <div className="dk-yours">
            <p className="dk-ui__title">{t.yours}</p>
            <ul>
              {booked.map((index) => {
                const seat = bookings[index];
                const day = t.list[index].name;
                return (
                  <li key={index}>
                    {seat ? fill(t.row, { day, desk: seat }) : fill(t.rowOffice, { day })}
                    <Button variant="outline" size="sm" aria-label={`${t.cancel}: ${day}`} onClick={() => release(index)}>
                      {t.cancel}
                    </Button>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
      </div>

      <div className="dk-book__main">
        <p className="dk-ui__title">{t.plan}</p>
        <Plan words={t} free={free} chosen={desk} onChoose={(next) => {
            setDesk(next);
            setSaid("");
          }} empty={!days.length} />
        <ul className="dk-legend">
          {(["free", "person", "taken", "chosen"] as const).map((kind) => (
            <li key={kind}>
              <span className="dk-desk" data-kind={kind} aria-hidden="true" />
              {t.legend[kind]}
            </li>
          ))}
        </ul>
        <div className="dk-confirm">
          <p role="status">{said || note}</p>
          <Button size="lg" disabled={!days.length || (!none && !desk)} onClick={confirm}>
            {none ? t.bookOffice : desk ? fill(t.book, { desk }) : t.bookIdle}
          </Button>
        </div>
      </div>
    </div>
  );
}
