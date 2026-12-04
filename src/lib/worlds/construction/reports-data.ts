import type { LibraryReport, ReportKpi } from "@/lib/worlds/enterprise/reports-data";

export type { LibraryReport, ReportKpi } from "@/lib/worlds/enterprise/reports-data";

export const reportKpis: ReportKpi[] = [
  {
    label: "Revenue, Year to Date",
    value: "$118.6M",
    change: "+5.5% vs budget of $112.4M",
    source: "Sage 300 CRE",
    updated: "12 min ago",
  },
  {
    label: "Revenue, October",
    value: "$11.8M",
    change: "Final, October close",
    source: "Sage 300 CRE",
    updated: "12 min ago",
  },
  {
    label: "Gross Margin",
    value: "11.8%",
    change: "Year to date, vs 12.6% budget",
    source: "Sage 300 CRE",
    updated: "12 min ago",
  },
  {
    label: "EBITDA",
    value: "$6.9M",
    change: "Margin 5.8%, year to date",
    source: "Sage 300 CRE",
    updated: "12 min ago",
  },
  {
    label: "Operating Cash Flow",
    value: "$4.8M",
    change: "Year to date, after working capital",
    source: "Sage 300 CRE, bank feeds",
    updated: "26 min ago",
  },
  {
    label: "Cash Position",
    value: "$14.2M",
    change: "6 bank accounts, CAD equivalent",
    source: "RBC and Bank of America feeds",
    updated: "26 min ago",
  },
  {
    label: "Days Sales Outstanding",
    value: "52 days",
    change: "Trailing 90 days",
    source: "Sage 300 CRE, Receivables",
    updated: "12 min ago",
  },
  {
    label: "Days Payable Outstanding",
    value: "45 days",
    change: "Trailing 90 days",
    source: "Sage 300 CRE, Payables",
    updated: "12 min ago",
  },
  {
    label: "Backlog",
    value: "$212.0M",
    change: "Weighted margin 12.1%",
    source: "Procore, Contracts",
    updated: "26 min ago",
  },
  {
    label: "Close Time, October",
    value: "8 days",
    change: "Against a 9 day target",
    source: "Close workspace",
    updated: "Nov 9",
  },
  {
    label: "AP Due This Week",
    value: "$2.14M",
    change: "Subcontractor draws and suppliers",
    source: "Sage 300 CRE, Payables",
    updated: "12 min ago",
  },
  {
    label: "AR Over 60 Days",
    value: "$912K",
    change: "All of it Harbourview Developments",
    source: "Sage 300 CRE, Receivables",
    updated: "12 min ago",
  },
  {
    label: "Retainage Receivable",
    value: "$6.8M",
    change: "Retainage payable $4.1M",
    source: "Sage 300 CRE, WIP schedule",
    updated: "26 min ago",
  },
  {
    label: "Debt Service Coverage",
    value: "1.28x",
    change: "Minimum 1.15x, headroom 0.13x",
    source: "Lender and surety compliance package",
    updated: "Nov 5",
  },
  {
    label: "November Close Progress",
    value: "18 of 64 tasks",
    change: "Job cost and WIP tasks grouped by job",
    source: "Close workspace",
    updated: "9 min ago",
  },
  {
    label: "Open WIP Item",
    value: "$74,000",
    change: "JE-2026-0719 prepared, JOB-114 change order margin",
    source: "Accounting workspace",
    updated: "9 min ago",
  },
];

export const performanceTrend = [
  { month: "May", revenue: 12.6, grossMargin: 12.4 },
  { month: "Jun", revenue: 12.8, grossMargin: 12.3 },
  { month: "Jul", revenue: 12.4, grossMargin: 11.9 },
  { month: "Aug", revenue: 12.3, grossMargin: 11.6 },
  { month: "Sep", revenue: 12.4, grossMargin: 11.5 },
  { month: "Oct", revenue: 11.8, grossMargin: 11.3 },
];

