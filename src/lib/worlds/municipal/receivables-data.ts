import type { ArAuditEvent, ArCustomer, ArCurrency, CustomerStatus } from "@/lib/worlds/enterprise/receivables-data";

export type { ArAuditEvent, ArCustomer, ArCurrency, ArInvoice, ArPayment, CustomerStatus, InvoiceStatus } from "@/lib/worlds/enterprise/receivables-data";
export type { CustomerDoc, CustomerReply, DocSection } from "@/lib/worlds/enterprise/receivables-data";

// Illustrative sample data for the City of Hallowfield. Accounts are
// property tax and utility accounts, not trade customers. Figures follow
// INDUSTRY_BRIEFS.md: tax arrears over 90 days total $2.4M and utility
// arrears total $612K across the accounts below.

export const customerStatuses: readonly CustomerStatus[] = ["Current", "Watch", "Overdue", "Credit Hold Recommended", "On Hold"];

export const customers: ArCustomer[] = [
  {
    id: "CUS-8101", name: "Hallowfield Crossing Retail Inc.", entity: "General Fund", segment: "Commercial property tax", status: "Overdue", currency: "CAD",
    openBalance: 286_000, current: 0, days1to30: 0, days31to60: 0, over60: 286_000,
    creditLimit: 400_000, terms: "Tax instalments", owner: "Lisa Fournier", contact: "M. Delacroix, Property Manager",
    oldestInvoiceDays: 688, lastPayment: "Jun 18, 2026", lastPaymentAmount: 42_000,
    creditNote: "Retail plaza tax account, roll 14-22-010-11800. Arrears of $286,000 span the 2024, 2025 and 2026 tax years, and interest continues to accrue. Under Ontario rules a tax arrears certificate can be registered once taxes have been owing for two years, which this account reaches in January 2027. Alfie recommends a formal arrears notice and a payment plan offer before the certificate date.",
    invoices: [
      { id: "TAX-2024-11800", issued: "Dec 28, 2024", due: "Jan 31, 2025", amount: 118_000, ageDays: 688, status: "Overdue", description: "2024 final tax balance, roll 14-22-010-11800" },
      { id: "TAX-2025-11800", issued: "Dec 30, 2025", due: "Jan 30, 2026", amount: 104_000, ageDays: 323, status: "Overdue", description: "2025 tax balance after partial payments, roll 14-22-010-11800" },
      { id: "TAX-2026-11800", issued: "Aug 14, 2026", due: "Sep 30, 2026", amount: 64_000, ageDays: 96, status: "Overdue", description: "2026 final instalments, roll 14-22-010-11800" },
    ],
    payments: [
      { date: "Jun 18, 2026", amount: 42_000, method: "EFT", appliedTo: "TAX-2025-11800", note: "Partial payment against the 2025 balance" },
      { date: "Nov 12, 2025", amount: 38_500, method: "Cheque", appliedTo: "TAX-2024-11800", note: "Partial payment against the 2024 balance" },
    ],
  },
  {
    id: "CUS-8102", name: "Airport Road Industrial Holdings", entity: "General Fund", segment: "Industrial property tax", status: "Overdue", currency: "CAD",
    openBalance: 912_000, current: 0, days1to30: 0, days31to60: 0, over60: 912_000,
    creditLimit: 1_200_000, terms: "Tax instalments", owner: "Lisa Fournier", contact: "J. Whitaker, Asset Manager",
    oldestInvoiceDays: 323, lastPayment: "Mar 9, 2026", lastPaymentAmount: 120_000,
    creditNote: "Largest single tax arrears account at $912,000 across three industrial rolls. The owner advises a refinancing is in progress. Alfie recommends a formal arrears notice now, with the tax sale timeline set out in writing, rather than waiting on the refinancing.",
    invoices: [
      { id: "TAX-2025-20410", issued: "Dec 30, 2025", due: "Jan 30, 2026", amount: 412_000, ageDays: 323, status: "Overdue", description: "2025 tax balance, industrial rolls 14-22-030-20410 to 20430" },
      { id: "TAX-2026-20410", issued: "Feb 12, 2026", due: "Mar 31, 2026", amount: 286_000, ageDays: 279, status: "Overdue", description: "2026 interim instalments, industrial rolls" },
      { id: "TAX-2026-20420", issued: "Aug 14, 2026", due: "Sep 30, 2026", amount: 214_000, ageDays: 96, status: "Overdue", description: "2026 final instalments, industrial rolls" },
    ],
    payments: [
      { date: "Mar 9, 2026", amount: 120_000, method: "EFT", appliedTo: "TAX-2025-20410", note: "Partial payment against the 2025 balance" },
      { date: "Sep 18, 2025", amount: 210_000, method: "EFT", appliedTo: "TAX-2024-20410", note: "2024 balance cleared" },
    ],
  },
  {
    id: "CUS-8103", name: "Elmwood Development Corp.", entity: "General Fund", segment: "Vacant land tax", status: "On Hold", currency: "CAD",
    openBalance: 716_000, current: 0, days1to30: 0, days31to60: 0, over60: 716_000,
    creditLimit: 900_000, terms: "Tax instalments", owner: "Lisa Fournier", contact: "R. Sandhu, Development Manager",
    oldestInvoiceDays: 323, lastPayment: "Oct 30, 2026", lastPaymentAmount: 25_000,
    creditNote: "Vacant development land, $716,000 in arrears. A written payment plan is in place at $25,000 per month while a subdivision application proceeds, and the October payment was made on schedule. Alfie recommends monitoring the plan monthly; a missed payment moves the account back to formal arrears steps.",
    invoices: [
      { id: "TAX-2025-31775", issued: "Dec 30, 2025", due: "Jan 30, 2026", amount: 402_000, ageDays: 323, status: "Overdue", description: "2025 tax balance, vacant land roll 14-22-041-31775" },
      { id: "TAX-2026-31775", issued: "Aug 14, 2026", due: "Sep 30, 2026", amount: 314_000, ageDays: 96, status: "Overdue", description: "2026 instalments, vacant land roll 14-22-041-31775" },
    ],
    payments: [
      { date: "Oct 30, 2026", amount: 25_000, method: "Pre-authorized debit", appliedTo: "TAX-2025-31775", note: "Payment plan instalment, on schedule" },
      { date: "Sep 30, 2026", amount: 25_000, method: "Pre-authorized debit", appliedTo: "TAX-2025-31775", note: "Payment plan instalment, on schedule" },
    ],
  },
  {
    id: "CUS-8104", name: "Parkway Plaza Holdings", entity: "General Fund", segment: "Commercial property tax", status: "Overdue", currency: "CAD",
    openBalance: 486_000, current: 0, days1to30: 0, days31to60: 0, over60: 486_000,
    creditLimit: 650_000, terms: "Tax instalments", owner: "Lisa Fournier", contact: "S. Ouellette, Property Accountant",
    oldestInvoiceDays: 279, lastPayment: "Aug 21, 2026", lastPaymentAmount: 60_000,
    creditNote: "Commercial plaza tax account, $486,000 in arrears across the 2026 interim and final instalments. Two anchor tenants closed in the spring and the owner is marketing the units. Alfie recommends an arrears notice with a payment plan offer before year-end.",
    invoices: [
      { id: "TAX-2026-09220", issued: "Feb 12, 2026", due: "Mar 31, 2026", amount: 272_000, ageDays: 279, status: "Overdue", description: "2026 interim instalments, roll 14-22-008-09220" },
      { id: "TAX-2026-09221", issued: "Aug 14, 2026", due: "Sep 30, 2026", amount: 214_000, ageDays: 96, status: "Overdue", description: "2026 final instalments, roll 14-22-008-09220" },
    ],
    payments: [
      { date: "Aug 21, 2026", amount: 60_000, method: "EFT", appliedTo: "TAX-2026-09220", note: "Partial payment against interim instalments" },
      { date: "Jan 29, 2026", amount: 238_000, method: "EFT", appliedTo: "TAX-2025-09220", note: "2025 balance cleared" },
    ],
  },
  {
    id: "CUS-8105", name: "Riverside Condominium Corporation No. 412", entity: "Water and Wastewater", segment: "Condominium utility", status: "Overdue", currency: "CAD",
    openBalance: 264_000, current: 0, days1to30: 0, days31to60: 0, over60: 264_000,
    creditLimit: 350_000, terms: "Net 30 utility billing", owner: "Lisa Fournier", contact: "Condominium manager, on file",
    oldestInvoiceDays: 147, lastPayment: "Jul 24, 2026", lastPaymentAmount: 31_000,
    creditNote: "Bulk water and wastewater account for a 240 unit condominium, $264,000 in arrears after a leak dispute over summer consumption. The meter test came back accurate in October. Alfie recommends a payment plan over the winter, since service interruption is not a practical remedy for a residential building.",
    invoices: [
      { id: "UTL-2026-06", issued: "Jun 22, 2026", due: "Jul 22, 2026", amount: 118_000, ageDays: 147, status: "Overdue", description: "June water and wastewater billing, bulk meter" },
      { id: "UTL-2026-07", issued: "Jul 21, 2026", due: "Aug 20, 2026", amount: 84_000, ageDays: 118, status: "Overdue", description: "July water and wastewater billing, bulk meter" },
      { id: "UTL-2026-08", issued: "Aug 21, 2026", due: "Sep 20, 2026", amount: 62_000, ageDays: 87, status: "Overdue", description: "August water and wastewater billing, bulk meter" },
    ],
    payments: [
      { date: "Jul 24, 2026", amount: 31_000, method: "EFT", appliedTo: "UTL-2026-05", note: "May billing paid in full" },
      { date: "Jun 26, 2026", amount: 29_400, method: "EFT", appliedTo: "UTL-2026-04", note: "April billing paid in full" },
    ],
  },
  {
    id: "CUS-8106", name: "Hallowfield Food Processing Ltd.", entity: "Water and Wastewater", segment: "Industrial utility", status: "Watch", currency: "CAD",
    openBalance: 348_000, current: 0, days1to30: 0, days31to60: 0, over60: 348_000,
    creditLimit: 500_000, terms: "Net 30 utility billing", owner: "Lisa Fournier", contact: "Plant controller, on file",
    oldestInvoiceDays: 133, lastPayment: "Oct 30, 2026", lastPaymentAmount: 40_000,
    creditNote: "Industrial water and wastewater account, $348,000 in arrears. A payment plan at $40,000 per month started in October and the first payment was made on schedule. Alfie recommends monitoring the plan and current billings together, since arrears only clear if new billings stay current.",
    invoices: [
      { id: "UTL-2026-07F", issued: "Jul 6, 2026", due: "Aug 5, 2026", amount: 164_000, ageDays: 133, status: "Overdue", description: "June industrial water and wastewater billing" },
      { id: "UTL-2026-08F", issued: "Aug 4, 2026", due: "Sep 3, 2026", amount: 112_000, ageDays: 104, status: "Overdue", description: "July industrial water and wastewater billing" },
      { id: "UTL-2026-09F", issued: "Sep 4, 2026", due: "Oct 4, 2026", amount: 72_000, ageDays: 73, status: "Overdue", description: "August industrial water and wastewater billing, part paid under the plan" },
    ],
    payments: [
      { date: "Oct 30, 2026", amount: 40_000, method: "EFT", appliedTo: "UTL-2026-09F", note: "First payment plan instalment, on schedule" },
      { date: "Jul 28, 2026", amount: 96_000, method: "EFT", appliedTo: "UTL-2026-06F", note: "May billing paid in full" },
    ],
  },
  {
    id: "CUS-8107", name: "Hallowfield District School Board", entity: "Water and Wastewater", segment: "Public sector utility", status: "Current", currency: "CAD",
    openBalance: 96_000, current: 58_000, days1to30: 38_000, days31to60: 0, over60: 0,
    creditLimit: 250_000, terms: "Net 30 utility billing", owner: "Lisa Fournier", contact: "Business services, on file",
    oldestInvoiceDays: 26, lastPayment: "Nov 3, 2026", lastPaymentAmount: 41_200,
    creditNote: "Utility accounts for board facilities across the City. Pays monthly inside terms. No action recommended.",
    invoices: [
      { id: "UTL-2026-10S", issued: "Oct 21, 2026", due: "Nov 20, 2026", amount: 38_000, ageDays: 26, status: "Open", description: "September utility billing, board facilities" },
      { id: "UTL-2026-11S", issued: "Nov 5, 2026", due: "Dec 5, 2026", amount: 58_000, ageDays: 11, status: "Current", description: "October utility billing, board facilities" },
    ],
    payments: [
      { date: "Nov 3, 2026", amount: 41_200, method: "EFT", appliedTo: "UTL-2026-09S", note: "August billing paid in full" },
      { date: "Oct 6, 2026", amount: 36_800, method: "EFT", appliedTo: "UTL-2026-08S", note: "July billing paid in full" },
    ],
  },
  {
    id: "CUS-8108", name: "County of Hallowfield", entity: "General Fund", segment: "Municipal partner", status: "Current", currency: "CAD",
    openBalance: 210_000, current: 128_000, days1to30: 82_000, days31to60: 0, over60: 0,
    creditLimit: 400_000, terms: "Net 30", owner: "Lisa Fournier", contact: "County finance department",
    oldestInvoiceDays: 23, lastPayment: "Oct 29, 2026", lastPaymentAmount: 96_000,
    creditNote: "Shared services billings to the County, including winter maintenance on boundary roads and library services. Pays on the County monthly cycle inside terms. No action recommended.",
    invoices: [
      { id: "SS-2026-10", issued: "Oct 24, 2026", due: "Nov 23, 2026", amount: 82_000, ageDays: 23, status: "Open", description: "September shared services billing" },
      { id: "SS-2026-11", issued: "Nov 7, 2026", due: "Dec 7, 2026", amount: 128_000, ageDays: 9, status: "Current", description: "October shared services billing" },
    ],
    payments: [
      { date: "Oct 29, 2026", amount: 96_000, method: "EFT", appliedTo: "SS-2026-09", note: "August shared services paid in full" },
      { date: "Sep 30, 2026", amount: 88_000, method: "EFT", appliedTo: "SS-2026-08", note: "July shared services paid in full" },
    ],
  },
];

