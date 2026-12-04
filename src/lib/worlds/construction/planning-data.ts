// Illustrative sample data for the Planning & FP&A module. Figures follow
// INDUSTRY_BRIEFS.md: YTD revenue $118.6M against a $112.4M budget, gross
// margin 11.8% against a 12.6% budget, EBITDA $6.9M at 5.8%, backlog
// $212.0M at a 12.1% weighted margin, forecast review FR-2026-014 at the
// approval stage, FY2027 budget revenue $148.0M, downside scenario of
// labour escalation up 6%, the hospital phase 2 start slipping one
// quarter, and USD/CAD 1.43.

import type {
  ForecastReview,
  MonthRow,
  EntityRow,
  PlanningEvent,
  PlanningException,
  PlanningReportItem,
  PlanningRole,
  PlanningPermission,
  ReviewStage,
  ReviewStatus,
  PlanScenarioInputs,
  PlanScenarioResult,
  SeedPlanScenario,
  PlanningOverview,
  PlanningApprovalImpact,
  ScenarioCopy,
  AnalysisSection,
  AnalysisReply,
  PlanningAnalysisContext,
} from "@/lib/worlds/enterprise/planning-data";

export type {
  ForecastReview,
  MonthRow,
  EntityRow,
  PlanningEvent,
  PlanningException,
  PlanningReportItem,
  PlanningRole,
  PlanningPermission,
  ReviewStage,
  ReviewStatus,
  PlanScenarioInputs,
  PlanScenarioResult,
  SeedPlanScenario,
  PlanningOverview,
  PlanningApprovalImpact,
  ScenarioCopy,
  AnalysisSection,
  AnalysisReply,
  PlanningAnalysisContext,
} from "@/lib/worlds/enterprise/planning-data";

// ---------- Roles and approval authority ----------
export const planningRolePermissions: Record<PlanningRole, readonly PlanningPermission[]> = {
  "FP&A Analyst": ["view", "runAnalysis", "createScenario", "prepareForecast"],
  "FP&A Director": ["view", "runAnalysis", "createScenario", "prepareForecast", "reviewAssumptions", "approveForecast"],
  "VP Finance": ["view", "runAnalysis", "createScenario", "prepareForecast", "reviewAssumptions", "approveForecast", "publishForecast"],
  CFO: ["view", "runAnalysis", "approveForecast", "publishForecast"],
  Administrator: ["view", "manageModels"],
};
export const planningRoles = Object.keys(planningRolePermissions) as PlanningRole[];
export const canPlanning = (role: PlanningRole, p: PlanningPermission) =>
  planningRolePermissions[role].includes(p);

/** FP&A Director approval authority: forecast revenue change, in percent. */
export const DIRECTOR_FORECAST_AUTHORITY = 1.5;
export function canApproveForecast(role: PlanningRole, changePct: number) {
  if (!canPlanning(role, "approveForecast")) return false;
  if (role === "FP&A Director") return Math.abs(changePct) <= DIRECTOR_FORECAST_AUTHORITY;
  return true;
}

export const reviewStages: readonly ReviewStage[] = [
  "Draft Prepared",
  "Data Validated",
  "Variance Analysis",
  "Forecast Updated",
  "Internal Review",
  "Approval",
  "CFO Sign-off",
  "Published",
];

/** Publishing is only possible once a review is approved at CFO sign-off. */
export function canPublish(role: PlanningRole, status: ReviewStatus) {
  return canPlanning(role, "publishForecast") && status === "Approved";
}

// ---------- Overview ----------
export const kpis = [
  { key: "rev", label: "YTD Revenue", value: "$118.6M", delta: "+5.5% vs $112.4M budget", up: true, good: true, prompt: "Explain our revenue variance against budget year to date." },
  { key: "gm", label: "Gross Margin", value: "11.8%", delta: "-0.8 pts vs 12.6% budget", up: false, good: false, prompt: "What is driving our gross margin against budget?" },
  { key: "ebitda", label: "EBITDA", value: "$6.9M", delta: "5.8% margin, year to date", up: true, good: true, prompt: "Explain our EBITDA performance against budget year to date." },
  { key: "q4", label: "FY2026 Forecast Revenue", value: "$139.6M", delta: "FR-2026-014 is at approval", up: true, good: true, prompt: "Walk me through the forecast review FR-2026-014." },
  { key: "fy27", label: "FY2027 Budget Revenue", value: "$148.0M", delta: "In internal review, FR-2026-011", up: true, good: true, prompt: "Summarize the FY2027 budget and its main assumptions." },
] as const;

// Jan to Oct 2026. Actuals sum to $118.6M and budgets to $112.4M; October
// actual revenue is the $11.8M from the brief.
export const monthlyRevenue: MonthRow[] = [
  { period: "Jan", actual: 10.2, budget: 9.8, grossMargin: 11.2, ebitdaMargin: 5.1 },
  { period: "Feb", actual: 10.6, budget: 10.0, grossMargin: 11.4, ebitdaMargin: 5.3 },
  { period: "Mar", actual: 11.4, budget: 10.8, grossMargin: 11.7, ebitdaMargin: 5.6 },
  { period: "Apr", actual: 12.1, budget: 11.3, grossMargin: 12.0, ebitdaMargin: 6.0 },
  { period: "May", actual: 12.6, budget: 11.7, grossMargin: 12.4, ebitdaMargin: 6.3 },
  { period: "Jun", actual: 12.8, budget: 11.9, grossMargin: 12.3, ebitdaMargin: 6.2 },
  { period: "Jul", actual: 12.4, budget: 11.8, grossMargin: 11.9, ebitdaMargin: 5.9 },
  { period: "Aug", actual: 12.3, budget: 11.6, grossMargin: 11.6, ebitdaMargin: 5.7 },
  { period: "Sep", actual: 12.4, budget: 11.6, grossMargin: 11.5, ebitdaMargin: 5.5 },
  { period: "Oct", actual: 11.8, budget: 11.9, grossMargin: 11.3, ebitdaMargin: 5.2 },
];

