// Illustrative sample data for the Reports module, municipal
// configuration. Figures follow INDUSTRY_BRIEFS.md and match the
// Planning and Budget Execution datasets: operating budget $214.6M,
// year-to-date spending $171.9M against a $176.4M year-to-date budget,
// forecast to year-end $212.8M, reserves $46.2M, debenture debt $88.5M,
// cash and investments $61.4M. Derived figure, not pinned by the brief:
// operating cash flow year to date of $18.6M, used consistently in the
// KPI set and RPT-507. Capital spending year to date of $41.2M against
// the $58.3M capital budget is likewise derived for the fund report.
//
// Field mapping, stated once: performanceTrend revenue is monthly
// operating spending and grossMargin is the month's budget execution
// percent; entityPerformance revenue is department year-to-date
// spending and grossProfit is the favourable variance against the
// year-to-date budget, so the column sums to the $4.5M city-wide
// favourable variance.
//
// Hard rule from the brief: exception patterns are reported with
// evidence for human review. Nothing here claims corruption or
// wrongdoing by any vendor, official or staff member.

import type { LibraryReport, ReportKpi } from "@/lib/worlds/enterprise/reports-data";

export type { LibraryReport, ReportKpi } from "@/lib/worlds/enterprise/reports-data";

export const reportKpis: ReportKpi[] = [
  {
    label: "Operating Spending, Year to Date",
    value: "$171.9M",
    change: "97.4% of $176.4M YTD budget",
    source: "City ERP",
    updated: "14 min ago",
  },
  {
    label: "Operating Budget 2026",
    value: "$214.6M",
    change: "Forecast to year-end $212.8M",
    source: "City ERP, Planning workspace",
    updated: "14 min ago",
  },
  {
    label: "Capital Budget 2026",
    value: "$58.3M",
    change: "Draft 2027 capital budget $60.7M",
    source: "City ERP, Planning workspace",
    updated: "14 min ago",
  },
  {
    label: "Tax Levy",
    value: "$142.8M",
    change: "Draft 2027 increase proposed at 3.4%",
    source: "City ERP",
    updated: "14 min ago",
  },
  {
    label: "Operating Cash Flow",
    value: "$18.6M",
    change: "Year to date, after working capital",
    source: "City ERP, bank feeds",
    updated: "22 min ago",
  },
  {
    label: "Cash and Investments",
    value: "$61.4M",
    change: "5 accounts, forecast low $48.6M in week 9",
    source: "Bank feeds, Treasury workspace",
    updated: "22 min ago",
  },
  {
    label: "Reserves and Reserve Funds",
    value: "$46.2M",
    change: "Draft budget does not draw on reserves",
    source: "City ERP",
    updated: "14 min ago",
  },
  {
    label: "Debenture Debt",
    value: "$88.5M",
    change: "Within the annual repayment limit",
    source: "City ERP, Treasury workspace",
    updated: "Nov 5",
  },
  {
    label: "Close Time, October",
    value: "6 days",
    change: "Against a 7 day target",
    source: "Close workspace",
    updated: "Nov 7",
  },
  {
    label: "AP Due This Week",
    value: "$1.86M",
    change: "Vendors and contractors",
    source: "City ERP, Payables",
    updated: "14 min ago",
  },
  {
    label: "Tax Arrears Over 90 Days",
    value: "$2.4M",
    change: "Utility arrears $612K",
    source: "Legacy tax billing, sync needs attention",
    updated: "3 days ago",
  },
  {
    label: "Fire Overtime",
    value: "118% of budget",
    change: "$1.9M forecast against $1.6M budget",
    source: "Payroll system, Planning workspace",
    updated: "1 hour ago",
  },
  {
    label: "Winter Materials",
    value: "109% of budget",
    change: "$5.0M forecast against $4.6M budget",
    source: "City ERP, Planning workspace",
    updated: "14 min ago",
  },
  {
    label: "November Close Progress",
    value: "11 of 47 tasks",
    change: "Year-end preparation under way",
    source: "Close workspace",
    updated: "9 min ago",
  },
  {
    label: "Procurement Pattern Flagged",
    value: "$295,500",
    change: "Three awards under the $100,000 tender threshold, under review",
    source: "Procurement workspace",
    updated: "9 min ago",
  },
  {
    label: "Duplicate Payment Recovery",
    value: "$41,250",
    change: "JE-2026-3318 prepared, Northfield Winter Services",
    source: "Accounting workspace",
    updated: "9 min ago",
  },
];