export const getCustomer = (id: string) => customers.find((c) => c.id === id);
export const cad = (v: number) => v.toLocaleString("en-US", { style: "currency", currency: "CAD", maximumFractionDigits: 0 });
export const usd = (v: number) => v.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
export const fmt = (v: number, c: ArCurrency) => (c === "USD" ? usd(v) : cad(v));

export const seedCustomerAudit: ArAuditEvent[] = [
  { time: "Nov 16, 09:48", actor: "Alfie", actorType: "Alfie", action: "Arrears assessment updated", source: "Tax roll aging", approval: "Not required", next: "Arrears certificate eligibility January 2027; formal notice and payment plan offer recommended" },
  { time: "Nov 14, 15:02", actor: "Alfie", actorType: "Alfie", action: "Statement of account prepared", source: "Tax account at Nov 14", approval: "Not required", next: "Ready for review" },
  { time: "Oct 6, 10:11", actor: "Lisa Fournier", actorType: "User", action: "Arrears reminder sent", source: "Tax arrears sequence", approval: "Approved", next: "Second reminder, no response recorded" },
  { time: "Jun 18, 13:26", actor: "System", actorType: "System", action: "Payment received", source: "Bank feed", approval: "Not required", next: "Partial payment applied · $42,000" },
];

export const entities: readonly string[] = ["General Fund", "Water and Wastewater", "Capital Projects"];

