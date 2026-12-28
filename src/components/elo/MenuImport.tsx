"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/case/Icon";
import MockGuide from "@/components/case/MockGuide";
import { fill } from "@/components/case/fill";
import { money } from "@/content/elo/format";
import type { EloContent } from "@/content/elo/types";
import type { Lang } from "@/lib/i18n";

type Text = EloContent["import"];
type Confidence = keyof Text["confidence"];

const MARKS: Record<Confidence, "check" | "alert" | "unknown"> = { high: "check", medium: "alert", low: "unknown" };

/** A number above zero, written with a point or a comma. */
const valid = (value: string) => /^\d{1,4}([.,]\d{1,2})?$/.test(value.trim()) && parseFloat(value.replace(",", ".")) > 0;

export default function MenuImport({ t, lang }: { t: Text; lang: Lang }) {
  const [stage, setStage] = useState<"photo" | "reading" | "review" | "saved">("photo");
  const [rows, setRows] = useState(() => t.results.map((row, id) => ({ ...row, id })));

  useEffect(() => {
    if (stage !== "reading") return;
    const timer = setTimeout(() => setStage("review"), 1400);
    return () => clearTimeout(timer);
  }, [stage]);

  const change = (id: number, field: "name" | "price" | "minutes", value: string) =>
    setRows(rows.map((row) => (row.id === id ? { ...row, [field]: value } : row)));
  const incomplete = rows.filter((row) => !row.name.trim() || !valid(row.price) || !valid(row.minutes));

  return (
    <div className="el-lab el-lab--split el-import">
      <div className="el-lab__side">
        <MockGuide title={t.guide} steps={t.steps} />
        <div className="el-photo" role="img" aria-label={t.photo} data-reading={stage === "reading" || undefined}>
          <p>{t.board}</p>
          <ul>
            {t.lines.map(({ written, price, glare }) => (
              <li key={written} data-glare={glare || undefined}>
                <span>{written}</span>
                <span>{price}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="type-nota text-secondary">{t.note}</p>
      </div>

      <div className="el-import__result">
        <p role="status">
          {stage === "reading" ? t.reading : null}
          {stage === "review" ? (rows.length ? t.found : t.nothing) : null}
          {stage === "saved" ? (rows.length === 1 ? t.savedOne : fill(t.saved, { n: rows.length })) : null}
        </p>

        {stage === "photo" ? (
          <button type="button" className="el-key el-key--strong" onClick={() => setStage("reading")}>
            <Icon name="image" />
            {t.read}
          </button>
        ) : null}

        {stage === "review" || stage === "saved" ? (
          <ul className="el-rows">
            {rows.map((row) => {
              const confidence = row.confidence as Confidence;
              return stage === "saved" ? (
                <li key={row.id} className="el-rows__saved">
                  <span className="el-strong">{row.name}</span>
                  <span>
                    {money(parseFloat(row.price.replace(",", ".")), lang)} · {row.minutes} min
                  </span>
                </li>
              ) : (
                <li key={row.id}>
                  <p className="el-verdict type-nota">
                    <Icon name={MARKS[confidence]} />
                    {t.confidence[confidence]}
                  </p>
                  <button
                    type="button"
                    className="el-rows__remove"
                    aria-label={fill(t.remove, { name: row.name || t.service })}
                    onClick={() => setRows(rows.filter((other) => other.id !== row.id))}
                  >
                    <Icon name="cross" />
                  </button>
                  {(["name", "price", "minutes"] as const).map((field) => (
                    <label key={field} className="el-field" data-field={field}>
                      <span className="case-label">{field === "name" ? t.service : t[field]}</span>
                      <input
                        type="text"
                        inputMode={field === "name" ? undefined : "decimal"}
                        value={row[field]}
                        aria-invalid={field === "name" ? !row.name.trim() : !valid(row[field])}
                        autoComplete="off"
                        onChange={(event) => change(row.id, field, event.target.value)}
                      />
                    </label>
                  ))}
                </li>
              );
            })}
          </ul>
        ) : null}

        {stage === "review" && rows.length ? (
          <>
            {incomplete.length ? (
              <p id="el-missing">{fill(t.missing, { names: incomplete.map(({ name }) => name || t.service).join(", ") })}</p>
            ) : null}
            <button
              type="button"
              className="el-key el-key--strong"
              disabled={incomplete.length > 0}
              aria-describedby={incomplete.length ? "el-missing" : undefined}
              onClick={() => setStage("saved")}
            >
              <Icon name="check" />
              {rows.length === 1 ? t.saveOne : fill(t.save, { n: rows.length })}
            </button>
          </>
        ) : null}

        {stage === "saved" || (stage === "review" && !rows.length) ? (
          <button
            type="button"
            className="el-key"
            onClick={() => {
              setRows(t.results.map((row, id) => ({ ...row, id })));
              setStage("photo");
            }}
          >
            <Icon name="undo" />
            {t.restart}
          </button>
        ) : null}
      </div>
    </div>
  );
}