// Monthly operating spending, May to Oct 2026, with the month's budget
// execution percent. Matches the Planning monthly series.
export const performanceTrend = [
  { month: "May", revenue: 16.8, grossMargin: 97.1 },
  { month: "Jun", revenue: 17.2, grossMargin: 97.7 },
  { month: "Jul", revenue: 16.5, grossMargin: 95.9 },
  { month: "Aug", revenue: 16.4, grossMargin: 95.9 },
  { month: "Sep", revenue: 16.1, grossMargin: 94.7 },
  { month: "Oct", revenue: 16.9, grossMargin: 92.9 },
];

// Department year-to-date spending and favourable variance against the
// year-to-date budget. Spending sums to $171.9M and the variance column
// sums to the $4.5M city-wide favourable variance.
export const entityPerformance = [
  { entity: "Public Works", revenue: 47.6, grossProfit: 1.3 },
  { entity: "Fire Services", revenue: 29.4, grossProfit: -0.7 },
  { entity: "Parks, Recreation and Culture", revenue: 23.2, grossProfit: 0.9 },
  { entity: "Planning and Development", revenue: 11.1, grossProfit: 0.8 },
  { entity: "Corporate Services", revenue: 24.9, grossProfit: 0.9 },
  { entity: "Library Board", revenue: 7.8, grossProfit: 0.2 },
  { entity: "Water and Wastewater", revenue: 27.9, grossProfit: 1.1 },
];

export const moneyM = (n: number) => `$${n.toFixed(1)}M`;

