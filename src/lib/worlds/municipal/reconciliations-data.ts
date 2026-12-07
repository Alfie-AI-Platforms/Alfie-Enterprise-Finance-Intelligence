// Illustrative sample data for the Reconciliations module. Figures follow
// INDUSTRY_BRIEFS.md: 19 accounts, 96.1% auto-matched overall, exceptions
// led by the duplicate payment clearing difference of $41,250 and the
// lagging legacy tax billing sync.

import type { RecAccount, RecCorrectionLink, RecException } from "@/lib/worlds/enterprise/reconciliations-data";

export const recSummary = {
  accounts: 19,
  autoMatched: "96.1%",
  reconciled: 6,
  openExceptions: 5,
  note: "Auto-match rate is transaction weighted across all 19 accounts for November to date. Bank feeds are connected; the legacy tax and utility billing sync is the one lagging source, and it holds up the tax roll and utility control accounts with it.",
};

export const recAccounts: RecAccount[] = [
  { id: "RA-01", account: "General Operating Account", type: "Bank", entity: "General Fund", owner: "Karen Doyle", glBalance: "$16,240,000", sourceBalance: "$16,240,000", difference: "$0", matchedPct: 99.1, status: "Reconciled", lastActivity: "Nov 19" },
  { id: "RA-02", account: "Payroll Account", type: "Bank", entity: "General Fund", owner: "Karen Doyle", glBalance: "$1,860,000", sourceBalance: "$1,860,000", difference: "$0", matchedPct: 99.4, status: "Reconciled", lastActivity: "Nov 19" },
  { id: "RA-03", account: "Water and Wastewater Account", type: "Bank", entity: "Water and Wastewater", owner: "Karen Doyle", glBalance: "$4,720,000", sourceBalance: "$4,720,000", difference: "$0", matchedPct: 98.2, status: "Reconciled", lastActivity: "Nov 20" },
  { id: "RA-04", account: "Capital Projects Account", type: "Bank", entity: "Capital Projects", owner: "Karen Doyle", glBalance: "$9,380,000", sourceBalance: "$9,380,000", difference: "$0", matchedPct: 97.8, status: "Reconciled", lastActivity: "Nov 20" },
  { id: "RA-05", account: "Investments, ONE Investment Pool", type: "Bank", entity: "General Fund", owner: "Karen Doyle", glBalance: "$29,200,000", sourceBalance: "$29,200,000", difference: "$0", matchedPct: 100, status: "Reconciled", lastActivity: "Nov 19" },
  { id: "RA-06", account: "Duplicate Payment Clearing", type: "Clearing", entity: "General Fund", owner: "Aisha Rahman", glBalance: "$41,250", sourceBalance: "$0", difference: "$41,250", matchedPct: 91.4, status: "Exception", lastActivity: "Nov 20" },
  { id: "RA-07", account: "Tax Roll Control", type: "Subledger", entity: "General Fund", owner: "Lisa Fournier", glBalance: "$8,940,000", sourceBalance: "$8,940,000", difference: "$0", matchedPct: 95.6, status: "In Progress", lastActivity: "Nov 20" },
  { id: "RA-08", account: "Utility Billing Control", type: "Subledger", entity: "Water and Wastewater", owner: "Lisa Fournier", glBalance: "$3,180,000", sourceBalance: "$3,180,000", difference: "$0", matchedPct: 94.9, status: "In Progress", lastActivity: "Nov 20" },
  { id: "RA-09", account: "AP Control", type: "Subledger", entity: "General Fund", owner: "Aisha Rahman", glBalance: "$4,860,000", sourceBalance: "$4,860,000", difference: "$0", matchedPct: 98.0, status: "In Progress", lastActivity: "Nov 20" },
  { id: "RA-10", account: "Reserve Continuity", type: "Subledger", entity: "General Fund", owner: "Tom Bergeron", glBalance: "$46,200,000", sourceBalance: "$46,200,000", difference: "$0", matchedPct: 96.4, status: "In Progress", lastActivity: "Nov 20" },
  { id: "RA-11", account: "Debenture Debt Control", type: "Subledger", entity: "General Fund", owner: "Karen Doyle", glBalance: "$88,500,000", sourceBalance: "$88,500,000", difference: "$0", matchedPct: 99.6, status: "Reconciled", lastActivity: "Nov 19" },
  { id: "RA-12", account: "Tangible Capital Assets Control", type: "Subledger", entity: "Capital Projects", owner: "Aisha Rahman", glBalance: "$612,000,000", sourceBalance: "$612,000,000", difference: "$0", matchedPct: 97.2, status: "In Progress", lastActivity: "Nov 20" },
  { id: "RA-13", account: "Development Charges Reserve", type: "Subledger", entity: "Capital Projects", owner: "Tom Bergeron", glBalance: "$12,640,000", sourceBalance: "$12,640,000", difference: "$0", matchedPct: 95.1, status: "In Progress", lastActivity: "Nov 20" },
  { id: "RA-14", account: "Interfund Clearing", type: "Intercompany", entity: "General Fund", owner: "Karen Doyle", glBalance: "$186,300 receivable", sourceBalance: "$186,300 payable", difference: "$0", matchedPct: 93.5, status: "In Progress", lastActivity: "Nov 20" },
  { id: "RA-15", account: "HST Receivable", type: "Tax", entity: "General Fund", owner: "Aisha Rahman", glBalance: "$1,124,000", sourceBalance: "Not yet compared", difference: "Pending", matchedPct: null, status: "Not Started", lastActivity: "Nov 27 due" },
  { id: "RA-16", account: "Accrued Liabilities", type: "Accrual", entity: "General Fund", owner: "Karen Doyle", glBalance: "$2,410,000", sourceBalance: "$2,410,000", difference: "$0", matchedPct: 94.6, status: "In Progress", lastActivity: "Nov 20" },
  { id: "RA-17", account: "Prepaid Expenses", type: "Accrual", entity: "General Fund", owner: "Aisha Rahman", glBalance: "$486,200", sourceBalance: "$486,200", difference: "$0", matchedPct: 99.2, status: "In Progress", lastActivity: "Nov 19" },
  { id: "RA-18", account: "Payroll Clearing", type: "Payroll", entity: "General Fund", owner: "Aisha Rahman", glBalance: "$642,800", sourceBalance: "$642,800", difference: "$0", matchedPct: 99.3, status: "In Progress", lastActivity: "Nov 20" },
  { id: "RA-19", account: "Library Board Clearing", type: "Clearing", entity: "General Fund", owner: "Karen Doyle", glBalance: "$318,400", sourceBalance: "$318,400", difference: "$0", matchedPct: 96.7, status: "In Progress", lastActivity: "Nov 20" },
];

