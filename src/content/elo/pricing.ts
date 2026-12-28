/** The sums behind the prices of elo. Every rate comes from the project; the business is the reader's. */

/** Time a booking takes by hand: an estimate of elo, from talks with professionals. */
export const MINUTES_PER_BOOKING = 6;
export const WEEKS_PER_MONTH = 4.33;
const HOURS_PER_AFTERNOON = 4;

export function timeSpent(perWeek: number) {
  const hours = Math.round((perWeek * MINUTES_PER_BOOKING * WEEKS_PER_MONTH) / 60);
  return { hours, afternoons: Math.round(hours / HOURS_PER_AFTERNOON) };
}

/** Commission on new clients, as in the marketplaces the project looked at. */
export const COMMISSION = 0.2;
/** What elo charged on paper from 11 to 20 May 2026. */
export const FIRST_MODEL = { monthly: 11.95, rate: 0.009, each: 0.05 };
export const FREE_LIMIT = 30;

export const PLANS = [
  { id: "free", monthly: 0, yearly: 0, agendas: 1 },
  { id: "pro", monthly: 14.95, yearly: 143, agendas: 1 },
  { id: "duo", monthly: 27.95, yearly: 268, agendas: 2 },
  { id: "studio", monthly: 54.95, yearly: 527, agendas: 5 },
] as const;

export type PlanId = (typeof PLANS)[number]["id"];

export type Business = { bookings: number; ticket: number; newShare: number };

const round = (value: number) => Math.round(value * 100) / 100;

/** What each model costs a business with one agenda, in a month. */
export function monthlyCost({ bookings, ticket, newShare }: Business) {
  const turnover = bookings * ticket;
  const costs = {
    commission: round(turnover * (newShare / 100) * COMMISSION),
    fee: round(FIRST_MODEL.monthly + turnover * FIRST_MODEL.rate + bookings * FIRST_MODEL.each),
    flat: bookings <= FREE_LIMIT ? 0 : PLANS[1].monthly,
  };
  const share = (cost: number) => (turnover ? (cost / turnover) * 100 : 0);
  return {
    turnover,
    costs,
    shares: { commission: share(costs.commission), fee: share(costs.fee), flat: share(costs.flat) },
  };
}

/** Card fee that the site of elo publishes: Stripe's, never elo's. */
export const STRIPE = { rate: 0.014, each: 0.25 };

/** Where the money of an appointment goes, with and without a deposit. */
export function deposit(price: number, percent: number, comes: boolean) {
  const paid = round((price * percent) / 100);
  const fee = paid ? round(paid * STRIPE.rate + STRIPE.each) : 0;
  const onSite = comes ? round(price - paid) : 0;
  return { paid, fee, onSite, kept: round(paid - fee + onSite), lost: comes ? 0 : round(price - paid) };
}