// Entity revenues sum to the $118.6M group total and budgets to $112.4M.
export const entities: EntityRow[] = [
  { entity: "Builders", detail: "Ontario, CAD", revenue: 78.4, budget: 74.2, grossMargin: 12.1, ebitdaMargin: 6.2 },
  { entity: "Atlantic", detail: "Halifax, NS, CAD", revenue: 22.9, budget: 21.8, grossMargin: 10.9, ebitdaMargin: 4.6 },
  { entity: "Constructors", detail: "Denver, Colorado, USD", revenue: 17.3, budget: 16.4, grossMargin: 11.6, ebitdaMargin: 5.4 },
];

// ---------- Scenario modeling (illustrative arithmetic, not a forecast) ----------
// Stated assumptions, shown wherever scenario results appear: labour is
// 22% of revenue in job costs, 14.6% of group revenue is USD denominated
// (the Constructors share), the base FX rate is USD/CAD 1.36, and the
// operating expense ratio is 6.0% (gross margin 11.8% less the 5.8%
// EBITDA margin). The shared scenario inputs carry this world's drivers:
// the cost input (steelPct in the shared type) is labour escalation, and
// the hospital phase 2 slip is modeled as a 3% volume reduction, one
// quarter of phase 2's FY2027 revenue contribution of about $4.4M.
export const planConstants = {
  grossMargin: 11.8,
  opexRatio: 6.0,
  steelSharePct: 22,
  usdSharePct: 14.6,
  baseFxRate: 1.36,
} as const;

export const basePlanScenario: PlanScenarioInputs = {
  revenue: 148.0,
  growthPct: 0,
  volumePct: 0,
  steelPct: 0,
  fxRate: planConstants.baseFxRate,
};

export function runPlanScenario(i: PlanScenarioInputs): PlanScenarioResult {
  const fxEffectPct =
    (planConstants.usdSharePct / 100) * (i.fxRate / planConstants.baseFxRate - 1) * 100;
  const revenue =
    i.revenue * (1 + i.growthPct / 100) * (1 + i.volumePct / 100) * (1 + fxEffectPct / 100);
  const grossMargin =
    planConstants.grossMargin - (planConstants.steelSharePct * i.steelPct) / 100;
  const ebitdaMargin = grossMargin - planConstants.opexRatio;
  return { revenue, grossMargin, ebitda: (revenue * ebitdaMargin) / 100, ebitdaMargin };
}

export const seedPlanScenarios: SeedPlanScenario[] = [
  {
    id: "SCN-A",
    name: "Scenario A, FY2027 budget base case",
    inputs: { ...basePlanScenario },
    status: "Approved",
    owner: "Jennifer Wu",
    created: "Nov 10, 2026",
    note: "The FY2027 budget as submitted to internal review in FR-2026-011: revenue $148.0M, gross margin 11.8%, EBITDA margin 5.8%.",
  },
  {
    id: "SCN-B",
    name: "Scenario B, downside, labour, project timing and FX",
    inputs: { ...basePlanScenario, steelPct: 6, fxRate: 1.43, volumePct: -3 },
    status: "Under Review",
    owner: "Jennifer Wu",
    created: "Nov 14, 2026",
    note: "Labour escalation up 6%, the Lakeshore hospital phase 2 start slips one quarter, and USD/CAD at 1.43. Attached to forecast review FR-2026-014 and used as the downside in Treasury.",
  },
  {
    id: "SCN-C",
    name: "Scenario C, phase 2 early start upside",
    inputs: { ...basePlanScenario, volumePct: 3 },
    status: "Draft",
    owner: "Jennifer Wu",
    created: "Nov 15, 2026",
    note: "The hospital phase 2 starts a quarter early and a prospective municipal award lands in Q2. Revenue upside only; the crews and equipment to serve it are not yet in the plan.",
  },
];

// ---------- Forecast reviews ----------
export const forecastReviews: ForecastReview[] = [
  {
    id: "FR-2026-014",
    title: "FY2026 forecast update",
    scope: "Group, all entities",
    current: "FY2026 revenue forecast $136.8M (October forecast)",
    proposedChangePct: 2.0,
    changeSummary: "FY2026 revenue forecast raised to $139.6M",
    impactSummary:
      "Remaining 2026 revenue (November and December) rises to $21.0M on progress at Lakeshore General Hospital and Riverbend ahead of the October forecast. Gross margin is held at 11.8% in the base case, after the JOB-114 margin reversal in JE-2026-0719; the attached downside scenario shows the labour and project timing sensitivity in the same pack.",
    stage: 5,
    status: "Pending Approval",
    owner: "Jennifer Wu",
    comments: [
      {
        who: "Jennifer Wu, Director, FP&A",
        when: "Nov 14",
        text: "FY2026 revenue raised to $139.6M. October actuals are in, hospital and water treatment progress ran ahead of the October forecast, and the November draws support the higher run rate.",
      },
      {
        who: "Daniel Reyes, VP Finance",
        when: "Nov 15",
        text: "Comfortable with the revenue line. The 2.0% raise is above Jennifer's 1.5% authority, so the approval is mine to record. Please attach the downside scenario before approval so the labour exposure is visible in the same pack.",
      },
      {
        who: "Alfie",
        when: "Nov 15",
        text: "Downside scenario attached: labour escalation up 6% removes about 1.3 points of gross margin, and a one quarter slip in the hospital phase 2 start is the larger revenue risk. No change to the revenue proposal.",
      },
    ],
  },
  {
    id: "FR-2026-011",
    title: "FY2027 annual budget",
    scope: "Group, all entities",
    current: "FY2026 forecast revenue $139.6M",
    proposedChangePct: 6.0,
    changeSummary: "FY2027 budget revenue $148.0M, up 6.0% on the FY2026 forecast",
    impactSummary:
      "Gross margin budgeted at 11.8% and EBITDA at $8.6M (5.8%). The margin is held at the current year rate even though the $212.0M backlog carries a 12.1% weighted margin, because the hospital phase 2 margin is not yet contracted. Builders carries the volume plan; Constructors carries the USD exposure.",
    stage: 4,
    status: "In Review",
    owner: "Jennifer Wu",
    comments: [
      {
        who: "Paul Girard, Controller",
        when: "Nov 13",
        text: "Entity trial balances agree to the budget build. The build uses October actuals before the JE-2026-0719 reversal; the $74,000 adjustment is carried as a known item in the pack.",
      },
    ],
  },
  {
    id: "FR-2026-009",
    title: "Q3 2026 forecast",
    scope: "Group, all entities",
    current: "Q3 revenue forecast $36.5M",
    proposedChangePct: 1.1,
    changeSummary: "Q3 revenue forecast raised to $36.9M at approval",
    impactSummary:
      "Published in August. Actual Q3 revenue came in at $37.1M, within the 2% tolerance the forecast is managed to, while margin ran light on labour rates.",
    stage: 7,
    status: "Published",
    owner: "Jennifer Wu",
    comments: [],
  },
  {
    id: "FR-2026-004",
    title: "Q2 2026 forecast",
    scope: "Group, all entities",
    current: "Q2 revenue forecast $37.9M",
    proposedChangePct: -0.8,
    changeSummary: "Q2 revenue forecast trimmed to $37.6M at approval",
    impactSummary: "Published in May. Retained as the comparison point for forecast accuracy reporting.",
    stage: 7,
    status: "Published",
    owner: "Jennifer Wu",
    comments: [],
  },
];

