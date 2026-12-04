// Illustrative sample data for the Close module. Figures follow
// INDUSTRY_BRIEFS.md and are consistent with the Accounting,
// Reconciliations and Planning data for the construction workspace.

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
  status: "In progress, job cost cutoffs underway",
  target: "Close by Dec 11, 2026, inside the 9 business day target",
  note: "Subledger cutoffs start Nov 28. Two items need attention: the Procore daily log sync is lagging, and the JOB-114 WIP position is waiting on the flagship post-close entry JE-2026-0719.",
};

export const closeTasks: CloseTask[] = [
  // Subledgers (13)
  { id: "C-01", group: "Subledgers", task: "AP subledger roll-forward and open item review", owner: "Ryan Novak", entity: "Group", due: "Nov 20", status: "Complete", approval: "Approved" },
  { id: "C-02", group: "Subledgers", task: "AP subledger to GL tie-out", owner: "Ryan Novak", entity: "Group", due: "Nov 21", status: "Complete", approval: "Approved" },
  { id: "C-03", group: "Subledgers", task: "AR subledger roll-forward", owner: "Alicia Ford", entity: "Group", due: "Nov 20", status: "Complete", approval: "Approved" },
  { id: "C-04", group: "Subledgers", task: "AR subledger to GL tie-out", owner: "Alicia Ford", entity: "Group", due: "Nov 21", status: "Complete", approval: "Approved" },
  { id: "C-05", group: "Subledgers", task: "Equipment additions, disposals and transfers", owner: "Alicia Ford", entity: "Group", due: "Nov 21", status: "Complete", approval: "Approved" },
  { id: "C-06", group: "Subledgers", task: "Equipment depreciation allocation, November (JE-2026-0721)", owner: "Alicia Ford", entity: "Group", due: "Nov 20", status: "In Progress", approval: "Pending" },
  { id: "C-07", group: "Subledgers", task: "Prepaid expense schedule roll-forward (JE-2026-0725)", owner: "Alicia Ford", entity: "Group", due: "Nov 19", status: "In Progress", approval: "Pending" },
  { id: "C-08", group: "Subledgers", task: "Subcontractor accrual listing review", owner: "Alicia Ford", entity: "Group", due: "Nov 24", status: "In Progress", approval: "Pending", note: "Apex Mechanical October work of $342,000 is accrued in JE-2026-0723." },
  { id: "C-09", group: "Subledgers", task: "Job cost cutoff, field reports to Nov 28", owner: "Alicia Ford", entity: "Group", due: "Nov 28", status: "Not Started", approval: "Not submitted" },
  { id: "C-10", group: "Subledgers", task: "Procore daily log import, November", owner: "Alicia Ford", entity: "Group", due: "Nov 28", status: "Blocked", approval: "Not submitted", note: "Procore daily log sync is lagging, see Data Sources." },
  { id: "C-11", group: "Subledgers", task: "Payroll subledger cutoff, Nov 28", owner: "Ryan Novak", entity: "Group", due: "Nov 28", status: "Not Started", approval: "Not submitted" },
  { id: "C-12", group: "Subledgers", task: "Retainage payable schedule roll-forward", owner: "Ryan Novak", entity: "Group", due: "Nov 24", status: "Not Started", approval: "Not submitted" },
  { id: "C-13", group: "Subledgers", task: "Atlantic subledger conversion check, QuickBooks", owner: "Alicia Ford", entity: "Atlantic", due: "Nov 27", status: "Not Started", approval: "Not submitted", note: "Ridgeline Atlantic still closes on QuickBooks ahead of the January Sage 300 CRE cutover." },
  // Reconciliations (13)
  { id: "C-14", group: "Reconciliations", task: "RBC Operating CAD reconciliation", owner: "Brian Sweeney", entity: "Builders", due: "Nov 19", status: "Complete", approval: "Approved" },
  { id: "C-15", group: "Reconciliations", task: "RBC Payroll reconciliation", owner: "Brian Sweeney", entity: "Group", due: "Nov 19", status: "Complete", approval: "Approved" },
  { id: "C-16", group: "Reconciliations", task: "Bank of America USD reconciliation", owner: "Brian Sweeney", entity: "Denver", due: "Nov 20", status: "Complete", approval: "Approved" },
  { id: "C-17", group: "Reconciliations", task: "Atlantic Operating CAD reconciliation", owner: "Brian Sweeney", entity: "Atlantic", due: "Nov 20", status: "Complete", approval: "Approved" },
  { id: "C-18", group: "Reconciliations", task: "Equipment control reconciliation", owner: "Alicia Ford", entity: "Group", due: "Nov 20", status: "Complete", approval: "Approved" },
  { id: "C-19", group: "Reconciliations", task: "Equipment clearing reconciliation", owner: "Alicia Ford", entity: "Group", due: "Nov 25", status: "Blocked", approval: "Pending", note: "Difference of $38,600 under review in Reconciliations." },
  { id: "C-20", group: "Reconciliations", task: "AR control account reconciliation", owner: "Alicia Ford", entity: "Group", due: "Nov 26", status: "In Progress", approval: "Pending" },
  { id: "C-21", group: "Reconciliations", task: "AP control account reconciliation", owner: "Ryan Novak", entity: "Group", due: "Nov 26", status: "In Progress", approval: "Pending" },
  { id: "C-22", group: "Reconciliations", task: "Retainage receivable reconciliation", owner: "Alicia Ford", entity: "Group", due: "Nov 26", status: "Not Started", approval: "Not submitted" },
  { id: "C-23", group: "Reconciliations", task: "Retainage payable reconciliation", owner: "Ryan Novak", entity: "Group", due: "Nov 27", status: "Not Started", approval: "Not submitted" },
  { id: "C-24", group: "Reconciliations", task: "WIP control to job cost reconciliation", owner: "Paul Girard", entity: "Group", due: "Nov 27", status: "In Progress", approval: "Pending", note: "JOB-114 change order revenue is addressed by JE-2026-0719." },
  { id: "C-25", group: "Reconciliations", task: "Intercompany accounts reconciliation", owner: "Paul Girard", entity: "Group", due: "Nov 27", status: "Not Started", approval: "Not submitted" },
  { id: "C-26", group: "Reconciliations", task: "GST/HST payable reconciliations", owner: "Alicia Ford", entity: "Group", due: "Nov 27", status: "Not Started", approval: "Not submitted" },
  // Accruals and estimates (14), with WIP reviews grouped by job
  { id: "C-27", group: "Accruals and estimates", task: "Subcontractor accrual prepared (JE-2026-0723)", owner: "Alicia Ford", entity: "Group", due: "Nov 20", status: "Complete", approval: "Approved" },
  { id: "C-28", group: "Accruals and estimates", task: "Audit and bonding fee accrual prepared (JE-2026-0727)", owner: "Alicia Ford", entity: "Group", due: "Nov 20", status: "Complete", approval: "Approved" },
  { id: "C-29", group: "Accruals and estimates", task: "WIP review, JOB-101 Lakeshore General Hospital Expansion", owner: "Alicia Ford", entity: "JOB-101", due: "Nov 21", status: "Complete", approval: "Approved", note: "JOB-101 is over-billed by $1,240,000 on the schedule of values." },
  { id: "C-30", group: "Accruals and estimates", task: "WIP review, JOB-114 Northgate Logistics Centre", owner: "Paul Girard", entity: "JOB-114", due: "Nov 21", status: "Complete", approval: "Approved", note: "The CO-114-07 margin reversal is prepared as JE-2026-0719." },
  { id: "C-31", group: "Accruals and estimates", task: "WIP review, JOB-122 Riverbend Water Treatment Plant", owner: "Alicia Ford", entity: "JOB-122", due: "Nov 25", status: "In Progress", approval: "Pending" },
  { id: "C-32", group: "Accruals and estimates", task: "WIP review, JOB-131 Harbourview Residences Tower B", owner: "Alicia Ford", entity: "JOB-131", due: "Nov 25", status: "In Progress", approval: "Pending", note: "Owner financing has lapsed and draws are paused; margin held at the last review." },
  { id: "C-33", group: "Accruals and estimates", task: "WIP review, JOB-087 Elm Park Secondary School", owner: "Alicia Ford", entity: "JOB-087", due: "Nov 25", status: "In Progress", approval: "Pending", note: "JOB-087 is under-billed by $386,000; the November draw was submitted November 14." },
  { id: "C-34", group: "Accruals and estimates", task: "WIP review, other active jobs", owner: "Alicia Ford", entity: "Group", due: "Nov 26", status: "Not Started", approval: "Not submitted" },
  { id: "C-35", group: "Accruals and estimates", task: "Estimated cost to complete update, all jobs", owner: "Jennifer Wu", entity: "Group", due: "Nov 26", status: "Not Started", approval: "Not submitted" },
  { id: "C-36", group: "Accruals and estimates", task: "Loss contract review", owner: "Paul Girard", entity: "Group", due: "Nov 27", status: "Not Started", approval: "Not submitted" },
  { id: "C-37", group: "Accruals and estimates", task: "Payroll and labour burden accrual", owner: "Ryan Novak", entity: "Group", due: "Nov 26", status: "Not Started", approval: "Not submitted" },
  { id: "C-38", group: "Accruals and estimates", task: "Interest accrual, revolver and term loan", owner: "Brian Sweeney", entity: "Group", due: "Nov 26", status: "Not Started", approval: "Not submitted" },
  { id: "C-39", group: "Accruals and estimates", task: "Bonus accrual update", owner: "Daniel Reyes", entity: "Group", due: "Nov 26", status: "In Progress", approval: "Pending" },
  { id: "C-40", group: "Accruals and estimates", task: "Income tax provision draft", owner: "Daniel Reyes", entity: "Group", due: "Dec 2", status: "Not Started", approval: "Not submitted" },
  // Consolidation (11)
  { id: "C-41", group: "Consolidation", task: "Entity trial balance imports", owner: "Paul Girard", entity: "Group", due: "Nov 24", status: "Complete", approval: "Approved" },
  { id: "C-42", group: "Consolidation", task: "Atlantic trial balance review, QuickBooks", owner: "Paul Girard", entity: "Atlantic", due: "Nov 25", status: "Complete", approval: "Approved" },
  { id: "C-43", group: "Consolidation", task: "Intercompany eliminations", owner: "Paul Girard", entity: "Group", due: "Dec 1", status: "In Progress", approval: "Pending" },
  { id: "C-44", group: "Consolidation", task: "FX translation, Denver USD to CAD", owner: "Paul Girard", entity: "Denver", due: "Dec 1", status: "Not Started", approval: "Not submitted" },
  { id: "C-45", group: "Consolidation", task: "Investment in subsidiaries elimination", owner: "Paul Girard", entity: "Group", due: "Dec 2", status: "Not Started", approval: "Not submitted" },
  { id: "C-46", group: "Consolidation", task: "Consolidated revenue agreement to WIP schedule", owner: "Jennifer Wu", entity: "Group", due: "Dec 2", status: "Not Started", approval: "Not submitted" },
  { id: "C-47", group: "Consolidation", task: "Consolidated balance sheet review", owner: "Paul Girard", entity: "Group", due: "Dec 3", status: "Not Started", approval: "Not submitted" },
  { id: "C-48", group: "Consolidation", task: "Consolidated cash flow statement draft", owner: "Brian Sweeney", entity: "Group", due: "Dec 3", status: "Not Started", approval: "Not submitted" },
  { id: "C-49", group: "Consolidation", task: "Job segment reporting pack", owner: "Jennifer Wu", entity: "Group", due: "Dec 4", status: "Not Started", approval: "Not submitted" },
  { id: "C-50", group: "Consolidation", task: "Consolidation adjustments review", owner: "Daniel Reyes", entity: "Group", due: "Dec 4", status: "Not Started", approval: "Not submitted" },
  { id: "C-51", group: "Consolidation", task: "Group trial balance sign-off", owner: "Paul Girard", entity: "Group", due: "Dec 4", status: "Not Started", approval: "Not submitted" },
  // Reporting (13)
  { id: "C-52", group: "Reporting", task: "Board pack outline and KPI definitions", owner: "Jennifer Wu", entity: "Group", due: "Nov 25", status: "Complete", approval: "Approved" },
  { id: "C-53", group: "Reporting", task: "Surety reporting package outline", owner: "Brian Sweeney", entity: "Group", due: "Nov 25", status: "Complete", approval: "Approved" },
  { id: "C-54", group: "Reporting", task: "Covenant calculation, debt service coverage", owner: "Brian Sweeney", entity: "Group", due: "Nov 26", status: "In Progress", approval: "Pending", note: "Debt service coverage 1.28x against a 1.15x minimum, see Treasury." },
  { id: "C-55", group: "Reporting", task: "November board pack draft", owner: "Jennifer Wu", entity: "Group", due: "Dec 7", status: "Not Started", approval: "Not submitted" },
  { id: "C-56", group: "Reporting", task: "Lender compliance certificate draft", owner: "Brian Sweeney", entity: "Group", due: "Dec 7", status: "Not Started", approval: "Not submitted" },
  { id: "C-57", group: "Reporting", task: "Surety bonding report, committed position", owner: "Brian Sweeney", entity: "Group", due: "Dec 7", status: "Not Started", approval: "Not submitted", note: "$92.0M committed on the $150.0M bonding facility." },
  { id: "C-58", group: "Reporting", task: "Entity financial statements, Builders", owner: "Alicia Ford", entity: "Builders", due: "Dec 4", status: "Not Started", approval: "Not submitted" },
  { id: "C-59", group: "Reporting", task: "Entity financial statements, Atlantic", owner: "Alicia Ford", entity: "Atlantic", due: "Dec 4", status: "Not Started", approval: "Not submitted" },
  { id: "C-60", group: "Reporting", task: "Entity financial statements, Denver", owner: "Alicia Ford", entity: "Denver", due: "Dec 4", status: "Not Started", approval: "Not submitted" },
  { id: "C-61", group: "Reporting", task: "Backlog and margin commentary", owner: "Jennifer Wu", entity: "Group", due: "Dec 7", status: "Not Started", approval: "Not submitted", note: "Backlog is $212.0M at a weighted margin of 12.1%, see Planning." },
  { id: "C-62", group: "Reporting", task: "Audit PBC list update", owner: "Alicia Ford", entity: "Group", due: "Dec 7", status: "Not Started", approval: "Not submitted" },
  { id: "C-63", group: "Reporting", task: "CFO review of draft statements", owner: "Margaret Chen", entity: "Group", due: "Dec 9", status: "Not Started", approval: "Not submitted" },
  { id: "C-64", group: "Reporting", task: "Period lock and close sign-off", owner: "Daniel Reyes", entity: "Group", due: "Dec 11", status: "Not Started", approval: "Not submitted" },
];

