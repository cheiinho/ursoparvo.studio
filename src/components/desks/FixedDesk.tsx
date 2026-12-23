"use client";

import { useId, useRef, useState } from "react";
import Icon from "@/components/case/Icon";
import { fill } from "@/components/case/fill";
import { Button } from "@/components/mock/ui/button";
import type { DesksContent } from "@/content/desks/types";
import Confirm from "./Confirm";
import { Alert, Drawn } from "./parts";

type Situation = keyof DesksContent["fixed"]["ui"]["situations"];
const SITUATIONS: readonly Situation[] = ["can", "none", "low", "removed"];

export default function FixedDesk({
  t,
  office,
  floor,
}: {
  t: DesksContent["fixed"]["ui"];
  office: string;
  floor: string;
}) {
  const id = useId();
  const heading = useRef<HTMLParagraphElement>(null);
  const [situation, setSituation] = useState<Situation>("can");
  const [desk, setDesk] = useState("");
  const [assigned, setAssigned] = useState(false);
  const [notice, setNotice] = useState<"assigned" | "emptied" | null>(null);
  const settle = () => requestAnimationFrame(() => heading.current?.focus({ preventScroll: true }));

  return (
    <div className="dk-settings">
      <div className="dk-views" role="group" aria-label={t.situation}>
        {SITUATIONS.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={situation === name}
            onClick={() => {
              setSituation(name);
              setAssigned(false);
              setNotice(null);
              setDesk("");
            }}
          >
            {t.situations[name]}
          </button>
        ))}
      </div>
      <div className="dk-ui">
        <div role="status">
          {situation === "none" ? <Alert tone="neutral">{t.none}</Alert> : null}
          {situation === "low" ? <Alert tone="danger">{t.low}</Alert> : null}
          {situation === "removed" ? <Alert tone="neutral">{t.removed}</Alert> : null}
          {notice ? (
            <Alert
              tone={notice === "assigned" ? "info" : "warning"}
              closeLabel={t.close}
              onClose={() => {
                setNotice(null);
                settle();
              }}
            >
              {notice === "assigned" ? fill(t.assigned, { desk }) : t.emptied}
            </Alert>
          ) : null}
        </div>
        <p ref={heading} tabIndex={-1} className="dk-title">{t.title}</p>
        <p>{situation === "low" ? t.lowText : situation === "removed" ? t.removedText : t.text}</p>
        {situation === "can" ? (
          <>
            <div className="dk-two">
              <Drawn label={t.office} value={office} />
              <Drawn label={t.floor} value={floor} note={t.floorNote} />
            </div>
            {assigned ? (
              <Drawn label={t.desk} value={desk} />
            ) : (
              <div className="dk-field">
                <label htmlFor={id}>{t.desk}</label>
                <select id={id} value={desk} onChange={(event) => setDesk(event.target.value)}>
                  <option value="" disabled>{t.choose}</option>
                  {t.desks.map((option) => <option key={option}>{option}</option>)}
                </select>
              </div>
            )}
            <div className="dk-actions">
              {assigned ? (
                <Confirm
                  words={t.dialog}
                  label={t.remove}
                  onConfirm={() => {
                    setAssigned(false);
                    setDesk("");
                    setNotice("emptied");
                    settle();
                  }}
                />
              ) : (
                <Button
                  disabled={!desk}
                  onClick={() => {
                    setAssigned(true);
                    setNotice("assigned");
                    settle();
                  }}
                >
                  <Icon name="target" inline />
                  {t.assign}
                </Button>
              )}
            </div>
          </>
        ) : null}
      </div>
      {assigned ? (
        <div className="dk-ui dk-home">
          <p className="dk-hint">{t.home.label}</p>
          <p className="dk-tag">
            <Icon name="target" inline /> {fill(t.home.badge, { desk })}
          </p>
          <p className="dk-title">{t.home.title}</p>
          <p>{t.home.text}</p>
          <p className="dk-hint">{t.home.note}</p>
        </div>
      ) : null}
    </div>
  );
}