export const boardRecord = {
  review: "FR-2026-011",
  package: "FY2027 budget book",
  meeting: "Board meeting, Dec 8, 2026",
  submitted: "Draft in preparation",
  status: "Internal review and CFO sign-off come first",
  note: "The board sees the approved budget only. The downside scenario is included as an appendix, with the labour escalation, hospital phase 2 timing and FX assumptions stated, so the board pack and the internal review tell the same story.",
};

export const forecastAccuracy = {
  review: "FR-2026-009",
  published: "Published Aug 18, 2026, after CFO sign-off",
  rows: [
    { metric: "Q3 revenue", projected: "$36.9M", actual: "$37.1M", note: "Within the 2% tolerance." },
    { metric: "Q3 gross margin", projected: "11.9%", actual: "11.7%", note: "Labour rates ran ahead of the plan." },
    { metric: "Q3 EBITDA margin", projected: "5.9%", actual: "5.7%", note: "JOB-114 costs landed before the change order revenue was constrained." },
    { metric: "Q3 closing cash", projected: "$13.5M", actual: "$14.2M at Oct 31", note: "Progress draws were certified faster than forecast." },
  ],
};

// ---------- Planning exceptions ----------
export const planningExceptions: PlanningException[] = [
  {
    id: "EXC-01",
    segment: "Builders",
    metric: "JOB-114 margin on an unapproved change order",
    observed: "$74,000 of margin recognized on CO-114-07 in October WIP revenue",
    threshold: "Revenue on unapproved change orders constrained to costs incurred",
    period: "Oct 2026",
    severity: "High",
    detail:
      "Change order CO-114-07 on the Northgate Logistics Centre (additional racking foundations and a mezzanine) is priced at $512,000. The work was performed in October, costs of $438,000 were incurred, and the full $512,000 was recognized in October WIP revenue. The owner, Northgate Industrial Developments, has not approved the change order: their lender's approval is pending and part of the scope is disputed. Under company policy the revenue is constrained to costs incurred until approval is probable.",
    investigation:
      "JE-2026-0719 is prepared to reverse the $74,000 margin and is awaiting Controller review and CFO approval. A draft letter to the owner is attached to the entry, and the November progress draw excludes the change order.",
    owner: "Alicia Ford",
    status: "Escalated to Accounting, JE-2026-0719",
  },
  {
    id: "EXC-02",
    segment: "Group",
    metric: "WIP billing position",
    observed: "Billings of $115.9M against earned revenue of $112.3M, a net over-billed position of $3.6M",
    threshold: "Net over-billing within $2.0M on the active book",
    period: "Oct 2026",
    severity: "Medium",
    detail:
      "JOB-101 Lakeshore General Hospital is over-billed by $1,240,000, with billings ahead of earned revenue on the schedule of values. JOB-087 Elm Park Secondary School runs the other way, under-billed by $386,000, because the November draw was submitted late, on November 14. The over-billed jobs have collected cash ahead of work performed; the position unwinds as the work is earned.",
    investigation:
      "Track JOB-101 draws against percent complete monthly so the over-billing unwinds on schedule, and confirm the JOB-087 November draw is certified before the December billing cycle.",
    owner: "Alicia Ford",
    status: "Open",
  },
  {
    id: "EXC-03",
    segment: "Group",
    metric: "Job cost data confidence",
    observed: "Procore daily log sync is stale",
    threshold: "Job cost actuals no more than 1 day old",
    period: "Nov 2026",
    severity: "Medium",
    detail:
      "The Procore daily log sync needs attention, so site progress and job cost figures in the forecast lag the sites. Revenue recognition uses certified draws and is unaffected; the exposure is in cost to complete estimates on the active jobs.",
    investigation:
      "Restore the Procore sync in Data Sources, then refresh cost to complete on the five largest jobs before FR-2026-014 is published.",
    owner: "Jennifer Wu",
    status: "Open",
  },
  {
    id: "EXC-04",
    segment: "Group",
    metric: "Labour escalation exposure",
    observed: "Labour is 22% of revenue in job costs",
    threshold: "Single input above 15% of revenue is scenario tested",
    period: "FY2027",
    severity: "High",
    detail:
      "A 6% labour escalation removes about 1.3 points of gross margin in the scenario engine, on margins that are already thin at 11.8%. The FY2027 budget holds margin at 11.8%, so the exposure sits entirely in the downside case, alongside the hospital phase 2 start timing.",
    investigation:
      "Already scenario tested as Scenario B and attached to FR-2026-014. Rate negotiations and crew mix sit with operations, not FP&A.",
    owner: "Jennifer Wu",
    status: "Escalated to Forecast Review FR-2026-014",
  },
];

