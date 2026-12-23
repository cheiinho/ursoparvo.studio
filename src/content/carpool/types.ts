/**
 * Carpool case study content.
 *
 * Every claim is tagged with the kind of evidence behind it, so the page can
 * label it. Research evidence comes from the 2024 UX research report; project
 * context comes from the designer; reconstructions and explorations are
 * fictional interfaces built from documented behaviour.
 */
import type { CarId, CarStatus, ChargeState } from "./board";
import type { CaseContents, Estimate, WhatIfs } from "@/content/case";
export type EvidenceKind =
  | "research"
  | "context"
  | "inference"
  | "reconstruction"
  | "exploration";

export type FindingScene =
  | "availability"
  | "intent"
  | "readiness"
  | "cancellation"
  | "rules";

export type Finding = {
  id: string;
  title: string;
  /** Documented observations, research evidence only. */
  evidence: readonly string[];
  quote?: { text: string; lang?: string; note?: string };
  implication: string;
  recommendation: readonly string[];
  scene: FindingScene;
  captionFound: string;
  captionExplored: string;
  /** Steps that operate the figure, each naming a real control. */
  explore: readonly string[];
};

export type Participant = {
  id: string;
  /** null when the participant gave no count ("many times"). */
  bookings: number | null;
  bookingsText?: string;
  cancellations: number;
  fines: number;
};

export type CarpoolContent = {
  /** The photograph under the cover: alt text and credit line. */
  photos: { credit: string; parking: string };
  meta: { title: string; description: string };
  labels: Record<EvidenceKind, string>;
  cover: {
    kicker: string;
    title: string;
    subtitle: string;
    lead: string;
    facts: readonly { term: string; detail: string; tags?: boolean }[];
    /** Only figures from the research. */
    numbers: readonly { value: string; label: string }[];
    resultLabel: string;
    result: string;
    disclosure: string;
  };
  contents: CaseContents;
  whatifs: WhatIfs;
  estimate: Estimate;
  brief: {
    kicker: string;
    statement: string;
    body: string;
    chain: readonly string[];
  };
  research: {
    kicker: string;
    headline: string;
    intro: string;
    activities: readonly { title: string; detail: string }[];
    participantsTitle: string;
    headers: {
      participant: string;
      bookings: string;
      cancellations: string;
      fines: string;
    };
    participantPrefix: string;
    participants: readonly Participant[];
    caveat: string;
  };
  findings: {
    kicker: string;
    headline: string;
    intro: string;
    /** "Finding {n} of {total}" */
    position: string;
    evidenceLabel: string;
    recommendationLabel: string;
    viewLabel: string;
    viewFound: string;
    viewExplored: string;
    exploreTitle: string;
    items: readonly Finding[];
  };
  review: {
    kicker: string;
    headline: string;
    intro: string;
    themes: readonly { title: string; points: readonly string[] }[];
  };
  turning: {
    kicker: string;
    statement: string;
    quote: string;
    /** Set when the quote is not in the page language. */
    quoteLang?: string;
    quoteSource: string;
    body: string;
  };
  service: {
    kicker: string;
    statement: string;
    body: string;
    steps: readonly string[];
    screenIndex: number;
    screenLabel: string;
    note: string;
    could: { title: string; items: readonly string[] };
    couldNot: { title: string; items: readonly string[] };
  };
  investment: {
    kicker: string;
    statement: string;
    body: string;
    chain: readonly { title: string; marked?: boolean }[];
    note: string;
  };
  outcome: {
    kicker: string;
    statement: string;
    beforeLabel: string;
    before: string;
    afterLabel: string;
    after: string;
    body: string;
    delivered: { title: string; items: readonly string[] };
    next: { title: string; items: readonly string[] };
    limitsTitle: string;
    limits: readonly string[];
  };
  ui: SceneCopy;
};

/** Micro-copy for the reconstructed and exploratory interfaces. */
export type SceneCopy = {
  vehicles: {
    compact1: string;
    compact2: string;
    estate: string;
    car07: string;
  };
  availability: {
    found: {
      title: string;
      month: string;
      weekdays: readonly string[];
      weekendNote: string;
      pickDay: string;
      tried: string;
      usable: string;
      noVehicle: string;
      noDates: string;
      bookable: string;
    };
    explored: {
      title: string;
      question: string;
      month: string;
      range: string;
      busy: string;
      status: Record<CarStatus["kind"], string>;
      none: string;
      next: string;
      free: string;
      show: string;
      book: string;
      booked: string;
      waitlist: string;
      waitlistOn: string;
    };
  };
  intent: {
    found: {
      title: string;
      fields: readonly string[];
      workNeed: string;
      leisureNeed: string;
      mismatch: string;
    };
    explored: {
      question: string;
      work: string;
      leisure: string;
      workWhen: string;
      workResult: string;
      free: string;
      out: string;
      leisureQuery: string;
      weekdays: readonly string[];
      weekends: readonly { label: string; days: readonly number[]; car: CarId }[];
    };
  };
  readiness: {
    found: { title: string; free: string; note: string };
    explored: {
      time: string;
      states: Record<ChargeState, { name: string; detail: string }>;
      marks: Record<"returned" | "plugged" | "ready", string>;
      readyAt: string;
      late: string;
      next: { onTime: string; late: string; swap: string; swapped: string; wait: string; waiting: string };
    };
  };
  cancellation: {
    timeline: readonly { when: string; text: string }[];
    next: string;
    restart: string;
    found: { message: string; missing: readonly string[] };
    explored: {
      message: string;
      reason: string;
      held: string;
      repair: string;
      alternativesTitle: string;
      alternatives: readonly { car: CarId; when: string; dates: string }[];
      choose: string;
      chosen: string;
      waitlist: string;
      waitlistOn: string;
    };
  };
  rules: {
    found: {
      reserveTitle: string;
      reserve: string;
      error: string;
      reset: string;
      historyTitle: string;
      filter: string;
      empty: string;
      hidden: string;
    };
    explored: {
      notice: string;
      reserve: string;
      upcoming: string;
      upcomingDates: string;
      status: string;
      timesTitle: string;
      planned: string;
      actual: string;
      pickup: string;
      dropoff: string;
    };
  };
};
