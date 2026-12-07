// Illustrative sample data for the Planning & FP&A module, municipal
// configuration. Figures follow INDUSTRY_BRIEFS.md: operating budget
// $214.6M, capital budget $58.3M, revenue mix levy $142.8M, fees $38.4M,
// provincial transfers $21.6M, other $11.8M; year to date spending
// $171.9M against a $176.4M year-to-date budget; forecast to year-end
// $212.8M; Fire overtime 118% ($1.9M forecast against $1.6M budget);
// winter maintenance materials 109% ($5.0M forecast against $4.6M);
// draft 2027 budget $221.9M with a proposed 3.4% levy increase;
// forecast review FR-2026-019 at approval. Department rows match the
// Budget Execution module so the world ties together.
//
// The shared planning shapes are corporate in origin, so the field
// mapping for this world is stated here once: monthlyRevenue actual and
// budget are monthly operating spending against the monthly budget;
// grossMargin is the month's spending as a percent of the month's
// budget (budget execution), and ebitdaMargin is cumulative spending as
// a percent of the cumulative budget. Entity rows are departments:
// revenue is year-to-date spending, budget is the year-to-date budget,
// grossMargin is spending as a percent of the year-to-date budget, and
// ebitdaMargin is the forecast to year-end as a percent of the annual
// department budget. In the scenario engine, revenue is the draft 2027
// operating budget, grossMargin is the margin before transfers to
// reserves, and the result ebitda is the net surplus after reserve
// transfers. The copy in this file uses municipal language throughout.
//
// Hard rule from the brief: Alfie surfaces exception patterns with
// evidence and humans decide. Nothing here claims corruption or
// wrongdoing by any vendor, official or staff member.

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

/** Budget Manager approval authority: forecast or levy change, in percent. */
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

/** Publishing is only possible once a review is approved at sign-off. */
export function canPublish(role: PlanningRole, status: ReviewStatus) {
  return canPlanning(role, "publishForecast") && status === "Approved";
}

// ---------- Overview ----------
export const kpis = [
  { key: "spend", label: "YTD Operating Spending", value: "$171.9M", delta: "-2.6% vs $176.4M YTD budget", up: false, good: true, prompt: "Explain our spending against budget year to date." },
  { key: "exec", label: "Budget Execution", value: "97.4%", delta: "Of year-to-date budget spent", up: false, good: true, prompt: "Which budget lines are off plan and why?" },
  { key: "forecast", label: "Forecast to Year-End", value: "$212.8M", delta: "$1.8M under the $214.6M budget", up: false, good: true, prompt: "Walk me through the forecast to year-end." },
  { key: "draft", label: "Draft 2027 Operating Budget", value: "$221.9M", delta: "Proposed levy increase 3.4%", up: true, good: false, prompt: "Summarize the draft 2027 budget and the levy proposal." },
  { key: "reserves", label: "Reserves and Reserve Funds", value: "$46.2M", delta: "Debenture debt $88.5M", up: true, good: true, prompt: "How healthy are reserves and debt against the annual repayment limit?" },
] as const;

// Jan to Oct 2026 operating spending. Actuals sum to $171.9M and budgets
// to $176.4M. grossMargin is the month's spending as a percent of the
// month's budget; ebitdaMargin is cumulative spending as a percent of
// the cumulative budget. Winter months run hot, summer months run light.
export const monthlyRevenue: MonthRow[] = [
  { period: "Jan", actual: 18.9, budget: 18.6, grossMargin: 101.6, ebitdaMargin: 101.6 },
  { period: "Feb", actual: 17.8, budget: 17.9, grossMargin: 99.4, ebitdaMargin: 100.5 },
  { period: "Mar", actual: 18.4, budget: 18.1, grossMargin: 101.7, ebitdaMargin: 100.9 },
  { period: "Apr", actual: 16.9, budget: 17.4, grossMargin: 97.1, ebitdaMargin: 100.0 },
  { period: "May", actual: 16.8, budget: 17.3, grossMargin: 97.1, ebitdaMargin: 99.4 },
  { period: "Jun", actual: 17.2, budget: 17.6, grossMargin: 97.7, ebitdaMargin: 99.2 },
  { period: "Jul", actual: 16.5, budget: 17.2, grossMargin: 95.9, ebitdaMargin: 98.7 },
  { period: "Aug", actual: 16.4, budget: 17.1, grossMargin: 95.9, ebitdaMargin: 98.4 },
  { period: "Sep", actual: 16.1, budget: 17.0, grossMargin: 94.7, ebitdaMargin: 98.0 },
  { period: "Oct", actual: 16.9, budget: 18.2, grossMargin: 92.9, ebitdaMargin: 97.4 },
];

// Department rows match the Budget Execution module: year-to-date
// spending sums to $171.9M, year-to-date budgets to $176.4M, annual
// budgets to the $214.6M operating budget and forecasts to $212.8M.
export const entities: EntityRow[] = [
  { entity: "Public Works", detail: "General Fund, roads and winter maintenance", revenue: 47.6, budget: 48.9, grossMargin: 97.3, ebitdaMargin: 99.1 },
  { entity: "Fire Services", detail: "General Fund, overtime pressure", revenue: 29.4, budget: 28.7, grossMargin: 102.4, ebitdaMargin: 102.6 },
  { entity: "Parks, Recreation and Culture", detail: "General Fund, parks and arenas", revenue: 23.2, budget: 24.1, grossMargin: 96.3, ebitdaMargin: 98.3 },
  { entity: "Planning and Development", detail: "General Fund, permits and engineering", revenue: 11.1, budget: 11.9, grossMargin: 93.3, ebitdaMargin: 95.9 },
  { entity: "Corporate Services", detail: "General Fund, finance, HR and IT", revenue: 24.9, budget: 25.8, grossMargin: 96.5, ebitdaMargin: 97.5 },
  { entity: "Library Board", detail: "General Fund, board governed", revenue: 7.8, budget: 8.0, grossMargin: 97.5, ebitdaMargin: 99.0 },
  { entity: "Water and Wastewater", detail: "Rate supported fund", revenue: 27.9, budget: 29.0, grossMargin: 96.2, ebitdaMargin: 99.5 },
];

