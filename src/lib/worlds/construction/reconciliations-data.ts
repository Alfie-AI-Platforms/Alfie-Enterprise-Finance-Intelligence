// Illustrative sample data for the Reconciliations module. Figures follow
// INDUSTRY_BRIEFS.md: 23 accounts, 95.2% auto-matched overall, exceptions
// led by the equipment clearing difference of $38,600 and the lagging
// Procore daily log sync.

import type { RecAccount, RecCorrectionLink, RecException } from "@/lib/worlds/enterprise/reconciliations-data";

export const recSummary = {
  accounts: 23,
  autoMatched: "95.2%",
  reconciled: 7,
  openExceptions: 5,
  note: "Auto-match rate is transaction weighted across all 23 accounts for November to date. Bank feeds from RBC and Bank of America are connected; the Procore daily log sync is the one lagging source, and it holds up the job cost and equipment accounts with it.",
};

export const recAccounts: RecAccount[] = [
  { id: "RA-01", account: "RBC Operating CAD", type: "Bank", entity: "Builders", owner: "Brian Sweeney", glBalance: "$5,214,600", sourceBalance: "$5,214,600", difference: "$0", matchedPct: 99.2, status: "Reconciled", lastActivity: "Nov 19" },
  { id: "RA-02", account: "RBC Payroll", type: "Bank", entity: "Group", owner: "Brian Sweeney", glBalance: "$1,124,800", sourceBalance: "$1,124,800", difference: "$0", matchedPct: 99.5, status: "Reconciled", lastActivity: "Nov 19" },
  { id: "RA-03", account: "Bank of America USD", type: "Bank", entity: "Denver", owner: "Brian Sweeney", glBalance: "US$1,486,200", sourceBalance: "US$1,486,200", difference: "$0", matchedPct: 97.6, status: "In Progress", lastActivity: "Nov 20" },
  { id: "RA-04", account: "Atlantic Operating CAD", type: "Bank", entity: "Atlantic", owner: "Brian Sweeney", glBalance: "$986,400", sourceBalance: "$986,400", difference: "$0", matchedPct: 98.4, status: "Reconciled", lastActivity: "Nov 20" },
  { id: "RA-05", account: "RBC Money Market", type: "Bank", entity: "Group", owner: "Brian Sweeney", glBalance: "$3,500,000", sourceBalance: "$3,500,000", difference: "$0", matchedPct: 100, status: "Reconciled", lastActivity: "Nov 19" },
  { id: "RA-06", account: "Visa Corporate Card", type: "Card", entity: "Group", owner: "Ryan Novak", glBalance: "$24,380", sourceBalance: "$24,380", difference: "$0", matchedPct: 97.1, status: "In Progress", lastActivity: "Nov 20" },
  { id: "RA-07", account: "Equipment Clearing", type: "Clearing", entity: "Group", owner: "Alicia Ford", glBalance: "$38,600", sourceBalance: "$0", difference: "$38,600", matchedPct: 88.9, status: "Exception", lastActivity: "Nov 20" },
  { id: "RA-08", account: "AR Control", type: "Subledger", entity: "Group", owner: "Alicia Ford", glBalance: "$9,860,000", sourceBalance: "$9,860,000", difference: "$0", matchedPct: 98.3, status: "In Progress", lastActivity: "Nov 20" },
  { id: "RA-09", account: "AP Control", type: "Subledger", entity: "Group", owner: "Ryan Novak", glBalance: "$6,420,000", sourceBalance: "$6,420,000", difference: "$0", matchedPct: 98.1, status: "In Progress", lastActivity: "Nov 20" },
  { id: "RA-10", account: "WIP Control", type: "Subledger", entity: "Group", owner: "Paul Girard", glBalance: "$3,600,000 net over-billed", sourceBalance: "$3,600,000 net over-billed", difference: "$0", matchedPct: 94.7, status: "In Progress", lastActivity: "Nov 20" },
  { id: "RA-11", account: "Retainage Receivable", type: "Subledger", entity: "Group", owner: "Alicia Ford", glBalance: "$6,800,000", sourceBalance: "$6,800,000", difference: "$0", matchedPct: 96.8, status: "In Progress", lastActivity: "Nov 20" },
  { id: "RA-12", account: "Retainage Payable", type: "Subledger", entity: "Group", owner: "Ryan Novak", glBalance: "$4,100,000", sourceBalance: "$4,100,000", difference: "$0", matchedPct: 97.9, status: "In Progress", lastActivity: "Nov 20" },
  { id: "RA-13", account: "Job Cost Control", type: "Subledger", entity: "Group", owner: "Alicia Ford", glBalance: "$98,700,000", sourceBalance: "$98,700,000", difference: "$0", matchedPct: 95.4, status: "In Progress", lastActivity: "Nov 20" },
  { id: "RA-14", account: "Fixed Assets and Equipment Control", type: "Subledger", entity: "Group", owner: "Alicia Ford", glBalance: "$28,400,000", sourceBalance: "$28,400,000", difference: "$0", matchedPct: 99.0, status: "Reconciled", lastActivity: "Nov 19" },
  { id: "RA-15", account: "Intercompany, Builders and Denver", type: "Intercompany", entity: "Group", owner: "Paul Girard", glBalance: "$142,600 receivable", sourceBalance: "$142,600 payable", difference: "$0", matchedPct: 93.8, status: "In Progress", lastActivity: "Nov 20" },
  { id: "RA-16", account: "GST/HST Payable", type: "Tax", entity: "Builders", owner: "Alicia Ford", glBalance: "$386,200", sourceBalance: "Not yet compared", difference: "Pending", matchedPct: null, status: "Not Started", lastActivity: "Nov 27 due" },
  { id: "RA-17", account: "HST Payable, Atlantic", type: "Tax", entity: "Atlantic", owner: "Alicia Ford", glBalance: "$74,800", sourceBalance: "Not yet compared", difference: "Pending", matchedPct: null, status: "Not Started", lastActivity: "Nov 27 due" },
  { id: "RA-18", account: "US Sales Tax Payable", type: "Tax", entity: "Denver", owner: "Alicia Ford", glBalance: "US$41,300", sourceBalance: "Not yet compared", difference: "Pending", matchedPct: null, status: "Not Started", lastActivity: "Nov 27 due" },
  { id: "RA-19", account: "Accrued Liabilities", type: "Accrual", entity: "Group", owner: "Paul Girard", glBalance: "$1,238,000", sourceBalance: "$1,238,000", difference: "$0", matchedPct: 94.2, status: "In Progress", lastActivity: "Nov 20" },
  { id: "RA-20", account: "Prepaid Expenses", type: "Accrual", entity: "Group", owner: "Alicia Ford", glBalance: "$402,600", sourceBalance: "$402,600", difference: "$0", matchedPct: 99.3, status: "Reconciled", lastActivity: "Nov 19" },
  { id: "RA-21", account: "Wages and Labour Burden Payable", type: "Payroll", entity: "Group", owner: "Ryan Novak", glBalance: "$486,300", sourceBalance: "$486,300", difference: "$0", matchedPct: 99.4, status: "Reconciled", lastActivity: "Nov 20" },
  { id: "RA-22", account: "Bonding and Insurance Clearing", type: "Accrual", entity: "Group", owner: "Alicia Ford", glBalance: "$112,700", sourceBalance: "$112,700", difference: "$0", matchedPct: 93.6, status: "In Progress", lastActivity: "Nov 20" },
  { id: "RA-23", account: "FX Revaluation Clearing", type: "FX", entity: "Group", owner: "Paul Girard", glBalance: "$0", sourceBalance: "$0", difference: "$0", matchedPct: 91.8, status: "In Progress", lastActivity: "Nov 20" },
];