export const reportLibrary: LibraryReport[] = [
  {
    id: "RPT-501",
    name: "Quarterly Council Financial Report",
    category: "Executive",
    description: "Budget execution, forecast to year-end, reserves and debt for council, on the October close.",
    period: "Q3 2026",
    owner: "Donna Leclerc",
    created: "Nov 12, 2026",
    updated: "Nov 15, 2026",
    access: "Council, CAO, Finance leadership",
    status: "Preliminary",
    version: "1.2",
    sources: "City ERP, bank feeds",
  },
  {
    id: "RPT-502",
    name: "Financial Information Return Schedules",
    category: "Finance",
    description: "Ontario Financial Information Return style schedules: revenue by source, spending by function, reserves and debt continuity.",
    period: "YTD Oct 2026",
    owner: "Aisha Rahman",
    created: "Nov 08, 2026",
    updated: "Nov 13, 2026",
    access: "Finance, External auditor",
    status: "Preliminary",
    version: "0.9",
    sources: "City ERP",
  },
  {
    id: "RPT-503",
    name: "Audit PBC List",
    category: "Audit",
    description: "Prepared by client list for the 2026 audit: what the external auditor asked for, what is provided, and what is outstanding.",
    period: "FY2026",
    owner: "Aisha Rahman",
    created: "Nov 03, 2026",
    updated: "Nov 14, 2026",
    access: "Accounting, External auditor",
    status: "Preliminary",
    version: "0.8",
    sources: "City ERP, Documents",
  },
  {
    id: "RPT-504",
    name: "Fund Financials: General Fund",
    category: "Entity",
    description: "Tax-supported operations by department, budget against actual and forecast to year-end.",
    period: "Oct 2026",
    owner: "Tom Bergeron",
    created: "Nov 07, 2026",
    updated: "Nov 08, 2026",
    access: "Finance, CAO",
    status: "Final",
    version: "1.0",
    sources: "City ERP",
  },
  {
    id: "RPT-505",
    name: "Fund Financials: Water and Wastewater",
    category: "Entity",
    description: "Rate-supported fund results, reserve continuity and the arrears position, flagged for the legacy billing sync.",
    period: "Oct 2026",
    owner: "Tom Bergeron",
    created: "Nov 07, 2026",
    updated: "Nov 09, 2026",
    access: "Finance, CAO",
    status: "Preliminary",
    version: "0.9",
    sources: "City ERP, legacy tax and utility billing (flagged in report)",
  },
  {
    id: "RPT-506",
    name: "Fund Financials: Capital Projects",
    category: "Entity",
    description: "Capital spending against the $58.3M capital budget, debenture financing and the draft 2027 capital program.",
    period: "Oct 2026",
    owner: "Tom Bergeron",
    created: "Nov 07, 2026",
    updated: "Nov 11, 2026",
    access: "Finance, CAO",
    status: "Final",
    version: "1.0",
    sources: "City ERP",
  },
  {
    id: "RPT-507",
    name: "Consolidated Operating Performance",
    category: "Finance",
    description: "Revenue by source, spending by department, forecast to year-end and operating cash flow against budget.",
    period: "YTD Oct 2026",
    owner: "Donna Leclerc",
    created: "Nov 08, 2026",
    updated: "Nov 12, 2026",
    access: "Finance, CAO",
    status: "Final",
    version: "2.1",
    sources: "City ERP",
  },
  {
    id: "RPT-508",
    name: "Reserves, Debt and Annual Repayment Limit",
    category: "Treasury",
    description: "Reserve continuity, debenture schedule and debt servicing against the provincial annual repayment limit.",
    period: "Q3 2026",
    owner: "Karen Doyle",
    created: "Oct 12, 2026",
    updated: "Nov 05, 2026",
    access: "Treasury, CAO, Council",
    status: "Final",
    version: "1.4",
    sources: "City ERP, debenture agreements",
  },
  {
    id: "RPT-509",
    name: "Procurement Awards and Threshold Review",
    category: "Finance",
    description: "Contract awards against procurement bylaw thresholds, sole-source awards, vendor concentration and the flagged resurfacing pattern.",
    period: "YTD Oct 2026",
    owner: "Steven Park",
    created: "Nov 10, 2026",
    updated: "Nov 15, 2026",
    access: "Procurement, Treasurer, Internal Audit",
    status: "Preliminary",
    version: "1.0",
    sources: "City ERP, contract award register",
  },
  {
    id: "RPT-510",
    name: "Draft 2027 Budget Book",
    category: "Planning",
    description: "The draft 2027 operating and capital budgets for council deliberations, with the downside scenario as an appendix.",
    period: "FY2027",
    owner: "Tom Bergeron",
    created: "Nov 09, 2026",
    updated: "Nov 15, 2026",
    access: "Council, CAO, Finance leadership",
    status: "Preliminary",
    version: "0.7",
    sources: "City ERP, Planning workspace",
  },
  {
    id: "RPT-511",
    name: "Close Performance Report",
    category: "Finance",
    description: "Close time by fund and task group for the last six closes, against the 7 day target, with year-end preparation status.",
    period: "Oct 2026",
    owner: "Aisha Rahman",
    created: "Nov 07, 2026",
    updated: "Nov 11, 2026",
    access: "Finance",
    status: "Final",
    version: "1.3",
    sources: "Close workspace",
  },
];

/*
 * Readable content for the in-app report preview, keyed by report id.
 * Opening a report shows its summary and headline figures in the workspace;
 * exporting to PDF, Excel or CSV stays available for anyone who needs the
 * file itself. Figures match the workspace KPI set above.
 */