// ---------- Scenario modeling (illustrative arithmetic, not a forecast) ----------
// Stated assumptions, shown wherever scenario results appear: the draft
// 2027 operating budget of $221.9M is funded by the levy, fees and
// transfers; the margin before transfers to reserves is 4.2% and reserve
// transfers take 3.0%, leaving a 1.2% net surplus in the base case. The
// shared scenario inputs carry this world's drivers: the cost input
// (steelPct in the shared type) is winter maintenance severity, and the
// winter maintenance program is about 5% of the operating budget, with
// the materials line alone budgeted at $4.6M. Provincial transfers are
// 10.1% of operating revenue ($21.6M of $214.6M); the currency input is
// held at its base value because municipal revenue is Canadian dollar
// denominated, and transfer risk is modeled through the growth input.
export const planConstants = {
  grossMargin: 4.2,
  opexRatio: 3.0,
  steelSharePct: 5,
  usdSharePct: 10.1,
  baseFxRate: 1.36,
} as const;

export const basePlanScenario: PlanScenarioInputs = {
  revenue: 221.9,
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
    name: "Scenario A, draft 2027 budget base case",
    inputs: { ...basePlanScenario },
    status: "Approved",
    owner: "Tom Bergeron",
    created: "Nov 10, 2026",
    note: "The draft 2027 operating budget as tabled for council: $221.9M funded by a 3.4% levy increase, fees and transfers, with a 1.2% net surplus after reserve transfers.",
  },
  {
    id: "SCN-B",
    name: "Scenario B, downside, assessment, transfers and severe winter",
    inputs: { ...basePlanScenario, growthPct: -1.2, steelPct: 15 },
    status: "Under Review",
    owner: "Tom Bergeron",
    created: "Nov 14, 2026",
    note: "Lower assessment growth and a provincial transfer reduction take 1.2% off funded revenue, and a severe winter raises winter maintenance costs 15%. Attached to forecast review FR-2026-019 so council sees the sensitivity beside the levy proposal.",
  },
  {
    id: "SCN-C",
    name: "Scenario C, mild winter and stronger assessment upside",
    inputs: { ...basePlanScenario, growthPct: 0.8, steelPct: -5 },
    status: "Draft",
    owner: "Tom Bergeron",
    created: "Nov 15, 2026",
    note: "Assessment growth comes in ahead of the draft and the winter is mild. Any upside belongs to reserves or levy relief at council's direction, not to in-year spending.",
  },
];

// ---------- Forecast reviews ----------
export const forecastReviews: ForecastReview[] = [
  {
    id: "FR-2026-019",
    title: "Year-end forecast and draft 2027 budget submission",
    scope: "City-wide, all funds and departments",
    current: "2026 operating budget $214.6M, levy increase proposed at 3.4% for 2027",
    proposedChangePct: 3.4,
    changeSummary: "Forecast to year-end $212.8M; draft 2027 budget $221.9M with a 3.4% levy increase",
    impactSummary:
      "Spending is forecast to finish $1.8M under the $214.6M operating budget, even with Fire overtime forecast at $1.9M against a $1.6M budget and winter materials at 109% of budget. The draft 2027 budget of $221.9M rests on a 3.4% levy increase, assessment growth, and provincial transfers held flat. The downside scenario (lower assessment growth, a transfer reduction, a severe winter) is attached so the sensitivity is visible in the same pack council receives.",
    stage: 5,
    status: "Pending Approval",
    owner: "Tom Bergeron",
    comments: [
      {
        who: "Tom Bergeron, Budget Manager",
        when: "Nov 14",
        text: "Year-end forecast is $212.8M against the $214.6M budget. The favourable variance is mostly vacancy savings and deferred parks work, partly offset by Fire overtime and winter materials. The draft 2027 budget and the 3.4% levy proposal are in the same submission.",
      },
      {
        who: "Donna Leclerc, Director of Finance and Treasurer",
        when: "Nov 15",
        text: "The forecast is sound. The 3.4% levy proposal is above the Budget Manager authority of 1.5%, so the recommendation is mine and the CAO's to carry to council. Please attach the downside scenario before it goes forward, and keep the procurement pattern briefing as a separate item for the Manager of Procurement.",
      },
      {
        who: "Alfie",
        when: "Nov 15",
        text: "Downside scenario attached: lower assessment growth and a provincial transfer reduction take funded revenue down 1.2%, and a severe winter raises winter maintenance costs 15%. The net surplus after reserve transfers falls from about $2.7M to about $1.0M. No change to the levy proposal.",
      },
    ],
  },
  {
    id: "FR-2026-016",
    title: "Draft 2027 capital budget",
    scope: "Capital Projects fund",
    current: "2026 capital budget $58.3M",
    proposedChangePct: 4.1,
    changeSummary: "Draft 2027 capital budget $60.7M, roads and water renewal led",
    impactSummary:
      "Debenture financing stays within the provincial annual repayment limit in every year of the ten-year capital forecast. The resurfacing program is tendered as one contract in the draft, at the Manager of Procurement's direction.",
    stage: 4,
    status: "In Review",
    owner: "Tom Bergeron",
    comments: [
      {
        who: "Steven Park, Manager, Procurement",
        when: "Nov 13",
        text: "The 2027 resurfacing program is packaged as a single tender above the $100,000 threshold. The 2026 award pattern is under review separately and is not prejudged here.",
      },
    ],
  },
  {
    id: "FR-2026-012",
    title: "Q3 2026 forecast",
    scope: "City-wide, all funds and departments",
    current: "Q3 cumulative spending forecast $156.2M phased",
    proposedChangePct: 0.9,
    changeSummary: "Cumulative spending forecast raised at approval",
    impactSummary:
      "Published in September. Actual cumulative spending to September 30 was $155.0M, inside the tolerance the forecast is managed to, with Fire overtime already the named pressure.",
    stage: 7,
    status: "Published",
    owner: "Tom Bergeron",
    comments: [],
  },
  {
    id: "FR-2026-006",
    title: "Q2 2026 forecast",
    scope: "City-wide, all funds and departments",
    current: "Q2 cumulative spending forecast $89.4M phased",
    proposedChangePct: -0.6,
    changeSummary: "Cumulative spending forecast trimmed at approval",
    impactSummary: "Published in June. Retained as the comparison point for forecast accuracy reporting.",
    stage: 7,
    status: "Published",
    owner: "Tom Bergeron",
    comments: [],
  },
];

