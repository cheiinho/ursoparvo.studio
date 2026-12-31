import { ESTIMATES } from "@/content/estimates";
import type { IntradayContent } from "./types";

export const intradayEn: IntradayContent = {
  meta: {
    title: "Intraday Reforecasting · Product design case study · Urso-Parvo Studio",
    description:
      "In a contact centre, the contact forecast can be updated during the day. This case explains how the planner turns this on, sees the change and compares it with the previous forecast.",
  },
  labels: {
    requirement: "Requirement",
    context: "Project context",
    inference: "Interpretation",
    reconstruction: "Reconstructed interface, revised text",
    exploration: "Design exploration",
    illustrative: "Illustrative",
  },
  experience: {
    solutions: [
      {
        id: "allow",
        head: { subject: "Allow.", detail: "Reforecast is turned on or off for each queue." },
        statement: "A single switch on the queue. There are no detection settings.",
        line: "The customer decides which queues can be reforecast. They do not decide how detection works.",
        look: "The switch sits above the settings the queue already had.",
        explore: [
          "Use the Turn on reforecast switch. The badge at the top changes between Reforecast on and Reforecast off.",
          "Open Existing queue settings. The queue’s earlier settings sit there unchanged: reforecast adds no detection settings.",
        ],
        view: { phase: 3, place: "configurations", reforecastOn: true },
      },
      {
        id: "announce",
        head: { subject: "Announce.", detail: "Where the notice of a new forecast appears." },
        statement: "The notice appears on the pages that show the forecast and in the notification centre.",
        line: "Checks send no notices. Only a reforecast does.",
        look: "The banner gives the affected queue and the period. The bell shows the same notice, unread.",
        explore: [
          "Read the banner. It gives the affected queue and period while the reforecast is in progress.",
          "Open Notifications, top right. The same notice is there, unread. Close notifications returns you to the bell.",
          "Tick Apply filter. The Orders queue, which the reforecast does not change, leaves the forecast.",
        ],
        view: { phase: 4, place: "forecast" },
      },
      {
        id: "replace",
        head: { subject: "Replace.", detail: "What happens when the reforecast finishes." },
        statement: "When the reforecast finishes, the new line becomes the forecast and the notice says what to check.",
        line: "After the update, the planner still has to decide whether there are enough people.",
        look: "The state reads Forecast updated, and the banner leads to the issue.",
        explore: [
          "The status strip now reads Forecast updated, and the banner says from what time.",
          "Select View forecast issues in the banner to open the issue it points to.",
        ],
        view: { phase: 5, place: "forecast" },
      },
      {
        id: "compare",
        head: { subject: "Compare.", detail: "The previous and the new forecast, on one chart." },
        statement: "The original forecast is kept as a baseline, so that the planner can compare the two lines.",
        line: "The previous line shows the size of the change.",
        look: "The dashed line is the previous forecast. Turn the comparison off to hide it.",
        explore: [
          "Turn Show previous forecast off and on. The dashed line is the forecast this one replaced.",
          "Open the values under the chart to read both lines as a table.",
        ],
        view: { phase: 5, place: "forecast", showPrevious: true },
      },
      {
        id: "locate",
        head: { subject: "Locate.", detail: "Open the affected period on the forecast or the schedule." },
        statement: "From the issue, one action opens the affected period on the forecast, and another opens it on the schedule.",
        line: "To act, the planner needs the hour and the people already on shift.",
        look: "Both buttons open the 10:00 to 11:00 period and move keyboard focus there.",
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
      { id: "problem", label: "Problem" },
      { id: "allow", label: "Design" },
      { id: "whatifs", label: "Edge cases" },
      { id: "outcome", label: "Outcome" },
    ],
    items: [
      { id: "problem", label: "Problem" },
      { id: "rules", label: "Rules" },
      { id: "allow", label: "Allow" },
      { id: "announce", label: "Announce" },
      { id: "replace", label: "Replace" },
      { id: "compare", label: "Compare" },
      { id: "locate", label: "Locate" },
      { id: "whatifs", label: "Edge cases" },
      { id: "outcome", label: "Outcome" },
    ],
  },
  problem: {
    head: { subject: "Problem.", detail: "The forecast stops matching the day." },
    lede: "A planner uses the forecast to decide how many people work. A [[reforecast|reforecast]] corrects the numbers during the day, but it also changes the plan without the planner asking for it.",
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
    head: { subject: "Rules.", detail: "When the system checks and when it changes the forecast." },
    lede: "The design had to keep the two apart. A check sends no notice. A change to the forecast does.",
    facts: [
      { title: "Same day only", detail: "In the account’s time zone." },
      { title: "Every 30 minutes", detail: "A check.[^checks] Most of them change nothing." },
      { title: "Only if the gap holds", detail: "Several periods, on a queue with enough volume." },
      { title: "The new forecast replaces the previous one", detail: "The original is kept as a [[baseline|baseline]]." },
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
  opening: {
    subject: "Intraday Reforecasting.",
    detail: "Updating the contact forecast during the day.",
    summary: [
      {
        term: "What it is and who it is for",
        detail:
          "A feature for [[contact-centre|contact centres]] that replaces the forecast when the day moves away from the plan. It is for those who plan how many people work in each hour.",
      },
      {
        term: "My role",
        detail:
          "[[product-design|Product design]], in the second quarter of 2023.",
      },
      {
        term: "How it was made",
        detail:
          "A [[high-fidelity|high-fidelity]] prototype with one switch per [[queue|queue]], notices on three pages and the affected period marked on the team’s schedule.",
      },
      {
        term: "Current status",
        detail:
          "The feature went live. The accuracy of the new forecast is not documented.",
      },
    ],
    pictureAlt:
      "Between 10:00 and 11:00 the day pulled away from the plan. At 11:00 a new forecast took the place of the previous one.",
    disclosure:
      "Anonymised case: the numbers are not the company’s. The screens are reconstructions, with revised text.",
  },

  notes: [
    { id: "checks", text: "The longest interval in the requirements. The point at which a reforecast is triggered was left undefined." },
    { id: "companies", text: "A later note mentions three companies. The conversations are not documented." },
  ],
  brief: {
    note: "The requirements treat this as mitigation. Not every customer wants it every day. They also say that one choice still needed research: automate it per queue, or let someone decide when to run it.",
    constraints: [
      "Same day, in the account time zone.",
      "Check through the day, at least every 30 minutes. A check is not a new forecast.",
      "Run a reforecast only when real values diverge from the forecast, over several periods, and not on a low-volume queue. The threshold, the period count and the volume cutoff were left undefined.",
      "Use a different method from the ordinary forecast. Keep the original as a baseline.",
      "Put the new forecast on Forecast, the schedule and Insights, and send it to reporting. Trigger a scheduling simulation. The simulation’s result is not in the design material.",
      "No customer configuration of the detection at launch. A [[feature-flag|flag]] for selected customers. Self-service later.",
    ],
  },
  target: {
    label: "Target",
    body: "Target, not a result. The brief asked for a 10% improvement in intraday accuracy over the original forecast. Nothing in the material shows that this was measured.",
  },
  system: {
    steps: [
      {
        id: 1,
        clock: "09:30 check",
        stateName: "Watching",
      },
      {
        id: 2,
        clock: "10:30 check",
        stateName: "Gap",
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
  },
  decisionOne: {
    message:
      "The presented design adds “Turn on reforecast” to the queue, and no detection settings. The requirements said the customer would have no configuration at launch. This page does not say the switch shipped.",
    control: "Turn on reforecast",
    helper: "When the day drifts from plan, the system replaces this queue’s forecast.",
    existingNote: "These were already on the queue. They are not part of the decision.",
    existingValue: "Existing setting",
    fields: ["Service level", "Patience", "Shrinkage"],
    queueLabel: "Queue",
    disclosure: "Existing queue settings",
  },
  decisionTwo: {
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
      "Insights carried the updated forecast with the rest of the account’s figures. The charts on that page are not specified.",
    present: "In the 10:00 to 11:00 period",
    absent: "Not in the 10:00 to 11:00 period",
  },
  decisionThree: {
    showPrevious: "Show previous forecast",
    previousHidden: "Previous forecast hidden",
    delta: "From 11:00, the illustrated forecast is 20 contacts higher in each quarter-hour than the previous line.",
    issue: "Support, 10:00 to 11:00. Contacts about 30% above forecast. Check who is on shift.",
    severity:
      "The prototype also showed a severity word. Critical, Major, Minor. How it was chosen is not documented, so it is not shown.",
    showForecast: "Show this period on the forecast",
    showSchedule: "Show this period on the schedule",
    periodPrefix: "Affected period",
    scheduleNote:
      "The period on the schedule. What the scheduling simulation changed is not documented.",
    chartRegion: "Support forecast",
    columns: { time: "Time", previous: "Previous", current: "Current", actual: "Actual" },
  },
  validation: {
    body: "The prototype was high-fidelity from early on, to show customer companies before the build.[^companies]",
    paragraphs: [
      "The team worked directly with customer companies to get that feedback early. There is no count of sessions, no quotes and no list of what changed.",
      "People were shown the flow on this page: a queue control, a notice, a comparison, an issue and a period. It was not established whether planners could say why a reforecast had started, or whether they noticed the banner. Nor was it established whether the path was faster than searching, what the schedule did after the simulation, or whether accuracy moved toward the target.",
    ],
  },
  whatifs: {
    head: { subject: "Edge cases.", detail: "Four situations the project did not resolve." },
    lede: "The project material leaves these [[edge-case|edge cases]] open. The answers are design proposals, still to be tested with planners.",
    riskLabel: "What could happen",
    answerLabel: "Answer",
    items: [
      {
        title: "The live data fails",
        risk: "Zero contacts looks like a quiet day. The system would lower the forecast and leave the afternoon short of people.",
        answer: "The system tells missing data apart from missing contacts. The checks stop, the forecast stays as it was, and the notice says when the last data arrived.",
      },
      {
        title: "The peak ends straight after",
        risk: "The afternoon is staffed for a volume that is no longer there.",
        answer: "The checks go on. If the day returns to normal and stays there, there is a new reforecast, and the notice says which one it replaces. The morning forecast is always kept as a baseline.",
        look: { label: "See the previous forecast", target: "compare" },
      },
      {
        title: "The planner has already moved shifts",
        risk: "The new forecast arrives after the decision, and nobody knows whether it still holds.",
        answer: "A reforecast does not change shifts. The notice leads to the hours changed since the previous forecast, and the planner confirms or corrects them.",
        look: { label: "See the period in the schedule", target: "locate" },
      },
      {
        title: "The planner disagrees",
        risk: "They stop trusting the numbers and switch the whole queue off.",
        answer: "One action goes back to the previous forecast, for that day. The queue stays on, and who changed it and when is recorded.",
      },
    ],
  },
  estimate: ESTIMATES.intraday.en,
  outcome: {
    head: { subject: "Outcome.", detail: "The feature went live." },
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
      "When it went live, and what changed between this design and the final version.",
      "Accuracy measured against the target set in the brief.",
      "What the scheduling simulation changed in the rota.",
      "Which customer feedback changed the design.",
      "The algorithm and changes to shifts are not part of this design. Shifts are still the planner’s decision.",
    ],
  },
  chart: {
    forecast: "Forecast",
    actual: "Actual",
    previous: "Previous",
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
    sessionsMore: "What the sessions did not settle",
    notDocumented: "What is not known, and what was left out",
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
  },
};