export const entityCloseStatus: EntityCloseStatus[] = [
  {
    entity: "Ridgeline Builders Inc.",
    detail: "Ontario, general contracting, CAD",
    owner: "Alicia Ford",
    complete: 11,
    total: 38,
    status: "In Progress",
    note: "Job cost cutoffs are under way. The JOB-114 WIP position and the equipment clearing reconciliation are the long items.",
  },
  {
    entity: "Ridgeline Atlantic Ltd.",
    detail: "Halifax, Nova Scotia, CAD",
    owner: "Alicia Ford",
    complete: 3,
    total: 12,
    status: "In Progress",
    note: "Atlantic still closes on QuickBooks ahead of the Sage 300 CRE cutover on January 19, 2027, so its trial balance is converted and reviewed by hand.",
  },
  {
    entity: "Ridgeline Constructors LLC",
    detail: "Denver, Colorado, USD",
    owner: "Brian Sweeney",
    complete: 4,
    total: 14,
    status: "In Progress",
    note: "The Bank of America reconciliation is done. FX translation starts once intercompany eliminations are agreed.",
  },
];

export const octoberClose = {
  period: "October 2026",
  closedIn: "Closed in 8 business days",
  target: "9 business day target",
  closedOn: "Nov 12, 2026",
  note: "October closed one day ahead of target. One post-close adjustment remains open and is tracked below; closed periods are not silently modified, so the correction is prepared as a new entry against October with its own approvals.",
};