export const recExceptions: RecException[] = [
  {
    id: "EX-01",
    account: "Equipment Clearing",
    amount: "$38,600",
    age: "6 days",
    title: "Equipment clearing difference of $38,600",
    detail:
      "Internal equipment charges of $38,600 were posted to jobs from the Procore equipment logs without the matching cost entries from the equipment pool. The largest pieces sit on JOB-101 and JOB-122. No cash is involved and no correction entry is needed yet: the balance clears as the November equipment depreciation allocation (JE-2026-0721) is completed, which posts the cost side of the same charges.",
    owner: "Alicia Ford",
    status: "In review",
  },
  {
    id: "EX-02",
    account: "Job Cost Control",
    amount: "Not yet known",
    age: "3 days",
    title: "Procore daily log sync is lagging",
    detail:
      "The Procore daily log sync has not delivered labour and equipment hours for 3 days, so the job cost control account agrees to Sage 300 CRE but the field hours behind the most recent job charges are incomplete. The feed status is also shown in Data Sources; once the sync recovers, the missing days land together and the account agrees without manual work.",
    owner: "Alicia Ford",
    status: "Open",
  },
  {
    id: "EX-03",
    account: "WIP Control",
    amount: "$74,000",
    age: "9 days",
    title: "Unapproved change order margin in JOB-114 WIP revenue",
    detail:
      "The October WIP schedule for JOB-114 recognized change order CO-114-07 at its full price of $512,000 against costs of $438,000, but Northgate Industrial Developments has not approved the change order. Under company policy the revenue is constrained to costs incurred, and Alfie has prepared the correction as JE-2026-0719, reversing the $74,000 margin.",
    owner: "Paul Girard",
    status: "In review",
  },
  {
    id: "EX-04",
    account: "Bank of America USD",
    amount: "US$940",
    age: "4 days",
    title: "Duplicate bank fee on the Denver account",
    detail:
      "The November account analysis fee appears twice on the Bank of America statement for the Denver entity. Brian Sweeney has raised it with the bank; the duplicate is expected to be reversed rather than adjusted in the GL.",
    owner: "Brian Sweeney",
    status: "Open",
  },
  {
    id: "EX-05",
    account: "AR Control",
    amount: "$18,250",
    age: "7 days",
    title: "Unapplied owner payment of $18,250",
    detail:
      "A payment was received on November 10 with no remittance reference. Alfie matched it to an open Lakeshore Health Authority progress draw by amount and date, but applying cash needs a person to confirm, so it stays unapplied until Receivables confirms.",
    owner: "Alicia Ford",
    status: "Open",
  },
];