export const entityPerformance = [
  { entity: "Ridgeline Builders", revenue: 78.4, grossProfit: 9.5 },
  { entity: "Ridgeline Atlantic", revenue: 22.9, grossProfit: 2.5 },
  { entity: "Ridgeline Constructors", revenue: 17.3, grossProfit: 2.0 },
];

export const moneyM = (n: number) => `$${n.toFixed(1)}M`;

export const reportLibrary: LibraryReport[] = [
  {
    id: "RPT-401",
    name: "November Board Pack",
    category: "Executive",
    description: "Consolidated results on the October close: revenue, margin, cash, covenant and the open WIP change order item.",
    period: "Oct 2026",
    owner: "Daniel Reyes",
    created: "Nov 12, 2026",
    updated: "Nov 15, 2026",
    access: "Executives, Finance leadership",
    status: "Preliminary",
    version: "1.2",
    sources: "Sage 300 CRE, RBC and Bank of America bank feeds",
  },
  {
    id: "RPT-402",
    name: "Lender and Surety Compliance Package",
    category: "Treasury",
    description: "Covenant calculations, compliance certificate and bonding facility utilization for the lender and the surety.",
    period: "Q3 2026",
    owner: "Brian Sweeney",
    created: "Oct 08, 2026",
    updated: "Nov 05, 2026",
    access: "Treasury, CFO, Lender, Surety",
    status: "Final",
    version: "2.0",
    sources: "Sage 300 CRE, facility agreements",
  },
  {
    id: "RPT-403",
    name: "Audit PBC List",
    category: "Audit",
    description: "Prepared by client list for the FY2026 audit: what the auditors asked for, what is provided, and what is outstanding.",
    period: "FY2026",
    owner: "Paul Girard",
    created: "Nov 03, 2026",
    updated: "Nov 14, 2026",
    access: "Accounting, Auditors",
    status: "Preliminary",
    version: "0.8",
    sources: "Sage 300 CRE, Documents",
  },
  {
    id: "RPT-404",
    name: "Entity Financials: Ridgeline Builders",
    category: "Entity",
    description: "Income statement, balance sheet and job margin summary for the Ontario general contracting entity.",
    period: "Oct 2026",
    owner: "Alicia Ford",
    created: "Nov 07, 2026",
    updated: "Nov 08, 2026",
    access: "Finance, Executives",
    status: "Final",
    version: "1.0",
    sources: "Sage 300 CRE",
  },
  {
    id: "RPT-405",
    name: "Entity Financials: Ridgeline Atlantic",
    category: "Entity",
    description: "Income statement and balance sheet for the Halifax entity, prepared from QuickBooks during its migration to Sage 300 CRE.",
    period: "Oct 2026",
    owner: "Alicia Ford",
    created: "Nov 07, 2026",
    updated: "Nov 09, 2026",
    access: "Finance, Executives",
    status: "Preliminary",
    version: "0.9",
    sources: "QuickBooks (legacy, flagged in report)",
  },
  {
    id: "RPT-406",
    name: "Entity Financials: Ridgeline Constructors",
    category: "Entity",
    description: "Income statement and balance sheet for the Denver entity, USD with CAD translation.",
    period: "Oct 2026",
    owner: "Alicia Ford",
    created: "Nov 07, 2026",
    updated: "Nov 08, 2026",
    access: "Finance, Executives",
    status: "Final",
    version: "1.0",
    sources: "Sage 300 CRE",
  },
  {
    id: "RPT-407",
    name: "Consolidated Financial Performance",
    category: "Finance",
    description: "Revenue, margin, EBITDA and cash flow against budget and prior year, with entity bridges.",
    period: "YTD Oct 2026",
    owner: "Daniel Reyes",
    created: "Nov 08, 2026",
    updated: "Nov 12, 2026",
    access: "Finance, Executives",
    status: "Final",
    version: "2.1",
    sources: "Sage 300 CRE",
  },
  {
    id: "RPT-408",
    name: "Working Capital and Retainage Review",
    category: "Finance",
    description: "DSO, DPO, the WIP billing position and retainage receivable and payable, with the accounts driving each movement.",
    period: "Q3 2026",
    owner: "Brian Sweeney",
    created: "Oct 12, 2026",
    updated: "Oct 30, 2026",
    access: "Finance, Executives",
    status: "Final",
    version: "1.4",
    sources: "Sage 300 CRE, bank feeds",
  },
  {
    id: "RPT-409",
    name: "WIP Schedule Review",
    category: "Finance",
    description: "Costs incurred, earned revenue and billings by job, the over and under-billed positions, and the JOB-114 change order item.",
    period: "Oct 2026",
    owner: "Alicia Ford",
    created: "Nov 10, 2026",
    updated: "Nov 15, 2026",
    access: "Accounting, CFO",
    status: "Preliminary",
    version: "1.0",
    sources: "Sage 300 CRE, Procore",
  },
  {
    id: "RPT-410",
    name: "Job Cost and Margin Report",
    category: "Planning",
    description: "Cost to complete and margin at completion for the active jobs, against bid margin and the backlog weighted margin.",
    period: "YTD Oct 2026",
    owner: "Jennifer Wu",
    created: "Nov 09, 2026",
    updated: "Nov 13, 2026",
    access: "Planning, Finance leadership",
    status: "Final",
    version: "1.1",
    sources: "Sage 300 CRE, Procore, Planning workspace",
  },
  {
    id: "RPT-411",
    name: "Close Performance Report",
    category: "Finance",
    description: "Close time by entity and task group for the last six closes, against the 9 day target.",
    period: "Oct 2026",
    owner: "Paul Girard",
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
  "RPT-401": {
    summary:
      "The board pack on the October close. Revenue is ahead of budget for the year, gross margin is 0.8 points behind plan on labour rates, and cash and covenant headroom are adequate. One item is called out for the board: the $74,000 of margin recognized on the unapproved JOB-114 change order, its cause, and the reversing entry waiting on CFO approval.",
    figures: [
      ["Revenue, year to date", "$118.6M", "+5.5% vs budget"],
      ["Gross margin", "11.8%", "Year to date"],
      ["EBITDA", "$6.9M", "Margin 5.8%"],
      ["Cash position", "$14.2M", "6 bank accounts"],
    ],
  },
  "RPT-402": {
    summary:
      "The quarterly package for the lender and the surety. Debt service coverage is 1.28x against a 1.15x minimum, calculated on the definitions in the facility agreements, and the compliance certificate is signed by the Treasurer. The surety bonding facility stands at $92.0M committed against a $150.0M aggregate. The next test date is December 31, 2026.",
    figures: [
      ["Debt service coverage", "1.28x", "Minimum 1.15x"],
      ["Revolver", "$4.5M drawn", "Of $20.0M"],
      ["Bonding facility", "$92.0M committed", "Of $150.0M aggregate"],
      ["Cash position", "$14.2M", "CAD equivalent"],
    ],
  },
  "RPT-403": {
    summary:
      "The prepared by client list for the FY2026 audit. Most recurring items are already provided from Sage 300 CRE and Documents. Outstanding items are named with owners: the Atlantic job cost support waits on the QuickBooks migration review, and two bank confirmations are with the banks.",
    figures: [
      ["Items requested", "132", "FY2026 audit"],
      ["Items provided", "104", "79% of the list"],
      ["Items outstanding", "28", "Owners named in the list"],
      ["Fieldwork starts", "Jan 2027", "Per engagement letter"],
    ],
  },
  "RPT-404": {
    summary:
      "Builders is the group's revenue engine and carries its two largest jobs. Revenue is ahead of budget on hospital and water treatment progress, while labour rates have held gross margin below the bid rates on the active book. The entity also carries the JOB-114 change order item described in RPT-409.",
    figures: [
      ["Revenue, year to date", "$78.4M", "Largest entity"],
      ["Gross profit, year to date", "$9.5M", "Margin 12.1%"],
      ["October revenue", "$8.1M", "Final, October close"],
      ["Open item", "JOB-114 change order margin $74,000", "See RPT-409"],
    ],
  },
  "RPT-405": {
    summary:
      "Atlantic financials are prepared from QuickBooks while the entity migrates to Sage 300 CRE, and are labelled preliminary for that reason. The trial load job cost difference of $3,940 found in the migration is disclosed here rather than adjusted silently.",
    figures: [
      ["Revenue, year to date", "$22.9M", "Halifax entity"],
      ["Gross profit, year to date", "$2.5M", "Margin 10.9%"],
      ["Migration status", "Trial load", "Cutover Jan 19, 2027"],
      ["Trial load job cost difference", "$3,940", "Under review"],
    ],
  },
  "RPT-406": {
    summary:
      "Constructors results are reported in USD and translated to CAD for consolidation. The Denver book is smaller and steadier than the Canadian book, and the entity carries the group's USD exposure at 14.6% of revenue, which the downside scenario in Planning tests at USD/CAD 1.43.",
    figures: [
      ["Revenue, year to date", "$17.3M", "CAD translated"],
      ["Gross profit, year to date", "$2.0M", "Margin 11.6%"],
      ["Share of group revenue", "14.6%", "USD denominated"],
      ["Backlog share", "Denver jobs", "In Contracts register"],
    ],
  },
  "RPT-407": {
    summary:
      "Consolidated performance for the year to October. Revenue growth is real and ahead of budget; profitability is slightly behind plan because labour escalation absorbed the progress gains. Operating cash flow trails EBITDA on the receivables and retainage build described in RPT-408.",
    figures: [
      ["Revenue, year to date", "$118.6M", "+5.5% vs budget"],
      ["Gross margin", "11.8%", "0.8 pts behind plan"],
      ["EBITDA", "$6.9M", "Margin 5.8%"],
      ["Operating cash flow", "$4.8M", "Year to date"],
    ],
  },
  "RPT-408": {
    summary:
      "Working capital is where construction cash sits. DSO is 52 days, driven by monthly progress draw certification cycles and by Harbourview Developments, whose $912,000 is all over 60 days with draws paused. Retainage receivable of $6.8M releases on substantial completion across the active jobs, against retainage payable of $4.1M held on subcontractors.",
    figures: [
      ["Days sales outstanding", "52 days", "Trailing 90 days"],
      ["Days payable outstanding", "45 days", "Trailing 90 days"],
      ["Retainage receivable", "$6.8M", "Payable $4.1M"],
      ["AR over 60 days", "$912K", "All Harbourview Developments"],
    ],
  },
  "RPT-409": {
    summary:
      "The WIP schedule at the October close. Costs incurred to date are $98.7M and earned revenue is $112.3M, against billings of $115.9M, a net over-billed position of $3.6M. JOB-101 Lakeshore General Hospital is over-billed by $1,240,000 on its schedule of values, and JOB-087 Elm Park Secondary School is under-billed by $386,000 after its November draw was submitted late, on November 14. On JOB-114, the full $512,000 of change order CO-114-07 was recognized in October WIP revenue against $438,000 of costs, although the owner has not approved the change order. Alfie prepared JE-2026-0719 to reverse the $74,000 margin, which is above the $10,000 post-close threshold and needs CFO approval after Controller review.",
    figures: [
      ["Costs incurred to date", "$98.7M", "All active jobs"],
      ["Earned revenue to date", "$112.3M", "Billings $115.9M"],
      ["Net over-billed position", "$3.6M", "JOB-101 $1,240,000 over"],
      ["Correcting entry", "JE-2026-0719", "$74,000, awaiting CFO approval"],
    ],
  },
  "RPT-410": {
    summary:
      "Margin at completion across the active book, against bid margin. The $212.0M backlog carries a 12.1% weighted margin, ahead of the 11.8% earned year to date, but the mix is concentrated: Lakeshore General Hospital and Riverbend Water Treatment Plant are most of the forward margin, and labour escalation is the common risk to both. JOB-114's margin at completion excludes the CO-114-07 change order until the owner approves it.",
    figures: [
      ["Active contract value", "$186.4M", "Original $178.0M plus approved change orders $8.4M"],
      ["Backlog", "$212.0M", "Weighted margin 12.1%"],
      ["Gross margin, year to date", "11.8%", "Vs 12.6% budget"],
      ["Largest job", "JOB-101 Lakeshore General Hospital", "$48.0M contract"],
    ],
  },
  "RPT-411": {
    summary:
      "October closed in 8 days against the 9 day target. Job cost and WIP tasks are now the long pole: they finished on day 6, and the open post-close adjustment on JOB-114 shows why the change order review needs to sit inside the close calendar rather than after it.",
    figures: [
      ["October close", "8 days", "Target 9 days"],
      ["Tasks in the close", "64", "Across 3 entities"],
      ["November progress", "18 of 64 tasks", "Job cost tasks grouped by job"],
      ["Post-close adjustments open", "1", "JE-2026-0719"],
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
    name: "Weekly WIP and Working Capital Review",
    schedule: "Weekly, Monday 8:00 AM",
    recipients: "Finance leadership",
    nextRun: "Monday, 8:00 AM",
    lastRun: "Monday, Completed and delivered",
    review: "No review",
  },
  {
    name: "Monthly Board Pack",
    schedule: "Monthly, 8th business day",
    recipients: "Executive Management, Board",
    nextRun: "Dec 08, 2026",
    lastRun: "Nov 12, Completed, awaiting CFO review before board distribution",
    review: "CFO review required",
  },
  {
    name: "Quarterly Lender and Surety Compliance Package",
    schedule: "Quarterly, 15th business day",
    recipients: "Lender, Surety, CFO",
    nextRun: "Jan 21, 2027",
    lastRun: "Nov 05, Completed and delivered",
    review: "Treasurer and CFO review",
  },
  {
    name: "Monthly Entity Financials",
    schedule: "Monthly, 6th business day",
    recipients: "Finance Team",
    nextRun: "Dec 08, 2026",
    lastRun:
      "Nov run completed with a data warning: Ridgeline Atlantic figures come from QuickBooks during migration and are flagged in the report",
    review: "Controller review",
  },
];

export const reportAudit = [
  {
    time: "Nov 15, 09:20",
    actor: "Daniel Reyes",
    action: "Report refreshed",
    detail: "RPT-401 November Board Pack, refreshed as version 1.2, original preserved",
  },
  {
    time: "Nov 14, 08:15",
    actor: "Brian Sweeney",
    action: "Report exported",
    detail: "RPT-402 Lender and Surety Compliance Package exported to PDF for the lender",
  },
  {
    time: "Nov 13, 15:40",
    actor: "Jennifer Wu",
    action: "Report created",
    detail: "RPT-410 Job Cost and Margin Report, from the report builder",
  },
  {
    time: "Nov 12, 11:02",
    actor: "System",
    action: "Scheduled run completed",
    detail: "Daily Cash Position Summary delivered to the Treasury group",
  },
  {
    time: "Nov 10, 10:18",
    actor: "Paul Girard",
    action: "Report shared",
    detail: "RPT-409 WIP Schedule Review shared as a live report with the CFO",
  },
];

export const executiveTargets = [
  { metric: "Revenue, Year to Date", actual: "$118.6M", target: "$112.4M budget", status: "Ahead" },
  { metric: "Gross Margin", actual: "11.8%", target: "12.6%", status: "Behind" },
  { metric: "EBITDA Margin", actual: "5.8%", target: "6.4%", status: "Behind" },
  { metric: "Close Time", actual: "8 days", target: "9 days", status: "Ahead" },
  { metric: "Days Sales Outstanding", actual: "52 days", target: "45 days", status: "Behind" },
];