export const entityShortNames: Record<string, string> = {
  "General Fund": "General",
  "Water and Wastewater": "Water/Wastewater",
  "Capital Projects": "Capital",
};

export const customerSegments: readonly string[] = ["Commercial property tax", "Industrial property tax", "Vacant land tax", "Condominium utility", "Industrial utility", "Public sector utility", "Municipal partner"];

export const erpName = "City ERP";

export const flagshipCustomerId = "CUS-8101";

// The City bills in CAD only, so no fund bills in USD.
export const newCustomerDefaults = { owner: "Lisa Fournier", firstNumber: 8109, usdEntity: "" };

export const receivablesMetrics: readonly (readonly [string, string, string, boolean])[] = [["Tax Arrears Over 90 Days", "$2.4M", "4 large accounts shown", false], ["Utility Arrears", "$612K", "2 accounts, plans in motion", false], ["Largest Account", "$912K", "Airport Road Industrial Holdings", false], ["Payment Plans", "2", "Elmwood and Food Processing", true], ["Oldest Arrears", "688 days", "Hallowfield Crossing Retail", false]];

export type ReceivablesAnswer = { intro: string; note: string };

export const receivablesAnswers: { over60: ReceivablesAnswer; hold: ReceivablesAnswer; largest: ReceivablesAnswer; slowing: ReceivablesAnswer; fallback: ReceivablesAnswer } = {
  over60: { intro: "Tax arrears over 90 days total $2.4M across the four large accounts shown, and utility arrears total $612K.", note: "Airport Road Industrial Holdings is the largest at $912,000. Hallowfield Crossing Retail reaches arrears certificate eligibility in January 2027. Elmwood Development is on a payment plan that is current. Utility arrears sit with a condominium corporation after a leak dispute and an industrial account now on a payment plan." },
  hold: { intro: "Credit holds do not apply to tax accounts; the tools are arrears notices, payment plans and the tax sale process.", note: "Elmwood Development and Hallowfield Food Processing are on payment plans that are current. The accounts that need formal steps are Hallowfield Crossing Retail, ahead of its January 2027 arrears certificate date, and Airport Road Industrial Holdings, where Alfie recommends a formal notice rather than waiting on the owner's refinancing." },
  largest: { intro: "Largest open balances, ranked:", note: "Airport Road Industrial Holdings is the largest at $912,000 in tax arrears. Elmwood Development follows at $716,000 on a current payment plan, then Parkway Plaza Holdings at $486,000. Hallowfield Crossing Retail is smaller at $286,000 but is the most time sensitive, with the arrears certificate date in January 2027." },
  slowing: { intro: "2 accounts have effectively stopped paying; the public sector accounts are current.", note: "Airport Road Industrial Holdings last paid in March and Hallowfield Crossing Retail last paid in June, both partial payments. The school board and the County paid inside terms in the last three weeks." },
  fallback: { intro: "Collection priorities for this week, in order:", note: "1. Send the formal arrears notice and payment plan offer to Hallowfield Crossing Retail ahead of the January 2027 arrears certificate date. 2. Issue the formal arrears notice to Airport Road Industrial Holdings with the tax sale timeline in writing. 3. Confirm the condominium utility payment plan over the winter." },
};