// ---------- Data sources and audit ----------
export const planningDataSources = [
  { name: "Sage 300 CRE", type: "Primary ERP", updated: "12 min ago", status: "Connected", coverage: "All entities, 2021 to present", validation: "Validated" },
  { name: "Procore", type: "Project records", updated: "2 days ago", status: "Needs attention", coverage: "Job costs, daily logs, change orders", validation: "Sync stale" },
  { name: "RBC Royal Bank feed", type: "Bank feed", updated: "26 min ago", status: "Connected", coverage: "Operating and revolver accounts", validation: "Validated" },
  { name: "Bank of America feed", type: "Bank feed", updated: "31 min ago", status: "Connected", coverage: "Constructors operating, USD", validation: "Validated" },
  { name: "ADP", type: "Payroll", updated: "1 hour ago", status: "Connected", coverage: "Group payroll and labour costing", validation: "Validated" },
  { name: "QuickBooks, Ridgeline Atlantic", type: "Legacy GL", updated: "9 days ago", status: "Authentication expired", coverage: "Atlantic entity", validation: "Incomplete" },
  { name: "Spreadsheet uploads", type: "Manual", updated: "Nov 15, 2026", status: "Connected", coverage: "Atlantic job cost summaries", validation: "Checked on upload" },
];

export const planningAudit: PlanningEvent[] = [
  { time: "Nov 15, 2026 09:12", actor: "Jennifer Wu", type: "User", action: "Forecast review opened", detail: "FY2026 forecast update (FR-2026-014)" },
  { time: "Nov 15, 2026 09:12", actor: "Alfie", type: "Alfie", action: "Data retrieved", detail: "Sage 300 CRE, Procore, RBC and Bank of America feeds, Jan to Oct 2026" },
  { time: "Nov 15, 2026 09:13", actor: "Variance Analysis Agent", type: "Agent", action: "Variance computed", detail: "YTD revenue +5.5% vs budget; margin bridge led by labour rates and the JOB-114 change order item" },
  { time: "Nov 15, 2026 09:14", actor: "Alfie", type: "Alfie", action: "Data limitation flagged", detail: "Procore daily log sync stale; Atlantic figures rely on spreadsheet uploads" },
  { time: "Nov 15, 2026 09:20", actor: "Jennifer Wu", type: "User", action: "Scenario attached", detail: "Scenario B, downside labour, project timing and FX, attached to FR-2026-014" },
];

// ---------- Planning reports ----------
export const planningReportLibrary: PlanningReportItem[] = [
  {
    id: "PL-101",
    name: "YTD Budget vs Actual Pack, Jan to Oct 2026",
    category: "Budget & Forecast",
    period: "YTD Oct 2026",
    owner: "Jennifer Wu",
    status: "Published",
    updated: "Nov 12, 2026",
    parameters: "All entities, org metric definitions, compared with the FY2026 budget",
    summary:
      "Revenue of $118.6M is 5.5% ahead of the $112.4M budget, gross margin is 11.8% against a 12.6% budget and EBITDA is $6.9M at a 5.8% margin. The margin bridge attributes most of the gap to labour rates, with the JOB-114 unapproved change order item called out separately.",
    sections: [
      { heading: "Variance summary", body: "Builders is $4.2M ahead of budget on revenue, Atlantic $1.1M and Constructors $0.9M. Gross margin is 0.8 points behind budget; labour escalation through the year accounts for the majority, and $74,000 of the reported margin is the JOB-114 change order item that JE-2026-0719 reverses." },
      { heading: "Watch items", body: "AR over 60 days is $912K, all of it Harbourview Developments with draws paused, and the net over-billed WIP position is $3.6M. Both are flagged in the pack rather than adjusted away." },
    ],
  },
  {
    id: "PL-102",
    name: "October 2026 Variance Report",
    category: "Variance",
    period: "Oct 2026",
    owner: "Jennifer Wu",
    status: "Approved",
    updated: "Nov 13, 2026",
    parameters: "Group and entity, actual vs budget vs prior year",
    summary:
      "October revenue of $11.8M was within 1% of the $11.9M budget. Gross margin of 11.3% was the weakest month since spring, and it includes $74,000 of margin on an unapproved change order that policy requires reversing.",
    sections: [
      { heading: "What moved", body: "JOB-114 recognized the full $512,000 of CO-114-07 in WIP revenue against $438,000 of costs. Excluding that item, October margin reflects labour rates running ahead of the rates the active jobs were bid at." },
      { heading: "Action", body: "No forecast change was made on October alone. JE-2026-0719 reverses the $74,000, and the FY2026 forecast review, FR-2026-014, carries the corrected margin." },
    ],
  },
  {
    id: "PL-103",
    name: "FY2026 Forecast Summary",
    category: "Budget & Forecast",
    period: "FY2026",
    owner: "Jennifer Wu",
    status: "Under Review",
    updated: "Nov 15, 2026",
    parameters: "Forecast review FR-2026-014, base case with downside scenario attached",
    summary:
      "FY2026 revenue is forecast at $139.6M, with $21.0M still to earn in November and December. The forecast is at the approval stage in FR-2026-014 and is not final until it is approved and published.",
    sections: [
      { heading: "Basis", body: "October actuals, certified progress at Lakeshore General Hospital and Riverbend, and the November draw schedule. Progress ahead of the October forecast drives the increase from $136.8M." },
      { heading: "Sensitivity", body: "The downside scenario (labour up 6%, hospital phase 2 start slips one quarter, USD/CAD 1.43) reduces FY2027 gross margin by about 1.3 points. Remaining 2026 revenue is less sensitive because most of it is already under contract and in progress." },
    ],
  },
  {
    id: "PL-104",
    name: "FY2027 Budget Book",
    category: "Board Reporting",
    period: "FY2027",
    owner: "Jennifer Wu",
    status: "Draft",
    updated: "Nov 15, 2026",
    parameters: "Forecast review FR-2026-011, board format, downside scenario as appendix",
    summary:
      "The FY2027 budget is revenue of $148.0M, gross margin of 11.8% and EBITDA of $8.6M. It is in internal review and goes to the board on Dec 8, 2026 once approved.",
    sections: [
      { heading: "Assumptions", body: "Backlog conversion on the $212.0M book at its 12.1% weighted margin, tempered to an 11.8% group margin until the hospital phase 2 margin is contracted, USD/CAD at 1.36, and the operating expense ratio held at 6.0% of revenue." },
      { heading: "Risks", body: "Labour is 22% of revenue in job costs, so the margin plan is exposed to a single input, and the hospital phase 2 start date drives $4.4M of quarterly revenue timing. The downside scenario in the appendix quantifies both." },
    ],
  },
  {
    id: "PL-105",
    name: "Downside Scenario Assessment, Labour and Project Timing",
    category: "Scenarios",
    period: "FY2027",
    owner: "Jennifer Wu",
    status: "Approved",
    updated: "Nov 14, 2026",
    parameters: "Scenario B, labour +6%, hospital phase 2 start slips one quarter, USD/CAD 1.43, scenario engine assumptions as stated",
    summary:
      "Under the downside scenario, FY2027 revenue falls to $144.6M on the phase 2 timing slip, partly offset by USD translation, while gross margin falls to 10.5% and EBITDA falls to about $6.5M. On thin margins, the labour line is where the downside lands first.",
    sections: [
      { heading: "Method", body: "Simple arithmetic on stated assumptions: labour at 22% of revenue, USD denominated revenue at 14.6% of the group, the phase 2 slip as one quarter of its FY2027 contribution, operating expenses held at 6.0% of revenue. It is a sensitivity, not a forecast." },
      { heading: "Use", body: "Attached to FR-2026-014, used as the downside case in Treasury, and included as an appendix to the FY2027 budget book." },
    ],
  },
  {
    id: "PL-106",
    name: "Q3 2026 Forecast Accuracy Review",
    category: "Forecast Reviews",
    period: "Q3 2026",
    owner: "Jennifer Wu",
    status: "Published",
    updated: "Oct 20, 2026",
    parameters: "Forecast review FR-2026-009, projected vs actual",
    summary:
      "Q3 revenue was forecast at $36.9M and came in at $37.1M, inside the 2% tolerance. Gross margin was 0.2 points light as labour rates ran ahead of the plan through the quarter.",
    sections: [
      { heading: "Detail", body: "Revenue variance of +0.5%, gross margin 11.7% against 11.9% forecast, EBITDA margin 5.7% against 5.9%. Closing cash was $14.2M at Oct 31 against a $13.5M forecast." },
      { heading: "Lesson", body: "Labour rates were the recurring miss: escalation has run ahead of bid rates since the spring, and the FY2026 forecast now carries an explicit escalation allowance instead of treating it as a surprise." },
    ],
  },
];

