"use client";

import { useId, useRef, useState } from "react";
import Icon from "@/components/case/Icon";
import { fill } from "@/components/case/fill";
import { Badge } from "@/components/mock/ui/badge";
import { Button } from "@/components/mock/ui/button";
import { Switch } from "@/components/mock/ui/switch";
import { GUEST_LIMIT } from "@/content/desks/rules";
import type { DesksContent } from "@/content/desks/types";
import { Alert, Drawn } from "./parts";
import { plain } from "./plain";

const NOBODY = { name: "", company: "", department: "", email: "", contact: "" };
type Field = keyof typeof NOBODY;
const FIELDS: readonly Field[] = ["name", "company", "department", "email", "contact"];
const OPTIONAL: readonly Field[] = ["department", "contact"];

export default function Guests({
  t,
  restart,
  office,
  floor,
}: {
  t: DesksContent["guests"]["ui"];
  restart: string;
  office: string;
  floor: string;
}) {
  const id = useId();
  const heading = useRef<HTMLParagraphElement>(null);
  const [made, setMade] = useState(t.start);
  const [query, setQuery] = useState("");
  const [found, setFound] = useState(false);
  const [manual, setManual] = useState(false);
  const [guest, setGuest] = useState(NOBODY);
  const [said, setSaid] = useState("");

  const full = made >= GUEST_LIMIT;
  const searching = !found && !manual && plain(query).length >= 2;
  const matches = searching ? t.known.filter((person) => plain(person.name).includes(plain(query))) : [];
  const ready = Boolean(guest.name.trim() && guest.company.trim() && /^\S+@\S+\.\S+$/.test(guest.email.trim()));
  const settle = () => requestAnimationFrame(() => heading.current?.focus({ preventScroll: true }));

  const clear = () => {
    setQuery("");
    setFound(false);
    setManual(false);
    setGuest(NOBODY);
  };

  return (
    <div className="dk-guests">
      <form
        className="dk-ui dk-ui--narrow"
        onSubmit={(event) => {
          event.preventDefault();
          if (!ready || full) return;
          setSaid(fill(t.created, { name: guest.name.trim() }));
          setMade(made + 1);
          clear();
          settle();
        }}
      >
        <div className="dk-row">
          <p ref={heading} tabIndex={-1} className="dk-title">
            <Icon name="people" inline /> {t.title}
          </p>
          <p className="dk-chips">
            <Badge variant="secondary"><Icon name="day" inline />{t.date}</Badge>
            <Badge variant={full ? "warning" : "secondary"}>{fill(t.count, { n: made, max: GUEST_LIMIT })}</Badge>
          </p>
        </div>
        <p className="dk-said" role="status">{said}</p>
        {full ? (
          <Alert tone="warning">
            <p><strong>{t.limitTitle}</strong></p>
            <p>{t.limitText}</p>
          </Alert>
        ) : null}
        <div className="dk-two">
          <Drawn label={t.office} value={office} />
          <Drawn label={t.floor} value={floor} />
        </div>
        <Drawn label={t.desk} value="042" note={t.permissions} />
        <hr />
        <div className="dk-field">
          <label htmlFor={`${id}-find`}>{t.find}</label>
          <div className="dk-find">
            <input
              id={`${id}-find`}
              type="text"
              autoComplete="off"
              placeholder={t.placeholder}
              disabled={full || manual}
              readOnly={found}
              value={query}
              aria-describedby={`${id}-find-note`}
              onChange={(event) => setQuery(event.target.value)}
            />
            {query && !full ? (
              <button
                type="button"
                aria-label={t.clear}
                onClick={() => {
                  clear();
                  requestAnimationFrame(() => document.getElementById(`${id}-find`)?.focus());
                }}
              >
                <Icon name="cross" inline />
              </button>
            ) : null}
          </div>
          <p id={`${id}-find-note`} className="dk-hint" role="status" data-found={found || undefined}>
            {found ? <><Icon name="check" inline /> {t.found}</> : searching ? (matches.length ? "" : t.notFound) : t.findNote}
          </p>
          {matches.length ? (
            <ul className="dk-matches">
              {matches.map((person) => (
                <li key={person.email}>
                  <button
                    type="button"
                    onClick={() => {
                      setGuest({ ...person, contact: "" });
                      setQuery(person.name);
                      setFound(true);
                      requestAnimationFrame(() => document.getElementById(`${id}-find`)?.focus());
                    }}
                  >
                    {person.name} <span className="dk-hint">{person.company}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <label className="dk-day__need">
          <Switch
            checked={manual}
            disabled={full}
            aria-label={t.manual}
            onCheckedChange={(on) => {
              clear();
              setManual(on);
            }}
          />
          {t.manual}
        </label>
        <hr />
        {FIELDS.map((field) => (
          <div key={field} className="dk-field">
            <label htmlFor={`${id}-${field}`}>
              {t.fields[field]} {OPTIONAL.includes(field) ? <span className="dk-hint">{t.optional}</span> : null}
            </label>
            <input
              id={`${id}-${field}`}
              type={field === "email" ? "email" : field === "contact" ? "tel" : "text"}
              autoComplete="off"
              value={guest[field]}
              disabled={full || (!manual && !found)}
              readOnly={found && field !== "contact"}
              onChange={(event) => setGuest({ ...guest, [field]: event.target.value })}
            />
          </div>
        ))}
        <div className="dk-actions">
          {ready || full ? null : <p className="dk-hint" id={`${id}-missing`}>{t.missing}</p>}
          <Button type="submit" disabled={!ready || full} aria-describedby={ready || full ? undefined : `${id}-missing`}>
            <Icon name="plus" inline />
            {t.action}
          </Button>
        </div>
      </form>
      {made !== t.start ? (
        <Button
          variant="outline"
          className="dk-restart"
          onClick={() => {
            setMade(t.start);
            clear();
            setSaid("");
            settle();
          }}
        >
          <Icon name="undo" inline />
          {restart}
        </Button>
      ) : null}
    </div>
  );
}
