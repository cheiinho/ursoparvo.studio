"use client";

import { useState } from "react";
import MockGuide from "@/components/case/MockGuide";
import { fill } from "@/components/case/fill";
import { decimal, money } from "@/content/elo/format";
import { deposit, FREE_LIMIT, monthlyCost, PLANS } from "@/content/elo/pricing";
import type { EloContent } from "@/content/elo/types";
import type { Lang } from "@/lib/i18n";
import { Choice, Slider } from "./controls";

const MODELS = ["commission", "fee", "flat"] as const;

export function PriceLab({ t, lang }: { t: EloContent["pricing"]["lab"]; lang: Lang }) {
  const [bookings, setBookings] = useState(80);
  const [ticket, setTicket] = useState(15);
  const [newShare, setNewShare] = useState(20);
  const { turnover, costs, shares } = monthlyCost({ bookings, ticket, newShare });
  const most = Math.max(...MODELS.map((id) => costs[id]), 1);

  return (
    <div className="el-lab el-lab--split">
      <div className="el-lab__side">
        <MockGuide title={t.guide} steps={t.steps} />
        <Slider label={t.bookings} value={bookings} shown={String(bookings)} min={10} max={300} step={10} onChange={setBookings} />
        <Slider label={t.ticket} value={ticket} shown={money(ticket, lang)} min={5} max={100} step={5} onChange={setTicket} />
        <Slider label={t.newShare} value={newShare} shown={`${newShare}%`} min={0} max={100} step={5} onChange={setNewShare} />
        <p>{fill(t.turnover, { total: money(turnover, lang) })}</p>
      </div>
      <div className="case-group">
        <ul className="el-bars">
          {MODELS.map((id) => (
            <li key={id} data-own={id === "flat" || undefined}>
              <p className="el-strong">{t.models[id].title}</p>
              <p className="type-nota text-secondary">{t.models[id].detail}</p>
              <span className="el-bars__track" aria-hidden="true">
                <span style={{ width: `${(costs[id] / most) * 100}%` }} />
              </span>
              <p className="el-bars__value">
                <span className="type-h4">{money(costs[id], lang)}</span>
                <span className="text-secondary">{fill(t.share, { share: decimal(shares[id], 1, lang) })}</span>
              </p>
            </li>
          ))}
        </ul>
        <p role="status">{bookings <= FREE_LIMIT ? t.free : t.paid}</p>
        <p className="type-nota text-secondary">{t.note}</p>
      </div>
    </div>
  );
}

export function Plans({ t, lang }: { t: EloContent["pricing"]; lang: Lang }) {
  const [cycle, setCycle] = useState<"monthly" | "yearly">("monthly");
  return (
    <div className="case-group">
      <h3 className="type-h4">{t.plansTitle}</h3>
      <Choice
        legend={t.cycle}
        options={[
          ["monthly", t.cycles.monthly],
          ["yearly", t.cycles.yearly],
        ]}
        value={cycle}
        onChange={setCycle}
      />
      <ul className="el-plans">
        {PLANS.map(({ id, monthly, yearly }) => (
          <li key={id}>
            <div className="el-plans__head">
              <h4 className="type-h4">{t.plans[id].name}</h4>
              <span className="type-nota">{monthly ? t.waitlist : t.open}</span>
            </div>
            <p>
              <span className="case-figure">
                {money(cycle === "monthly" || !yearly ? monthly : Math.round((yearly / 12) * 100) / 100, lang)}
              </span>
              <span className="type-nota text-secondary">
                {!monthly ? t.forever : cycle === "monthly" ? t.perMonth : `${t.perMonth}, ${fill(t.yearlyTotal, { total: money(yearly, lang) })}`}
              </span>
            </p>
            <p>{t.plans[id].detail}</p>
          </li>
        ))}
      </ul>
      <p className="type-nota text-secondary">{t.plansNote}</p>
    </div>
  );
}

const ROWS = ["paid", "fee", "onSite", "lost", "kept"] as const;

export function DepositLab({ t, lang }: { t: EloContent["payments"]["lab"]; lang: Lang }) {
  const [price, setPrice] = useState(60);
  const [percent, setPercent] = useState(25);
  const [outcome, setOutcome] = useState<"comes" | "misses">("misses");
  const sums = deposit(price, percent, outcome === "comes");
  return (
    <div className="case-group">
      <h3 className="type-h4">{t.title}</h3>
      <div className="el-lab el-lab--split">
        <div className="el-lab__side">
          <Slider label={t.price} value={price} shown={money(price, lang)} min={10} max={200} step={5} onChange={setPrice} />
          <Slider
            label={t.percent}
            value={percent}
            shown={percent ? `${percent}%` : t.none}
            min={0}
            max={50}
            step={5}
            onChange={setPercent}
          />
          <Choice
            legend={t.outcome}
            options={[
              ["comes", t.outcomes.comes],
              ["misses", t.outcomes.misses],
            ]}
            value={outcome}
            onChange={setOutcome}
          />
        </div>
        <dl className="el-receipt">
          {ROWS.map((id) => (
            <div key={id} data-total={id === "kept" || undefined}>
              <dt>{t.rows[id]}</dt>
              <dd>{money(sums[id], lang)}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="type-nota text-secondary case-measure">{t.note}</p>
    </div>
  );
}
