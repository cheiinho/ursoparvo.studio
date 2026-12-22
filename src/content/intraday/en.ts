import type { IntradayContent } from "./types";

export const intradayEn: IntradayContent = {
  meta: {
    title: "Intraday Reforecasting · Product design case study · Urso-Parvo Studio",
    description:
      "A product design case study of a forecast that can change without the planner asking, and of making that change allowed, visible, and inspectable.",
  },
  labels: {
    requirement: "Requirement",
    context: "Project context",
    inference: "Interpretation",
    reconstruction: "Reconstructed interface, revised text",
    exploration: "Design exploration",
    illustrative: "Illustrative",
  },
  legend: [
    "requirement",
    "context",
    "inference",
    "reconstruction",
    "exploration",
    "illustrative",
  ],
  experience: {
    position: "Decision {n} of {total}",
    solutions: [
      {
        id: "allow",
        label: "Allow it, one switch per queue",
        statement: "A single switch on the queue, and no detection settings anywhere.",
        line: "The customer decides which queues may be reforecast, not how detection works.",
        look: "The switch sits above the settings the queue already had.",
        explore: [
          "Use the Turn on reforecast switch. The badge at the top changes between Reforecast on and Reforecast off.",
          "Open Existing queue settings. The queue’s earlier settings sit there unchanged: reforecast adds no detection settings.",
        ],
        view: { phase: 3, place: "configurations", reforecastOn: true },
      },
      {
        id: "announce",
        label: "Announce it where the planner is",
        statement: "The reforecast announces itself on the pages that show the forecast, and in the notification centre.",
        line: "Checks say nothing. Only a reforecast speaks up.",
        look: "The banner names the affected queue and the period. The bell carries the same notice, unread.",
        explore: [
          "Read the banner. It names the affected queue and period while the reforecast is in progress.",
          "Open Notifications, top right. The same notice is there, unread. Close notifications returns you to the bell.",
          "Tick Apply filter. The Orders queue, which the reforecast does not touch, leaves the forecast.",
        ],
        view: { phase: 4, place: "forecast" },
      },
      {
        id: "replace",
        label: "Replace the line, and name the issue",
        statement: "When the reforecast finishes, the new line is the forecast, and the notice points at what to check.",
        line: "Finishing is not the end of the task: someone still has to decide whether there are enough people for the new numbers.",
        look: "The state reads Forecast updated, and the banner leads to the issue.",
        explore: [
          "The status strip now reads Forecast updated, and the banner says from what time.",
          "Select View forecast issues in the banner to open the issue it points to.",
        ],
        view: { phase: 5, place: "forecast" },
      },
      {
        id: "compare",
        label: "Keep the previous line",
        statement: "The original forecast is kept as a baseline, so the planner can put the two lines side by side.",
        line: "A new number on its own explains nothing. Seeing what it replaced shows the size of the change.",
        look: "The dashed line is the forecast this one replaced. Turn the comparison off to lose it.",
        explore: [
          "Turn Show previous forecast off and on. The dashed line is the forecast this one replaced.",
          "Open the values under the chart to read both lines as a table.",
        ],
        view: { phase: 5, place: "forecast", showPrevious: true },
      },
      {
        id: "locate",
        label: "Open the exact period",
        statement: "From the issue, one action opens the affected period on the forecast, and another opens it on the schedule.",
        line: "To act, the planner needs the hour and the people already on shift.",
        look: "Either button moves you, and keyboard focus, straight to 10:00 to 11:00.",
        explore: [
          "Select Show this period on the forecast, or Show this period on the schedule. Focus moves to the 10:00 to 11:00 heading.",
          "Use Forecast issues to come back, or move with the navigation on the left.",
        ],
        view: { phase: 5, place: "issues", nav: true },
      },
    ],
  },
  contents: {
    label: "Parts of the case",
    overview: "Overview",
    parts: [
      { id: "problem", label: "Problem", icon: "alert" },
      { id: "allow", label: "Design", icon: "component" },
      { id: "sheet", label: "Exploration", icon: "lines" },
      { id: "outcome", label: "Outcome", icon: "flag" },
    ],
    items: [
      { id: "problem", label: "Problem" },
      { id: "rules", label: "Rules" },
      { id: "allow", label: "Allow" },
      { id: "announce", label: "Announce" },
      { id: "replace", label: "Replace" },
      { id: "compare", label: "Compare" },
      { id: "locate", label: "Locate" },
      { id: "sheet", label: "Exploration" },
      { id: "outcome", label: "Outcome" },
    ],
  },
  sheet: {
    kicker: "An alternative",
    title: "The day on one sheet",
    lede: "What if the five decisions fitted in one drawing? Contacts, plan and people share the same timeline.",
    line: "This sheet was not in the prototype. It is an exploration made for this page, with the same illustrative data.",
    explore: [
      "Select Watch the morning, or drag the time. At 11:00 the afternoon is redrawn.",
      "Choose an hour below the drawing to read its numbers and see who is on shift.",
      "Switch off Turn on reforecast. The day still leaves the plan, but the forecast does not change.",
    ],
    caption: "Dots above the line are extra contacts. The band ties that hour to the people on shift.",
    states: {
      steady: { title: "The day is on plan.", detail: "Last check at {check}. Nothing to do." },
      leaving: {
        title: "The day is leaving the plan.",
        detail: "Last check at {check}. The gap has not lasted long enough to change the forecast.",
      },
      held: {
        title: "The day has left the plan.",
        detail: "Reforecasting is off for this queue. The morning forecast stays.",
      },
      updating: { title: "Redrawing the afternoon.", detail: "The gap held between 10:00 and 11:00." },
      updated: {
        title: "The afternoon has a new forecast.",
        detail: "From 11:00, 20 more contacts in every quarter hour. Check there are enough people.",
      },
    },
    play: "Watch the morning",
    pause: "Stop",
    now: "The time is",
    checks: "Each mark is a check.",
    hourLabel: "Hour to read",
    team: "Team and shifts",
    keyLabel: "Key",
    dot: "About 4 contacts",
    over: "Above the plan",
    plan: "Morning plan",
    onShift: "On shift",
    unfinished: "Hour not over",
    ofTeam: "of {n} people",
    before: "was {n}",
  },
  problem: {
    kicker: "The problem",
    title: "The morning plan does not last the day",
    lede: "A planner decides how many people work from a forecast. When the day changes, the forecast stops fitting. Reforecasting fixes the numbers, but it also rewrites the plan without anyone asking.",
    situations: [
      { title: "Too few people", detail: "It is 9:00 and the first shift called in sick. What does the rest of the day look like?" },
      { title: "The peak is at lunch", detail: "Volume climbs for a few hours, then drops." },
      { title: "Too many people", detail: "Where does training fit without lowering the service level?" },
    ],
    story:
      "As a resource planner, I want to update my forecast based on unexpected changes, so that I can make informed staffing decisions.",
    storySource: "The need, as the requirements put it.",
  },
  rules: {
    kicker: "The rules",
    title: "A check is not a reforecast",
    lede: "The system checks often and changes rarely. The design had to keep the two apart.",
    facts: [
      { title: "Same day only", detail: "In the account's time zone." },
      { title: "Every 30 minutes", detail: "A check. Most of them change nothing." },
      { title: "Only if the gap holds", detail: "Several periods, on a queue with enough volume." },
      { title: "The new one is the forecast", detail: "The original is kept as a baseline." },
    ],
    morningTitle: "One morning, step by step",
    morning: [
      { title: "09:30", detail: "A check. The day is on plan." },
      { title: "10:30", detail: "The gap has started, but it has not held yet." },
      { title: "11:00", detail: "The gap holds. A reforecast can run.", marked: true },
      { title: "Reforecast in progress", detail: "The planner is told.", marked: true },
      { title: "Forecast updated", detail: "The new line applies from 11:00 on.", marked: true },
    ],
  },
  cover: {
    kicker: "Case study · Product design",
    title: "Intraday Reforecasting",
    subtitle: "When the forecast changes and nobody asked.",
    lead: "In a contact centre, the day's forecast could be replaced on its own. The work was to make that change allowed, visible and inspectable, without turning the model's rules into settings.",
    disclosure:
      "The company is not named. The decision screens are reconstructions with revised text, the day sheet is an exploration and the numbers are illustrative. Launch and accuracy are not documented.",
    heroCaption:
      "Between 10:00 and 11:00 the day pulled away from the plan. At 11:00 a new forecast took the place of the previous one. Illustrative data.",
    resultLabel: "Outcome",
    result:
      "A specified and prototyped path, from a silent model check to the affected period on the team's schedule.",
    numbers: [
      { value: "30 min", label: "at most, between checks" },
      { value: "1", label: "switch per queue" },
      { value: "0", label: "detection settings" },
      { value: "3", label: "pages that show the notice" },
    ],
    facts: [
      { term: "Sector", detail: "Contact centre software · B2B SaaS" },
      { term: "Year", detail: "2023, Q2" },
      { term: "Role", detail: "Product design", tags: true },
      { term: "Methods", detail: "Flow, system states, high-fidelity prototype" },
      { term: "Deliverables", detail: "A specified, prototyped path: check, notice and forecast issues" },
      { term: "Users", detail: "Resource planners" },
    ],
  },
  brief: {
    heading: "The brief",
    story:
      "As a resource planner, I want to update my forecast based on unexpected changes, so that I can make informed staffing decisions.",
    note: "The requirements treat this as mitigation. Not every customer wants it every day. They also say research was still needed on a choice the page does not pretend was settled: automate it per queue, or let someone decide when to run it.",
    constraints: [
      {
        summary: "Same day, in the account time zone.",
        body: "Same day, in the account time zone.",
      },
      {
        summary: "Check through the day, at least every 30 minutes. A check is not a new forecast.",
        body: "Check through the day, at least every 30 minutes. A check is not a new forecast.",
      },
      {
        summary:
          "Run a reforecast only when real values diverge from the forecast, over several periods, and not on a low-volume queue. The threshold, the period count and the volume cutoff were left undefined.",
        body: "Run a reforecast only when real values diverge from the forecast, over several periods, and not on a low-volume queue. The threshold, the period count and the volume cutoff were left undefined.",
      },
      {
        summary: "Use a different method from the ordinary forecast. Keep the original as a baseline.",
        body: "Use a different method from the ordinary forecast. Keep the original as a baseline.",
      },
      {
        summary:
          "Put the new forecast on Forecast, the schedule and Insights, and send it to reporting. Trigger a scheduling simulation. The simulation's result is not in the design material.",
        body: "Put the new forecast on Forecast, the schedule and Insights, and send it to reporting. Trigger a scheduling simulation. The simulation's result is not in the design material.",
      },
      {
        summary:
          "No customer configuration of the detection at launch. A flag for selected customers. Self-serve later.",
        body: "No customer configuration of the detection at launch. A flag for selected customers. Self-serve later.",
      },
    ],
  },
  target: {
    label: "Target",
    body: "Target, not a result. The brief asked for a 10% improvement in intraday accuracy over the original forecast. Nothing in the material shows that this was measured.",
  },
  system: {
    back: "Back",
    next: "Next",
    steps: [
      {
        id: 1,
        clock: "09:30 check",
        stateName: "Watching",
      },
      {
        id: 2,
        clock: "10:30 check",
        stateName: "Deviation",
      },
      {
        id: 3,
        clock: "11:00 check",
        stateName: "Qualifying gap",
      },
      {
        id: 4,
        clock: "Reforecast in progress",
        stateName: "Reforecast in progress",
      },
      {
        id: 5,
        clock: "Forecast updated",
        stateName: "Forecast updated",
      },
    ],
    columns: { time: "Time", forecast: "Forecast", actual: "Actual" },
  },
  decisionOne: {
    message:
      "The presented design adds \"Turn on reforecast\" to the queue, and no detection settings. The requirements said the customer would have no configuration at launch. This page does not say the switch shipped.",
    conflict:
      "The requirements said the customer would have no configuration at launch. A flag would turn the feature on for selected customers. Self-serve would come later. The presented design shows one queue switch anyway.",
    control: "Turn on reforecast",
    helper: "When the day drifts from plan, the system replaces this queue’s forecast.",
    existingNote: "These were already on the queue. They are not part of the decision.",
    existingValue: "Existing setting",
    fields: ["Service level", "Patience", "Shrinkage"],
    queueLabel: "Queue",
    disclosure: "Existing queue settings",
  },
  decisionTwo: {
    states: [
      { id: "watching", label: "Watching", status: "Watching. No announcement." },
      { id: "inProgress", label: "In progress", status: "Reforecast in progress." },
      { id: "updated", label: "Updated", status: "Forecast updated." },
    ],
    surfaces: [
      { id: "forecast", label: "Forecast" },
      { id: "teamSchedule", label: "Team schedule" },
      { id: "insights", label: "Insights" },
    ],
    start: "Updating the Support forecast. Between 10:00 and 11:00, contacts ran about 30% above forecast.",
    completed: "Support has a new forecast from 11:00. Check that you have enough people.",
    nothingToReport: "No reforecast to report.",
    earlier: "Earlier notice",
    applyFilter: "Apply filter",
    affected: "Affected queue: Support.",
    ordersNote: "No numbers. Not part of this day.",
    filterOff: "Filter off. Orders is visible again, still without numbers.",
    preview: "Preview",
    previewReason: "What Preview showed is not documented.",
    checkInsights: "Check insights",
    viewIssues: "View forecast issues",
    unread: "Notifications, 1 unread",
    notifications: "Notifications",
    panelHeading: "Notifications",
    close: "Close notifications",
    insightsBody:
      "Insights carried the updated forecast with the rest of the account's figures. The charts on that page are not specified.",
    present: "In the 10:00 to 11:00 period",
    absent: "Not in the 10:00 to 11:00 period",
  },
  decisionThree: {
    showPrevious: "Show previous forecast",
    previousHidden: "Previous forecast hidden",
    delta: "From 11:00, the illustrated forecast is 20 contacts higher in each quarter-hour than the previous line.",
    issue: "Support, 10:00 to 11:00. Contacts about 30% above forecast. Check who is on shift.",
    severity:
      "Illustrative. The prototype also showed a severity word. Critical, Major, Minor. How it was chosen is not documented, so it is not shown.",
    showForecast: "Show this period on the forecast",
    showSchedule: "Show this period on the schedule",
    periodPrefix: "Affected period",
    periodLabel: "Affected period, 10:00 to 11:00",
    scheduleNote:
      "The period on the schedule. Who was already on the shift is illustrative. What the scheduling simulation changed is not documented.",
    chartRegion: "Support forecast",
    columns: { time: "Time", previous: "Previous", current: "Current", actual: "Actual" },
  },
  validation: {
    heading: "Validation",
    body: "The prototype was high fidelity from early on, to show customer companies before the build.",
    paragraphs: [
      "The designer has said the team worked directly with customer companies to get that feedback quickly. A later note put the number at three. The conversations themselves are not in the material. No count of sessions, no quotes, no list of what changed.",
      "What was put in front of people was the flow in this page: a queue control, an announcement, a comparison, an issue, a period. What was not established: whether planners could say why a run had started, whether the banner was noticed, whether the path was faster than hunting, what the schedule did after the simulation, and whether accuracy moved toward the target.",
    ],
  },
  outcome: {
    kicker: "Outcome",
    title: "One path, from the check to the period",
    lede: "The planner can see that the forecast was replaced, understand what changed, and find the hour that needs a decision.",
    delivered: {
      title: "What was delivered",
      items: [
        "One switch per queue, with no detection settings",
        "A notice at the start and at the end, where the forecast is",
        "The new forecast beside the previous one",
        "The affected period, on the forecast and on the schedule",
      ],
    },
    unknowns: [
      "Whether and when it went live.",
      "Accuracy measured against the target set in the brief.",
      "What the scheduling simulation changed in the roster.",
      "Which customer feedback changed the design.",
    ],
  },
  reflection: {
    heading: "Where the work stops",
    body: "At the period, not at the roster or the model. The algorithm was not designed here, and moving people is still the planner's decision.",
  },
  chart: {
    forecast: "Forecast",
    actual: "Actual",
    previous: "Previous",
    current: "Current forecast",
    newForecast: "New forecast",
    contacts: "Contacts",
    pending: "Not yet",
    empty: "No data in this example.",
    planSummary: "Hourly planned contacts for Support on 6 June 2023. No actuals are shown.",
    compareSummary:
      "Previous forecast, new forecast and actual contacts up to 11:00, by quarter-hour.",
    scenarioSummary: "Forecast and actual contacts up to 11:00, by quarter-hour.",
  },
  caseUi: {
    domain: "Domain",
    surfaces: "Surfaces",
    sessionsMore: "What the sessions did not settle",
    notDocumented: "What is not known",
    briefMore: "The brief, the rules and what design did not decide",
  },
  ui: {
    places: {
      forecast: "Forecast",
      issues: "Forecast issues",
      teamSchedule: "Team schedule",
      insights: "Insights",
      configurations: "Configurations",
    },
    queue: "Support",
    contrastQueue: "Orders",
    dateLabel: "Tuesday 6 June 2023",
    to: "to",
    locale: "en-GB",
    today: "Today",
    week: "Week",
    open: "Open",
    all: "All",
    signal: "Signal",
    contactVolume: "Contact volume",
    volumeOffered: "Contact volume offered",
    account: "Account",
    day: "Day",
    viewForecast: "View forecast",
    reforecast: "Reforecast",
    reforecastOn: "Reforecast on",
    reforecastOff: "Reforecast off",
    queueOptions: [
      {
        title: "Minimum staffing",
        control: "Schedule agents to work when there is no interaction volume",
        helper: "If enabled, agents will be scheduled to work when there is no interaction volume on the queue.",
      },
      {
        title: "Concurrent interaction handling",
        control: "Enable simultaneous interactions",
        helper:
          "If enabled, agents can be set on the agent properties page to handle multiple interactions on this queue simultaneously.",
      },
      {
        title: "Collect live metrics from the contact centre",
        control: "Enable collection of live metrics",
        helper:
          "If enabled, live metrics are collected every 15 min. For external queues, this setting should be disabled.",
      },
      {
        title: "Business hours",
        control: "Enable business hours",
        helper:
          "If enabled, interaction volume offered is 0 outside business hours for an immediate queue. For a deferred queue, staffing requirements are not placed outside business hours. If disabled, the queue is always available.",
      },
    ],
  },
  frame: {
    explore: "How to explore",
    region: "Reconstructed product",
    product: "Workforce management",
    reconstruction: "Reconstructed interface, revised text",
    sentence:
      "Reconstruction. The interaction follows the prototype, with revised text. The interface is not a historical screenshot, and the data is illustrative.",
  },
};