export const alfieRecNotes = [
  "Matching runs continuously as feeds arrive. This week Alfie auto-matched 95.2% of November lines; every unmatched line lands in the exceptions queue with the reason attached.",
  "The largest exception, the $38,600 equipment clearing balance, is an allocation timing item rather than an error: the internal equipment charges reached the jobs before the matching cost entries. Alfie ages each charge by job so the oldest clear first as the November allocation completes.",
  "The job cost control account is held up by the Procore sync, not by the books. Once the daily log feed recovers, the missing days of labour and equipment hours land together and the account agrees without manual work.",
] as const;

// Route content for the Reconciliations page. World-specific narrative
// lives here so the route stays world-agnostic.

export const recMetaDescription =
  "Bank, subledger and control account reconciliations for Ridgeline Group, with continuous auto-matching and one exceptions queue.";

export const recDescription =
  "Every bank, card, subledger and control account for Ridgeline Group, matched continuously by Alfie, with one exceptions queue for the lines a person needs to look at.";

export const recRunNote =
  "Matching run completed just now. No new exceptions; the five open exceptions below are unchanged.";

export const recFlagshipPrompt = {
  label: "Explain the equipment clearing difference",
  prompt: "Explain the equipment clearing difference of $38,600 and whether it needs a journal entry.",
};

export const recCorrectionLink: RecCorrectionLink | null = { exceptionId: "EX-03", entryId: "JE-2026-0719" };