export const slowingCustomerIds: readonly string[] = ["CUS-8101", "CUS-8102"];
export const priorityCustomerIds: readonly string[] = ["CUS-8101", "CUS-8102", "CUS-8103"];

import type { CustomerDoc, CustomerReply, DocSection } from "@/lib/worlds/enterprise/receivables-data";

const oldestOverdue = (c: ArCustomer) => c.invoices.filter((i) => i.status === "Overdue").sort((a, b) => b.ageDays - a.ageDays)[0];

export function collectionDraftFor(c: ArCustomer): string {
  const oldest = oldestOverdue(c);
  if (c.id === flagshipCustomerId) return `Subject: Property tax arrears, roll 14-22-010-11800, balance $286,000\n\nDear M. Delacroix,\n\nOur records show property tax arrears of $286,000 on roll 14-22-010-11800, spanning the 2024, 2025 and 2026 tax years. Interest continues to accrue on the outstanding balance. The last payment received was $42,000 on June 18, 2026.\n\nUnder Ontario rules, the City may register a tax arrears certificate once taxes have been owing for two years. This account reaches that point in January 2027, and registration starts the tax sale process. We would rather resolve the account with you before then. Please contact Lisa Fournier, Manager of Revenue, by December 12, 2026 to pay the balance or arrange a written payment plan.\n\nDonna Leclerc, Director of Finance and Treasurer, City of Hallowfield.`;
  if (c.id === "CUS-8102") return `Subject: Property tax arrears, industrial rolls, balance $912,000\n\nDear J. Whitaker,\n\nOur records show property tax arrears of $912,000 across the Airport Road industrial rolls, spanning the 2025 and 2026 tax years. The last payment received was $120,000 on March 9, 2026. We understand a refinancing is in progress.\n\nInterest continues to accrue, and the arrears will reach tax arrears certificate eligibility on the oldest balance during 2027. Please contact Lisa Fournier, Manager of Revenue, by December 12, 2026 with a payment date or a written payment plan we can rely on, so the account does not move to formal tax sale steps.\n\nDonna Leclerc, Director of Finance and Treasurer, City of Hallowfield.`;
  if (!oldest) return `Subject: Statement of account, ${c.name}\n\nHello ${c.contact.split(",")[0]},\n\nYour account is current at ${fmt(c.openBalance, c.currency)}. A statement of account is attached for your records. Thank you for keeping the account in good standing.\n\nLisa Fournier, Manager of Revenue, City of Hallowfield.`;
  return `Subject: Arrears notice, ${c.name}, balance ${fmt(c.openBalance, c.currency)}\n\nHello ${c.contact.split(",")[0]},\n\nOur records show a balance of ${fmt(c.openBalance, c.currency)} on this account, with the oldest item, ${oldest.id} for ${fmt(oldest.amount, c.currency)}, due ${oldest.due}. Interest continues to accrue on arrears. Please contact Lisa Fournier, Manager of Revenue, to pay the balance or arrange a written payment plan.\n\nLisa Fournier, Manager of Revenue, City of Hallowfield.`;
}

