"use client";

import { useState } from "react";
import MockGuide from "@/components/case/MockGuide";
import Icon from "@/components/case/Icon";
import { fill } from "@/components/case/fill";
import {
  COLOURS,
  contrast,
  LETTERS,
  LOGO_BOX,
  verdict,
  type ColourId,
  type Letter,
} from "@/content/elo/brand";
import { decimal } from "@/content/elo/format";
import type { EloContent } from "@/content/elo/types";
import { review } from "@/content/elo/voice";
import type { Lang } from "@/lib/i18n";
import { Choice, Slider, Toggle } from "./controls";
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

const GROUNDS = { canvas: "ink", coral: "ink", espresso: "coral", soft: "ink" } as const;
type Ground = keyof typeof GROUNDS;
const GROUND_IDS: readonly Ground[] = ["canvas", "coral", "espresso", "soft"];

export function LogoLab({ t }: { t: EloContent["logo"]["lab"] }) {
  const [ground, setGround] = useState<Ground>("canvas");
  const [size, setSize] = useState(200);
  const [margin, setMargin] = useState(true);
  const [letter, setLetter] = useState<Letter | "all">("all");
  return (
    <div className="el-lab el-lab--split">
      <div className="el-lab__side">
        <MockGuide title={t.guide} steps={t.steps} />
        <Choice
          legend={t.background}
          options={GROUND_IDS.map((id) => [id, t.backgrounds[id]] as const)}
          value={ground}
          onChange={setGround}
        />
        <Choice
          legend={t.letters}
          options={[["all", t.all], ["e", "e"], ["l", "l"], ["o", "o"]]}
          value={letter}
          onChange={setLetter}
        />
        <Slider label={t.size} value={size} shown={`${size} px`} min={16} max={240} step={4} onChange={setSize} />
        <Toggle label={t.margin} on={margin} onChange={setMargin} />
        <p className="type-nota" role="status">
          {size < 32 ? t.small : t.fine}
        </p>
      </div>
      <div
        className="el-logo"
        style={{ background: COLOURS[ground], color: COLOURS[GROUNDS[ground]], "--mark": `${size}px` } as React.CSSProperties}
      >
        <span data-margin={margin || undefined}>
          <svg
            viewBox={LOGO_BOX}
            fill="currentColor"
            role="img"
            aria-label={fill(t.alt, { background: t.backgrounds[ground].toLowerCase() })}
          >
            {(Object.keys(LETTERS) as Letter[]).map((id) => (
              <path key={id} d={LETTERS[id]} opacity={letter === "all" || letter === id ? 1 : 0.2} />
            ))}
          </svg>
        </span>
      </div>
    </div>
  );
}

const PALETTE = ["coral", "cta", "soft", "canvas", "ink", "secondary", "espresso", "sage", "blue"] as const;
const PAIRS = ["white", "canvas", "soft", "coral", "cta", "orange", "ink", "secondary", "espresso"] as const;

export function Palette({ t }: { t: EloContent["colour"] }) {
  const [copied, setCopied] = useState("");
  const copy = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(hex);
    } catch {
      // No permission to copy: the value stays written on the swatch
      setCopied("");
    }
  };
  return (
    <div className="case-group">
      <ul className="el-palette">
        {PALETTE.map((id) => {
          const hex = COLOURS[id];
          return (
            <li key={id}>
              <button
                type="button"
                style={{ background: hex }}
                onClick={() => copy(hex)}
              >
                <span className="sr-only">{fill(t.copy, { hex })}</span>
                <span aria-hidden="true">
                  {copied === hex ? <Icon name="check" /> : <Icon name="copy" />}
                  {hex}
                </span>
              </button>
              <p>{t.names[id]}</p>
              <p className="type-nota text-secondary">{t.roles[id]}</p>
            </li>
          );
        })}
      </ul>
      <p className="sr-only" role="status">
        {copied ? fill(t.copied, { hex: copied }) : ""}
      </p>
    </div>
  );
}

function Swatches({
  legend,
  names,
  value,
  onChange,
}: {
  legend: string;
  names: Record<ColourId, string>;
  value: ColourId;
  onChange: (value: ColourId) => void;
}) {
  return (
    <div className="el-field" role="group" aria-label={legend}>
      <span className="case-label">
        {legend}: {names[value]}
      </span>
      <span className="el-swatches">
        {PAIRS.map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === value}
            aria-label={names[id]}
            title={names[id]}
            style={{ background: COLOURS[id] }}
            onClick={() => onChange(id)}
          />
        ))}
      </span>
    </div>
  );
}

export function ContrastLab({ t, lang }: { t: EloContent["colour"]; lang: Lang }) {
  const [text, setText] = useState<ColourId>("white");
  const [ground, setGround] = useState<ColourId>("coral");
  const ratio = contrast(COLOURS[text], COLOURS[ground]);
  const result = verdict(ratio);
  return (
    <div className="case-group">
      <h3 className="type-h4">{t.lab.title}</h3>
      <div className="el-lab el-lab--split">
        <div className="el-lab__side">
          <Swatches legend={t.lab.text} names={t.names} value={text} onChange={setText} />
          <Swatches legend={t.lab.background} names={t.names} value={ground} onChange={setGround} />
          <div role="status">
            <p className="type-h3">{fill(t.lab.ratio, { ratio: decimal(ratio, 2, lang) })}</p>
            <p className="el-verdict">
              <Icon name={result === "text" ? "check" : result === "large" ? "alert" : "cross"} />
              {t.lab.verdicts[result]}
            </p>
          </div>
        </div>
        <div className="el-sample" style={{ background: COLOURS[ground], color: COLOURS[text] }}>
          <Mark />
          <p>{t.lab.sample}</p>
        </div>
      </div>
      <p className="case-measure">{t.finding}</p>
    </div>
  );
}

export function TypeStory({ t }: { t: EloContent["type"]["timeline"] }) {
  const [at, setAt] = useState(t.items.length - 1);
  const item = t.items[at];
  return (
    <div className="case-group">
      <h3 className="type-h4">{t.title}</h3>
      <div className="el-lab">
        <div className="el-stages" role="group" aria-label={t.label}>
          {t.items.map(({ date, title }, index) => (
            <button key={title} type="button" aria-pressed={index === at} onClick={() => setAt(index)}>
              <span className="type-nota">{date}</span>
              {title}
            </button>
          ))}
        </div>
        <p className="case-measure" role="status">
          {item.detail}
        </p>
      </div>
    </div>
  );
}

export function Rewrites({ t }: { t: EloContent["voice"]["pairs"] }) {
  const [open, setOpen] = useState<readonly number[]>([]);
  return (
    <ul className="el-rewrites" aria-label={t.label}>
      {t.items.map(({ before, after }, index) => {
        const shown = open.includes(index);
        return (
          <li key={before} data-after={shown || undefined}>
            <div role="status">
              <p className="case-label">{shown ? t.after : t.before}</p>
              <p className="type-h4">{shown ? after : before}</p>
            </div>
            <button
              type="button"
              className="el-key"
              onClick={() => setOpen(shown ? open.filter((other) => other !== index) : [...open, index])}
            >
              <Icon name={shown ? "undo" : "replace"} />
              {shown ? t.hide : t.show}
              <span className="sr-only">: {before}</span>
            </button>
          </li>
        );
      })}
    </ul>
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
