// Illustrative sample data for the Close module. Figures follow
// INDUSTRY_BRIEFS.md and are consistent with the Accounting,
// Reconciliations and Planning data for the municipal workspace.

import type { CloseGroup, CloseTask, EntityCloseStatus } from "@/lib/worlds/enterprise/close-data";

export const closeGroups: readonly CloseGroup[] = [
  "Subledgers",
  "Reconciliations",
  "Accruals and estimates",
  "Consolidation",
  "Reporting",
];

export const closePeriod = {
  period: "November 2026",
  status: "In progress, budget season and year-end preparation under way",
  target: "Close by Dec 9, 2026, inside the 7 business day target",
  note: "Subledger cutoffs start Nov 28. Two items need attention: the legacy tax billing sync is lagging, and the duplicate payment recovery JE-2026-3318 is waiting on Deputy Treasurer review. The draft 2027 budget goes to council in December.",
};

export const closeTasks: CloseTask[] = [
  // Subledgers (10)
  { id: "C-01", group: "Subledgers", task: "AP subledger roll-forward and open item review", owner: "Aisha Rahman", entity: "General Fund", due: "Nov 20", status: "Complete", approval: "Approved" },
  { id: "C-02", group: "Subledgers", task: "AP subledger to GL tie-out", owner: "Aisha Rahman", entity: "General Fund", due: "Nov 21", status: "Complete", approval: "Approved" },
  { id: "C-03", group: "Subledgers", task: "Tax roll subledger roll-forward", owner: "Lisa Fournier", entity: "General Fund", due: "Nov 21", status: "In Progress", approval: "Pending", note: "Tax arrears over 90 days stand at $2.4M." },
  { id: "C-04", group: "Subledgers", task: "Utility billing subledger roll-forward", owner: "Lisa Fournier", entity: "Water and Wastewater", due: "Nov 21", status: "In Progress", approval: "Pending", note: "Utility arrears stand at $612K." },
  { id: "C-05", group: "Subledgers", task: "Legacy tax billing import, November", owner: "Lisa Fournier", entity: "General Fund", due: "Nov 28", status: "Blocked", approval: "Not submitted", note: "Legacy tax billing sync is lagging, see Data Sources." },
  { id: "C-06", group: "Subledgers", task: "Payroll subledger cutoff, Nov 28", owner: "Aisha Rahman", entity: "General Fund", due: "Nov 28", status: "Not Started", approval: "Not submitted" },
  { id: "C-07", group: "Subledgers", task: "Capital project subledger roll-forward", owner: "Aisha Rahman", entity: "Capital Projects", due: "Nov 24", status: "Complete", approval: "Approved" },
  { id: "C-08", group: "Subledgers", task: "Tangible capital asset additions and disposals", owner: "Aisha Rahman", entity: "Capital Projects", due: "Nov 25", status: "In Progress", approval: "Pending" },
  { id: "C-09", group: "Subledgers", task: "Prepaid expense schedule roll-forward (JE-2026-3324)", owner: "Aisha Rahman", entity: "General Fund", due: "Nov 19", status: "In Progress", approval: "Pending" },
  { id: "C-10", group: "Subledgers", task: "Development charges subledger review", owner: "Tom Bergeron", entity: "Capital Projects", due: "Nov 26", status: "Not Started", approval: "Not submitted" },
  // Reconciliations (10)
  { id: "C-11", group: "Reconciliations", task: "General operating account reconciliation", owner: "Karen Doyle", entity: "General Fund", due: "Nov 19", status: "Complete", approval: "Approved" },
  { id: "C-12", group: "Reconciliations", task: "Payroll account reconciliation", owner: "Karen Doyle", entity: "General Fund", due: "Nov 19", status: "Complete", approval: "Approved" },
  { id: "C-13", group: "Reconciliations", task: "Water and wastewater account reconciliation", owner: "Karen Doyle", entity: "Water and Wastewater", due: "Nov 20", status: "Complete", approval: "Approved" },
  { id: "C-14", group: "Reconciliations", task: "Capital projects account reconciliation", owner: "Karen Doyle", entity: "Capital Projects", due: "Nov 20", status: "Complete", approval: "Approved" },
  { id: "C-15", group: "Reconciliations", task: "Duplicate payment clearing reconciliation", owner: "Aisha Rahman", entity: "General Fund", due: "Nov 25", status: "Blocked", approval: "Pending", note: "Difference of $41,250 clears when JE-2026-3318 posts." },
  { id: "C-16", group: "Reconciliations", task: "Tax roll control reconciliation", owner: "Lisa Fournier", entity: "General Fund", due: "Nov 26", status: "In Progress", approval: "Pending" },
  { id: "C-17", group: "Reconciliations", task: "Utility billing control reconciliation", owner: "Lisa Fournier", entity: "Water and Wastewater", due: "Nov 26", status: "In Progress", approval: "Pending" },
  { id: "C-18", group: "Reconciliations", task: "AP control account reconciliation", owner: "Aisha Rahman", entity: "General Fund", due: "Nov 26", status: "In Progress", approval: "Pending" },
  { id: "C-19", group: "Reconciliations", task: "Reserve continuity reconciliation", owner: "Tom Bergeron", entity: "General Fund", due: "Nov 27", status: "Not Started", approval: "Not submitted", note: "Reserves and reserve funds total $46.2M." },
  { id: "C-20", group: "Reconciliations", task: "HST receivable reconciliation", owner: "Aisha Rahman", entity: "General Fund", due: "Nov 27", status: "Not Started", approval: "Not submitted" },
  // Accruals and estimates (10), including year-end preparation
  { id: "C-21", group: "Accruals and estimates", task: "Debenture interest accrual prepared (JE-2026-3320)", owner: "Aisha Rahman", entity: "General Fund", due: "Nov 20", status: "Complete", approval: "Approved" },
  { id: "C-22", group: "Accruals and estimates", task: "Winter materials accrual prepared (JE-2026-3326)", owner: "Aisha Rahman", entity: "General Fund", due: "Nov 20", status: "Complete", approval: "Approved", note: "Winter materials are at 109% of the annual budget after the early cold snap." },
  { id: "C-23", group: "Accruals and estimates", task: "Roads reserve contribution prepared (JE-2026-3322)", owner: "Tom Bergeron", entity: "General Fund", due: "Nov 20", status: "Complete", approval: "Approved" },
  { id: "C-24", group: "Accruals and estimates", task: "Fire Services overtime forecast to year-end", owner: "Tom Bergeron", entity: "General Fund", due: "Nov 25", status: "In Progress", approval: "Pending", note: "Overtime is at 118% of the annual budget, forecast $1.9M against a $1.6M budget." },
  { id: "C-25", group: "Accruals and estimates", task: "Payroll and benefits accrual", owner: "Aisha Rahman", entity: "General Fund", due: "Nov 26", status: "Not Started", approval: "Not submitted" },
  { id: "C-26", group: "Accruals and estimates", task: "Vacation and sick leave liability update", owner: "Aisha Rahman", entity: "General Fund", due: "Nov 27", status: "Not Started", approval: "Not submitted", note: "Year-end preparation for the December 31 statements." },
  { id: "C-27", group: "Accruals and estimates", task: "Allowance for tax arrears review", owner: "Lisa Fournier", entity: "General Fund", due: "Nov 27", status: "Not Started", approval: "Not submitted" },
  { id: "C-28", group: "Accruals and estimates", task: "Capital project carry-forward listing", owner: "Tom Bergeron", entity: "Capital Projects", due: "Dec 1", status: "Not Started", approval: "Not submitted", note: "Unspent capital budget carried into 2027, for council approval." },
  { id: "C-29", group: "Accruals and estimates", task: "Year-end audit PBC list, first pass", owner: "Karen Doyle", entity: "General Fund", due: "Dec 2", status: "Not Started", approval: "Not submitted" },
  { id: "C-30", group: "Accruals and estimates", task: "Reserve transfer year-end entries listing", owner: "Tom Bergeron", entity: "General Fund", due: "Dec 2", status: "Not Started", approval: "Not submitted" },
  // Consolidation (8): fund statements under PSAB
  { id: "C-31", group: "Consolidation", task: "Fund trial balance imports", owner: "Karen Doyle", entity: "General Fund", due: "Nov 24", status: "Complete", approval: "Approved" },
  { id: "C-32", group: "Consolidation", task: "Interfund transfer eliminations", owner: "Karen Doyle", entity: "General Fund", due: "Dec 1", status: "In Progress", approval: "Pending" },
  { id: "C-33", group: "Consolidation", task: "Library Board results consolidation", owner: "Karen Doyle", entity: "General Fund", due: "Dec 1", status: "Not Started", approval: "Not submitted" },
  { id: "C-34", group: "Consolidation", task: "PSAB statement of operations draft", owner: "Karen Doyle", entity: "General Fund", due: "Dec 3", status: "Not Started", approval: "Not submitted" },
  { id: "C-35", group: "Consolidation", task: "Statement of financial position draft", owner: "Karen Doyle", entity: "General Fund", due: "Dec 3", status: "Not Started", approval: "Not submitted" },
  { id: "C-36", group: "Consolidation", task: "Accumulated surplus continuity", owner: "Tom Bergeron", entity: "General Fund", due: "Dec 4", status: "Not Started", approval: "Not submitted" },
  { id: "C-37", group: "Consolidation", task: "Fund balance review with department heads", owner: "Donna Leclerc", entity: "General Fund", due: "Dec 4", status: "Not Started", approval: "Not submitted" },
  { id: "C-38", group: "Consolidation", task: "Consolidated trial balance sign-off", owner: "Karen Doyle", entity: "General Fund", due: "Dec 4", status: "Not Started", approval: "Not submitted" },
  // Reporting (9)
  { id: "C-39", group: "Reporting", task: "Quarterly council financial report outline", owner: "Tom Bergeron", entity: "General Fund", due: "Nov 25", status: "In Progress", approval: "Pending" },
  { id: "C-40", group: "Reporting", task: "Draft 2027 budget document, finance sections", owner: "Tom Bergeron", entity: "General Fund", due: "Nov 27", status: "In Progress", approval: "Pending", note: "Draft operating budget $221.9M with a proposed 3.4% tax levy increase, before council in December." },
  { id: "C-41", group: "Reporting", task: "Forecast to year-end commentary", owner: "Tom Bergeron", entity: "General Fund", due: "Dec 2", status: "Not Started", approval: "Not submitted", note: "Forecast to year-end is $212.8M against the $214.6M operating budget." },
  { id: "C-42", group: "Reporting", task: "Reserve and debt reporting package", owner: "Karen Doyle", entity: "General Fund", due: "Dec 4", status: "Not Started", approval: "Not submitted", note: "Debenture debt is $88.5M, servicing within the provincial annual repayment limit." },
  { id: "C-43", group: "Reporting", task: "Financial Information Return schedules, first pass", owner: "Karen Doyle", entity: "General Fund", due: "Dec 5", status: "Not Started", approval: "Not submitted" },
  { id: "C-44", group: "Reporting", task: "Department budget versus actual pack", owner: "Tom Bergeron", entity: "General Fund", due: "Dec 5", status: "Not Started", approval: "Not submitted" },
  { id: "C-45", group: "Reporting", task: "Audit committee briefing note", owner: "Donna Leclerc", entity: "General Fund", due: "Dec 7", status: "Not Started", approval: "Not submitted", note: "Includes the procurement pattern briefing and the duplicate payment recovery." },
  { id: "C-46", group: "Reporting", task: "CAO review of draft statements", owner: "Michael Osei", entity: "General Fund", due: "Dec 8", status: "Not Started", approval: "Not submitted" },
  { id: "C-47", group: "Reporting", task: "Period lock and close sign-off", owner: "Donna Leclerc", entity: "General Fund", due: "Dec 9", status: "Not Started", approval: "Not submitted" },
];