export const boardRecord = {
  review: "FR-2026-019",
  package: "Draft 2027 budget book",
  meeting: "Council budget deliberations, Dec 2026",
  submitted: "Draft tabled, deliberations ahead",
  status: "Treasurer and CAO recommendation comes first",
  note: "Council sees the draft budget with the downside scenario as an appendix, so the levy decision and its sensitivities are in the same pack. The procurement pattern briefing is a separate item and is not part of the budget book.",
};

export const forecastAccuracy = {
  review: "FR-2026-012",
  published: "Published Sep 22, 2026, after Treasurer sign-off",
  rows: [
    { metric: "Cumulative spending to Sep 30", projected: "$156.2M phased", actual: "$155.0M", note: "Within the 2% tolerance." },
    { metric: "Fire overtime, year to date", projected: "$1.3M", actual: "$1.4M", note: "Two vacancies covered by overtime all year." },
    { metric: "Winter materials", projected: "On budget", actual: "109% of budget", note: "Early cold snap in October." },
    { metric: "Cash and investments, Oct 31", projected: "$59.8M", actual: "$61.4M", note: "Tax instalment timing ahead of forecast." },
  ],
};

// ---------- Planning exceptions ----------
export const planningExceptions: PlanningException[] = [
  {
    id: "EXC-01",
    segment: "Public Works",
    metric: "Contract awards just under the tender threshold",
    observed: "Three resurfacing awards to Grand River Asphalt Inc. at $98,400, $97,900 and $99,200",
    threshold: "$100,000 competitive tender threshold in the procurement bylaw",
    period: "2026 resurfacing program",
    severity: "High",
    detail:
      "Three contracts for segments of the same 2026 resurfacing program were awarded to the same vendor within five weeks (September 8, September 29 and October 13), each just under the $100,000 threshold above which the procurement bylaw requires a competitive tender. Combined, the awards total $295,500. This is an exception pattern with evidence, not a finding: separate segments or timing can make separate awards legitimate, and Alfie does not determine intent.",
    investigation:
      "A briefing note with the three awards, dates, amounts and the bylaw threshold side by side is prepared for the Treasurer and the Manager of Procurement. The third progress billing, BILL-8104 at $99,200, is held pending procurement review. Holding payment is a pause, not a penalty; humans decide what the pattern means and what happens next.",
    owner: "Steven Park",
    status: "Escalated to Procurement review",
  },
  {
    id: "EXC-02",
    segment: "Corporate Services",
    metric: "Duplicate vendor payment",
    observed: "Invoice WS-2291 from Northfield Winter Services Inc. paid twice, $41,250 each time",
    threshold: "One payment per invoice",
    period: "Oct 2026",
    severity: "High",
    detail:
      "The same winter services invoice was paid by EFT on October 14 and again by cheque on October 21, during the billing system cutover. Alfie matched the two payments on vendor, invoice number and amount.",
    investigation:
      "JE-2026-3318 records the recovery receivable and a draft recovery letter to the vendor is prepared. It needs Deputy Treasurer review and Treasurer approval under the post-close adjustment policy.",
    owner: "Aisha Rahman",
    status: "Escalated to Accounting, JE-2026-3318",
  },
  {
    id: "EXC-03",
    segment: "Fire Services",
    metric: "Overtime against budget",
    observed: "Overtime forecast at $1.9M against a $1.6M annual budget, 118% with two months left",
    threshold: "Department lines within 105% of annual budget at forecast",
    period: "2026",
    severity: "Medium",
    detail:
      "Two firefighter vacancies have been covered by overtime all year. Fire Services is the only department forecast to finish over its annual budget, by $0.9M at 102.6%, and the overtime line is the driver. Recruitment is under way, but the savings land in 2027, not 2026.",
    investigation:
      "Carried in the year-end forecast and named in the quarterly council report. The draft 2027 budget funds the two positions for a full year so the pressure does not repeat by design.",
    owner: "Tom Bergeron",
    status: "Open",
  },
  {
    id: "EXC-04",
    segment: "Public Works",
    metric: "Winter maintenance materials",
    observed: "Materials forecast at $5.0M against a $4.6M annual budget, 109% before the heaviest months",
    threshold: "Seasonal lines within 105% of annual budget before winter",
    period: "Oct 2026",
    severity: "Medium",
    detail:
      "An early cold snap in October pulled salt and sand usage forward. Winter maintenance is about 5% of the operating budget, so a severe winter is the single largest cost sensitivity in the draft 2027 budget, and November and December are usually the heaviest months.",
    investigation:
      "Scenario tested as Scenario B and attached to FR-2026-019. Stock levels and the materials accrual in JE-2026-3326 are reviewed monthly through the winter, and the winter reserve is the stated backstop.",
    owner: "Tom Bergeron",
    status: "Escalated to Forecast Review FR-2026-019",
  },
];

// ---------- Data sources and audit ----------
export const planningDataSources = [
  { name: "City ERP", type: "Primary municipal ERP", updated: "14 min ago", status: "Connected", coverage: "All funds and departments, 2021 to present", validation: "Validated" },
  { name: "Legacy tax and utility billing", type: "Billing system", updated: "3 days ago", status: "Needs attention", coverage: "Tax roll, utility accounts, arrears", validation: "Sync stale" },
  { name: "Bank feeds", type: "Bank feed", updated: "22 min ago", status: "Connected", coverage: "Operating, reserve and investment accounts", validation: "Validated" },
  { name: "Payroll system", type: "Payroll", updated: "1 hour ago", status: "Connected", coverage: "City payroll, overtime by department", validation: "Validated" },
  { name: "Spreadsheet uploads", type: "Manual", updated: "Nov 14, 2026", status: "Connected", coverage: "Department forecast submissions", validation: "Checked on upload" },
];