export const recExceptions: RecException[] = [
  {
    id: "EX-01",
    account: "Duplicate Payment Clearing",
    amount: "$41,250",
    age: "7 days",
    title: "Duplicate payment clearing difference of $41,250",
    detail:
      "Northfield Winter Services invoice WS-2291, $41,250, was paid by EFT on October 14 and again by cheque on October 21, when the legacy billing system still showed it as unpaid during the cutover week. Alfie has prepared the correction as JE-2026-3318, recording the recovery receivable and reversing the duplicate expense, with a draft recovery letter to the vendor. The clearing balance goes to nil when the entry posts.",
    owner: "Aisha Rahman",
    status: "In review",
  },
  {
    id: "EX-02",
    account: "Tax Roll Control",
    amount: "Not yet known",
    age: "4 days",
    title: "Legacy tax billing sync is lagging",
    detail:
      "The legacy tax and utility billing sync has not delivered payment and adjustment files for 4 days, so the tax roll and utility control accounts agree to the City ERP but the most recent taxpayer payments are incomplete. The feed status is also shown in Data Sources; once the sync recovers, the missing days land together and the accounts agree without manual work. The legacy system is being replaced in the March 2027 cutover.",
    owner: "Lisa Fournier",
    status: "Open",
  },
  {
    id: "EX-03",
    account: "Utility Billing Control",
    amount: "$9,640",
    age: "6 days",
    title: "Unapplied utility payments of $9,640",
    detail:
      "Utility payments totalling $9,640 were received without account references during the billing cutover. Alfie matched most of the amount to open accounts by amount and date, but applying cash to a resident's account needs a person to confirm, so the balance stays unapplied until Revenue confirms each match.",
    owner: "Lisa Fournier",
    status: "Open",
  },
  {
    id: "EX-04",
    account: "General Operating Account",
    amount: "$385",
    age: "3 days",
    title: "Duplicate bank service charge",
    detail:
      "The November account service charge appears twice on the operating account statement. Karen Doyle has raised it with the bank; the duplicate is expected to be reversed by the bank rather than adjusted in the GL.",
    owner: "Karen Doyle",
    status: "Open",
  },
  {
    id: "EX-05",
    account: "AP Control",
    amount: "$12,480",
    age: "8 days",
    title: "Stale outstanding cheques of $12,480",
    detail:
      "Three vendor cheques totalling $12,480 have been outstanding for more than six months. Alfie has listed them with the payees and issue dates; Finance will contact the vendors and reissue or void following the City's stale cheque procedure.",
    owner: "Aisha Rahman",
    status: "In review",
  },
];

export const alfieRecNotes = [
  "Matching runs continuously as feeds arrive. This week Alfie auto-matched 96.1% of November lines; every unmatched line lands in the exceptions queue with the reason attached.",
  "The largest exception, the $41,250 duplicate payment, came from the billing system cutover: one invoice, paid once from the City ERP and once from the legacy system. Alfie prepared the recovery entry and the vendor letter; a person approves both before anything is sent.",
  "The tax roll and utility control accounts are held up by the legacy billing sync, not by the books. Once the feed recovers, the missing days of taxpayer and utility payments land together and the accounts agree without manual work.",
] as const;

// Route content for the Reconciliations page. World-specific narrative
// lives here so the route stays world-agnostic.

export const recMetaDescription =
  "Bank, fund and control account reconciliations for the City of Hallowfield, with continuous auto-matching and one exceptions queue.";

export const recDescription =
  "Every bank, fund and control account for the City of Hallowfield, matched continuously by Alfie, with one exceptions queue for the lines a person needs to look at.";

export const recRunNote =
  "Matching run completed just now. No new exceptions; the five open exceptions below are unchanged.";

export const recFlagshipPrompt = {
  label: "Explain the duplicate payment clearing difference",
  prompt: "Explain the duplicate payment clearing difference of $41,250 and how it is recovered.",
};

export const recCorrectionLink: RecCorrectionLink | null = { exceptionId: "EX-01", entryId: "JE-2026-3318" };