export function assessmentFor(c: ArCustomer): CustomerReply {
  const overdue = c.invoices.filter((i) => i.status === "Overdue");
  if (c.id === flagshipCustomerId) return {
    intro: "Hallowfield Crossing Retail Inc. owes $286,000 in property tax arrears across three tax years:",
    items: ["The 2024 balance of $118,000 is 688 days old. Under Ontario rules a tax arrears certificate can be registered once taxes have been owing for two years, which this account reaches in January 2027.", "Partial payments of $42,000 in June and $38,500 last November slowed the arrears but did not stop them growing, and interest continues to accrue.", "Registration of the certificate starts the tax sale process, with a further year for the owner to pay before a sale. A payment plan agreed now avoids that process entirely."],
    verdict: "Send the formal arrears notice with a payment plan offer before the January 2027 certificate date.",
    next: "Review the drafted notice to M. Delacroix, then issue it with a December 12 response date.",
    confidence: "High",
    sources: ["Tax roll extract", "Arrears correspondence", "Tax sale process note"],
  };
  if (c.id === "CUS-8102") return {
    intro: "Airport Road Industrial Holdings owes $912,000 in property tax arrears, the largest single account:",
    items: ["Arrears span the 2025 balance and both 2026 instalment cycles. No payment has been received since a partial $120,000 in March.", "The owner advises a refinancing is in progress, but no payment date has been committed in writing.", "The oldest balance reaches tax arrears certificate eligibility during 2027, so the timeline should be set out for the owner now."],
    verdict: "Issue the formal arrears notice with the tax sale timeline in writing; do not wait on the refinancing.",
    next: "Review the drafted notice to J. Whitaker, then issue it with a December 12 response date.",
    confidence: "High",
    sources: ["Tax roll extract", "Arrears correspondence"],
  };
  if (c.status === "On Hold") return {
    intro: `${c.name} owes ${fmt(c.openBalance, c.currency)} and is on a written payment plan:`,
    items: ["Plan payments are current, most recently at the end of October.", "Interest continues to accrue on the arrears while the plan runs, which the plan schedule already reflects.", "A missed plan payment returns the account to formal arrears steps."],
    verdict: "Monitor the plan monthly. No escalation while payments stay current.",
    next: "Confirm the November plan payment lands on schedule.",
    confidence: "High",
    sources: ["Payment plan agreement", "Tax roll extract"],
  };
  return {
    intro: `${c.name} owes ${fmt(c.openBalance, c.currency)} across ${c.invoices.length} open item${c.invoices.length === 1 ? "" : "s"}. ${overdue.length ? `${overdue.length} item${overdue.length === 1 ? " is" : "s are"} past due, the oldest at ${c.oldestInvoiceDays} days.` : "Nothing is past due."}`,
    items: c.creditNote ? [c.creditNote] : [],
    verdict: c.status === "Current" ? "No action needed. The account is in good standing." : "Monitor, with an arrears notice or payment plan discussion this month.",
    confidence: "High",
    sources: ["Account aging", "Payment history"],
  };
}