export const planningAudit: PlanningEvent[] = [
  { time: "Nov 15, 2026 09:12", actor: "Tom Bergeron", type: "User", action: "Forecast review opened", detail: "Year-end forecast and draft 2027 budget submission (FR-2026-019)" },
  { time: "Nov 15, 2026 09:12", actor: "Alfie", type: "Alfie", action: "Data retrieved", detail: "City ERP, bank feeds and payroll, Jan to Oct 2026" },
  { time: "Nov 15, 2026 09:13", actor: "Variance Analysis Agent", type: "Agent", action: "Variance computed", detail: "Spending 97.4% of year-to-date budget; Fire overtime and winter materials named as off-plan lines" },
  { time: "Nov 15, 2026 09:14", actor: "Alfie", type: "Alfie", action: "Exception pattern flagged", detail: "Three resurfacing awards just under the $100,000 tender threshold; briefing note prepared for human review" },
  { time: "Nov 15, 2026 09:20", actor: "Tom Bergeron", type: "User", action: "Scenario attached", detail: "Scenario B, downside assessment, transfers and severe winter, attached to FR-2026-019" },
];

// ---------- Planning reports ----------
export const planningReportLibrary: PlanningReportItem[] = [
  {
    id: "PL-101",
    name: "Year-to-Date Budget Execution Pack, Jan to Oct 2026",
    category: "Budget & Forecast",
    period: "YTD Oct 2026",
    owner: "Tom Bergeron",
    status: "Published",
    updated: "Nov 12, 2026",
    parameters: "All funds and departments, compared with the 2026 operating budget",
    summary:
      "Spending of $171.9M is 97.4% of the $176.4M year-to-date budget, and the forecast to year-end is $212.8M against the $214.6M operating budget. The favourable total hides two unfavourable lines, Fire overtime at 118% and winter materials at 109%, and both are named in the pack rather than netted away.",
    sections: [
      { heading: "Variance summary", body: "Corporate Services is $0.9M under its year-to-date budget on vacancies held open during the billing migration, and Parks, Recreation and Culture is $0.9M under on facility energy and seasonal staffing. Fire Services is $0.7M over its year-to-date budget, driven by overtime covering two vacancies." },
      { heading: "Watch items", body: "Tax arrears over 90 days stand at $2.4M and utility arrears at $612K. The duplicate payment of $41,250 to Northfield Winter Services is recorded as a recovery receivable in JE-2026-3318. The resurfacing award pattern is briefed separately to the Treasurer and the Manager of Procurement." },
    ],
  },
  {
    id: "PL-102",
    name: "October 2026 Variance Report",
    category: "Variance",
    period: "Oct 2026",
    owner: "Tom Bergeron",
    status: "Approved",
    updated: "Nov 13, 2026",
    parameters: "City-wide and department, actual vs budget vs prior year",
    summary:
      "October spending of $16.9M was 92.9% of the monthly budget. The month carried the early cold snap that took winter materials to 109% of their annual budget, and the third resurfacing award on October 13 that completed the pattern Alfie flagged.",
    sections: [
      { heading: "What moved", body: "Winter materials drew down salt and sand stocks ahead of the season. Fire overtime continued at the pace set by the two vacancies. A duplicate payment of $41,250 went out by cheque on October 21 for an invoice already paid by EFT on October 14, during the billing system cutover." },
      { heading: "Action", body: "No forecast change was made on October alone. The duplicate is carried as a recovery receivable, and the award pattern briefing goes to the Treasurer and the Manager of Procurement as its own item." },
    ],
  },
  {
    id: "PL-103",
    name: "Forecast to Year-End Summary",
    category: "Budget & Forecast",
    period: "FY2026",
    owner: "Tom Bergeron",
    status: "Under Review",
    updated: "Nov 15, 2026",
    parameters: "Forecast review FR-2026-019, base case with downside scenario attached",
    summary:
      "Spending is forecast to finish at $212.8M, $1.8M under the $214.6M operating budget, with $40.9M still to spend in November and December. The forecast is at the approval stage in FR-2026-019 alongside the draft 2027 budget.",
    sections: [
      { heading: "Basis", body: "October actuals, department forecast submissions, and known pressures: Fire overtime to $1.9M, winter materials to $5.0M assuming an average December. The General Fund forecast is $175.4M against a $177.0M budget, and the $1.6M difference would flow to reserves at year-end if it holds." },
      { heading: "Sensitivity", body: "The downside scenario for 2027 (lower assessment growth, a provincial transfer reduction, a severe winter) reduces the net surplus after reserve transfers from about $2.7M to about $1.0M. The remaining 2026 forecast is less sensitive, mostly to December weather." },
    ],
  },
  {
    id: "PL-104",
    name: "Draft 2027 Budget Book",
    category: "Board Reporting",
    period: "FY2027",
    owner: "Tom Bergeron",
    status: "Draft",
    updated: "Nov 15, 2026",
    parameters: "Forecast review FR-2026-019, council format, downside scenario as appendix",
    summary:
      "The draft 2027 operating budget is $221.9M, up from $214.6M, funded by a proposed 3.4% tax levy increase, user fees and provincial transfers held flat. Council deliberates in December.",
    sections: [
      { heading: "Assumptions", body: "The levy of $142.8M grows 3.4% plus assessment growth; fees and charges of $38.4M and transfers of $21.6M, including the Ontario Municipal Partnership Fund, are held close to 2026 levels. The draft funds the two Fire Services vacancies behind this year's overtime overrun for a full year." },
      { heading: "Risks", body: "Assessment growth is the swing factor on revenue, provincial transfers are outside the City's control, and winter maintenance is about 5% of the operating budget with the materials line already at 109% before the heaviest months. The downside appendix quantifies all three together." },
    ],
  },
  {
    id: "PL-105",
    name: "Downside Scenario Assessment, Assessment, Transfers and Winter",
    category: "Scenarios",
    period: "FY2027",
    owner: "Tom Bergeron",
    status: "Approved",
    updated: "Nov 14, 2026",
    parameters: "Scenario B, funded revenue down 1.2%, winter maintenance costs up 15%, scenario engine assumptions as stated",
    summary:
      "Under the downside scenario, funded revenue falls to $219.2M and the net surplus after reserve transfers falls from about $2.7M to about $1.0M. The budget still balances, but the reserve contribution is where the downside lands, which is the honest message for council.",
    sections: [
      { heading: "Method", body: "Simple arithmetic on stated assumptions: winter maintenance at about 5% of the operating budget, provincial transfers at 10.1% of operating revenue, reserve transfers held at 3.0%. It is a sensitivity, not a forecast, and it assumes no service changes." },
      { heading: "Use", body: "Attached to FR-2026-019 and included as an appendix to the draft 2027 budget book, so the levy decision is made with the downside in view." },
    ],
  },
  {
    id: "PL-106",
    name: "Q3 2026 Forecast Accuracy Review",
    category: "Forecast Reviews",
    period: "Q3 2026",
    owner: "Tom Bergeron",
    status: "Published",
    updated: "Oct 20, 2026",
    parameters: "Forecast review FR-2026-012, projected vs actual",
    summary:
      "Cumulative spending to September 30 was forecast on a phased basis and came in inside the 2% tolerance. Fire overtime was already running ahead of the forecast, and October's cold snap took winter materials to 109% of budget.",
    sections: [
      { heading: "Detail", body: "Cumulative spending of $155.0M against a $156.2M phased forecast, Fire overtime $1.4M year to date against $1.3M projected, cash and investments $61.4M at October 31 against $59.8M projected." },
      { heading: "Lesson", body: "Vacancy-driven overtime is a structural cost, not a variance to explain away each quarter. The draft 2027 budget funds the two positions, and the forecast now carries the overtime line explicitly until the recruit class starts." },
    ],
  },
];

