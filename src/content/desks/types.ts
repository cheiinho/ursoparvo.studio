import type { CaseContents, Estimate, WhatIfs } from "@/content/case";
import type { Day, Place } from "./rules";

export type DesksEvidence = "context" | "requirement" | "inference" | "reconstruction" | "illustrative" | "exploration";

type Head = { kicker: string; headline: string; body: string };
type Titled = { title: string; detail: string };
/** A screen of the case: how to try it, and what it is. */
type Screen = { guide: readonly string[]; caption: string };

export type DayInfo = {
  name: string;
  date: string;
  place: Place;
  today?: boolean;
  occupancy?: number;
};

export type DayWords = {
  needDesk: string;
  noDeskNote: string;
  chooseDesk: string;
  /** Full for `{n}` per cent, for screen readers. */
  occupied: string;
  who: string;
  confirm: string;
  withoutDesk: string;
  cancel: string;
  booked: string;
  status: {
    full: string;
    closed: string;
    elsewhere: string;
    elsewhereWhere: string;
    bookedDesk: string;
    bookedOffice: string;
    bookedOfficeNote: string;
  };
};

export type PresenceCard = { value: string; unit: string; processed: string };

export type Tone = "positive" | "alerting" | "negative" | "informative";
export type EmailKind = "office" | "desk" | "fixed";
export type Email = {
  tone: Tone;
  kind: EmailKind;
  name: string;
  title: string;
  intro: string;
  details: readonly { label: string; value: string }[];
  after: readonly string[];
};

export type DesksContent = {
  locale: string;
  meta: { title: string; description: string };
  labels: Record<DesksEvidence, string>;
  guide: string;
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
  /** The rules of the product, by subject. `target` is the section where they can be seen. */
  requirements: Head & {
    groups: readonly { title: string; target: string; link: string; items: readonly Titled[] }[];
  };
  process: Head & {
    steps: readonly Titled[];
    tone: Titled & { before: string; after: string; message: string };
    presenceCard: Titled & { versions: readonly string[]; info: PresenceCard; report: string };
  };
  flow: Head & {
    steps: readonly Titled[];
    crossTitle: string;
    cross: readonly Titled[];
    rolesTitle: string;
    roles: readonly Titled[];
  };
  day: Head &
    Screen & {
      ui: {
        tabs: { label: string; book: string; mine: string; presence: string };
        office: { label: string; value: string };
        floor: { label: string; value: string };
        weeks: readonly string[];
        days: readonly DayInfo[];
        words: DayWords;
        said: { booked: string; cancelled: string };
        mineEmpty: { title: string; text: string; action: string };
        whoTitle: string;
        back: string;
        dayLabel: string;
        search: string;
        results: string;
        nobody: string;
        yourDay: string;
        desk: string;
        fixedDesk: string;
        /** `days` are the indexes of the days they are in. */
        people: readonly { name: string; team: string; desk: string; fixed?: boolean; days: readonly number[] }[];
      };
    };
  card: Head & {
    anatomyTitle: string;
    /** In the order of the marks on the card. */
    anatomy: readonly Titled[];
    anatomyCaption: string;
    colourTitle: string;
    colours: readonly (Titled & { role: "action" | "booked" | "warning" | "danger" | "off" })[];
    statesTitle: string;
    caption: string;
    /** `variants` counts the card for today and the one for later days. */
    items: readonly (Titled & { day: Day; variants: number })[];
  };
  presence: Head & {
    caption: string;
    ui: {
      period: string;
      card: PresenceCard;
      title: string;
      text: string;
      accuracy: string;
      checks: readonly { value: string; label: string; icon: "alert" | "unknown" | "check" }[];
      fixedDays: string;
      fixedNote: string;
      mattersTitle: string;
      matters: readonly string[];
    };
  };
  fixed: Head &
    Screen & {
      rules: readonly Titled[];
      ui: {
        situation: string;
        situations: { can: string; none: string; low: string; removed: string };
        title: string;
        text: string;
        office: string;
        floor: string;
        floorNote: string;
        desk: string;
        choose: string;
        desks: readonly string[];
        assign: string;
        assigned: string;
        remove: string;
        dialog: { title: string; text: string; cancel: string; confirm: string };
        emptied: string;
        close: string;
        none: string;
        low: string;
        lowText: string;
        removed: string;
        removedText: string;
        home: { label: string; badge: string; title: string; text: string; note: string };
      };
    };
  messages: Head &
    Screen & {
      list: string;
      greeting: string;
      tones: Record<Tone, string>;
      kinds: Record<EmailKind, string>;
      items: readonly Email[];
    };
  guests: Head &
    Screen & {
      restart: string;
      ui: {
        /** Bookings already made when the screen opens. */
        start: number;
        title: string;
        date: string;
        count: string;
        office: string;
        floor: string;
        desk: string;
        permissions: string;
        find: string;
        placeholder: string;
        findNote: string;
        clear: string;
        found: string;
        notFound: string;
        manual: string;
        optional: string;
        fields: { name: string; company: string; department: string; email: string; contact: string };
        missing: string;
        action: string;
        created: string;
        limitTitle: string;
        limitText: string;
        known: readonly { name: string; company: string; department: string; email: string }[];
      };
    };
  vehicle: Head &
    Screen & {
      ui: {
        title: string;
        text: string;
        kind: string;
        kinds: { car: string; motorcycle: string; bicycle: string };
        engine: string;
        engines: { electric: string; combustion: string };
        plate: string;
        plateHint: string;
        privacy: string;
        consent: string;
        missing: string;
        add: string;
        added: string;
        remove: string;
        removed: string;
      };
    };
  notices: Head & { items: readonly (Titled & { when: string; tone: "info" | "alert" | "stop" })[] };
  reports: Head &
    Screen & {
      steps: readonly Titled[];
      ui: {
        title: string;
        filters: { office: string; floor: string; presence: string; status: string };
        all: string;
        presence: { met: string; below: string };
        status: { assigned: string; cancelled: string };
        search: string;
        export: string;
        exported: string;
        columns: { desk: string; person: string; place: string; presence: string; status: string; action: string };
        unassign: string;
        unassignLabel: string;
        dialog: { title: string; text: string; cancel: string; confirm: string };
        unassigned: string;
        results: string;
        emptyTitle: string;
        empty: string;
        clear: string;
        rows: readonly { desk: string; person: string; office: string; floor: string; presence: number; cancelled?: boolean }[];
      };
    };
  standards: Head & { criterion: string; how: string; items: readonly (Titled & { ref: string })[]; note: string };
  whatifs: WhatIfs;
  estimate: Estimate;
  outcome: Head & {
    delivered: { title: string; items: readonly string[] };
    learned: { title: string; items: readonly string[] };
    limitsTitle: string;
    limits: readonly string[];
  };
};