export const scheduledPlanningReports = [
  { name: "Monthly Budget vs Actual Pack", schedule: "Monthly, 3rd business day after close", lastRun: "Nov 12, delivered to Finance leadership", status: "Active" },
  { name: "Weekly Revenue Flash", schedule: "Weekly, Monday 7:00 AM", lastRun: "Monday, delivered to Jennifer Wu and Daniel Reyes", status: "Active" },
  { name: "Quarterly Forecast Pack", schedule: "Quarterly, with the forecast review", lastRun: "Oct 20, delivered with FR-2026-009 accuracy review", status: "Active" },
  { name: "Board Finance Pack", schedule: "Monthly, ahead of the board meeting", lastRun: "Nov 13, October pack delivered", status: "Active" },
];

// ---------- Planning overview (index page) ----------
export const planningPrompts = [
  "Explain our revenue variance against budget year to date.",
  "What is driving our gross margin against budget?",
  "How low does cash get in the 13 week forecast?",
  "Walk me through the forecast review FR-2026-014.",
  "What happens to FY2027 EBITDA if labour costs rise 6%?",
  "Compare forecast accuracy for Q3 against the published forecast.",
  "Summarize the FY2027 budget and its main assumptions.",
  "Which jobs are over-billed or under-billed on the WIP schedule?",
];

export const planningOverview: PlanningOverview = {
  budgetGrossMargin: 12.6,
  groupVarianceNote: "Group variance is +$6.2M.",
  entityNote:
    "All three entities are ahead of budget on revenue. Builders has the largest beat, and margin is the watch item: labour rates and the JOB-114 change order reversal drive the forecast review.",
};

// ---------- Forecast review page ----------
export const planningApprovalImpact: PlanningApprovalImpact = {
  reviewId: "FR-2026-014",
  rows: [
    ["FY2026 forecast revenue", "$136.8M", "$139.6M"],
    ["Remaining 2026 revenue, Nov to Dec", "$18.2M", "$21.0M"],
    ["Gross margin, base case", "11.8%", "11.8% (downside 10.5%)"],
  ],
};

export const planningReviewDefaults = {
  groupScope: "Group, all entities",
  owner: "Jennifer Wu",
};

// ---------- Generated planning reports ----------
export const planningGeneratedReport = {
  owner: "Jennifer Wu",
  groupSummary:
    "Group revenue is $118.6M year to date against a $112.4M budget, gross margin is 11.8% and EBITDA is $6.9M.",
  sourcesNote:
    "Sage 300 CRE (primary ERP), Procore project records, RBC and Bank of America bank feeds. Job cost detail lags while the Procore daily log sync is stale, and Atlantic figures rely on spreadsheet uploads until the January 19, 2027 cutover to Sage 300 CRE.",
};

// ---------- Scenario modeling copy ----------
/** The downside preset inputs, applied on top of the builder's current values. */
export const planDownsideOverrides: Partial<PlanScenarioInputs> = { steelPct: 6, fxRate: 1.43, volumePct: -3 };
/** The volume upside preset inputs, applied on top of the builder's current values. */
export const planUpsideOverrides: Partial<PlanScenarioInputs> = { steelPct: 0, fxRate: 1.36, volumePct: 3 };

export const scenarioCopy: ScenarioCopy = {
  costInputLabel: "Labour cost escalation",
  costInputName: "labour",
  costInputTitle: "Labour",
  volumeHint:
    "Work put in place across the group. Scenario C tests +3% from the hospital phase 2 starting a quarter early.",
  costHint:
    "Labour is 22% of revenue in job costs, so each 1% of escalation is about 0.22 points of gross margin.",
  downsideLabel: "Downside, labour, project timing and FX",
  alfieNote:
    "Scenario B (labour +6%, hospital phase 2 start slips one quarter, USD/CAD 1.43) is the downside attached to forecast review FR-2026-014 and the downside case in Treasury. Alfie recommends keeping Scenario C (phase 2 early start) out of the approval pack until the phase 2 contract is signed: it models the revenue without the crews and equipment needed to serve it. Neither scenario changes anything in the budget or forecast on its own.",
  sensitivityNote:
    "One variable at a time, everything else held at the builder values. Each 5 points on labour is about 1.1 points of gross margin, which is the sensitivity finding Alfie carries into the forecast review and the budget book appendix.",
  comparisonNote:
    "All scenarios share the FY2027 budget baseline and the stated assumptions. Under those assumptions the strongest EBITDA comes from the phase 2 early start, and the weakest from the labour and timing downside, where revenue and margin fall together. That trade-off is the decision, and it belongs to the Forecast Review, not to this page.",
  driverRevenuePhrase: "on project timing and translation",
  driverMarginPhrase: "on labour costs",
};

