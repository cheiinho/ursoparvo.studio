"use client";

import { Fragment, useId, useRef, useState } from "react";
import { fill } from "@/components/case/fill";
import { Badge } from "@/components/mock/ui/badge";
import { Button } from "@/components/mock/ui/button";
import { TO_KEEP } from "@/content/desks/rules";
import type { DesksContent } from "@/content/desks/types";

type Row = DesksContent["reports"]["ui"]["rows"][number];
type View = "all" | "below" | "removed";

const stateOf = (row: Row) => (!row.active ? "removed" : row.presence < TO_KEEP ? "below" : "ok");
const plain = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();
const BADGE = { ok: "success", below: "warning", removed: "secondary" } as const;

export default function ReportsImproved({
  t,
  locale,
}: {
  t: DesksContent["reports"]["ui"];
  locale: string;
}) {
  const id = useId();
  const [rows, setRows] = useState<readonly Row[]>(t.rows);
  const [view, setView] = useState<View>("all");
  const [query, setQuery] = useState("");
  const [asking, setAsking] = useState<string | null>(null);
  const [said, setSaid] = useState("");

  const heading = useRef<HTMLParagraphElement>(null);
  const table = useRef<HTMLTableElement>(null);

  const inView = (row: Row, which: View) => which === "all" || stateOf(row) === which;
  const count = (which: View) => rows.filter((row) => inView(row, which)).length;
  const shown = rows.filter((row) => inView(row, view) && plain(row.person).includes(plain(query)));
  /** Back to the button that asked, since the one pressed goes away. */
  const keep = (desk: string) => {
    setAsking(null);
    table.current?.querySelector<HTMLElement>(`[data-desk="${desk}"]`)?.focus();
  };
  const views = [
    ["all", t.all],
    ["below", t.below],
    ["removed", t.removedFilter],
  ] as const;

  return (
    <div className="dk-ui">
      <div className="dk-ui__row">
        <div>
          <p ref={heading} tabIndex={-1} className="dk-ui__title">{t.title}</p>
          <p className="dk-ui__hint">{fill(t.summary, { n: count("below") })}</p>
        </div>
        <Button variant="outline" disabled={!shown.length} onClick={() => setSaid(fill(t.exported, { n: shown.length }))}>
          {t.export}
        </Button>
      </div>
      <div className="dk-filters">
        <div className="dk-views" role="group" aria-label={t.view}>
          {views.map(([key, label]) => (
            <button key={key} type="button" aria-pressed={view === key} onClick={() => setView(key)}>
              {label} <span>{count(key)}</span>
            </button>
          ))}
        </div>
        <div className="dk-field">
          <label htmlFor={id}>{t.search}</label>
          <input id={id} type="text" autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>
      {shown.length ? (
        <table ref={table} className="dk-report">
          <thead>
            <tr>
              <th scope="col">{t.columns.desk}</th>
              <th scope="col">{t.columns.person}</th>
              <th scope="col">{t.columns.presence}</th>
              <th scope="col">{t.columns.status}</th>
              <th scope="col"><span className="sr-only">{t.columns.action}</span></th>
            </tr>
          </thead>
          <tbody>
            {shown.map((row) => {
              const state = stateOf(row);
              return (
                <Fragment key={row.desk}>
                  <tr>
                    <td>{row.desk}</td>
                    <th scope="row">{row.person}</th>
                    <td data-label={t.columns.presence}>
                      {row.presence.toLocaleString(locale, { minimumFractionDigits: 1 })}
                    </td>
                    <td><Badge variant={BADGE[state]}>{t.state[state]}</Badge></td>
                    <td>
                      {row.active ? (
                        <Button
                          variant="outline"
                          size="sm"
                          data-desk={row.desk}
                          aria-label={fill(t.removeLabel, { desk: row.desk, person: row.person })}
                          aria-expanded={asking === row.desk}
                          onClick={() => setAsking(asking === row.desk ? null : row.desk)}
                        >
                          {t.remove}
                        </Button>
                      ) : null}
                    </td>
                  </tr>
                  {asking === row.desk ? (
                    <tr className="dk-ask">
                      <td colSpan={5}>
                        <div>
                          <p>{fill(t.ask, { desk: row.desk, person: row.person })}</p>
                          <Button variant="outline" size="sm" onClick={() => keep(row.desk)}>{t.keep}</Button>
                          <Button
                            size="sm"
                            className="dk-danger"
                            onClick={() => {
                              setRows((all) => all.map((r) => (r.desk === row.desk ? { ...r, active: false } : r)));
                              setAsking(null);
                              heading.current?.focus({ preventScroll: true });
                              setSaid(fill(t.said, { desk: row.desk, person: row.person }));
                            }}
                          >
                            {t.confirm}
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ) : null}
                </Fragment>
              );
            })}
          </tbody>
        </table>
      ) : (
        <div className="dk-empty">
          <p>{t.none}</p>
          <Button variant="outline" onClick={() => {
              setView("all");
              setQuery("");
              heading.current?.focus({ preventScroll: true });
            }}>{t.clear}</Button>
        </div>
      )}
      <p className="dk-said" role="status">{said}</p>
    </div>
  );
}