export const scheduledPlanningReports = [
  { name: "Monthly Budget Execution Pack", schedule: "Monthly, 3rd business day after close", lastRun: "Nov 12, delivered to Finance leadership", status: "Active" },
  { name: "Weekly Cash and Arrears Flash", schedule: "Weekly, Monday 7:00 AM", lastRun: "Monday, delivered to Tom Bergeron and Donna Leclerc", status: "Active" },
  { name: "Quarterly Council Financial Report", schedule: "Quarterly, with the forecast review", lastRun: "Oct 20, delivered with FR-2026-012 accuracy review", status: "Active" },
  { name: "Council Budget Pack", schedule: "Monthly during budget season", lastRun: "Nov 15, draft 2027 budget book tabled", status: "Active" },
];

// ---------- Planning overview (index page) ----------
export const planningPrompts = [
  "Explain our spending against budget year to date.",
  "Which budget lines are off plan and why?",
  "What is the resurfacing contract pattern Alfie flagged?",
  "Walk me through the forecast review FR-2026-019.",
  "What happens to the 2027 budget if the winter is severe?",
  "Compare forecast accuracy for Q3 against the published forecast.",
  "Summarize the draft 2027 budget and the levy proposal.",
  "How healthy are reserves and debt against the annual repayment limit?",
];

export const planningOverview: PlanningOverview = {
  budgetGrossMargin: 100,
  groupVarianceNote: "City-wide variance is -$4.5M against the year-to-date budget.",
  entityNote:
    "Every department except Fire Services is under its year-to-date budget. Fire overtime and winter materials are the watch items, and both are named in the forecast review rather than netted into the favourable total.",
};

// ---------- Forecast review page ----------
export const planningApprovalImpact: PlanningApprovalImpact = {
  reviewId: "FR-2026-019",
  rows: [
    ["Forecast to year-end, 2026", "$214.6M budget", "$212.8M forecast"],
    ["Draft 2027 operating budget", "$214.6M in 2026", "$221.9M draft"],
    ["Tax levy increase proposed", "3.4% in the draft", "Downside surplus about $1.0M"],
  ],
};

export const planningReviewDefaults = {
  groupScope: "City-wide, all funds and departments",
  owner: "Tom Bergeron",
};

// ---------- Generated planning reports ----------
export const planningGeneratedReport = {
  owner: "Tom Bergeron",
  groupSummary:
    "Operating spending is $171.9M year to date against a $176.4M year-to-date budget, with a forecast to year-end of $212.8M against the $214.6M operating budget.",
  sourcesNote:
    "City ERP (primary system), bank feeds and payroll. Tax and utility arrears detail lags while the legacy billing sync needs attention, ahead of its March 2027 cutover to the City ERP.",
};

// ---------- Scenario modeling copy ----------
/** The downside preset inputs, applied on top of the builder's current values. */
export const planDownsideOverrides: Partial<PlanScenarioInputs> = { growthPct: -1.2, steelPct: 15, volumePct: 0, fxRate: 1.36 };
/** The upside preset inputs, applied on top of the builder's current values. */
export const planUpsideOverrides: Partial<PlanScenarioInputs> = { growthPct: 0.8, steelPct: -5, volumePct: 0, fxRate: 1.36 };

export const scenarioCopy: ScenarioCopy = {
  costInputLabel: "Winter maintenance severity",
  costInputName: "winter maintenance",
  costInputTitle: "Winter",
  volumeHint:
    "Service demand across departments. The draft budget assumes current service levels; volume changes are council decisions, not forecast assumptions.",
  costHint:
    "Winter maintenance is about 5% of the operating budget, so each 1% of severity is about 0.05 points of margin. The materials line alone is budgeted at $4.6M and already stands at 109%.",
  downsideLabel: "Downside, assessment, transfers and severe winter",
  alfieNote:
    "Scenario B (funded revenue down 1.2% on lower assessment growth and a provincial transfer reduction, winter maintenance costs up 15%) is the downside attached to forecast review FR-2026-019 and the appendix to the draft budget book. Alfie recommends keeping Scenario C (mild winter, stronger assessment) out of the council pack as a reason to trim the levy: any upside belongs to reserves or levy relief at council's direction once it is real. Neither scenario changes the budget or the forecast on its own.",
  sensitivityNote:
    "One variable at a time, everything else held at the builder values. Each 5 points on winter severity is about 0.25 points of margin, which is the sensitivity finding Alfie carries into the forecast review and the budget book appendix.",
  comparisonNote:
    "All scenarios share the draft 2027 budget baseline and the stated assumptions. Under those assumptions the strongest net surplus comes from the mild winter upside, and the weakest from the assessment, transfer and severe winter downside, where revenue and costs move against the City together. That trade-off is the decision, and it belongs to council, not to this page.",
  driverRevenuePhrase: "on assessment growth and provincial transfers",
  driverMarginPhrase: "on winter maintenance costs",
};