export const postCloseAdjustment = {
  entryId: "JE-2026-0719",
  title: "Unapproved change order margin reversal, JOB-114 Northgate Logistics Centre",
  amount: "$74,000",
  status: "Awaiting approval",
  detail:
    "Change order CO-114-07 was priced at $512,000 and the full amount was recognized in October WIP revenue on JOB-114, against costs of $438,000. The owner, Northgate Industrial Developments, has not approved the change order, so under company policy the revenue is constrained to costs incurred. Alfie prepared JE-2026-0719 reversing the $74,000 margin.",
  approvals:
    "Needs Controller review and CFO approval, because it is above the $10,000 post-close adjustment threshold.",
  preparedBy: "Prepared by Alfie, from the WIP review",
};

export const closeRoles = [
  {
    role: "Project Accountant",
    desc: "Maintains job cost records, prepares WIP schedules and progress billing support, and drafts journal entries. Cannot post entries or approve their own work.",
  },
  {
    role: "Senior Project Accountant",
    desc: "Owns the job close calendar, reviews job cost and WIP tasks and reconciliations, and signs off job trial balances for consolidation.",
  },
  {
    role: "AP / AR Specialist",
    desc: "Owns subledger cutoffs for payables and receivables, including subcontractor draws and retainage schedules. Cannot approve payments beyond configured authority.",
  },
  {
    role: "Controller",
    desc: "Reviews close tasks, reconciliations and journal entries, approves post-close adjustments jointly with the CFO above $10,000, and owns the consolidation.",
  },
  {
    role: "VP Finance",
    desc: "Owns the group close calendar, reviews entity and group reporting, and records the period lock once every task is complete and signed off.",
  },
  {
    role: "CFO",
    desc: "Approves material post-close adjustments and the final financial statements, and reviews covenant and surety reporting before it is issued.",
  },
] as const;

// Route content for the Close page header. World-specific narrative lives
// here so the route stays world-agnostic.
export const closeDescription =
  "Month end close for Ridgeline Group, managed as a controlled process with owners, due dates, approvals and reconciliation status across all three entities and every active job.";