export function reviewForCustomer(c: ArCustomer): { status: string; title: string; detail: string } {
  const oldest = oldestOverdue(c);
  if (c.id === flagshipCustomerId) return { status: "Tax arrears · Certificate date Jan 2027", title: "$286,000 in arrears reaches tax arrears certificate eligibility in January", detail: "Arrears span the 2024 to 2026 tax years and the last payment was a partial $42,000 in June. Alfie drafted the formal arrears notice with a payment plan offer and a December 12 response date, ahead of the January 2027 certificate registration point." };
  if (c.id === "CUS-8102") return { status: "Tax arrears · Formal notice recommended", title: "$912,000 is the largest arrears account and no payment date is committed", detail: "The owner advises a refinancing is in progress, but nothing is in writing and no payment has arrived since March. Alfie recommends the formal arrears notice with the tax sale timeline set out." };
  if (c.status === "On Hold") return { status: "Payment plan · Current", title: "Payment plan is current; monitoring monthly", detail: `Plan payments on the ${fmt(c.openBalance, c.currency)} balance are on schedule. A missed payment returns the account to formal arrears steps.` };
  if (oldest) return { status: "Arrears review", title: `${oldest.id} for ${fmt(oldest.amount, c.currency)} is past due`, detail: `The oldest item on this account is ${oldest.ageDays} days old. Alfie has an arrears notice draft ready for your review.` };
  return { status: "Account in good standing", title: `Open balance ${fmt(c.openBalance, c.currency)}, nothing past due`, detail: "Alfie is monitoring aging and billing cycles. No action is needed on this account today." };
}

