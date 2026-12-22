import type { CaseContents } from "@/content/case";
import type { DayStatus, DeskStatus, Place } from "./rules";

export type DesksEvidence =
  | "context"
  | "requirement"
  | "inference"
  | "reconstruction"
  | "exploration"
  | "illustrative";

type Head = { kicker: string; headline: string; body: string };
type Titled = { title: string; detail: string };
type List = { title: string; items: readonly string[] };

/** One screen in two versions: what was wrong, what changes, and the words around it. */
export type Comparison = {
  issues: readonly string[];
  changes: readonly string[];
  captionFound: string;
  captionImproved: string;
  guide: readonly string[];
};

export type Email = { subject: string; lines: readonly string[]; action?: string; sign: string };

export type DesksContent = {
  locale: string;
  meta: { title: string; description: string };
  labels: Record<DesksEvidence, string>;
  compare: {
    view: string;
    found: string;
    improved: string;
    guide: string;
    issues: string;
    changes: string;
  };
  cover: {
    kicker: string;
    title: string;
    subtitle: string;
    lead: string;
    disclosure: string;
    resultLabel: string;
    result: string;
    numbers: readonly { value: string; label: string }[];
    facts: readonly { term: string; detail: string; tags?: boolean }[];
  };
  hero: { alt: string; caption: string };
  contents: CaseContents;
  brief: Head & { beforeLabel: string; before: string; afterLabel: string; after: string };
  scenarios: Head & { items: readonly Titled[] };
  review: Head & {
    themes: readonly { title: string; points: readonly string[] }[];
    keepTitle: string;
    keep: readonly string[];
  };
  day: Head &
    Comparison & {
      states: {
        title: string;
        situation: string;
        columns: readonly string[];
        rows: readonly { name: string; counts: readonly number[] }[];
        none: string;
        note: string;
      };
      found: {
        title: string;
        floor: string;
        days: readonly {
          name: string;
          date: string;
          place: Place;
          occupancy?: number;
          people: readonly string[];
        }[];
        needDesk: string;
        noDeskNote: string;
        chooseDesk: string;
        confirm: string;
        withoutDesk: string;
        cancel: string;
        who: string;
        whoTitle: string;
        booked: string;
        status: Record<Exclude<DayStatus, "available">, { title: string; detail?: string }>;
        said: { booked: string; cancelled: string };
      };
      improved: {
        days: string;
        weeks: readonly string[];
        /** Two weeks, Monday to Friday. */
        list: readonly { short: string; name: string; place: Place; taken: readonly string[] }[];
        free: string;
        full: string;
        closed: string;
        elsewhere: string;
        plan: string;
        window: string;
        /** Colleagues who always sit at the same desk, when the day is open. */
        people: readonly { name: string; initials: string; desk: string }[];
        desk: { free: string; taken: string; person: string };
        legend: { free: string; taken: string; person: string; chosen: string };
        pickDay: string;
        pickDesk: string;
        noneCommon: string;
        noneFull: string;
        ready: string;
        book: string;
        /** On the button before a desk is chosen. */
        bookIdle: string;
        bookOffice: string;
        yours: string;
        row: string;
        rowOffice: string;
        cancel: string;
        said: { booked: string; cancelled: string };
        and: string;
      };
    };
  presence: Head &
    Comparison & {
      found: { whole: string; cents: string; unit: string; text: string; checks: readonly string[]; date: string };
      improved: {
        value: string;
        unit: string;
        verdict: string;
        goal: string;
        scale: string;
        window: string;
        checksTitle: string;
        checks: readonly { value: string; label: string; detail: string; icon: "alert" | "unknown" | "check" }[];
      };
    };
  fixed: Head &
    Comparison & {
      rules: readonly Titled[];
      found: {
        title: string;
        text: string;
        fields: readonly { label: string; value: string }[];
        hint: string;
        action: string;
        error: string;
      };
      improved: {
        label: string;
        value: string;
        toGet: string;
        toKeep: string;
        status: Record<DeskStatus, { title: string; detail: string; action: string }>;
        /** Shown before assigning, to whoever can get the desk but not keep it. */
        gap: string;
      };
    };
  messages: Head &
    Comparison & {
      map: {
        title: string;
        subject: string;
        tones: readonly string[];
        rows: readonly { name: string; cells: readonly (readonly string[])[] }[];
        none: string;
      };
      found: Email;
      improved: Email;
    };
  guests: Head &
    Comparison & {
      found: {
        title: string;
        chips: readonly string[];
        warning: { title: string; text: string };
        fields: readonly { label: string; placeholder: string; optional?: boolean }[];
        hint: string;
        action: string;
      };
      improved: {
        title: string;
        date: string;
        count: string;
        find: string;
        findHint: string;
        notFound: string;
      already: string;
        manual: string;
        backToSearch: string;
        name: string;
        company: string;
        email: string;
        optional: string;
        create: string;
        change: string;
        missingName: string;
        missingEmail: string;
        limitTitle: string;
        limit: string;
        listTitle: string;
        cancel: string;
        cancelName: string;
        created: string;
        cancelled: string;
        /** Bookings already made when the screen opens. */
        booked: readonly string[];
        known: readonly { name: string; company: string; email: string }[];
      };
    };
  reports: Head & {
    points: readonly Titled[];
    guide: readonly string[];
    caption: string;
    ui: {
      title: string;
      summary: string;
      view: string;
      search: string;
      all: string;
      below: string;
      removedFilter: string;
      columns: { desk: string; person: string; presence: string; status: string; action: string };
      state: { ok: string; below: string; removed: string };
      remove: string;
      removeLabel: string;
      ask: string;
      keep: string;
      confirm: string;
      said: string;
      export: string;
      exported: string;
      none: string;
      clear: string;
      rows: readonly { desk: string; person: string; presence: number; active: boolean }[];
    };
  };
  outcome: Head & { delivered: List; learned: List; limitsTitle: string; limits: readonly string[] };
};
