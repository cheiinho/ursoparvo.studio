"use client";

import { useId, useRef, useState } from "react";
import Icon from "@/components/case/Icon";
import { fill } from "@/components/case/fill";
import { Badge } from "@/components/mock/ui/badge";
import { Button } from "@/components/mock/ui/button";
import type { Day } from "@/content/desks/rules";
import type { DesksContent } from "@/content/desks/types";
import DayCard from "./DayCard";
import { Drawn, PresenceBadge, PresenceScreen } from "./parts";
import { plain } from "./plain";

type Tab = "book" | "mine" | "presence";
const TABS: readonly Tab[] = ["book", "mine", "presence"];

const TAB = '[role="tab"][aria-selected="true"]';

/** The main screen: two weeks of cards, the bookings, presence and who is in. */
export default function Booking({
  t,
  presence,
}: {
  t: DesksContent["day"]["ui"];
  presence: DesksContent["presence"]["ui"];
}) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState<Tab>("book");
  const [who, setWho] = useState<number | null>(null);
  const [query, setQuery] = useState("");
  const [said, setSaid] = useState("");
  const [days, setDays] = useState<Day[]>(() =>
    t.days.map(({ place }) => ({ place, needsDesk: true, desk: "021", booked: null })),
  );

  /** After a view changes, the focus goes to what replaced it, or else to the open tab. */
  const focus = (selector: string) =>
    requestAnimationFrame(() => {
      const target = root.current?.querySelector<HTMLElement>(selector) ?? root.current?.querySelector<HTMLElement>(TAB);
      target?.focus({ preventScroll: true });
    });

  const change = (index: number, next: Day) => {
    if (next.booked !== days[index].booked) {
      const day = `${t.days[index].name}, ${t.days[index].date}`;
      setSaid(fill(next.booked ? t.said.booked : t.said.cancelled, { day }));
      // On "My bookings" the card goes away with the button that had the focus
      if (tab === "mine" && who === null) focus(TAB);
    }
    setDays((list) => list.map((day, i) => (i === index ? next : day)));
  };

  const card = (index: number) => (
    <li key={index} data-card={index}>
      <DayCard
        t={t.words}
        info={t.days[index]}
        day={days[index]}
        onChange={(next) => change(index, next)}
        onWho={() => {
          setWho(index);
          setQuery("");
          setSaid("");
          focus("[data-who]");
        }}
      />
    </li>
  );

  const mine = days.flatMap((day, index) => (day.booked ? [index] : []));

  if (who !== null) {
    const day = days[who];
    const people = t.people.filter((p) => p.days.includes(who) && plain(p.name).includes(plain(query)));
    return (
      <div className="dk-ui" ref={root}>
        <Button
          variant="outline"
          className="dk-link dk-start"
          onClick={() => {
            const from = who;
            setWho(null);
            focus(`[data-card="${from}"] .dk-link`);
          }}
        >
          <Icon name="back" inline />
          {t.back}
        </Button>
        <p className="dk-title" tabIndex={-1} data-who>
          {t.whoTitle}
        </p>
        <div className="dk-dates" role="group" aria-label={t.dayLabel}>
          {t.days.map((info, index) => (
            <button key={info.date} type="button" aria-pressed={index === who} onClick={() => setWho(index)}>
              <span>{info.name}</span> <span>{info.date.replace(" 2024", "")}</span>
            </button>
          ))}
        </div>
        <div className="dk-who">
          <div className="dk-who__mine">
            <p className="dk-title">{t.yourDay}</p>
            <DayCard t={t.words} info={t.days[who]} day={day} onChange={(next) => change(who, next)} />
          </div>
          <div className="dk-who__people">
            <div className="dk-field">
              <label htmlFor={`${id}-search`}>{t.search}</label>
              <input
                id={`${id}-search`}
                type="text"
                autoComplete="off"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>
            <p className="dk-hint" role="status">
              {people.length ? fill(t.results, { n: people.length }) : t.nobody}
            </p>
            <ul>
              {people.map((person) => (
                <li key={person.name}>
                  <Icon name="person" />
                  <p>
                    <strong>{person.name}</strong>
                    <span className="dk-hint">{person.team}</span>
                  </p>
                  <Badge variant={person.fixed ? "default" : "success"}>
                    {fill(person.fixed ? t.fixedDesk : t.desk, { desk: person.desk })}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="dk-said" role="status">{said}</p>
      </div>
    );
  }

  return (
    <div className="dk-ui" ref={root}>
      <div
        className="dk-tabs"
        role="tablist"
        aria-label={t.tabs.label}
        onKeyDown={(event) => {
          const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
          if (!step) return;
          event.preventDefault();
          setTab(TABS[(TABS.indexOf(tab) + step + TABS.length) % TABS.length]);
          focus(TAB);
        }}
      >
        {TABS.map((name) => (
          <button
            key={name}
            type="button"
            role="tab"
            id={`${id}-${name}`}
            aria-selected={tab === name}
            aria-controls={`${id}-panel`}
            tabIndex={tab === name ? 0 : -1}
            onClick={() => setTab(name)}
          >
            <Icon name={name === "book" ? "plus" : name === "mine" ? "day" : "person"} inline />
            {t.tabs[name]}
          </button>
        ))}
      </div>
      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-${tab}`} className="dk-panel">
        {tab === "book" ? (
          <>
            <div className="dk-bar">
              <Drawn {...t.office} />
              <Drawn {...t.floor} />
              <PresenceBadge t={presence.card} />
            </div>
            {t.weeks.map((week, w) => (
              <div key={week} className="dk-week" role="group" aria-label={week}>
                <p className="dk-week__name">{week}</p>
                <ul className="dk-days">{[0, 1, 2, 3, 4].map((i) => card(w * 5 + i))}</ul>
              </div>
            ))}
          </>
        ) : tab === "presence" ? (
          <PresenceScreen t={presence} />
        ) : mine.length ? (
          <ul className="dk-days">{mine.map(card)}</ul>
        ) : (
          <div className="dk-empty">
            <Icon name="day" />
            <p className="dk-title">{t.mineEmpty.title}</p>
            <p>{t.mineEmpty.text}</p>
            <Button
              onClick={() => {
                setTab("book");
                focus(TAB);
              }}
            >
              {t.mineEmpty.action}
            </Button>
          </div>
        )}
      </div>
      <p className="dk-said" role="status">{said}</p>
    </div>
  );
}