export function customerDocsFor(c: ArCustomer): { docs: CustomerDoc[]; sections: Record<string, DocSection[]> } {
  const docs: CustomerDoc[] = [
    { id: "s1", name: `statement_${c.id}.pdf`, label: "November Statement of Account", date: "Nov 14, 2026", summary: `Statement of account for ${c.name} at November 14, 2026: open balance ${fmt(c.openBalance, c.currency)} across ${c.invoices.length} items, oldest ${c.oldestInvoiceDays} days.` },
    { id: "s2", name: `account_record_${c.id}.pdf`, label: "Account Record and Terms", date: "On file", summary: `Account record for ${c.name}: ${c.segment}, terms ${c.terms}, contact ${c.contact}. Interest accrues on arrears under the City bylaw.` },
    { id: "s3", name: `arrears_process_${c.id}.pdf`, label: "Arrears and Tax Sale Process Note", date: "On file", summary: "Ontario process summary: arrears notices, payment plans, tax arrears certificate registration once taxes have been owing for two years, then a one year period to pay before a tax sale." },
    { id: "s4", name: `correspondence_${c.id}.pdf`, label: "Arrears Correspondence", date: "Nov 14, 2026", summary: `Correspondence log for ${c.name}: statements, arrears reminders and replies received from ${c.contact}.` },
  ];
  const sections: Record<string, DocSection[]> = {
    s1: [
      { heading: "Open items", body: c.invoices.map((i) => `${i.id}: ${fmt(i.amount, c.currency)}, issued ${i.issued}, due ${i.due}`).join(". ") + "." },
      { heading: "Aging", body: `Current ${fmt(c.current, c.currency)}; 1 to 30 days ${fmt(c.days1to30, c.currency)}; 31 to 60 days ${fmt(c.days31to60, c.currency)}; over 60 days ${fmt(c.over60, c.currency)}. Total open ${fmt(c.openBalance, c.currency)}.` },
    ],
    s2: [
      { heading: "Account terms", body: `Terms: ${c.terms}. Interest accrues on arrears under the City bylaw. Payment plans require a written agreement with Revenue.` },
      { heading: "Account contacts", body: `Account contact: ${c.contact}. City account owner: ${c.owner}.` },
    ],
    s3: [
      { heading: "Process timeline", body: "Arrears notices issue through the year. Once taxes have been owing for two years the City may register a tax arrears certificate, which starts the tax sale process; the owner then has one year to pay the cancellation price before the property can be sold. A payment plan agreed before registration avoids the process." },
    ],
    s4: [
      { heading: "Recent correspondence", body: c.id === flagshipCustomerId ? "October 6: second arrears reminder sent, no response recorded. November 14: Alfie flagged the January 2027 arrears certificate date and drafted the formal notice with a payment plan offer." : c.id === "CUS-8102" ? "The owner advises a refinancing is in progress; no payment date has been committed in writing. November 14: Alfie recommended the formal arrears notice with the tax sale timeline." : "Statements are issued monthly. Arrears reminders follow the standard sequence, each approved by a person before sending." },
    ],
  };
  return { docs, sections };
}

export function customerAuditFor(c: ArCustomer): ArAuditEvent[] {
  if (c.id === flagshipCustomerId) return seedCustomerAudit;
  const events: ArAuditEvent[] = [
    { time: "Nov 16, 09:48", actor: "Alfie", actorType: "Alfie", action: "Arrears assessment updated", source: "Account aging", approval: "Not required", next: c.status === "On Hold" ? "Payment plan monitoring" : c.over60 > 0 ? "Arrears notice recommended" : "Monitoring" },
    { time: "Nov 14, 15:02", actor: "Alfie", actorType: "Alfie", action: "Statement of account prepared", source: "Open items at Nov 14", approval: "Not required", next: "Ready for review" },
    ...c.payments.slice(0, 2).map((p): ArAuditEvent => ({ time: p.date, actor: "System", actorType: "System", action: "Payment received", source: "Bank feed", approval: "Not required", next: `${p.appliedTo} · ${fmt(p.amount, c.currency)}` })),
  ];
  if (c.status === "On Hold") events.splice(1, 0, { time: "Sep 24, 10:15", actor: "Lisa Fournier", actorType: "User", action: "Payment plan agreed", source: "Written plan agreement", approval: "Approved", prev: "Overdue", next: "On Hold" });
  return events;
}