// ---------- Planning Analysis conversation ----------
export const planningAnalysisContext: PlanningAnalysisContext = {
  title: "FY2026 Forecast and Variance Analysis",
  subtitle:
    "Performance against budget, the WIP position, and the assumptions the FY2027 budget rests on.",
  firstQuestion:
    "Explain our performance against budget year to date and what needs attention before the FY2026 forecast is approved.",
  details: [
    ["Analysis", "FY2026 Forecast and Variance"],
    ["ID", "FA-2026-019"],
    ["Scope", "Group, all entities"],
    ["Reporting period", "Jan to Oct 2026"],
    ["Created by", "Jennifer Wu"],
    ["Created", "Nov 15, 2026"],
    ["Last updated", "Just now"],
    ["Status", "In progress"],
  ],
  groupInfo: [
    ["YTD revenue", "$118.6M"],
    ["YTD budget", "$112.4M"],
    ["Gross margin", "11.8%"],
    ["EBITDA", "$6.9M (5.8%)"],
    ["FY2026 forecast revenue", "$139.6M"],
    ["FY2027 budget revenue", "$148.0M"],
  ],
  keyFindings: [
    "Revenue +5.5% vs budget YTD; gross margin 11.8% vs a 12.6% budget.",
    "JOB-114 carries $74,000 of margin on an unapproved change order; JE-2026-0719 reverses it.",
    "Backlog is $212.0M at a 12.1% weighted margin.",
    "Procore daily log sync is stale, so job cost detail lags the sites.",
  ],
};

export const planningAnalysisFollowUps = [
  "Why is gross margin behind budget?",
  "What happens if labour costs rise 6%?",
  "How low does cash get in the forecast?",
  "Walk me through FR-2026-014.",
  "Compare Q3 forecast accuracy.",
  "Summarize the FY2027 budget.",
];

/** Follow-up patterns that advance the analysis workflow stage in the page. */
export const planningAnalysisPatterns = {
  scenario: /scenario|labour|escalation|%|downside/i,
  review: /fr-2026|review/i,
};

const pctFmt = (n: number) => `${n.toFixed(1)}%`;
const moneyFmt = (n: number) => `$${n.toFixed(1)}M`;

