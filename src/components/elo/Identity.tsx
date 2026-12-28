"use client";

import { useState } from "react";
import Icon from "@/components/case/Icon";
import { fill } from "@/components/case/fill";
import { COLOURS } from "@/content/elo/brand";
import type { EloContent } from "@/content/elo/types";
import { review } from "@/content/elo/voice";
import { Choice } from "./controls";
import { Drawn, Mark } from "./Mark";

export function Meanings({ t }: { t: EloContent["name"]["lab"] }) {
  const [open, setOpen] = useState(t.items[0].id);
  const item = t.items.find(({ id }) => id === open) ?? t.items[0];
  return (
    <div className="el-meanings">
      <div className="el-meanings__stage" data-meaning={open}>
        <span aria-hidden="true">
          <Mark />
          {open === "hello" ? <Drawn name="hello" /> : null}
          {open === "chain" ? (
            <>
              <Mark />
              <Mark />
            </>
          ) : null}
          {open === "link" ? <span className="el-meanings__link">bookwithelo.com/p/marta</span> : null}
        </span>
      </div>
      <div className="el-lab__side">
        <Choice
          legend={t.label}
          options={t.items.map(({ id, title }) => [id, title] as const)}
          value={open}
          onChange={setOpen}
        />
        <p className="type-h4" role="status">
          {item.detail}
        </p>
      </div>
    </div>
  );
}

const PARTS = ["coral", "cta", "canvas", "ink", "sage"] as const;
type Part = (typeof PARTS)[number];

/** A booking in the colours of elo. Choosing one leaves only the places it goes to. */
export function ColourInPlace({ t }: { t: EloContent["look"] }) {
  const [part, setPart] = useState<Part>();
  const { lab } = t;
  const off = (...uses: Part[]) => (part && !uses.includes(part)) || undefined;
  return (
    <div className="el-lab el-lab--split">
      <div className="el-lab__side">
        <div className="el-field" role="group" aria-label={lab.label}>
          <span className="case-label">{lab.label}</span>
          <div className="el-inks">
            <button type="button" aria-pressed={!part} onClick={() => setPart(undefined)}>
              <span className="el-inks__all" aria-hidden="true">
                {PARTS.map((id) => (
                  <span key={id} style={{ background: COLOURS[id] }} />
                ))}
              </span>
              {lab.all}
            </button>
            {PARTS.map((id) => (
              <button key={id} type="button" aria-pressed={part === id} onClick={() => setPart(id)}>
                <span style={{ background: COLOURS[id] }} aria-hidden="true" />
                {t.names[id]}
              </button>
            ))}
          </div>
        </div>
        <div role="status">
          <p className="type-h4">{part ? lab.items[part] : lab.whole}</p>
          {part ? <p className="type-nota text-secondary">{COLOURS[part]}</p> : null}
        </div>
      </div>
      <div className="el-place" data-off={off("canvas")}>
        <div className="el-place__band" data-off={off("coral")}>
          <Mark />
        </div>
        <div className="el-place__body">
          <p className="el-place__state" data-off={off("sage")}>
            <Icon name="check" />
            {lab.state}
          </p>
          <p className="type-h3" data-off={off("ink")}>
            {lab.service}
          </p>
          <p data-off={off("ink")}>{lab.detail}</p>
          <p className="el-place__key" data-off={off("cta")}>
            {lab.button}
          </p>
        </div>
      </div>
    </div>
  );
}

export function VoiceLab({ t }: { t: EloContent["voice"]["lab"] }) {
  const [sentence, setSentence] = useState(t.examples[0]);
  const findings = review(sentence);
  return (
    <div className="case-group">
      <h3 className="type-h4">{t.title}</h3>
      <div className="el-lab el-lab--even">
        <div className="el-lab__side">
          <label className="el-field">
            <span className="case-label">{t.label}</span>
            <textarea
              lang="pt-PT"
              rows={3}
              maxLength={240}
              value={sentence}
              onChange={(event) => setSentence(event.target.value)}
            />
          </label>
          <div className="el-field" role="group" aria-label={t.examplesLabel}>
            <span className="case-label">{t.examplesLabel}</span>
            {t.examples.map((example) => (
              <button
                key={example}
                type="button"
                lang="pt-PT"
                className="el-example"
                aria-pressed={example === sentence}
                onClick={() => setSentence(example)}
              >
                {example}
              </button>
            ))}
          </div>
        </div>
        <div role="status">
          <ul className="el-findings">
          {!sentence.trim() ? (
            <li>
              <Icon name="text" />
              {t.empty}
            </li>
          ) : findings.length ? (
            findings.map((finding) => (
              <li key={finding.rule === "word" ? finding.word : finding.rule}>
                <Icon name="cross" />
                {fill(t.findings[finding.rule], { ...finding })}
              </li>
            ))
          ) : (
            <li>
              <Icon name="check" />
              {t.passes}
            </li>
          )}
          </ul>
        </div>
      </div>
      <p className="type-nota text-secondary case-measure">{t.note}</p>
    </div>
  );
}