export const reportContent: Record<
  string,
  { summary: string; figures: [string, string, string][] }
> = {
  "RPT-501": {
    summary:
      "The quarterly report to council on the October close. Spending is forecast to finish $1.8M under the operating budget, reserves stand at $46.2M and debt servicing is within the provincial annual repayment limit. Two lines are named rather than netted into the favourable total: Fire overtime at 118% of budget, driven by two vacancies, and winter materials at 109% after an early cold snap. The resurfacing award pattern is briefed to the Treasurer and the Manager of Procurement as a separate item and is not prejudged in this report.",
    figures: [
      ["Operating spending, year to date", "$171.9M", "97.4% of YTD budget"],
      ["Forecast to year-end", "$212.8M", "$1.8M under budget"],
      ["Reserves and reserve funds", "$46.2M", "No draw in the draft budget"],
      ["Debenture debt", "$88.5M", "Within the repayment limit"],
    ],
  },
  "RPT-502": {
    summary:
      "Financial Information Return style schedules prepared from the City ERP on PSAB definitions. Revenue is shown by source, with the property tax levy of $142.8M the largest piece, followed by user fees and charges of $38.4M and provincial transfers of $21.6M including the Ontario Municipal Partnership Fund. Spending is shown by function and reconciles to the $171.9M year-to-date total. The schedules are preliminary until the year-end audit.",
    figures: [
      ["Property tax levy", "$142.8M", "Two thirds of revenue"],
      ["User fees and charges", "$38.4M", "Water rates the largest piece"],
      ["Provincial transfers", "$21.6M", "Includes the OMPF"],
      ["Operating budget", "$214.6M", "Revenue mix sums to budget"],
    ],
  },
  "RPT-503": {
    summary:
      "The prepared by client list for the 2026 external audit. Most recurring items are already provided from the City ERP and Documents. Outstanding items are named with owners: tax and utility arrears support waits on the legacy billing review ahead of the March 2027 cutover, and the procurement award pattern briefing is available to the auditor on request.",
    figures: [
      ["Items requested", "118", "2026 audit"],
      ["Items provided", "92", "78% of the list"],
      ["Items outstanding", "26", "Owners named in the list"],
      ["Fieldwork starts", "Feb 2027", "Per engagement letter"],
    ],
  },
  "RPT-504": {
    summary:
      "General Fund results by department. Year-to-date spending is $144.0M against a $147.4M year-to-date budget, and the forecast of $175.4M against the $177.0M annual budget would flow $1.6M to reserves at year-end if it holds. Fire Services is the only department forecast over budget, by $0.9M, on overtime covering two vacancies.",
    figures: [
      ["General Fund spending, year to date", "$144.0M", "YTD budget $147.4M"],
      ["General Fund forecast", "$175.4M", "Annual budget $177.0M"],
      ["Fire Services forecast", "$35.1M", "$0.9M over budget"],
      ["Public Works forecast", "$57.9M", "Winter materials 109%"],
    ],
  },
  "RPT-505": {
    summary:
      "Water and Wastewater is rate supported, so the fund balances on user fees rather than the tax levy, and any surplus stays in its reserve funds. Results are labelled preliminary because arrears detail comes from the legacy billing system while its sync needs attention; the March 2027 cutover to the City ERP is the fix, and the limitation is disclosed here rather than adjusted silently.",
    figures: [
      ["Spending, year to date", "$27.9M", "YTD budget $29.0M"],
      ["Forecast to year-end", "$37.4M", "Annual budget $37.6M"],
      ["Utility arrears", "$612K", "Aging approximate, sync stale"],
      ["Migration status", "Legacy billing", "Cutover Mar 2027"],
    ],
  },
  "RPT-506": {
    summary:
      "Capital spending against the $58.3M capital budget, with debenture financing tracked against the provincial annual repayment limit. The draft 2027 capital budget of $60.7M is led by roads and water renewal, and the resurfacing program is packaged as a single tender above the $100,000 threshold in the draft, at the Manager of Procurement's direction.",
    figures: [
      ["Capital budget 2026", "$58.3M", "Spending year to date $41.2M"],
      ["Draft 2027 capital budget", "$60.7M", "Roads and water renewal led"],
      ["Debenture debt", "$88.5M", "Within the repayment limit"],
      ["Resurfacing program 2027", "Single tender", "Above the $100,000 threshold"],
    ],
  },
  "RPT-507": {
    summary:
      "Consolidated operating performance for the year to October. Spending is under budget in total and the forecast lands $1.8M under the operating budget, while Fire overtime and winter materials run over their lines for named reasons. Operating cash flow of $18.6M reflects tax instalment timing and the reserve transfers made to date.",
    figures: [
      ["Operating spending, year to date", "$171.9M", "97.4% of YTD budget"],
      ["Forecast to year-end", "$212.8M", "$1.8M under budget"],
      ["Operating cash flow", "$18.6M", "Year to date"],
      ["Cash and investments", "$61.4M", "5 accounts"],
    ],
  },
  "RPT-508": {
    summary:
      "Reserves and reserve funds stand at $46.2M and debenture debt at $88.5M. Debt servicing sits within the provincial annual repayment limit in every year of the ten-year capital forecast, including the draft 2027 capital budget. The draft operating budget does not draw on reserves to fund operations, which is the position the downside scenario tests.",
    figures: [
      ["Reserves and reserve funds", "$46.2M", "Continuity in the report"],
      ["Debenture debt", "$88.5M", "Schedule in the report"],
      ["Annual repayment limit", "Within limit", "All forecast years"],
      ["Cash and investments", "$61.4M", "Forecast low $48.6M in week 9"],
    ],
  },
  "RPT-509": {
    summary:
      "Contract awards year to date against the procurement bylaw thresholds: department head to $25,000, Director to $100,000 with competitive quotes, competitive tender above $100,000, council award above $500,000. One pattern is flagged for human review: three resurfacing awards to Grand River Asphalt Inc. at $98,400 on September 8, $97,900 on September 29 and $99,200 on October 13, each just under the tender threshold, $295,500 combined for segments of the same program. The report presents the awards, dates and amounts side by side and draws no conclusion about intent; separate segments or timing can make separate awards legitimate, and the review by the Treasurer and the Manager of Procurement decides what the pattern means. The third progress billing, BILL-8104, is held pending that review, which is a pause and not a penalty.",
    figures: [
      ["Flagged awards", "3", "Same vendor, same program, five weeks"],
      ["Combined value", "$295,500", "Each under $100,000"],
      ["Tender threshold", "$100,000", "Procurement bylaw"],
      ["Billing held pending review", "BILL-8104, $99,200", "Pause, not a penalty"],
    ],
  },
  "RPT-510": {
    summary:
      "The draft 2027 budget book for council deliberations in December. The operating budget is $221.9M, up from $214.6M, funded by a proposed 3.4% tax levy increase, user fees and provincial transfers held close to 2026 levels. The draft funds the two Fire Services vacancies behind this year's overtime overrun. The downside appendix shows the net surplus after reserve transfers falling from about $2.7M to about $1.0M if assessment growth, provincial transfers and winter severity all move against the City together.",
    figures: [
      ["Draft 2027 operating budget", "$221.9M", "Up from $214.6M"],
      ["Proposed levy increase", "3.4%", "Before council in December"],
      ["Draft 2027 capital budget", "$60.7M", "Roads and water renewal led"],
      ["Downside net surplus", "About $1.0M", "Base case about $2.7M"],
    ],
  },
  "RPT-511": {
    summary:
      "October closed in 6 days against the 7 day target. Year-end preparation is the long pole in November: the calendar year-end close, the audit PBC list and the draft budget book all land in the same six weeks, and the open duplicate payment recovery in JE-2026-3318 shows why payment controls need to sit inside the close calendar.",
    figures: [
      ["October close", "6 days", "Target 7 days"],
      ["Tasks in the close", "47", "Across funds and departments"],
      ["November progress", "11 of 47 tasks", "Year-end preparation under way"],
      ["Post-close adjustments open", "1", "JE-2026-3318"],
    ],
  },
};

