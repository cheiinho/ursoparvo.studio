"use client";

import { useId, useRef, useState } from "react";
import Icon from "@/components/case/Icon";
import { fill } from "@/components/case/fill";
import { Badge } from "@/components/mock/ui/badge";
import { Button } from "@/components/mock/ui/button";
import type { DesksContent } from "@/content/desks/types";
import Confirm from "./Confirm";
import { plain } from "./plain";

type Words = DesksContent["reports"]["ui"];
type Row = Words["rows"][number];
type FilterName = keyof Words["filters"];

/** The minimum for keeping a fixed desk, in days a week. */
const TO_KEEP = 4;
const ALL = { office: "", floor: "", presence: "", status: "assigned" };

export default function Reports({ t, locale }: { t: Words; locale: string }) {
  const id = useId();
  const heading = useRef<HTMLParagraphElement>(null);
  const [rows, setRows] = useState<readonly Row[]>(t.rows);
  const [filters, setFilters] = useState<Record<FilterName, string>>(ALL);
  const [query, setQuery] = useState("");
  const [said, setSaid] = useState("");
  const settle = () => requestAnimationFrame(() => heading.current?.focus({ preventScroll: true }));

  const values: Record<FilterName, (row: Row) => string> = {
    office: (row) => row.office,
    floor: (row) => row.floor,
    presence: (row) => (row.presence >= TO_KEEP ? "met" : "below"),
    status: (row) => (row.cancelled ? "cancelled" : "assigned"),
  };
  const names = Object.keys(t.filters) as FilterName[];
  const unique = (of: (row: Row) => string) =>
    [...new Set(rows.map(of))]
      .sort((a, b) => a.localeCompare(b, locale, { numeric: true }))
      .map((value): [string, string] => [value, value]);
  const options: Record<FilterName, [string, string][]> = {
    office: unique(values.office),
    floor: unique(values.floor),
    presence: Object.entries(t.presence),
    status: Object.entries(t.status),
  };
  const shown = rows.filter(
    (row) =>
      names.every((name) => !filters[name] || values[name](row) === filters[name]) &&
      plain(row.person).includes(plain(query)),
  );

  return (
    <div className="dk-ui">
      <p ref={heading} tabIndex={-1} className="dk-title">{t.title}</p>
      <div className="dk-filters">
        {names.map((name) => (
          <div key={name} className="dk-field">
            <label htmlFor={`${id}-${name}`}>{t.filters[name]}</label>
            <select
              id={`${id}-${name}`}
              value={filters[name]}
              onChange={(event) => setFilters({ ...filters, [name]: event.target.value })}
            >
              <option value="">{t.all}</option>
              {options[name].map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </div>
        ))}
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
        <Button disabled={!shown.length} onClick={() => setSaid(fill(t.exported, { n: shown.length }))}>
          {t.export}
        </Button>
      </div>
      <div className="dk-row">
        <p className="dk-hint" role="status">{fill(t.results, { n: shown.length })}</p>
        <p className="dk-said" role="status">{said}</p>
      </div>
      {shown.length ? (
        <table className="dk-report">
          <thead>
            <tr>
              {Object.entries(t.columns).map(([key, label]) => <th key={key} scope="col">{label}</th>)}
            </tr>
          </thead>
          <tbody>
            {shown.map((row) => (
              <tr key={row.desk}>
                <td data-label={t.columns.desk}>{row.desk}</td>
                <th scope="row">{row.person}</th>
                <td data-label={t.columns.place}>
                  {row.office}, {t.filters.floor.toLowerCase()} {row.floor}
                </td>
                <td data-label={t.columns.presence}>
                  <span className="dk-days-week">
                    {row.presence < TO_KEEP ? <Icon name="alert" inline /> : null}
                    {row.presence.toLocaleString(locale, { minimumFractionDigits: 1 })}
                    <span className="sr-only">
                      {" "}({row.presence < TO_KEEP ? t.presence.below : t.presence.met})
                    </span>
                  </span>
                </td>
                <td data-label={t.columns.status}>
                  <Badge variant={row.cancelled ? "secondary" : "success"}>
                    {row.cancelled ? t.status.cancelled : t.status.assigned}
                  </Badge>
                </td>
                <td>
                  {row.cancelled ? null : (
                    <Confirm
                      size="sm"
                      label={t.unassign}
                      accessibleLabel={fill(t.unassignLabel, { desk: row.desk, person: row.person })}
                      words={{ ...t.dialog, text: fill(t.dialog.text, { desk: row.desk, person: row.person }) }}
                      onConfirm={() => {
                        setRows((all) => all.map((r) => (r.desk === row.desk ? { ...r, cancelled: true } : r)));
                        setSaid(fill(t.unassigned, { desk: row.desk }));
                        settle();
                      }}
                    />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="dk-empty">
          <Icon name="review" />
          <p className="dk-title">{t.emptyTitle}</p>
          <p>{t.empty}</p>
          <Button
            variant="outline"
            className="dk-link"
            onClick={() => {
              setFilters(ALL);
              setQuery("");
              settle();
            }}
          >
            {t.clear}
          </Button>
        </div>
      )}
    </div>
  );
}
