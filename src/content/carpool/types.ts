/**
 * Carpool case study content.
 *
 * Every claim is tagged with the kind of evidence behind it, so the page can
 * label it. Research evidence comes from the 2024 UX research report; project
 * context comes from the designer; reconstructions and explorations are
 * fictional interfaces built from documented behaviour.
 */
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
  recommendation: string;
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
  /** Editorial photographs between sections: alt text and credit line. */
  photos: { credit: string; parking: string; road: string; trails: string };
  meta: { title: string; description: string };
  labels: Record<EvidenceKind, string>;
  cover: {
    kicker: string;
    title: string;
    subtitle: string;
    lead: string;
    facts: readonly { term: string; detail: string; tags?: boolean }[];
    resultLabel: string;
    result: string;
    disclosure: string;
  };
  contents: { label: string; items: readonly { id: string; label: string }[] };
  brief: {
    kicker: string;
    statement: string;
    body: string;
    chainLabel: string;
    chain: readonly string[];
    turn: string;
  };
  research: {
    kicker: string;
    headline: string;
    intro: string;
    activities: readonly { title: string; detail: string }[];
    participantsTitle: string;
    participantsIntro: string;
    headers: {
      participant: string;
      bookings: string;
      cancellations: string;
      fines: string;
    };
    participantPrefix: string;
    participants: readonly Participant[];
    participantsSummary: string;
    caveat: string;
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
  findings: {
    kicker: string;
    headline: string;
    intro: string;
    evidenceLabel: string;
    implicationLabel: string;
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
    themes: readonly { title: string; examples: readonly string[] }[];
  };
  service: {
    kicker: string;
    statement: string;
    body: string;
    steps: readonly string[];
    screenIndex: number;
    screenLabel: string;
    note: string;
  };
  scope: {
    kicker: string;
    headline: string;
    could: { title: string; items: readonly string[] };
    couldNot: { title: string; items: readonly string[] };
  };
  investment: {
    kicker: string;
    statement: string;
    chain: readonly string[];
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
    deliveredTitle: string;
    delivered: readonly string[];
    nextTitle: string;
    next: readonly string[];
    nextNote: string;
  };
  reflection: {
    kicker: string;
    paragraphs: readonly string[];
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
      from: string;
      fromValue: string;
      to: string;
      toValue: string;
      resultTitle: string;
      result: string;
      resultMeta: string;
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
      workFields: readonly { label: string; value: string }[];
      workResult: string;
      leisureQuery: string;
      leisureResults: readonly string[];
    };
  };
  readiness: {
    found: { title: string; free: string; note: string };
    explored: {
      time: string;
      steps: readonly {
        time: string;
        state: string;
        detail: string;
        tone: "warn" | "info" | "ok";
      }[];
      availableTag: string;
      readyTag: string;
      readyAt: string;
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
      alternativesTitle: string;
      alternatives: readonly string[];
      waitlist: string;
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
      historyTitle: string;
      upcoming: string;
      upcomingItem: string;
      status: string;
      timesTitle: string;
      planned: string;
      actual: string;
      pickup: string;
      dropoff: string;
    };
  };
};