export const reportCategories = [
  "All categories",
  "Executive",
  "Finance",
  "Entity",
  "Treasury",
  "Audit",
  "Planning",
];

export const scheduledReports = [
  {
    name: "Daily Cash Position Summary",
    schedule: "Daily, 7:30 AM",
    recipients: "Treasury group",
    nextRun: "Tomorrow, 7:30 AM",
    lastRun: "Today, Completed and delivered",
    review: "No review, internal",
  },
  {
    name: "Weekly Budget Execution and Arrears Review",
    schedule: "Weekly, Monday 8:00 AM",
    recipients: "Finance leadership",
    nextRun: "Monday, 8:00 AM",
    lastRun: "Monday, Completed with a data warning: arrears aging lags while the legacy billing sync needs attention",
    review: "No review",
  },
  {
    name: "Quarterly Council Financial Report",
    schedule: "Quarterly, ahead of the council meeting",
    recipients: "Council, CAO, Finance leadership",
    nextRun: "Dec 2026 council meeting",
    lastRun: "Nov 15, Completed, awaiting Treasurer review before council distribution",
    review: "Treasurer review required",
  },
  {
    name: "Annual Financial Information Return",
    schedule: "Annually, after the audited statements",
    recipients: "Province, External auditor, Finance",
    nextRun: "Spring 2027, on the 2026 statements",
    lastRun: "Preliminary schedules prepared Nov 13",
    review: "Deputy Treasurer and Treasurer review",
  },
  {
    name: "Monthly Fund Financials",
    schedule: "Monthly, 6th business day",
    recipients: "Finance Team, CAO",
    nextRun: "Dec 08, 2026",
    lastRun:
      "Nov run completed with a data warning: Water and Wastewater arrears come from the legacy billing system and are flagged in the report",
    review: "Deputy Treasurer review",
  },
];

