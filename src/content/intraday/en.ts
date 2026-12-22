import type { IntradayContent } from "./types";

export const intradayEn: IntradayContent = {
  meta: {
    title: "Intraday Reforecasting",
    description:
      "In a contact centre, the day’s forecast can be out of date before lunch. Designing a forecast that corrects itself without leaving the planner in the dark.",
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
        label: "Decide who’s in",
        statement: "One switch per queue. Nothing else to set up.",
        line: "The customer chooses which queues may get a new forecast. Detection is the system’s job.",
        look: "The switch sits with the settings the queue already had.",
        explore: [
          "Flip Turn on reforecast. The badge at the top follows: Reforecast on or Reforecast off.",
          "Open Existing queue settings. Everything is as it was: reforecast adds no detection settings.",
        ],
        view: { phase: 3, place: "configurations", reforecastOn: true },
      },
      {
        id: "announce",
        label: "Tell them without getting in the way",
        statement: "The notice appears on the pages where the forecast is used, and stays in the notification centre.",
        line: "If nothing changes, the system says nothing. It speaks up only when the forecast is really being redone.",
        look: "The banner says which queue and which period changed. The bell keeps the same notice, unread.",
        explore: [
          "Read the banner. While the reforecast runs, it names the queue and the period.",
          "Open Notifications, top right. The same notice is there, unread. Close notifications returns you to the bell.",
          "Tick Apply filter. The Orders queue, which wasn’t affected, leaves the forecast.",
        ],
        view: { phase: 4, place: "forecast" },
      },
      {
        id: "replace",
        label: "Point to what comes next",
        statement: "When it finishes, the new line becomes the forecast and the notice says what still needs checking.",
        line: "A new number is not a decision. Someone still has to see whether there are enough people for it.",
        look: "The status changes to Forecast updated, and the banner leads straight to the issue.",
        explore: [
          "The status bar now reads Forecast updated, and the banner confirms it is done.",
          "Select Forecasting issues in the banner to open the issue.",
        ],
        view: { phase: 5, place: "forecast" },
      },
      {
        id: "compare",
        label: "Keep the before",
        statement: "The original forecast stays available, so the two lines can be compared side by side.",
        line: "With nothing to compare it to, a new number says very little. The old one shows how big the change is.",
        look: "The dashed line is the previous forecast. Turn the comparison off and see how much you miss it.",
        explore: [
          "Turn Show previous forecast off and on. The dashed line is the one that was replaced.",
          "Open the values under the chart to read both lines as a table.",
        ],
        view: { phase: 5, place: "forecast", showPrevious: true },
      },
      {
        id: "locate",
        label: "Go straight to the hour",
        statement: "From the issue, one click opens the affected period on the forecast. Another opens it on the schedule.",
        line: "To decide, the planner needs two things: the hour, and who is on shift.",
        look: "Both buttons lead to 10:00 to 11:00, and keyboard focus goes with them.",
        explore: [
          "Select Show this period on the forecast, or Show this period on the schedule. Focus moves to the 10:00 to 11:00 heading.",
          "Come back through Forecasting issues, or use the navigation on the left.",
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
      { id: "allow", label: "Choose" },
      { id: "announce", label: "Notify" },
      { id: "replace", label: "Act" },
      { id: "compare", label: "Compare" },
      { id: "locate", label: "Locate" },
      { id: "outcome", label: "Outcome" },
    ],
  },
  problem: {
    kicker: "The problem",
    title: "By eleven, the plan may already be wrong",
    lede: "In a contact centre, the forecast says how many people should be working each hour. When the day drifts, the forecast needs correcting. But a forecast that changes by itself can also catch out the person who planned the day around it.",
    situations: [
      { title: "Too few people", detail: "It’s 9:00 and the first shift has called in sick. What now, for the rest of the day?" },
      { title: "The peak hits at lunch", detail: "A few tight hours, then it calms down." },
      { title: "People to spare", detail: "Is this the moment for training, without hurting the service level?" },
    ],
    story:
      "As a resource planner, I want to update my forecast based on unexpected changes, so that I can make informed staffing decisions.",
    storySource: "The need, as the requirements put it.",
  },
  rules: {
    kicker: "The rules",
    title: "Check often, change rarely",
    lede: "The system keeps an eye on the day all the time, but it seldom touches the forecast. The design had to make that difference clear.",
    facts: [
      { title: "Today only", detail: "In the account's time zone." },
      { title: "Every 30 minutes", detail: "It checks, at least that often. Most of the time, nothing changes." },
      { title: "Only when the gap persists", detail: "Over several periods, on a queue with enough volume." },
      { title: "The new forecast takes over", detail: "The original is kept for comparison." },
    ],
    morningTitle: "One morning, moment by moment",
    morning: [
      { title: "09:30", detail: "A check. The day is going to plan." },
      { title: "10:30", detail: "The numbers start to drift. Too early to act." },
      { title: "11:00", detail: "The gap persists. There is reason to redo the forecast.", marked: true },
      { title: "Reforecast in progress", detail: "The planner gets a notice.", marked: true },
      { title: "Forecast updated", detail: "The new line counts from 11:00.", marked: true },
    ],
  },
  cover: {
    kicker: "Case study · Product design",
    title: "Intraday Reforecasting",
    subtitle: "The forecast changed. Who tells the planner?",
    lead: "In a contact centre, the day’s forecast could be replaced partway through without anyone pressing a button. The design challenge was to give planners three guarantees: a say in where it happens, a notice when it happens, and a clear view of what changed.",
    disclosure:
      "The company is not identified. The screens are reconstructions and the numbers are illustrative. Launch and accuracy are not documented.",
    heroCaption:
      "Between 10:00 and 11:00 the day pulled away from the plan. At 11:00 a new forecast took the place of the previous one. Illustrative data.",
    resultLabel: "Result",
    result:
      "A flow specified and prototyped end to end: from the silent check to the hour on the schedule that needs a decision.",
    numbers: [
      { value: "30 min", label: "between checks, at most" },
      { value: "1", label: "switch per queue" },
      { value: "0", label: "detection settings" },
      { value: "3", label: "pages where the notice appears" },
    ],
    facts: [
      { term: "Sector", detail: "Contact centre software · B2B SaaS" },
      { term: "Year", detail: "2023, Q2" },
      { term: "Role", detail: "Product design", tags: true },
      { term: "Methods", detail: "Flow, system states, high-fidelity prototype" },
      { term: "Delivery", detail: "A specified, prototyped flow: check, notice and forecasting issues" },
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
    note: "The requirements frame this as mitigation: not every customer wants it every day. They also leave one question open for research, which this page does not treat as settled: automate it per queue, or let someone decide when to run it.",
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
      "The requirements planned a launch with no customer configuration at all. A flag would turn the feature on for selected customers, and self-serve would come later. Even so, the presented design includes one switch per queue.",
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
    delta: "From 11:00, the illustrated forecast has 20 more contacts per quarter-hour than the previous one.",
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
    body: "The prototype was high fidelity from early on, so it could be shown to customer companies before the build.",
    paragraphs: [
      "According to the designer, the team worked directly with customer companies to get feedback quickly. A later note puts the number at three. The material does not include the conversations, a count of sessions, quotes or a list of what changed.",
      "They were shown the flow on this page: a queue control, a notice, a comparison, an issue and a period. Still unknown: whether planners could explain why a reforecast had started, whether they noticed the banner, whether this route was faster than searching, what happened to the schedule after the simulation, and whether accuracy moved toward the target.",
    ],
    transition: "What can be said about the outcome is the path itself.",
  },
  outcome: {
    kicker: "Outcome",
    title: "From the first gap to the hour that needs people",
    lede: "Planners know the forecast changed, see by how much, and get to the hour that needs a decision.",
    delivered: {
      title: "What was delivered",
      items: [
        "One switch per queue, with no detection settings",
        "One notice at the start and one at the end, where the forecast is used",
        "The new forecast beside the previous one",
        "The affected period, on the forecast and on the schedule",
      ],
    },
    unknowns: [
      "Whether it went live, and when.",
      "Accuracy, against the target in the brief.",
      "What the scheduling simulation changed in the roster.",
      "Which customer feedback changed the design.",
    ],
    transition: "The boundary of the work is the period, not the roster, and not the model.",
  },
  reflection: {
    heading: "Where the design ends",
    body: "At the affected hour. The algorithm was not designed here, and moving people is still the planner’s call.",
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
    sessionsMore: "What the customer conversations left open",
    notDocumented: "Not documented",
    briefMore: "The brief, the rules and what was left undecided",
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
