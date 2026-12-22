"use client";

import { useId, useState } from "react";
import Icon from "@/components/case/Icon";
import { fill } from "@/components/case/fill";
import { Badge } from "@/components/mock/ui/badge";
import { Button } from "@/components/mock/ui/button";
import { Switch } from "@/components/mock/ui/switch";
import { book, cancel, dayStatus, type Day } from "@/content/desks/rules";
import type { DesksContent } from "@/content/desks/types";

const FREE = ["021", "002", "005", "011"];

/** The original screen: one card per day, each with its own form. */
export default function BookingFound({ t }: { t: DesksContent["day"]["found"] }) {
  const id = useId();
  const [days, setDays] = useState<Day[]>(() =>
    t.days.map(({ place }) => ({ place, needsDesk: true, desk: FREE[0], booked: null })),
  );
  const [open, setOpen] = useState<number | null>(null);
  const [said, setSaid] = useState("");

  const change = (index: number, next: Day) =>
    setDays((list) => list.map((day, i) => (i === index ? next : day)));

  return (
    <div className="dk-ui">
      <header className="dk-ui__head">
        <p className="dk-ui__title">{t.title}</p>
        <p className="dk-ui__hint">{t.floor}</p>
      </header>
      <ul className="dk-days">
        {t.days.map((info, index) => {
          const day = days[index];
          const status = dayStatus(day);
          const words = status === "available" ? null : t.status[status];
          const canBook = status === "available" || status === "full" || day.booked !== null;
          return (
            <li key={info.name} className="dk-day" data-status={status}>
              <div className="dk-day__top">
                <p>
                  <strong>{info.name}</strong>
                  <span>{info.date}</span>
                </p>
                {day.booked ? (
                  <Badge variant="success">{t.booked}</Badge>
                ) : info.occupancy ? (
                  <Badge variant="secondary">{info.occupancy}%</Badge>
                ) : null}
              </div>
              <div className="dk-day__body">
                {words ? (
                  <p className="dk-day__status">
                    <strong>{fill(words.title, { desk: day.desk })}</strong>
                    {words.detail ? <span>{words.detail}</span> : null}
                  </p>
                ) : (
                  <>
                    <label className="dk-day__need">
                      <Switch
                        checked={day.needsDesk}
                        onCheckedChange={(needsDesk) => change(index, { ...day, needsDesk })}
                      />
                      {t.needDesk}
                    </label>
                    {day.needsDesk ? (
                      <label className="dk-field">
                        {t.chooseDesk}
                        <select value={day.desk} onChange={(e) => change(index, { ...day, desk: e.target.value })}>
                          {FREE.map((desk) => <option key={desk}>{desk}</option>)}
                        </select>
                      </label>
                    ) : (
                      <p className="dk-ui__hint">{t.noDeskNote}</p>
                    )}
                  </>
                )}
              </div>
              {canBook ? (
                <div className="dk-day__actions">
                  <Button
                    variant="outline"
                    aria-expanded={open === index}
                    aria-controls={`${id}-who`}
                    onClick={() => setOpen(open === index ? null : index)}
                  >
                    {t.who}
                  </Button>
                  <Button
                    className={day.booked ? "dk-danger" : ""}
                    onClick={() => {
                      change(index, day.booked ? cancel(day) : book(day));
                      setSaid(fill(day.booked ? t.said.cancelled : t.said.booked, { day: info.name }));
                    }}
                  >
                    {day.booked ? t.cancel : status === "full" ? t.withoutDesk : t.confirm}
                  </Button>
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
      <div id={`${id}-who`} hidden={open === null}>
        {open !== null ? (
          <div className="dk-who">
            <p className="dk-ui__title">{fill(t.whoTitle, { day: t.days[open].name })}</p>
            <ul>
              {t.days[open].people.map((name) => (
                <li key={name}>
                  <Icon name="person" inline />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
      <p className="dk-said" role="status">{said}</p>
    </div>
  );
}
