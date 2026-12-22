"use client";

import { useId, useRef, useState } from "react";
import Icon from "@/components/case/Icon";
import { fill } from "@/components/case/fill";
import { Badge } from "@/components/mock/ui/badge";
import { Button } from "@/components/mock/ui/button";
import { GUEST_LIMIT } from "@/content/desks/rules";
import type { DesksContent } from "@/content/desks/types";

type Guest = { name: string; company: string; email: string };
type Step = "search" | "known" | "manual";

const NOBODY: Guest = { name: "", company: "", email: "" };
const plain = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();

export default function GuestsImproved({ t }: { t: DesksContent["guests"]["improved"] }) {
  const id = useId();
  const heading = useRef<HTMLParagraphElement>(null);
  const [booked, setBooked] = useState<readonly string[]>(t.booked);
  const [step, setStep] = useState<Step>("search");
  const [query, setQuery] = useState("");
  const [guest, setGuest] = useState<Guest>(NOBODY);
  const [tried, setTried] = useState(false);
  const [said, setSaid] = useState("");

  const atLimit = booked.length >= GUEST_LIMIT;
  const searching = plain(query).length >= 2;
  const found = searching
    ? t.known.filter((g) => !booked.includes(g.name) && plain(g.name).includes(plain(query)))
    : [];
  const taken = searching ? booked.find((name) => plain(name).includes(plain(query))) : undefined;
  const twice = booked.some((name) => plain(name) === plain(guest.name));
  const errors = {
    name: !guest.name.trim() ? t.missingName : twice ? fill(t.already, { name: guest.name.trim() }) : "",
    email: /^\S+@\S+\.\S+$/.test(guest.email.trim()) ? "" : t.missingEmail,
  };

  const reset = () => {
    setStep("search");
    setQuery("");
    setGuest(NOBODY);
    setTried(false);
  };

  /** The control that had the focus goes away, so the title takes it. */
  const settle = () => requestAnimationFrame(() => heading.current?.focus({ preventScroll: true }));

  const create = (event: React.FormEvent) => {
    event.preventDefault();
    setTried(true);
    if (errors.name || errors.email) return;
    const name = guest.name.trim();
    setBooked((list) => [...list, name]);
    setSaid(fill(t.created, { name }));
    reset();
    settle();
  };

  const release = (at: number) => {
    setSaid(fill(t.cancelled, { name: booked[at] }));
    setBooked((list) => list.filter((_, i) => i !== at));
    settle();
  };

  const field = (key: keyof Guest, label: string, type = "text") => {
    const error = tried && key !== "company" ? errors[key] : "";
    return (
      <div className="dk-field">
        <label htmlFor={`${id}-${key}`}>
          {label} {key === "company" ? <span className="dk-ui__hint">{t.optional}</span> : null}
        </label>
        <input
          id={`${id}-${key}`}
          type={type}
          autoComplete="off"
          value={guest[key]}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-${key}-error` : undefined}
          onChange={(e) => setGuest({ ...guest, [key]: e.target.value })}
        />
        {error ? (
          <p id={`${id}-${key}-error`} className="dk-error">
            <Icon name="alert" inline />
            {error}
          </p>
        ) : null}
      </div>
    );
  };

  const list = (
    <ul className="dk-list">
      {booked.map((name, index) => (
        <li key={`${name}-${index}`}>
          {name}
          <Button variant="outline" size="sm" aria-label={fill(t.cancelName, { name })} onClick={() => release(index)}>
            {t.cancel}
          </Button>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="dk-ui dk-ui--narrow">
      <div className="dk-ui__row">
        <div>
          <p ref={heading} tabIndex={-1} className="dk-ui__title">{t.title}</p>
          <p className="dk-ui__hint">{t.date}</p>
        </div>
        <Badge variant={atLimit ? "warning" : "secondary"}>
          {fill(t.count, { n: booked.length, max: GUEST_LIMIT })}
        </Badge>
      </div>

      {atLimit ? (
        <>
          <div className="dk-alert dk-alert--warn">
            <Icon name="alert" inline />
            <p>
              <strong>{fill(t.limitTitle, { max: GUEST_LIMIT })}</strong>
              <span>{t.limit}</span>
            </p>
          </div>
          {list}
        </>
      ) : (
        <>
          {step === "search" ? (
            <div className="dk-field">
              <label htmlFor={`${id}-find`}>{t.find}</label>
              <input
                id={`${id}-find`}
                type="text"
                autoComplete="off"
                value={query}
                aria-describedby={`${id}-hint`}
                onChange={(e) => setQuery(e.target.value)}
              />
              <p id={`${id}-hint`} className="dk-ui__hint" role="status">
                {searching ? (found.length ? "" : taken ? fill(t.already, { name: taken }) : t.notFound) : t.findHint}
              </p>
              {found.length ? (
                <ul className="dk-found">
                  {found.map((g) => (
                    <li key={g.email}>
                      <button
                        type="button"
                        onClick={() => {
                          setGuest(g);
                          setStep("known");
                          settle();
                        }}
                      >
                        <strong>{g.name}</strong>
                        <span>{g.company}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : null}
              <Button
                variant="outline"
                onClick={() => {
                  setGuest({ ...NOBODY, name: query.trim() });
                  setStep("manual");
                  settle();
                }}
              >
                {t.manual}
              </Button>
            </div>
          ) : (
            <form className="dk-guest" noValidate onSubmit={create}>
              {step === "known" ? (
                <p className="dk-summary">
                  <strong>{guest.name}</strong>
                  <span>{guest.company}</span>
                  <span>{guest.email}</span>
                </p>
              ) : (
                <>
                  {field("name", t.name)}
                  {field("email", t.email, "email")}
                  {field("company", t.company)}
                </>
              )}
              <div className="dk-actions">
                <Button type="submit">{t.create}</Button>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => {
                    reset();
                    settle();
                  }}
                >
                  {step === "known" ? t.change : t.backToSearch}
                </Button>
              </div>
            </form>
          )}
          <details className="dk-more">
            <summary>{t.listTitle}</summary>
            {list}
          </details>
        </>
      )}
      <p className="dk-said" role="status">{said}</p>
    </div>
  );
}