export const entityCloseStatus: EntityCloseStatus[] = [
  {
    entity: "General Fund",
    detail: "Tax supported, CAD",
    owner: "Karen Doyle",
    complete: 7,
    total: 28,
    status: "In Progress",
    note: "Bank reconciliations are done. The legacy tax billing sync and the duplicate payment clearing item are the long items, and the draft 2027 budget is being finalized for council.",
  },
  {
    entity: "Water and Wastewater",
    detail: "Rate supported, CAD",
    owner: "Lisa Fournier",
    complete: 2,
    total: 10,
    status: "In Progress",
    note: "The rate-supported account is reconciled. Utility billing control work waits on the legacy billing feed, and utility arrears stand at $612K.",
  },
  {
    entity: "Capital Projects",
    detail: "Capital budget $58.3M, CAD",
    owner: "Tom Bergeron",
    complete: 2,
    total: 9,
    status: "In Progress",
    note: "The capital subledger and account reconciliation are complete. The carry-forward listing for unspent 2026 capital budget is the main remaining item.",
  },
];

export const octoberClose = {
  period: "October 2026",
  closedIn: "Closed in 6 business days",
  target: "7 business day target",
  closedOn: "Nov 10, 2026",
  note: "October closed one day ahead of target. Post-close adjustments remain open and are tracked below; closed periods are not silently modified, so corrections are prepared as new entries against October with their own approvals.",
};

