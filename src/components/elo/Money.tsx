"use client";

import { useState } from "react";
import { fill } from "@/components/case/fill";
import Rich from "@/components/case/Rich";
import { decimal, money } from "@/content/elo/format";
import { deposit, monthlyCost, PLANS } from "@/content/elo/pricing";
import type { EloContent } from "@/content/elo/types";
import type { Lang } from "@/lib/i18n";
import { Choice, Slider } from "./controls";

/** One client in five, as the note under the sums says. */
const NEW_CLIENTS = 20;

const MODELS = ["commission", "fee", "flat"] as const;

export function PriceLab({ t, lang }: { t: EloContent["pricing"]["lab"]; lang: Lang }) {
  const [bookings, setBookings] = useState(80);
  const [ticket, setTicket] = useState(15);
  const { turnover, costs, shares } = monthlyCost({ bookings, ticket, newShare: NEW_CLIENTS });
  const most = Math.max(...MODELS.map((id) => costs[id]), 1);

  return (
    <div className="el-lab el-lab--split">
      <div className="el-lab__side">
        <Slider label={t.bookings} value={bookings} shown={String(bookings)} min={10} max={300} step={10} onChange={setBookings} />
        <Slider label={t.ticket} value={ticket} shown={money(ticket, lang)} min={5} max={100} step={5} onChange={setTicket} />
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
        <p className="type-nota text-secondary">
          <Rich text={t.note} />
        </p>
      </div>
    </div>
  );
}

export function Plans({ t, lang }: { t: EloContent["pricing"]; lang: Lang }) {
  return (
    <div className="case-group">
      <h3 className="type-h4">{t.plansTitle}</h3>
      <ul className="el-plans">
        {PLANS.map(({ id, monthly }) => (
          <li key={id}>
            <div className="el-plans__head">
              <h4 className="type-h4">{t.plans[id].name}</h4>
              <span className="type-nota">{monthly ? t.waitlist : t.open}</span>
            </div>
            <p>
              <span className="case-figure">{money(monthly, lang)}</span>
              <span className="type-nota text-secondary">{monthly ? t.perMonth : t.forever}</span>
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
      <p className="type-nota text-secondary case-measure">
        <Rich text={t.note} />
      </p>
    </div>
  );
}
