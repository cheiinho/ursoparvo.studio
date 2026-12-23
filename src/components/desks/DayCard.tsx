"use client";

import Icon from "@/components/case/Icon";
import { fill } from "@/components/case/fill";
import { Badge } from "@/components/mock/ui/badge";
import { Button } from "@/components/mock/ui/button";
import { Switch } from "@/components/mock/ui/switch";
import { book, cancel, dayStatus, FREE_DESKS, type Day } from "@/content/desks/rules";
import type { DayInfo, DayWords } from "@/content/desks/types";

const STATUS_ICON = {
  full: "alert",
  closed: "cross",
  elsewhere: "path",
  bookedDesk: "check",
  bookedOffice: "check",
} as const;

type DayCardProps = {
  t: DayWords;
  info: DayInfo;
  day: Day;
  onChange?: (day: Day) => void;
  onWho?: () => void;
  /** Numbers the parts of the card, for the drawing that explains it. */
  marks?: boolean;
};

/** One day: the date at the top, the situation in the middle, the actions below. */
export default function DayCard({ t, info, day, onChange, onWho, marks = false }: DayCardProps) {
  const status = dayStatus(day);
  const actions = status !== "closed" && status !== "elsewhere";
  const label = `${info.name}, ${info.date}`;
  const mark = (n: number) => (marks ? <b className="dk-mark">{n}</b> : null);

  return (
    <div className="dk-day" data-status={status} data-today={info.today || undefined}>
      <div className="dk-day__top">
        <div className="dk-day__badge">
          {mark(1)}
          {day.booked ? (
            <Badge variant="success">
              <Icon name="check" inline />
              {t.booked}
            </Badge>
          ) : info.occupancy !== undefined && actions ? (
            <span className="dk-full" style={{ "--n": info.occupancy } as React.CSSProperties}>
              <i aria-hidden="true" />
              <span aria-hidden="true">{info.occupancy}%</span>
              <span className="sr-only">{fill(t.occupied, { n: info.occupancy })}</span>
            </span>
          ) : null}
        </div>
        <p className="dk-day__name">
          {mark(2)}
          <strong>{info.name}</strong>
          <span>{info.date}</span>
        </p>
      </div>

      <div className="dk-day__body">
        {status === "available" ? (
          <>
            <label className="dk-day__need">
              {mark(3)}
              <Switch
                checked={day.needsDesk}
                aria-label={`${t.needDesk}: ${label}`}
                onCheckedChange={(needsDesk) => onChange?.({ ...day, needsDesk })}
              />
              {t.needDesk}
            </label>
            {day.needsDesk ? (
              <label className="dk-field">
                {mark(4)}
                <span>{t.chooseDesk}</span>
                <select
                  value={day.desk}
                  aria-label={`${t.chooseDesk}: ${label}`}
                  onChange={(event) => onChange?.({ ...day, desk: event.target.value })}
                >
                  {FREE_DESKS.map((desk) => (
                    <option key={desk}>{desk}</option>
                  ))}
                </select>
              </label>
            ) : (
              <p className="dk-hint">{t.noDeskNote}</p>
            )}
          </>
        ) : (
          <div className="dk-day__status">
            <Icon name={STATUS_ICON[status]} />
            <p>{fill(t.status[status], { desk: day.desk })}</p>
            {status === "elsewhere" ? <p className="dk-tag">{t.status.elsewhereWhere}</p> : null}
            {status === "bookedOffice" ? <p className="dk-hint">{t.status.bookedOfficeNote}</p> : null}
          </div>
        )}
      </div>

      {actions ? (
        <div className="dk-day__actions">
          {onWho || !onChange ? (
            <div>
              {mark(5)}
              <Button variant="outline" className="dk-link" aria-label={`${t.who} ${label}`} onClick={onWho}>
                {t.who}
              </Button>
            </div>
          ) : null}
          <div>
            {mark(6)}
            <BookButton t={t} label={label} day={day} onChange={onChange} />
          </div>
        </div>
      ) : null}
    </div>
  );
}

/** The same button before and after, so the focus stays where it was. */
export function BookButton({
  t,
  label,
  day,
  onChange,
}: {
  t: DayWords;
  label: string;
  day: Day;
  onChange?: (day: Day) => void;
}) {
  const text = day.booked ? t.cancel : day.place === "full" ? t.withoutDesk : t.confirm;
  return (
    <Button
      className={day.booked ? "dk-danger" : ""}
      aria-label={`${text}: ${label}`}
      onClick={() => onChange?.(day.booked ? cancel(day) : book(day))}
    >
      {text}
    </Button>
  );
}
