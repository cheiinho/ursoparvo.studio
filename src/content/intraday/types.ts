import type { CaseContents } from "@/content/case";
import type { SheetState } from "./sheet";

export type EvidenceKind =
  | "requirement"
  | "context"
  | "inference"
  | "reconstruction"
  | "exploration"
  | "illustrative";

export type ScenarioId = "volume" | "handle" | "capacity";

export type StepId = 1 | 2 | 3 | 4 | 5;

export type ShellState = "watching" | "inProgress" | "updated";

export type SurfaceId = "forecast" | "teamSchedule" | "insights";

export type SolutionId = "allow" | "announce" | "replace" | "compare" | "locate";

export type PlaceId = SurfaceId | "issues" | "configurations";

/** The product state a solution is shown in. Each scene fixes its own. */
export type SceneView = {
  phase: StepId;
  place: PlaceId;
  showPrevious?: boolean;
  panelOpen?: boolean;
  reforecastOn?: boolean;
  /** Renders the navigation rail, for the solutions that are about moving. */
  nav?: boolean;
};

export type Solution = {
  id: SolutionId;
  label: string;
  /** What the design does, in one line. */
  statement: string;
  /** Why it is that way, in one line. */
  line: string;
  /** The single thing to look at in the screen below. */
  look: string;
  /** Steps that operate the screen, each naming a real control. */
  explore: readonly string[];
  view: SceneView;
};

export type Quarter = {
  time: string;
  previous: number;
  actual: number | null;
  next: number | null;
};

export type Person = {
  name: string;
  shiftStart: string;
  shiftEnd: string;
};

export type Constraint = {
  summary: string;
  body: string;
};

export type IntradayContent = {
  meta: { title: string; description: string };
  labels: Record<EvidenceKind, string>;
  legend: EvidenceKind[];
  experience: {
    /** "Decision {n} of {total}" */
    position: string;
    solutions: Solution[];
  };
  contents: CaseContents;
  /** The exploration that puts the five decisions on one sheet. */
  sheet: {
    kicker: string;
    title: string;
    lede: string;
    line: string;
    explore: readonly string[];
    caption: string;
    states: Record<SheetState, { title: string; detail: string }>;
    play: string;
    pause: string;
    now: string;
    checks: string;
    hourLabel: string;
    team: string;
    keyLabel: string;
    dot: string;
    over: string;
    plan: string;
    onShift: string;
    /** The hour has begun but has no total yet. */
    unfinished: string;
    ofTeam: string;
    before: string;
  };
  problem: {
    kicker: string;
    title: string;
    lede: string;
    /** Situations the design material records, in planners' terms. */
    situations: Array<{ title: string; detail: string }>;
    story: string;
    storySource: string;
  };
  rules: {
    kicker: string;
    title: string;
    lede: string;
    facts: Array<{ title: string; detail: string }>;
    morningTitle: string;
    morning: Array<{ title: string; detail: string; marked?: boolean }>;
  };
  cover: {
    kicker: string;
    title: string;
    subtitle: string;
    lead: string;
    disclosure: string;
    heroCaption: string;
    resultLabel: string;
    result: string;
    /** Only figures from the requirements and the design. */
    numbers: Array<{ value: string; label: string }>;
    /** Spec sheet: the same fields as every case. Only what the case documents. */
    facts: Array<{ term: string; detail: string; tags?: boolean }>;
  };
  brief: {
    heading: string;
    story: string;
    note: string;
    constraints: Constraint[];
  };
  target: { label: string; body: string };
  system: {
    back: string;
    next: string;
    steps: Array<{
      id: StepId;
      clock: string;
      stateName: string;
    }>;
    columns: { time: string; forecast: string; actual: string };
  };
  decisionOne: {
    message: string;
    conflict: string;
    control: string;
    helper: string;
    existingNote: string;
    existingValue: string;
    fields: [string, string, string];
    queueLabel: string;
    disclosure: string;
  };
  decisionTwo: {
    states: Array<{ id: ShellState; label: string; status: string }>;
    surfaces: Array<{ id: SurfaceId; label: string }>;
    start: string;
    completed: string;
    nothingToReport: string;
    earlier: string;
    applyFilter: string;
    affected: string;
    ordersNote: string;
    filterOff: string;
    preview: string;
    previewReason: string;
    checkInsights: string;
    viewIssues: string;
    /** Name of the bell while there is a notice to read. */
    unread: string;
    notifications: string;
    panelHeading: string;
    close: string;
    insightsBody: string;
    present: string;
    absent: string;
  };
  decisionThree: {
    showPrevious: string;
    previousHidden: string;
    delta: string;
    issue: string;
    severity: string;
    showForecast: string;
    showSchedule: string;
    periodPrefix: string;
    periodLabel: string;
    scheduleNote: string;
    chartRegion: string;
    columns: { time: string; previous: string; current: string; actual: string };
  };
  validation: {
    heading: string;
    body: string;
    paragraphs: [string, string];
  };
  outcome: {
    kicker: string;
    title: string;
    lede: string;
    delivered: { title: string; items: string[] };
    unknowns: [string, string, string, string];
  };
  reflection: {
    heading: string;
    body: string;
  };
  chart: {
    forecast: string;
    actual: string;
    previous: string;
    current: string;
    newForecast: string;
    contacts: string;
    /** A quarter-hour that has not happened yet. */
    pending: string;
    empty: string;
    planSummary: string;
    compareSummary: string;
    scenarioSummary: string;
  };
  /** Fixed labels of the case-study page (not of the reconstructed product). */
  caseUi: {
    domain: string;
    surfaces: string;
    sessionsMore: string;
    notDocumented: string;
    briefMore: string;
  };
  /** Fixed labels of the reconstructed product, in the page language. */
  ui: {
    places: Record<PlaceId, string>;
    queue: string;
    contrastQueue: string;
    dateLabel: string;
    to: string;
    /** Locale for numbers in the mockup. */
    locale: string;
    today: string;
    week: string;
    open: string;
    all: string;
    signal: string;
    contactVolume: string;
    volumeOffered: string;
    account: string;
    day: string;
    viewForecast: string;
    reforecast: string;
    reforecastOn: string;
    reforecastOff: string;
    queueOptions: Array<{ title: string; control: string; helper: string }>;
  };
  frame: {
    explore: string;
    region: string;
    product: string;
    reconstruction: string;
    sentence: string;
  };
};
