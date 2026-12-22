import type { IntradayContent } from "./types";

export const intradayEn: IntradayContent = {
  meta: {
    title: "Intraday Reforecasting",
    description:
      "A product design case study of a forecast that can change without the planner asking, and of making that change allowed, visible, and inspectable.",
  },
  labels: {
    requirement: "Requirement",
    designDecision: "Design decision",
    context: "Context",
    inference: "Inference",
    reconstruction: "Reconstructed UI",
    exploration: "Exploration",
    illustrative: "Illustrative",
  },
  legend: [
    "requirement",
    "designDecision",
    "context",
    "inference",
    "reconstruction",
    "exploration",
    "illustrative",
  ],
  experience: {
    position: "Solution {n} of {total}",
    solutions: [
      {
        id: "allow",
        label: "Allow it, one switch per queue",
        statement: "A single switch on the queue, and no detection settings anywhere.",
        line: "The customer decides which queues may be reforecast, not how detection works.",
        look: "The switch sits under the settings the queue already had.",
        explore: [
          "Use the Turn on reforecast switch. The badge at the top changes between Reforecast on and Reforecast off.",
          "Open Existing queue settings. The queue’s earlier settings sit there unchanged: reforecast adds no detection settings.",
        ],
        view: { phase: 3, place: "configurations", reforecastOn: true },
      },
      {
        id: "announce",
        label: "Announce it where the planner is",
        statement: "The run announces itself on the pages the forecast lives on, and in the notification centre.",
        line: "Quiet checks say nothing. Only a real run speaks.",
        look: "The banner names the affected queue and the period. The bell carries the same notice, unread.",
        explore: [
          "Read the banner. It names the affected queue and period while the run is in progress.",
          "Open Notifications, top right. The same notice is there, unread. Close notifications returns you to the bell.",
          "Tick Apply filter. The Orders queue, which the run does not touch, leaves the forecast.",
        ],
        view: { phase: 4, place: "forecast" },
      },
      {
        id: "replace",
        label: "Replace the line, and name the issue",
        statement: "When the run finishes the new line is the forecast, and the notice points at what to check.",
        line: "Finishing is not the end of the task: someone still has to decide whether there are enough people for the new numbers.",
        look: "The state reads Forecast updated, and the banner leads to the issue.",
        explore: [
          "The status strip now reads Forecast updated, and the banner says the run completed.",
          "Select Forecasting issues in the banner to open the issue it points to.",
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
          "Use Forecasting issues to come back, or move with the navigation on the left.",
        ],
        view: { phase: 5, place: "issues", nav: true },
      },
    ],
  },
  contents: {
    label: "On this page",
    items: [
      { id: "problem", label: "Problem" },
      { id: "rules", label: "Rules" },
      { id: "allow", label: "Allow" },
      { id: "announce", label: "Announce" },
      { id: "replace", label: "Replace" },
      { id: "compare", label: "Compare" },
      { id: "locate", label: "Locate" },
      { id: "outcome", label: "Outcome" },
    ],
  },
  problem: {
    kicker: "The problem",
    title: "The morning plan does not last the day",
    lede: "A planner decides how many people work from a forecast. When the day changes, the forecast stops fitting. Reforecasting fixes the numbers, but it also rewrites the plan while nobody is asking.",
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
      "The company is not named. The screens are reconstructions and the numbers are illustrative. Launch and accuracy are not documented.",
    heroCaption:
      "Between 10:00 and 11:00 the day pulled away from the plan. At 11:00 a new forecast took the place of the previous one. Illustrative data.",
    resultLabel: "Result",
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
      { term: "Delivery", detail: "A specified, prototyped path: check, notice and forecast issues" },
      { term: "Users", detail: "Resource planners" },
    ],
  },
  plan: {
    heading: "The plan",
    message:
      "The forecast is the staffing input for the rest of the day. It is not a record of what happened.",
    body: [
      "A resource planner staffs today from a forecast. The day is the account's day, in the account's time zone. The line is the plan for how much work is coming, and for how many people that work needs.",
      "Three places in the product carry that plan: Forecast, Team schedule, and Insights. Reporting receives it too. Those are the places a later change would show up.",
    ],
    caption: "Illustrative. Hourly totals are the sum of the quarter-hours in the dataset.",
    transition: "The plan holds only while the day agrees with it.",
  },
  brief: {
    heading: "The brief",
    message:
      "Same day. A check through the day. A reforecast only when the gap qualifies. The customer does not configure the detection. The presented design later shows a queue switch anyway.",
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
    transition: "Those rules only work if a check can happen and nothing on screen changes.",
  },
  target: {
    label: "Target",
    body: "Target, not a result. The brief asked for a 10% improvement in intraday accuracy over the original forecast. Nothing in the material shows that this was measured.",
  },
  system: {
    heading: "What the system had to understand",
    message:
      "The system checks during the day, on the order of every 30 minutes, whether recent actuals have pulled away from the forecast. A reforecast is a separate event. It does not run because a check ran. It runs when the documented conditions are met. Several of those conditions have no published number.",
    back: "Back",
    next: "Next",
    algorithm:
      "The designer did not design the algorithm. The designer designed which of these states a planner can see.",
    lowVolume: "Low-volume queues are excluded. The cutoff was not defined.",
    transition: "Once a check can change the plan without being asked, three questions follow.",
    steps: [
      {
        id: 1,
        clock: "09:30 check",
        stateName: "Watching",
        sentence: "A check. No reforecast.",
      },
      {
        id: 2,
        clock: "10:30 check",
        stateName: "Deviation",
        sentence: "The gap has started. It has not held over several periods. Still no reforecast.",
      },
      {
        id: 3,
        clock: "11:00 check",
        stateName: "Qualifying gap",
        sentence:
          "Several periods are now above the forecast. The requirements also require a threshold and enough volume, and they exclude low-volume queues. Those figures were not defined. This illustration continues as if the gap qualifies.",
      },
      {
        id: 4,
        clock: "Reforecast in progress",
        stateName: "Reforecast in progress",
        sentence:
          "Until the run finishes, this demonstration keeps the previous line. The exact moment the numbers swap was not documented.",
      },
      {
        id: 5,
        clock: "Forecast updated",
        stateName: "Forecast updated",
        sentence:
          "The new line is the forecast from 11:00 on. It is raised by 20 contacts in each quarter-hour, about the extra volume in the affected period. That is a drawing choice. It is not the forecasting method.",
      },
    ],
    columns: { time: "Time", forecast: "Forecast", actual: "Actual" },
  },
  decisionOne: {
    heading: "Allow the change without configuring the model",
    message:
      "The presented design adds \"Turn on reforecast\" to the queue, and no detection settings. The requirements said the customer would have no configuration at launch. This page does not say the switch shipped.",
    conflict:
      "The requirements said the customer would have no configuration at launch. A flag would turn the feature on for selected customers. Self-serve would come later. The presented design shows one queue switch anyway.",
    control: "Turn on reforecast",
    helper: "If enabled, the system will reforecast this queue.",
    existingNote: "These were already on the queue. They are not part of the decision.",
    existingValue: "Existing setting",
    fields: ["Service level", "Patience", "Shrinkage"],
    queueLabel: "Queue",
    disclosure: "Existing queue settings",
    transition: "If that switch is on, the planner can still be somewhere else when the forecast changes.",
  },
  decisionTwo: {
    heading: "Make the change reach the planner",
    message:
      "The state is one. The explanation sits on Forecast, Team schedule and Insights, and in the notification centre. A periodic check adds nothing to those places.",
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
    start: "Anomaly detected. Reforecast in progress in the affected queues.",
    completed: "Reforecast completed. Check updated data to solve possible issues.",
    nothingToReport: "No reforecast to report.",
    earlier: "Earlier notice",
    applyFilter: "Apply filter",
    affected: "Affected queue: Support.",
    ordersNote: "No numbers. Not part of this day.",
    filterOff: "Filter off. Orders is visible again, still without numbers.",
    preview: "Preview",
    previewReason: "What Preview showed is not documented.",
    checkInsights: "Check insights",
    notifications: "Notifications",
    panelHeading: "Notifications",
    close: "Close notifications",
    insightsBody:
      "Insights carried the updated forecast with the rest of the account's figures. The charts on that page are not specified.",
    present: "In the 10:00 to 11:00 period",
    absent: "Not in the 10:00 to 11:00 period",
    transition: "The banner says the forecast changed. It does not show what the previous line was, or which hour to staff.",
  },
  decisionThree: {
    heading: "Make the change inspectable",
    message:
      "Previous against current, then one issue, then the same 10:00 to 11:00 period on the forecast and on the schedule. Staffing stays with the planner. The scheduling simulation is not shown.",
    baseline: "The comparison exists because the baseline is kept.",
    showPrevious: "Show previous forecast",
    previousHidden: "Previous forecast hidden",
    delta: "From 11:00, the illustrated forecast is 20 contacts higher in each quarter-hour than the previous line.",
    issue: "Support. 10:00 to 11:00. Contact volume is about 30% higher than forecast across these consecutive periods.",
    severity:
      "Illustrative. The prototype also showed a severity word. Critical, Major, Minor. How it was chosen is not documented, so it is not shown.",
    showForecast: "Show this period on the forecast",
    showSchedule: "Show this period on the schedule",
    periodPrefix: "Affected period",
    periodLabel: "Affected period, 10:00 to 11:00",
    scheduleNote:
      "The period on the schedule. Who was already on the shift is illustrative. What the scheduling simulation changed is not documented.",
    chartRegion: "Forecast chart",
    columns: { time: "Time", previous: "Previous", current: "Current", actual: "Actual" },
    transition: "That path was drawn in a prototype. What happened when people saw it is a thinner record.",
  },
  validation: {
    heading: "Validation",
    body: "The prototype was high fidelity from early on, to show customer companies before the build.",
    paragraphs: [
      "The designer has said the team worked directly with customer companies to get that feedback quickly. A later note put the number at three. The conversations themselves are not in the material. No count of sessions, no quotes, no list of what changed.",
      "What was put in front of people was the flow in this page: a queue control, an announcement, a comparison, an issue, a period. What was not established: whether planners could say why a run had started, whether the banner was noticed, whether the path was faster than hunting, what the schedule did after the simulation, and whether accuracy moved toward the target.",
    ],
    transition: "What can be said about the outcome is the path itself.",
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
    transition: "The boundary of the work is the period, not the roster, and not the model.",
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
    empty: "Not in this illustration",
    planSummary: "Hourly planned contacts for Support on 6 June 2023. No actuals are shown.",
    compareSummary:
      "From 11:00 the current forecast is the working line. Actuals are shown only for 10:00 to 11:00.",
    scenarioSummary: "Planned contacts, with actuals only when volume is selected.",
  },
  caseUi: {
    domain: "Domain",
    surfaces: "Surfaces",
    surfacesValue: "Forecast, Team schedule, Insights, Configurations",
    anonymity: "Anonymity",
    sessionsMore: "What the sessions did not settle",
    notDocumented: "Not documented",
    briefMore: "The brief, the rules and what design did not decide",
  },
  ui: {
    places: {
      forecast: "Forecast",
      issues: "Forecasting issues",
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
    reconstruction: "Reconstructed UI",
    sentence:
      "Reconstruction. The interaction follows the prototype. The interface is not a historical screenshot, and the data is illustrative.",
  },
};