export function customerReplyFor(q: string, fileNames: readonly string[], c: ArCustomer): { reply: CustomerReply; actions: string[] } {
  const p = q.toLowerCase();
  const overdue = c.invoices.filter((i) => i.status === "Overdue");
  if (fileNames.length) return { reply: { intro: `I reviewed the ${fileNames.length === 1 ? "uploaded file" : `${fileNames.length} uploaded files`} against this account. Nothing in it changes the open balance or aging.`, note: "Uploaded files are used in this conversation only and have not been added to the account record.", sources: [...fileNames] }, actions: ["Ask Follow-up"] };
  if (p.includes("tax sale") || p.includes("certificate")) return { reply: c.id === flagshipCustomerId ? { intro: "Tax sale timeline on the Hallowfield Crossing account:", fields: [["Arrears balance", "$286,000 across the 2024 to 2026 tax years"], ["Oldest arrears", "2024 balance, 688 days"], ["Certificate eligibility", "January 2027, once taxes have been owing for two years"], ["After registration", "One year for the owner to pay before a tax sale"]], note: "Registration is a formal step with legal notice requirements. A payment plan agreed before January avoids the process and keeps the plaza operating, which is the better outcome for the City as well.", verdict: "Send the formal arrears notice now with a December 12 response date.", confidence: "High", sources: ["Tax roll extract", "Tax sale process note"] } : { intro: `No tax sale step is open on ${c.name}.`, fields: [["Open balance", fmt(c.openBalance, c.currency)], ["Over 60 days", fmt(c.over60, c.currency)], ["Oldest item", `${c.oldestInvoiceDays} days`]], note: "A tax arrears certificate can be registered once taxes have been owing for two years. Alfie tracks that date for every arrears account.", confidence: "High", sources: ["Account aging", "Tax sale process note"] }, actions: ["Ask Follow-up"] };
  if (p.includes("draft") || p.includes("notice") || p.includes("reminder") || p.includes("letter")) return { reply: { intro: `Draft arrears notice to ${c.contact}, for your review before sending:`, draft: collectionDraftFor(c), note: "Nothing has been sent. Sending requires your approval, and the sent notice is logged to the account history.", sources: ["Open items", "Correspondence log"] }, actions: ["Approve and Send", "Ask Follow-up"] };
  if (p.includes("overdue") || p.includes("arrears")) return { reply: { intro: overdue.length ? `${overdue.length} item${overdue.length === 1 ? " is" : "s are"} past due on this account:` : "No items are past due on this account.", fields: overdue.map((i) => [i.id, `${fmt(i.amount, c.currency)} · due ${i.due} · ${i.ageDays} days old`] as [string, string]), verdict: overdue.length ? `${fmt(overdue.reduce((s, i) => s + i.amount, 0), c.currency)} is past due of the ${fmt(c.openBalance, c.currency)} open balance.` : "The account is current.", confidence: "High", sources: ["Open items"] }, actions: ["Draft an arrears notice.", "Ask Follow-up"] };
  if (p.includes("plan") || p.includes("credit") || p.includes("hold")) return { reply: { intro: "Account assessment:", fields: [["Open balance", fmt(c.openBalance, c.currency)], ["Account threshold", fmt(c.creditLimit, c.currency)], ["Over 60 days", fmt(c.over60, c.currency)], ["Oldest item", `${c.oldestInvoiceDays} days`], ["Status", c.status]], note: c.creditNote, verdict: c.status === "On Hold" ? "Payment plan is current. Monitor monthly." : c.over60 > 0 ? "Formal arrears steps with a payment plan offer." : "No action needed at this time.", confidence: "High", sources: ["Account record", "Aging"] }, actions: ["Ask Follow-up"] };
  if (p.includes("behaviour") || p.includes("behavior") || p.includes("paid") || p.includes("payment")) return { reply: { intro: "Recent payment behaviour:", fields: c.payments.map((pay) => [pay.date, `${fmt(pay.amount, c.currency)} · ${pay.appliedTo} · ${pay.note}`] as [string, string]), note: c.id === flagshipCustomerId ? "Partial payments in June and last November slowed the arrears without clearing them, and no payment has arrived since June." : "Payment timing is drawn from the bank feed matched to the account.", confidence: "High", sources: ["Payment history", "Bank feed"] }, actions: ["Ask Follow-up"] };
  if (p.includes("statement")) return { reply: { intro: "The November statement of account is ready in Documents.", fields: [["Open balance", fmt(c.openBalance, c.currency)], ["Items listed", `${c.invoices.length}`], ["Prepared", "November 14, 2026"]], note: "Review it in the Documents tab. Sending it to the account holder is a separate, approved step.", sources: ["Statement of account"] }, actions: ["Review Documents", "Ask Follow-up"] };
  return { reply: assessmentFor(c), actions: ["Draft an arrears notice.", "Ask Follow-up"] };
}
