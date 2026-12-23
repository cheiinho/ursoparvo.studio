"use client";

import { useId, useRef, useState } from "react";
import Icon from "@/components/case/Icon";
import { fill } from "@/components/case/fill";
import { Button } from "@/components/mock/ui/button";
import type { DesksContent } from "@/content/desks/types";

type Words = DesksContent["vehicle"]["ui"];
type Kind = keyof Words["kinds"];
type Engine = keyof Words["engines"];

export default function Vehicle({ t }: { t: Words }) {
  const id = useId();
  const heading = useRef<HTMLParagraphElement>(null);
  const [kind, setKind] = useState<Kind>("car");
  const [engine, setEngine] = useState<Engine | null>(null);
  const [plate, setPlate] = useState("");
  const [consent, setConsent] = useState(false);
  const [added, setAdded] = useState<string | null>(null);
  const [said, setSaid] = useState("");

  const motor = kind !== "bicycle";
  const ready = consent && (!motor || (engine !== null && plate.trim().length >= 6));
  const settle = () => requestAnimationFrame(() => heading.current?.focus({ preventScroll: true }));

  const choices = <T extends string>(
    legend: string,
    options: Record<T, string>,
    value: T | null,
    choose: (value: T) => void,
  ) => (
    <fieldset className="dk-choice">
      <legend>{legend}</legend>
      <div>
        {(Object.keys(options) as T[]).map((option) => (
          <label key={option}>
            <input
              type="radio"
              name={`${id}-${legend}`}
              checked={value === option}
              onChange={() => choose(option)}
            />
            {options[option]}
          </label>
        ))}
      </div>
    </fieldset>
  );

  return (
    <div className="dk-ui dk-ui--narrow">
      <p ref={heading} tabIndex={-1} className="dk-title">{t.title}</p>
      {added ? (
        <div className="dk-row">
          <p>
            <Icon name="car" inline /> {added}
          </p>
          <Button
            variant="outline"
            className="dk-remove"
            onClick={() => {
              setAdded(null);
              setSaid(t.removed);
              settle();
            }}
          >
            {t.remove}
          </Button>
        </div>
      ) : (
        <form
          className="dk-form"
          onSubmit={(event) => {
            event.preventDefault();
            if (!ready) return;
            const name = motor && engine ? `${t.kinds[kind]}, ${t.engines[engine]}, ${plate.trim().toUpperCase()}` : t.kinds[kind];
            setAdded(name);
            setSaid(fill(t.added, { name }));
            setEngine(null);
            setPlate("");
            setConsent(false);
            settle();
          }}
        >
          <p>{t.text}</p>
          {choices(t.kind, t.kinds, kind, setKind)}
          {motor ? (
            <>
              {choices(t.engine, t.engines, engine, setEngine)}
              <div className="dk-field">
                <label htmlFor={`${id}-plate`}>{t.plate}</label>
                <input
                  id={`${id}-plate`}
                  type="text"
                  autoComplete="off"
                  maxLength={12}
                  value={plate}
                  aria-describedby={`${id}-hint`}
                  onChange={(event) => setPlate(event.target.value)}
                />
                <p id={`${id}-hint`} className="dk-hint">{t.plateHint}</p>
              </div>
            </>
          ) : null}
          <fieldset className="dk-choice">
            <legend>{t.privacy}</legend>
            <label>
              <input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} />
              {t.consent}
            </label>
          </fieldset>
          <div className="dk-actions">
            {ready ? null : <p className="dk-hint" id={`${id}-missing`}>{t.missing}</p>}
            <Button type="submit" disabled={!ready} aria-describedby={ready ? undefined : `${id}-missing`}>
              <Icon name="plus" inline />
              {t.add}
            </Button>
          </div>
        </form>
      )}
      <p className="dk-said" role="status">{said}</p>
    </div>
  );
}