// ---------- Planning Analysis conversation ----------
export const planningAnalysisContext: PlanningAnalysisContext = {
  title: "2026 Forecast and Draft 2027 Budget Analysis",
  subtitle:
    "Budget execution against plan, the off-plan lines, the procurement pattern briefing, and the assumptions the draft budget rests on.",
  firstQuestion:
    "Explain our budget execution year to date and what needs attention before the draft 2027 budget goes to council.",
  details: [
    ["Analysis", "2026 Forecast and Draft 2027 Budget"],
    ["ID", "FA-2026-024"],
    ["Scope", "City-wide, all funds and departments"],
    ["Reporting period", "Jan to Oct 2026"],
    ["Created by", "Tom Bergeron"],
    ["Created", "Nov 15, 2026"],
    ["Last updated", "Just now"],
    ["Status", "In progress"],
  ],
  groupInfo: [
    ["Operating budget 2026", "$214.6M"],
    ["YTD spending", "$171.9M"],
    ["YTD budget", "$176.4M"],
    ["Forecast to year-end", "$212.8M"],
    ["Draft 2027 budget", "$221.9M"],
    ["Proposed levy increase", "3.4%"],
  ],
  keyFindings: [
    "Spending is 97.4% of the year-to-date budget; forecast to year-end is $212.8M, $1.8M under budget.",
    "Fire overtime is at 118% of budget and winter materials at 109%; both are named, neither is netted away.",
    "Three resurfacing awards just under the $100,000 tender threshold are flagged as a pattern for human review.",
    "Legacy tax and utility billing sync needs attention, so arrears detail lags.",
  ],
};

export const planningAnalysisFollowUps = [
  "Which budget lines are off plan and why?",
  "What is the resurfacing contract pattern?",
  "What happens if the winter is severe?",
  "Walk me through FR-2026-019.",
  "Compare Q3 forecast accuracy.",
  "Summarize the draft 2027 budget.",
];