export const reportAudit = [
  {
    time: "Nov 15, 09:20",
    actor: "Donna Leclerc",
    action: "Report refreshed",
    detail: "RPT-501 Quarterly Council Financial Report, refreshed as version 1.2, original preserved",
  },
  {
    time: "Nov 14, 08:15",
    actor: "Karen Doyle",
    action: "Report exported",
    detail: "RPT-508 Reserves, Debt and Annual Repayment Limit exported to PDF for the budget book",
  },
  {
    time: "Nov 13, 15:40",
    actor: "Tom Bergeron",
    action: "Report created",
    detail: "RPT-510 Draft 2027 Budget Book, from the report builder",
  },
  {
    time: "Nov 12, 11:02",
    actor: "System",
    action: "Scheduled run completed",
    detail: "Daily Cash Position Summary delivered to the Treasury group",
  },
  {
    time: "Nov 10, 10:18",
    actor: "Steven Park",
    action: "Report shared",
    detail: "RPT-509 Procurement Awards and Threshold Review shared as a live report with the Treasurer and Internal Audit",
  },
];

export const executiveTargets = [
  { metric: "Forecast to Year-End", actual: "$212.8M", target: "$214.6M budget", status: "Ahead" },
  { metric: "Fire Overtime", actual: "118% of budget", target: "Within budget", status: "Behind" },
  { metric: "Winter Materials", actual: "109% of budget", target: "Within budget", status: "Behind" },
  { metric: "Close Time", actual: "6 days", target: "7 days", status: "Ahead" },
  { metric: "Tax Arrears Over 90 Days", actual: "$2.4M", target: "Under $2.0M", status: "Behind" },
];