export const postCloseAdjustment = {
  entryId: "JE-2026-3318",
  title: "Duplicate payment recovery, Northfield Winter Services invoice WS-2291",
  amount: "$41,250",
  status: "Awaiting approval",
  detail:
    "Northfield Winter Services invoice WS-2291, $41,250, was paid by EFT on October 14 and again by cheque on October 21, when the legacy billing system still showed it as unpaid during the cutover week. Alfie prepared JE-2026-3318 recording the recovery receivable and drafted the recovery letter to the vendor.",
  approvals:
    "Needs Deputy Treasurer review and Treasurer approval, because it is above the $10,000 post-close adjustment threshold.",
  preparedBy: "Prepared by Alfie, from the duplicate payment review",
};

export const closeRoles = [
  {
    role: "Accountant",
    desc: "Maintains fund and department records, prepares reconciliations and journal entries, and drafts supporting schedules. Cannot post entries or approve their own work.",
  },
  {
    role: "Manager, Accounting",
    desc: "Owns the close calendar, reviews subledger and reconciliation tasks, and signs off fund trial balances for consolidation.",
  },
  {
    role: "AP / AR Specialist",
    desc: "Owns payables, tax and utility billing cutoffs. Cannot approve payments beyond the authority set in the procurement bylaw.",
  },
  {
    role: "Deputy Treasurer",
    desc: "Reviews close tasks, reconciliations and journal entries, approves post-close adjustments jointly with the Treasurer above $10,000, and owns the PSAB consolidation.",
  },
  {
    role: "Treasurer",
    desc: "Statutory officer for the City's finances. Owns the close calendar, reviews fund and council reporting, approves material adjustments, and records the period lock once every task is complete and signed off.",
  },
  {
    role: "Chief Administrative Officer",
    desc: "Reviews the draft financial statements and the quarterly council report before they go to council and the audit committee.",
  },
] as const;

// Route content for the Close page header. World-specific narrative lives
// here so the route stays world-agnostic.
export const closeDescription =
  "Month end close for the City of Hallowfield, managed as a controlled process with owners, due dates, approvals and reconciliation status across the General, Water and Wastewater and Capital Projects funds.";
