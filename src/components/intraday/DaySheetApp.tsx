"use client";

import { useEffect, useId, useState } from "react";
import { fill } from "@/components/case/fill";
import Icon from "@/components/case/Icon";
import { Button } from "@/components/mock/ui/button";
import { mockClass } from "@/components/mock/frame";
import { dataset } from "@/content/intraday/dataset";
import { currentOf, periodSpan } from "@/content/intraday/derive";
import { LAST_TICK, clockAt, lastCheck, readHour, stateAt } from "@/content/intraday/sheet";
import type { IntradayContent } from "@/content/intraday/types";
import DataTable from "./DataTable";
import DaySheet from "./DaySheet";
import WfmSwitch from "./WfmSwitch";

const STEP_MS = 420;
const DRAW_MS = 900;

/** The five decisions on one sheet. It opens finished, so nothing has to be operated to read it. */
export default function DaySheetApp({ content }: { content: IntradayContent }) {
  const { sheet, chart, decisionOne, decisionThree, ui } = content;
  const id = useId();
  const [tick, setTick] = useState(LAST_TICK);
  const [done, setDone] = useState(true);
  const [allowed, setAllowed] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [hour, setHour] = useState<string>(dataset.affected.start);

  const state = stateAt(tick, allowed, done);
  const updated = state === "updated";
  const read = readHour(hour, tick, updated);
  const values = { time: clockAt(tick), check: lastCheck(tick) };

  const move = (next: number) => {
    if (next >= LAST_TICK && tick < LAST_TICK) setDone(false);
    setTick(next);
  };

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (tick + 1 >= LAST_TICK) {
        setDone(false);
        setPlaying(false);
      }
      setTick(tick + 1);
    }, STEP_MS);
    return () => window.clearTimeout(timer);
  }, [playing, tick]);

  useEffect(() => {
    if (done || tick < LAST_TICK) return;
    const timer = window.setTimeout(() => setDone(true), DRAW_MS);
    return () => window.clearTimeout(timer);
  }, [done, tick]);

  return (
    <div className={`intraday-ui ds ${mockClass("intraday")}`}>
      <div className="ds-head">
        <div role="status" className="ds-say" data-state={state}>
          <p className="ds-say__title">{sheet.states[state].title}</p>
          <p>{fill(sheet.states[state].detail, values)}</p>
        </div>
        <WfmSwitch checked={allowed} onChange={setAllowed} label={decisionOne.control} />
      </div>

      <div className="ds-walk">
        <Button
          variant="outline"
          size="lg"
          onClick={() => {
            if (!playing) setTick(0);
            setPlaying(!playing);
          }}
        >
          <Icon name={playing ? "hold" : "play"} inline />
          {playing ? sheet.pause : sheet.play}
        </Button>
        <div className="ds-time">
          <label htmlFor={`${id}-time`}>
            {sheet.now} <output htmlFor={`${id}-time`}>{values.time}</output>
          </label>
          <input
            id={`${id}-time`}
            type="range"
            min={0}
            max={LAST_TICK}
            value={tick}
            aria-valuetext={values.time}
            onChange={(event) => {
              setPlaying(false);
              move(Number(event.target.value));
            }}
          />
          <ol aria-hidden="true">
            {Array.from({ length: LAST_TICK / 2 + 1 }, (_, index) => (
              <li
                key={index}
                data-past={index * 2 <= tick || undefined}
                data-found={index * 2 > 8 || undefined}
              >
                {clockAt(index * 2)}
              </li>
            ))}
          </ol>
          <p>{sheet.checks}</p>
        </div>
      </div>

      <DaySheet content={content} tick={tick} updated={updated} hour={hour} onHour={setHour} />

      <div className="ds-read" role="status">
        <p className="ds-read__hour">{periodSpan(hour, read.end, ui.to)}</p>
        <dl>
          <div>
            <dt>{chart.forecast}</dt>
            <dd>
              {read.forecast}
              {read.changed ? <small>{fill(sheet.before, { n: read.previous })}</small> : null}
            </dd>
          </div>
          <div>
            <dt>{chart.actual}</dt>
            <dd>{read.actual ?? <small>{values.time > hour && values.time < read.end ? sheet.unfinished : chart.pending}</small>}</dd>
          </div>
          <div>
            <dt>{sheet.onShift}</dt>
            <dd>
              {read.names.length}
              <small>{fill(sheet.ofTeam, { n: dataset.people.length })}</small>
            </dd>
          </div>
        </dl>
      </div>

      <details className="ds-table">
        <summary>{chart.compareSummary}</summary>
        <DataTable
          caption={chart.compareSummary}
          columns={[
            decisionThree.columns.time,
            decisionThree.columns.previous,
            decisionThree.columns.current,
            decisionThree.columns.actual,
          ]}
          rows={dataset.quarters.map((quarter) => [
            quarter.time,
            String(quarter.previous),
            String(currentOf(quarter)),
            quarter.actual === null ? chart.pending : String(quarter.actual),
          ])}
        />
      </details>
    </div>
  );
}