/** Follow-up patterns that advance the analysis workflow stage in the page. */
export const planningAnalysisPatterns = {
  scenario: /scenario|winter|assessment|transfer|downside|%/i,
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
      intro: `I read ${files.length === 1 ? "the attached file" : `the ${files.length} attached files`} in the context of the 2026 forecast and draft 2027 budget analysis.`,
      sections: [
        {
          title: "What I extracted",
          items: files.map((f) =>
            /budget/i.test(f.name)
              ? `${f.name}: budget figures by department and fund; totals agree to the $214.6M operating budget in the City ERP.`
              : /forecast/i.test(f.name)
                ? `${f.name}: forecast assumptions detected; the assessment, transfer and winter assumptions match Scenario B.`
                : /xlsx|csv/i.test(f.name)
                  ? `${f.name}: structured data detected; columns mapped to department, period, budget and actual.`
                  : `${f.name}: narrative content summarized; no conflicting assumptions found.`,
          ),
        },
        {
          title: "How it affects this analysis",
          items: [
            "Used as conversation context only, not added to the planning data in the City ERP.",
            "Figures from uploaded files are treated as unverified until reconciled with source systems.",
          ],
        },
      ],
      confidence: "Moderate, uploaded data not yet reconciled",
      sources: files.map((f) => f.name),
      actions: ["Add to repository", "Ask Follow-up"],
    };
  if (p.includes("procurement") || p.includes("resurfacing") || p.includes("asphalt") || p.includes("threshold") || p.includes("split") || p.includes("pattern"))
    return {
      intro:
        "The pattern Alfie flagged is in the 2026 road resurfacing program. It is an exception pattern with evidence, prepared for human review. It is not a finding about any vendor or staff member, and Alfie does not determine intent:",
      table: [
        ["Award", "Date", "Amount"],
        ["Grand River Asphalt Inc., segment 1", "Sep 8, 2026", "$98,400"],
        ["Grand River Asphalt Inc., segment 2", "Sep 29, 2026", "$97,900"],
        ["Grand River Asphalt Inc., segment 3", "Oct 13, 2026", "$99,200"],
        ["Combined", "Five weeks", "$295,500"],
        ["Procurement bylaw tender threshold", "", "$100,000"],
      ],
      sections: [
        {
          title: "Why it is flagged",
          items: [
            "Each award sits just under the $100,000 threshold above which the procurement bylaw requires a competitive tender, all three went to the same vendor, and all three cover segments of the same resurfacing program within five weeks.",
            "Separate segments or timing can make separate awards legitimate. That is exactly what the review is for: the briefing note puts the awards, dates, amounts and the bylaw threshold side by side so the Treasurer and the Manager of Procurement can answer the question with the record in front of them.",
          ],
        },
        {
          title: "What has happened so far",
          items: [
            "The third progress billing, BILL-8104 at $99,200, is held in Payables pending the procurement review. Holding payment is a pause, not a penalty; the work was performed, and the review decides how it is paid and how the remaining segments are procured.",
            "The draft 2027 capital budget packages the resurfacing program as a single tender above the threshold, at the Manager of Procurement's direction.",
          ],
        },
      ],
      confidence: "High on the facts of the awards; no conclusion drawn about intent",
      limitations: ["Approvals or documentation held outside the City ERP would not be visible to Alfie and are part of what the review checks."],
      agents: ["Procurement Monitor Agent"],
      sources: ["City ERP", "Procurement bylaw", "Contract award register"],
      actions: ["Ask Follow-up"],
    };
  if (p.includes("downside") || p.includes("severe winter") || p.includes("assessment") || p.includes("transfer"))
    return {
      intro:
        "The downside scenario from Planning, applied to the draft 2027 budget: lower assessment growth and a provincial transfer reduction take funded revenue down 1.2%, and a severe winter raises winter maintenance costs 15%, on the stated scenario assumptions.",
      table: [
        ["Metric", "Draft 2027 budget", "Downside"],
        ["Funded revenue", "$221.9M", "$219.2M"],
        ["Margin before reserve transfers", "4.2%", "3.5%"],
        ["Net surplus after reserve transfers", "$2.7M", "$1.0M"],
        ["Net surplus margin", "1.2%", "0.5%"],
      ],
      sections: [
        {
          title: "Interpretation",
          items: [
            "The budget still balances in the downside, but the reserve contribution is where it lands: the net surplus falls by about $1.7M. That is the honest message for council, and it is why the scenario is an appendix to the budget book rather than a footnote.",
            "Winter is the cost side of the risk. Materials already stand at 109% of the 2026 budget before the heaviest months, and the winter reserve is the stated backstop.",
          ],
        },
      ],
      confidence: "Illustrative, simple arithmetic on stated assumptions, not a forecast",
      limitations: ["Assessment growth and provincial transfers are outside the City's control and are modeled as a single revenue effect.", "No service changes or levy adjustments are modeled in response."],
      agents: ["Scenario Agent"],
      sources: ["Scenario B", "City ERP"],
      actions: ["Open in Scenario Modeling", "Ask Follow-up"],
    };
  if (p.includes("off plan") || p.includes("overtime") || p.includes("winter materials") || p.includes("fire"))
    return {
      intro:
        "Spending overall is under budget, but two lines run the other way and both are named in the forecast rather than netted into the favourable total:",
      table: [
        ["Line", "Budget", "Forecast", "Position"],
        ["Fire Services overtime", "$1.6M", "$1.9M", "118% of budget"],
        ["Winter maintenance materials", "$4.6M", "$5.0M", "109% of budget"],
        ["Fire Services department", "$34.2M", "$35.1M", "Only department over budget"],
      ],
      sections: [
        {
          title: "Fire overtime",
          items: [
            "Two firefighter vacancies have been covered by overtime all year. Minimum staffing means the shifts are filled regardless; the choice is overtime now or recruits hired, and recruitment takes months.",
            "Both positions are funded in the draft 2027 budget and the recruit class starts in February, so the pressure does not repeat by design.",
          ],
        },
        {
          title: "Winter materials",
          items: [
            "An early cold snap in October pulled salt and sand usage forward, before November and December, usually the heaviest months.",
            "The forecast assumes an average December. A severe winter is the downside scenario attached to FR-2026-019, and the winter reserve exists for exactly this.",
          ],
        },
      ],
      confidence: "High",
      agents: ["Variance Analysis Agent"],
      sources: ["City ERP", "Payroll system", "Budget Execution workspace"],
      actions: ["Open Forecast Review", "Ask Follow-up"],
    };
  if (p.includes("duplicate"))
    return {
      intro:
        "One duplicate payment is open. Invoice WS-2291 from Northfield Winter Services Inc., $41,250, was paid by EFT on October 14 and again by cheque on October 21, during the billing system cutover:",
      sections: [
        {
          title: "What Alfie did",
          items: [
            "Matched the two payments on vendor, invoice number and amount, and prepared JE-2026-3318 recording the recovery receivable, with a draft recovery letter to the vendor.",
            "The entry is above the $10,000 post-close threshold, so it needs Deputy Treasurer review and Treasurer approval before it posts.",
          ],
        },
        {
          title: "Why it happened",
          items: [
            "The cutover ran two payment paths at once for part of October. The control fix is in the migration plan for the legacy tax billing system: one payment path, with duplicate checks on invoice number and amount before release.",
          ],
        },
      ],
      confidence: "High",
      agents: ["Variance Analysis Agent"],
      sources: ["City ERP", "Bank feeds", "JE-2026-3318"],
      actions: ["Ask Follow-up"],
    };
  if (p.includes("cash") || p.includes("reserve") || p.includes("debt") || p.includes("repayment"))
    return {
      intro:
        "Cash and investments are $61.4M across 5 accounts. The 13 week forecast low point is $48.6M in week 9, ahead of the February tax instalment:",
      table: [
        ["Measure", "Amount"],
        ["Cash and investments today", "$61.4M"],
        ["13 week forecast low", "$48.6M in week 9"],
        ["Reserves and reserve funds", "$46.2M"],
        ["Debenture debt", "$88.5M"],
      ],
      sections: [
        {
          title: "Reading the position",
          items: [
            "The low point is instalment timing, not a funding problem: tax revenue arrives in instalments while spending is even, and February restores the balance.",
            "Debt servicing sits within the provincial annual repayment limit in every year of the ten-year capital forecast, including the draft 2027 capital budget of $60.7M.",
            "Tax arrears over 90 days are $2.4M and utility arrears are $612K. Arrears detail lags while the legacy billing sync needs attention, so treat the aging as approximate until the March 2027 cutover.",
          ],
        },
      ],
      confidence: "High for cash and debt; moderate for arrears detail",
      limitations: ["Legacy tax and utility billing sync is stale, so arrears aging lags."],
      agents: ["Financial Analysis Agent"],
      sources: ["Treasury workspace", "Bank feeds", "City ERP"],
      actions: ["Ask Follow-up"],
    };
  if (p.includes("fr-2026-019") || p.includes("forecast review"))
    return {
      intro:
        "FR-2026-019 is the year-end forecast and draft 2027 budget submission, prepared by Tom Bergeron, and it is at the Approval stage:",
      sections: [
        {
          title: "The proposal",
          items: [
            "Forecast to year-end of $212.8M, $1.8M under the $214.6M operating budget, with Fire overtime and winter materials named as the offsets inside the favourable total.",
            "Draft 2027 operating budget of $221.9M with a proposed tax levy increase of 3.4%, before council in December.",
          ],
        },
        {
          title: "Evidence and approvals",
          items: [
            "October actuals are in, department submissions support the forecast, and the downside scenario is attached at the Treasurer's request.",
            "The 3.4% levy proposal exceeds the Budget Manager authority of 1.5%, so the recommendation is the Treasurer's and the CAO's to carry to council. The procurement pattern briefing is a separate item and is not part of the budget book.",
          ],
        },
      ],
      confidence: "High for the forecast; the levy decision belongs to council",
      limitations: ["December weather is the main forecast uncertainty."],
      agents: ["Forecasting Agent", "Variance Analysis Agent"],
      sources: ["FR-2026-019", "Scenario B", "City ERP"],
      actions: ["Open Forecast Review", "Ask Follow-up"],
    };
  if (p.includes("accuracy") || p.includes("q3"))
    return {
      intro: "Q3 2026 forecast accuracy, from the published review FR-2026-012:",
      table: [
        ["Metric", "Forecast", "Actual"],
        ["Cumulative spending to Sep 30", "$156.2M phased", "$155.0M"],
        ["Fire overtime, year to date", "$1.3M", "$1.4M"],
        ["Winter materials", "On budget", "109% of budget"],
        ["Cash and investments, Oct 31", "$59.8M", "$61.4M"],
      ],
      sections: [
        {
          title: "Takeaway",
          items: [
            "The total landed inside the 2% tolerance; the composition did not. Vacancy-driven overtime is structural, and the draft 2027 budget now funds the two positions instead of forecasting the overtime away.",
          ],
        },
      ],
      confidence: "High",
      agents: ["Financial Analysis Agent"],
      sources: ["FR-2026-012", "City ERP"],
      actions: ["Ask Follow-up"],
    };
  if (p.includes("2027") || p.includes("levy") || (p.includes("budget") && p.includes("summar")))
    return {
      intro: "The draft 2027 operating budget, currently in FR-2026-019 ahead of council deliberations in December:",
      sections: [
        {
          title: "Headlines",
          items: [
            "Operating budget of $221.9M, up from $214.6M, funded by a proposed 3.4% tax levy increase on the $142.8M levy, user fees and charges of $38.4M, and provincial transfers of $21.6M held close to 2026 levels.",
            "The draft funds the two Fire Services vacancies behind this year's overtime overrun for a full year, which is the clearest example in the package of a 2026 exception becoming a 2027 decision.",
          ],
        },
        {
          title: "Assumptions to challenge",
          items: [
            "Assessment growth is the swing factor on revenue, and provincial transfers, including the Ontario Municipal Partnership Fund, are outside the City's control.",
            "Winter maintenance is about 5% of the operating budget, with materials already at 109% of the 2026 budget. The downside appendix shows the net surplus after reserve transfers falling from about $2.7M to about $1.0M if assessment, transfers and winter all move against the City together.",
            "Reserves of $46.2M and debenture debt of $88.5M frame the conversation: the draft does not draw on reserves to fund operations.",
          ],
        },
      ],
      confidence: "Moderate, the draft is still before council",
      agents: ["Forecasting Agent"],
      sources: ["FR-2026-019", "Draft 2027 Budget Book"],
      actions: ["Open Forecast Review", "Ask Follow-up"],
    };
  if (p.includes("department") || p.includes("public works") || p.includes("parks") || p.includes("library") || p.includes("water"))
    return {
      intro: "Budget execution by department, Jan to Oct 2026:",
      table: [
        ["Department", "YTD spending", "YTD budget", "Forecast vs annual budget"],
        ["Public Works", "$47.6M", "$48.9M", "99.1%"],
        ["Fire Services", "$29.4M", "$28.7M", "102.6%"],
        ["Parks, Recreation and Culture", "$23.2M", "$24.1M", "98.3%"],
        ["Planning and Development", "$11.1M", "$11.9M", "95.9%"],
        ["Corporate Services", "$24.9M", "$25.8M", "97.5%"],
        ["Library Board", "$7.8M", "$8.0M", "99.0%"],
        ["Water and Wastewater", "$27.9M", "$29.0M", "99.5%"],
      ],
      sections: [
        {
          title: "Reading the table",
          items: [
            "Fire Services is the only department over its year-to-date budget and the only one forecast over its annual budget, on overtime covering two vacancies.",
            "Water and Wastewater is rate supported, so its position balances on user fees rather than the tax levy, and any surplus stays in its reserve funds.",
            "The General Fund forecast is $175.4M against a $177.0M budget; the $1.6M difference would flow to reserves at year-end if it holds.",
          ],
        },
      ],
      confidence: "High",
      agents: ["Variance Analysis Agent"],
      sources: ["City ERP", "Budget Execution workspace"],
      actions: ["Ask Follow-up"],
    };
  if (p.includes("october"))
    return {
      intro: "October 2026 spending was $16.9M, 92.9% of the monthly budget; the month carried two of the year's named items:",
      table: [
        ["Measure", "October", "Year to date"],
        ["Operating spending", "$16.9M", "$171.9M"],
        ["Budget", "$18.2M", "$176.4M"],
        ["Execution", "92.9%", "97.4%"],
      ],
      sections: [
        {
          title: "What happened",
          items: [
            "An early cold snap took winter maintenance materials to 109% of their annual budget before the heaviest months.",
            "The third resurfacing award, $99,200 on October 13, completed the pattern Alfie flagged for procurement review, and a duplicate payment of $41,250 went out by cheque on October 21 during the billing cutover.",
          ],
        },
        {
          title: "What Finance did with it",
          items: [
            "No forecast change was made on October alone. The duplicate is carried as a recovery receivable in JE-2026-3318, and the award pattern briefing goes to the Treasurer and the Manager of Procurement as its own item.",
          ],
        },
      ],
      confidence: "High",
      agents: ["Variance Analysis Agent", "Procurement Monitor Agent"],
      sources: ["City ERP", "Contract award register"],
      actions: ["Open Forecast Review", "Ask Follow-up"],
    };
  return {
    intro:
      "Here is budget execution year to date, and what needs attention before the draft 2027 budget goes to council.",
    sections: [
      {
        title: "1. Execution against budget",
        items: [
          "Operating spending $171.9M against a $176.4M year-to-date budget, 97.4% executed.",
          "Forecast to year-end $212.8M, $1.8M under the $214.6M operating budget.",
          "Draft 2027 budget $221.9M with a proposed 3.4% levy increase, before council in December.",
        ],
      },
      {
        title: "2. What drove it",
        items: [
          "Vacancy savings and deferred parks work account for most of the favourable variance, partly offset by Fire overtime at 118% of budget and winter materials at 109%.",
          "Revenue is two thirds property tax levy ($142.8M of $214.6M), with fees of $38.4M and provincial transfers of $21.6M behind it, which is why assessment growth and transfers dominate the downside scenario.",
        ],
      },
      {
        title: "3. What needs attention",
        items: [
          "FR-2026-019, the year-end forecast and draft budget submission, is at Approval and needs the Treasurer and CAO recommendation before council.",
          "Three resurfacing awards just under the $100,000 tender threshold are flagged as a pattern for the Treasurer and Manager of Procurement to review; BILL-8104 is held pending that review.",
          "JE-2026-3318 records the $41,250 duplicate payment recovery and needs Deputy Treasurer review and Treasurer approval.",
        ],
      },
    ],
    confidence: "High at city-wide level; arrears detail is limited by the legacy billing sync",
    limitations: [
      "Legacy tax and utility billing sync needs attention, so arrears aging lags ahead of the March 2027 cutover.",
      "Approvals or documentation held outside the City ERP are not visible to Alfie.",
    ],
    agents: ["Variance Analysis Agent", "Forecasting Agent", "Procurement Monitor Agent"],
    sources: ["City ERP", "Bank feeds", "Payroll system"],
    actions: ["Open in Scenario Modeling", "Ask Follow-up"],
  };
}