export function planningAnalysisReply(
  q: string,
  files: readonly { name: string }[],
  turn: number,
): AnalysisReply {
  const p = q.toLowerCase();
  if (files.length)
    return {
      intro: `I read ${files.length === 1 ? "the attached file" : `the ${files.length} attached files`} in the context of the FY2026 forecast analysis.`,
      sections: [
        {
          title: "What I extracted",
          items: files.map((f) =>
            /budget/i.test(f.name)
              ? `${f.name}: budget figures by entity and month; totals agree to the $112.4M YTD budget in Sage 300 CRE.`
              : /forecast/i.test(f.name)
                ? `${f.name}: forecast assumptions detected; the labour, project timing and FX assumptions match Scenario B.`
                : /xlsx|csv/i.test(f.name)
                  ? `${f.name}: structured data detected; columns mapped to entity, period, revenue and cost.`
                  : `${f.name}: narrative content summarized; no conflicting assumptions found.`,
          ),
        },
        {
          title: "How it affects this analysis",
          items: [
            "Used as conversation context only, not added to the planning data in Sage 300 CRE.",
            "Figures from uploaded files are treated as unverified until reconciled with source systems.",
          ],
        },
      ],
      confidence: "Moderate, uploaded data not yet reconciled",
      sources: files.map((f) => f.name),
      actions: ["Add to repository", "Ask Follow-up"],
    };
  if (p.includes("labour") || p.includes("escalation") || p.includes("downside") || p.includes("6%")) {
    const b = runPlanScenario(basePlanScenario);
    const d = runPlanScenario({ ...basePlanScenario, steelPct: 6, fxRate: 1.43, volumePct: -3 });
    return {
      intro:
        "The downside scenario from Planning, applied to the FY2027 budget: labour escalation up 6%, the Lakeshore hospital phase 2 start slips one quarter, and USD/CAD at 1.43, on the stated scenario assumptions.",
      table: [
        ["Metric", "FY2027 budget", "Downside"],
        ["Revenue", moneyFmt(b.revenue), moneyFmt(d.revenue)],
        ["Gross margin", pctFmt(b.grossMargin), pctFmt(d.grossMargin)],
        ["EBITDA", moneyFmt(b.ebitda), moneyFmt(d.ebitda)],
        ["EBITDA margin", pctFmt(b.ebitdaMargin), pctFmt(d.ebitdaMargin)],
      ],
      sections: [
        {
          title: "Interpretation",
          items: [
            "Revenue falls on the phase 2 timing slip, partly offset by USD translation on the Constructors book. Margin is where the downside lands first: labour at 22% of revenue turns a 6% escalation into about 1.3 points of gross margin, on a margin that is only 11.8% to begin with.",
            "This is the scenario attached to FR-2026-014 and used as the downside case in Treasury, where the week 7 cash low falls further.",
          ],
        },
      ],
      confidence: "Illustrative, simple arithmetic on stated assumptions, not a forecast",
      limitations: ["Labour share and USD share are planning assumptions, reviewed in Forecast Reviews.", "No rate recovery through change orders or claims is modeled."],
      agents: ["Scenario Agent"],
      sources: ["Scenario B", "Sage 300 CRE"],
      actions: ["Open in Scenario Modeling", "Ask Follow-up"],
    };
  }
  if (p.includes("margin"))
    return {
      intro:
        "Gross margin is 11.8% year to date against a 12.6% budget. Construction margins are thin to begin with, so small items move the rate. Three things explain the gap:",
      table: [
        ["Item", "Effect"],
        ["Labour rates", "Escalation has run ahead of the rates the active jobs were bid at, all year"],
        ["JOB-114 change order", "$74,000 of margin recognized on CO-114-07, which is not yet approved by the owner"],
        ["WIP billing position", "JOB-101 over-billed by $1,240,000; JOB-087 under-billed by $386,000"],
      ],
      sections: [
        {
          title: "The JOB-114 item",
          items: [
            "Change order CO-114-07 on the Northgate Logistics Centre is priced at $512,000. The work was performed in October and $438,000 of costs were incurred, but the full $512,000 was recognized in October WIP revenue even though Northgate Industrial Developments has not approved the change order.",
            "Company policy constrains revenue on an unapproved change order to costs incurred until approval is probable. JE-2026-0719 reverses the $74,000 margin and is awaiting Controller review and CFO approval.",
          ],
        },
        {
          title: "The billing position",
          items: [
            "JOB-101 Lakeshore General Hospital is over-billed by $1,240,000: billings are ahead of earned revenue on the schedule of values, so cash is collected ahead of work performed. It is not margin, but it flatters cash and unwinds as the work is earned.",
            "JOB-087 Elm Park Secondary School is under-billed by $386,000: earned revenue is ahead of billings because the November draw was submitted late, on November 14.",
            "Across the book, billings of $115.9M stand against earned revenue of $112.3M, a net over-billed position of $3.6M.",
          ],
        },
      ],
      confidence: "High",
      agents: ["Variance Analysis Agent", "WIP Review Agent"],
      sources: ["Sage 300 CRE", "Procore", "WIP schedule"],
      actions: ["Open Forecast Review", "Ask Follow-up"],
    };
  if (p.includes("cash"))
    return {
      intro:
        "Cash is $14.2M today across 6 bank accounts. In the 13 week forecast it falls to a low point of $9.8M in week 7 before the December draws land:",
      table: [
        ["Measure", "Amount"],
        ["Cash position today", "$14.2M"],
        ["13 week forecast low", "$9.8M in week 7"],
        ["Retainage receivable", "$6.8M"],
        ["Revolver drawn", "$4.5M of $20.0M"],
      ],
      sections: [
        {
          title: "What drives the low point",
          items: [
            "Subcontractor and payroll cycles run ahead of the monthly progress draws, and the week 7 low lands before the December certifications are paid.",
            "Harbourview Developments owes $912,000, all of it over 60 days, with draws paused while its construction financing is lapsed. None of it is assumed collected in the forecast.",
            "JOB-101 is over-billed by $1,240,000, which supports cash now and unwinds as the hospital work is earned. The forecast treats that unwind as an outflow of work, not new billings.",
          ],
        },
        {
          title: "Headroom",
          items: [
            "The revolver has $15.5M undrawn, and debt service coverage is 1.28x against a 1.15x minimum, so the low point is a timing trough, not a covenant problem.",
            "Under the downside scenario the low point falls further; Treasury carries the detail.",
          ],
        },
      ],
      confidence: "High for the base case; the Harbourview balance is the main uncertainty",
      limitations: ["Harbourview draws are paused and the $912,000 is excluded from forecast collections.", "Job cost detail lags while the Procore daily log sync is stale."],
      agents: ["Financial Analysis Agent"],
      sources: ["Treasury 13 week forecast", "RBC Royal Bank feed", "Bank of America feed"],
      actions: ["Ask Follow-up"],
    };
  if (p.includes("october"))
    return {
      intro: "October 2026 revenue was within 1% of budget; margin carried the month's story:",
      table: [
        ["Measure", "October", "Year to date"],
        ["Revenue", "$11.8M", "$118.6M"],
        ["Gross margin", "11.3%", "11.8%"],
        ["EBITDA margin", "5.2%", "5.8%"],
      ],
      sections: [
        {
          title: "What happened",
          items: [
            "JOB-114 performed the CO-114-07 change order work in October and recognized the full $512,000 in WIP revenue against $438,000 of costs, adding $74,000 of margin that policy requires reversing until the owner approves.",
            "Labour rates on the active jobs continued to run ahead of bid rates, the same pattern as the rest of the year.",
          ],
        },
        {
          title: "What FP&A did with it",
          items: [
            "No forecast change was made on October alone. JE-2026-0719 reverses the margin item, and FR-2026-014 carries the corrected margin into the FY2026 forecast.",
          ],
        },
      ],
      confidence: "High",
      agents: ["Variance Analysis Agent"],
      sources: ["Sage 300 CRE", "Procore"],
      actions: ["Open Forecast Review", "Ask Follow-up"],
    };
  if (p.includes("fr-2026-014") || p.includes("forecast review"))
    return {
      intro:
        "FR-2026-014 is the FY2026 forecast update, prepared by Jennifer Wu, and it is at the Approval stage:",
      sections: [
        {
          title: "The proposal",
          items: [
            "FY2026 revenue forecast raised from $136.8M to $139.6M, a change of +2.0%, on progress at Lakeshore General Hospital and Riverbend ahead of the October forecast.",
            "Remaining 2026 revenue rises to $21.0M for November and December. Gross margin is held at 11.8%, after the JOB-114 margin reversal in JE-2026-0719.",
          ],
        },
        {
          title: "Evidence and approvals",
          items: [
            "October actuals are in and the November draw schedule supports the higher run rate.",
            "The downside scenario (labour up 6%, hospital phase 2 start slips one quarter, USD/CAD 1.43) is attached at Daniel Reyes' request, so the labour exposure is visible in the same pack.",
            "The +2.0% change exceeds the FP&A Director authority of 1.5%, so approval sits with the VP Finance or CFO. Publishing follows CFO sign-off.",
          ],
        },
      ],
      confidence: "High for the revenue line; margin depends on labour rates holding",
      limitations: ["Job cost detail lags while the Procore daily log sync is stale."],
      agents: ["Forecasting Agent", "Variance Analysis Agent"],
      sources: ["FR-2026-014", "Scenario B", "Sage 300 CRE"],
      actions: ["Open Forecast Review", "Ask Follow-up"],
    };
  if (p.includes("accuracy") || p.includes("q3"))
    return {
      intro: "Q3 2026 forecast accuracy, from the published review FR-2026-009:",
      table: [
        ["Metric", "Forecast", "Actual"],
        ["Q3 revenue", "$36.9M", "$37.1M"],
        ["Q3 gross margin", "11.9%", "11.7%"],
        ["Q3 EBITDA margin", "5.9%", "5.7%"],
        ["Closing cash, Oct 31", "$13.5M", "$14.2M"],
      ],
      sections: [
        {
          title: "Takeaway",
          items: [
            "Revenue landed inside the 2% tolerance; margin did not. Labour rates ran ahead of the plan all quarter.",
            "The FY2026 forecast now carries an explicit labour escalation allowance instead of treating escalation as a surprise.",
          ],
        },
      ],
      confidence: "High",
      agents: ["Financial Analysis Agent"],
      sources: ["FR-2026-009", "Sage 300 CRE"],
      actions: ["Ask Follow-up"],
    };
  if (p.includes("fy2027") || p.includes("budget") && p.includes("summar"))
    return {
      intro: "The FY2027 budget, currently in internal review as FR-2026-011:",
      sections: [
        {
          title: "Headlines",
          items: [
            "Revenue $148.0M, up 6.0% on the FY2026 forecast of $139.6M, built on the $212.0M backlog.",
            "Gross margin held at 11.8% and EBITDA of $8.6M at a 5.8% margin, even though the backlog carries a 12.1% weighted margin, because the hospital phase 2 margin is not yet contracted.",
          ],
        },
        {
          title: "Assumptions to challenge",
          items: [
            "Builders carries the volume plan; Constructors carries the USD exposure at 14.6% of revenue.",
            "USD/CAD is budgeted at 1.36. The downside at 1.43, with labour up 6% and the hospital phase 2 start slipping one quarter, takes EBITDA to about $6.5M.",
            "The budget goes to the board on Dec 8, 2026 after internal review and CFO sign-off, with the downside as an appendix.",
          ],
        },
      ],
      confidence: "Moderate, the budget is still in internal review",
      agents: ["Forecasting Agent"],
      sources: ["FR-2026-011", "FY2027 Budget Book"],
      actions: ["Open Forecast Review", "Ask Follow-up"],
    };
  if (p.includes("wip") || p.includes("over-billed") || p.includes("under-billed") || p.includes("job"))
    return {
      intro: "The WIP position at the October close, by job:",
      table: [
        ["Job", "Contract value", "Billing position"],
        ["JOB-101 Lakeshore General Hospital", "$48.0M", "Over-billed $1,240,000"],
        ["JOB-087 Elm Park Secondary School", "$18.2M", "Under-billed $386,000"],
        ["JOB-114 Northgate Logistics Centre", "$26.5M", "CO-114-07 margin of $74,000 to reverse"],
        ["All active jobs", "$186.4M", "Net over-billed $3.6M"],
      ],
      sections: [
        {
          title: "Reading the position",
          items: [
            "Costs incurred to date are $98.7M and earned revenue is $112.3M, against billings of $115.9M. Retainage receivable stands at $6.8M.",
            "JOB-101's over-billing unwinds as the hospital work is earned; JOB-087's under-billing corrects when the late November draw is certified.",
          ],
        },
      ],
      confidence: "High",
      agents: ["WIP Review Agent"],
      sources: ["WIP schedule", "Sage 300 CRE", "Procore"],
      actions: ["Ask Follow-up"],
    };
  if (p.includes("entity") || p.includes("builders") || p.includes("atlantic") || p.includes("constructors"))
    return {
      intro: "Performance by entity, Jan to Oct 2026:",
      table: [
        ["Entity", "Revenue", "Budget", "Gross margin"],
        ["Builders", "$78.4M", "$74.2M", "12.1%"],
        ["Atlantic", "$22.9M", "$21.8M", "10.9%"],
        ["Constructors", "$17.3M", "$16.4M", "11.6%"],
      ],
      sections: [
        {
          title: "Reading the table",
          items: [
            "All three entities are ahead of budget on revenue. Builders has the largest beat, $4.2M, on hospital and water treatment progress.",
            "Atlantic has the weakest margin and the weakest data: its figures rely on spreadsheet uploads until the Sage 300 CRE cutover on January 19, 2027.",
          ],
        },
      ],
      confidence: "High for Builders and Constructors; moderate for Atlantic until its data is current",
      agents: ["Variance Analysis Agent"],
      sources: ["Sage 300 CRE", "Spreadsheet uploads, Atlantic"],
      actions: ["Ask Follow-up"],
    };
  return {
    intro:
      "Here is the year to date position against budget, and what needs attention before the FY2026 forecast is approved.",
    sections: [
      {
        title: "1. Performance against budget",
        items: [
          "Revenue $118.6M against a $112.4M budget, +5.5%.",
          "Gross margin 11.8%, 0.8 points behind the 12.6% budget.",
          "EBITDA $6.9M at a 5.8% margin.",
        ],
      },
      {
        title: "2. What drove it",
        items: [
          "Progress at Lakeshore General Hospital and Riverbend ran ahead of plan, and the $212.0M backlog supports the FY2026 forecast raise in FR-2026-014.",
          "Labour rates ran ahead of the rates the active jobs were bid at, which is most of the margin gap on thin construction margins.",
          "JOB-114 recognized $74,000 of margin on an unapproved change order in October, which JE-2026-0719 reverses.",
        ],
      },
      {
        title: "3. What needs attention",
        items: [
          "FR-2026-014, the FY2026 forecast update, is at Approval and needs a VP Finance or CFO decision.",
          "JE-2026-0719 reverses the JOB-114 margin item; it needs Controller review and CFO approval.",
          "The Procore daily log sync is stale; refresh job cost detail before FR-2026-014 is published.",
        ],
      },
    ],
    confidence: "High at group level; job cost detail is limited by the stale Procore sync",
    limitations: [
      "Procore daily log sync is stale, so site progress and cost to complete lag the sites.",
      "Atlantic figures come from spreadsheet uploads while its QuickBooks connection is expired.",
    ],
    agents: ["Variance Analysis Agent", "Forecasting Agent"],
    sources: ["Sage 300 CRE", "Procore", "RBC Royal Bank feed", "Bank of America feed"],
    actions: ["Open in Scenario Modeling", "Ask Follow-up"],
  };
}
