import type { ArAuditEvent, ArCustomer, ArCurrency, CustomerStatus } from "@/lib/worlds/enterprise/receivables-data";

export type { ArAuditEvent, ArCustomer, ArCurrency, ArInvoice, ArPayment, CustomerStatus, InvoiceStatus } from "@/lib/worlds/enterprise/receivables-data";
export type { CustomerDoc, CustomerReply, DocSection } from "@/lib/worlds/enterprise/receivables-data";

export const customerStatuses: readonly CustomerStatus[] = ["Current", "Watch", "Overdue", "Credit Hold Recommended", "On Hold"];

export const customers: ArCustomer[] = [
  {
    id: "CUS-7201", name: "Northgate Industrial Developments", entity: "Ridgeline Builders Inc.", segment: "Industrial development", status: "Watch", currency: "CAD",
    openBalance: 1_286_000, current: 1_286_000, days1to30: 0, days31to60: 0, over60: 0,
    creditLimit: 2_000_000, terms: "Net 30", owner: "Alicia Ford", contact: "Steven Marsh, VP Development",
    oldestInvoiceDays: 104, lastPayment: "Oct 28, 2026", lastPaymentAmount: 692_000,
    creditNote: "Largest private owner account, and it is current. Progress draw #9 of $874,000 is certified on JOB-114, and retainage of $412,000 is held to substantial completion. Change order CO-114-07 ($512,000) is unapproved, is excluded from billings, and is waiting on the owner's lender. Alfie recommends monitoring, with no hold.",
    invoices: [
      { id: "DRW-114-09", issued: "Nov 10, 2026", due: "Dec 10, 2026", amount: 874_000, ageDays: 6, status: "Current", description: "Progress draw #9, JOB-114 Northgate Logistics Centre, certified November 13" },
      { id: "RET-114", issued: "Aug 4, 2026", due: "Jun 30, 2027", amount: 412_000, ageDays: 104, status: "Current", description: "Retainage held on JOB-114 draws to date, released at substantial completion" },
    ],
    payments: [
      { date: "Oct 28, 2026", amount: 692_000, method: "EFT", appliedTo: "DRW-114-08", note: "Draw #8 paid in full, 29 days after certification" },
      { date: "Sep 26, 2026", amount: 655_400, method: "EFT", appliedTo: "DRW-114-07", note: "Draw #7 paid in full, 30 days after certification" },
    ],
  },
  {
    id: "CUS-7202", name: "Harbourview Developments", entity: "Ridgeline Builders Inc.", segment: "Residential development", status: "On Hold", currency: "CAD",
    openBalance: 912_000, current: 0, days1to30: 0, days31to60: 0, over60: 912_000,
    creditLimit: 1_000_000, terms: "Net 30", owner: "Alicia Ford", contact: "Peter Aldous, Director of Finance",
    oldestInvoiceDays: 96, lastPayment: "Aug 20, 2026", lastPaymentAmount: 298_000,
    creditNote: "The full $912,000 is over 60 days. The owner's construction financing lapsed in October and draws on JOB-131 Harbourview Residences Tower B are paused. The lien preservation deadline under the Ontario Construction Act is December 12, 2026. Alfie recommends a final demand now and lien preservation before the deadline.",
    invoices: [
      { id: "DRW-131-06", issued: "Aug 12, 2026", due: "Sep 11, 2026", amount: 386_000, ageDays: 96, status: "Overdue", description: "Progress draw #6, JOB-131 Harbourview Residences Tower B" },
      { id: "DRW-131-07", issued: "Sep 3, 2026", due: "Oct 3, 2026", amount: 342_000, ageDays: 74, status: "Overdue", description: "Progress draw #7, JOB-131 Harbourview Residences Tower B" },
      { id: "DRW-131-08", issued: "Sep 14, 2026", due: "Oct 14, 2026", amount: 184_000, ageDays: 63, status: "Overdue", description: "Progress draw #8, JOB-131 Harbourview Residences Tower B" },
    ],
    payments: [
      { date: "Aug 20, 2026", amount: 298_000, method: "EFT", appliedTo: "DRW-131-05", note: "Draw #5 paid in full, 41 days after certification" },
      { date: "Jun 30, 2026", amount: 276_500, method: "EFT", appliedTo: "DRW-131-04", note: "Draw #4 paid in full, 38 days after certification" },
    ],
  },
  {
    id: "CUS-7203", name: "Lakeshore Health Authority", entity: "Ridgeline Builders Inc.", segment: "Public sector, healthcare", status: "Current", currency: "CAD",
    openBalance: 1_040_000, current: 612_000, days1to30: 428_000, days31to60: 0, over60: 0,
    creditLimit: 3_000_000, terms: "Net 30", owner: "Alicia Ford", contact: "Karen Whitfield, Capital Finance Lead",
    oldestInvoiceDays: 26, lastPayment: "Nov 6, 2026", lastPaymentAmount: 588_000,
    creditNote: "Public health authority on JOB-101 Lakeshore General Hospital Expansion. Draws pay reliably once the consultant certifies them, most recently draw #12 on November 6. No action recommended.",
    invoices: [
      { id: "DRW-101-13", issued: "Oct 21, 2026", due: "Nov 20, 2026", amount: 428_000, ageDays: 26, status: "Open", description: "Progress draw #13, JOB-101 Lakeshore General Hospital Expansion" },
      { id: "DRW-101-14", issued: "Nov 4, 2026", due: "Dec 4, 2026", amount: 612_000, ageDays: 12, status: "Current", description: "Progress draw #14, JOB-101 Lakeshore General Hospital Expansion" },
    ],
    payments: [
      { date: "Nov 6, 2026", amount: 588_000, method: "EFT", appliedTo: "DRW-101-12", note: "Draw #12 paid in full, 27 days after certification" },
      { date: "Oct 8, 2026", amount: 601_000, method: "EFT", appliedTo: "DRW-101-11", note: "Draw #11 paid in full, 28 days after certification" },
    ],
  },
  {
    id: "CUS-7204", name: "City of Riverbend", entity: "Ridgeline Builders Inc.", segment: "Municipal", status: "Current", currency: "CAD",
    openBalance: 750_000, current: 486_000, days1to30: 264_000, days31to60: 0, over60: 0,
    creditLimit: 2_500_000, terms: "Net 30", owner: "Alicia Ford", contact: "Tom Becker, Finance Director",
    oldestInvoiceDays: 23, lastPayment: "Oct 30, 2026", lastPaymentAmount: 452_000,
    creditNote: "Municipal owner on JOB-122 Riverbend Water Treatment Plant. Pays on the city's monthly cycle after certification, inside terms. No action recommended.",
    invoices: [
      { id: "DRW-122-10", issued: "Oct 24, 2026", due: "Nov 23, 2026", amount: 264_000, ageDays: 23, status: "Open", description: "Progress draw #10, JOB-122 Riverbend Water Treatment Plant" },
      { id: "DRW-122-11", issued: "Nov 7, 2026", due: "Dec 7, 2026", amount: 486_000, ageDays: 9, status: "Current", description: "Progress draw #11, JOB-122 Riverbend Water Treatment Plant" },
    ],
    payments: [
      { date: "Oct 30, 2026", amount: 452_000, method: "EFT", appliedTo: "DRW-122-09", note: "Draw #9 paid in full, 29 days after certification" },
      { date: "Sep 29, 2026", amount: 438_000, method: "EFT", appliedTo: "DRW-122-08", note: "Draw #8 paid in full, 30 days after certification" },
    ],
  },
  {
    id: "CUS-7205", name: "Elm Park District School Board", entity: "Ridgeline Builders Inc.", segment: "Public sector, education", status: "Current", currency: "CAD",
    openBalance: 382_000, current: 218_000, days1to30: 164_000, days31to60: 0, over60: 0,
    creditLimit: 1_500_000, terms: "Net 30", owner: "Alicia Ford", contact: "Grace Nolan, Business Manager",
    oldestInvoiceDays: 21, lastPayment: "Nov 3, 2026", lastPaymentAmount: 196_000,
    creditNote: "School board owner on JOB-087 Elm Park Secondary School. The account is current. Earned revenue on JOB-087 runs $386,000 ahead of billings, and the November draw was submitted late, on November 14; it is now in certification.",
    invoices: [
      { id: "DRW-087-05", issued: "Oct 26, 2026", due: "Nov 25, 2026", amount: 164_000, ageDays: 21, status: "Open", description: "Progress draw #5, JOB-087 Elm Park Secondary School" },
      { id: "DRW-087-06", issued: "Nov 14, 2026", due: "Dec 14, 2026", amount: 218_000, ageDays: 2, status: "Current", description: "Progress draw #6, JOB-087 Elm Park Secondary School, submitted November 14" },
    ],
    payments: [
      { date: "Nov 3, 2026", amount: 196_000, method: "EFT", appliedTo: "DRW-087-04", note: "Draw #4 paid in full, 28 days after certification" },
      { date: "Oct 5, 2026", amount: 188_000, method: "EFT", appliedTo: "DRW-087-03", note: "Draw #3 paid in full, 27 days after certification" },
    ],
  },
];

export const getCustomer = (id: string) => customers.find((c) => c.id === id);
export const cad = (v: number) => v.toLocaleString("en-US", { style: "currency", currency: "CAD", maximumFractionDigits: 0 });
export const usd = (v: number) => v.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
export const fmt = (v: number, c: ArCurrency) => (c === "USD" ? usd(v) : cad(v));

export const seedCustomerAudit: ArAuditEvent[] = [
  { time: "Nov 16, 09:48", actor: "Alfie", actorType: "Alfie", action: "Collection assessment updated", source: "Aging and draw history", approval: "Not required", next: "Draw #9 current; CO-114-07 excluded from billings pending owner approval" },
  { time: "Nov 14, 15:02", actor: "Alfie", actorType: "Alfie", action: "Statement of account prepared", source: "Open draws at Nov 14", approval: "Not required", next: "Ready for review" },
  { time: "Nov 13, 10:11", actor: "Alicia Ford", actorType: "User", action: "Progress draw #9 certified", source: "Consultant certificate, JOB-114", approval: "Approved", next: "DRW-114-09 · $874,000 · due Dec 10" },
  { time: "Oct 28, 13:26", actor: "System", actorType: "System", action: "Payment received", source: "RBC Bank feed", approval: "Not required", next: "DRW-114-08 paid in full · $692,000" },
  { time: "Oct 20, 09:00", actor: "Alfie", actorType: "Alfie", action: "Change order flagged", source: "CO-114-07", approval: "Pending", next: "Unapproved change order excluded from the November draw" },
];

export const entities: readonly string[] = ["Ridgeline Builders Inc.", "Ridgeline Atlantic Ltd.", "Ridgeline Constructors LLC"];

export const entityShortNames: Record<string, string> = {
  "Ridgeline Builders Inc.": "Builders",
  "Ridgeline Atlantic Ltd.": "Atlantic",
  "Ridgeline Constructors LLC": "Constructors",
};

export const customerSegments: readonly string[] = ["Industrial development", "Residential development", "Public sector, healthcare", "Municipal", "Public sector, education"];

export const erpName = "Sage 300 CRE";

export const flagshipCustomerId = "CUS-7201";

export const newCustomerDefaults = { owner: "Alicia Ford", firstNumber: 7206, usdEntity: "Ridgeline Constructors LLC" };

export const receivablesMetrics: readonly (readonly [string, string, string, boolean])[] = [["Over 60 Days", "$912K", "All Harbourview Developments", false], ["DSO", "52 days", "Draw certification cycle", true], ["Retainage Receivable", "$6.8M", "Held to substantial completion", true], ["Owners Overdue", "1", "Harbourview, draws paused", false], ["Oldest Invoice", "96 days", "Harbourview Developments", false]];

export type ReceivablesAnswer = { intro: string; note: string };

export const receivablesAnswers: { over60: ReceivablesAnswer; hold: ReceivablesAnswer; largest: ReceivablesAnswer; slowing: ReceivablesAnswer; fallback: ReceivablesAnswer } = {
  over60: { intro: "1 customer carries the entire over 60 day balance.", note: "Harbourview Developments owes $912,000 across draws #6, #7 and #8 on JOB-131, all over 60 days, after its construction financing lapsed. The lien preservation deadline is December 12, 2026. No other owner has anything over 60 days." },
  hold: { intro: "No new credit hold is recommended. One account is already paused.", note: "Draws on JOB-131 for Harbourview Developments have been paused since October, and the escalation there is the lien deadline, not a hold. Northgate Industrial Developments is monitored, not held: draw #9 is certified and current, and the account paid $692,000 in October." },
  largest: { intro: "Largest open balances, ranked:", note: "Northgate Industrial Developments is the largest at $1,286,000, of which $412,000 is retainage held to substantial completion on JOB-114. Lakeshore Health Authority follows at $1,040,000, all on certified hospital draws." },
  slowing: { intro: "1 customer has stopped paying; the public owners are paying on their normal certification cycles.", note: "Harbourview Developments last paid on August 20 and its three open draws are all over 60 days. Lakeshore, Riverbend and Elm Park each paid a draw in the last three weeks, inside terms." },
  fallback: { intro: "Collection priorities for this week, in order:", note: "1. Send the final demand to Harbourview Developments and prepare lien preservation ahead of the December 12, 2026 deadline. 2. Confirm payment timing for Northgate draw #9 and the CO-114-07 approval with the owner's lender. 3. Confirm certification of the Elm Park November draw, submitted late on November 14." },
};

export const slowingCustomerIds: readonly string[] = ["CUS-7202"];
export const priorityCustomerIds: readonly string[] = ["CUS-7201", "CUS-7202"];

import type { CustomerDoc, CustomerReply, DocSection } from "@/lib/worlds/enterprise/receivables-data";

const oldestOverdue = (c: ArCustomer) => c.invoices.filter((i) => i.status === "Overdue").sort((a, b) => b.ageDays - a.ageDays)[0];

export function collectionDraftFor(c: ArCustomer): string {
  const oldest = oldestOverdue(c);
  if (c.id === flagshipCustomerId) return `Subject: Progress draw #9 and the JOB-114 account\n\nHello Steven,\n\nThank you for the certification of progress draw #9 for $874,000 on JOB-114 Northgate Logistics Centre, certified November 13 and due December 10. Retainage of $412,000 remains held to substantial completion, as agreed.\n\nOne item to move forward together: change order CO-114-07 ($512,000) was performed in October and is excluded from our November draw while your lender's approval is pending. Could you confirm the expected approval date, so we can schedule the billing?\n\nThank you,\nDaniel Reyes, VP Finance, Ridgeline Construction Group Inc.`;
  if (c.id === "CUS-7202") return `Subject: Final demand, draws #6 to #8 on JOB-131, $912,000, and lien preservation deadline December 12, 2026\n\nHello Peter,\n\nProgress draws #6 ($386,000), #7 ($342,000) and #8 ($184,000) on JOB-131 Harbourview Residences Tower B total $912,000 and are all more than 60 days past due. Our last payment from Harbourview was received on August 20, 2026. We understand your construction financing lapsed in October, and draws have been paused since then.\n\nPlease arrange payment, or a written payment plan we can rely on, by December 5, 2026. If the balance is not resolved, Ridgeline will preserve its lien rights under the Ontario Construction Act ahead of the December 12, 2026 preservation deadline, and will pursue the balance through the contract's dispute process.\n\nDaniel Reyes, VP Finance, Ridgeline Construction Group Inc.`;
  if (!oldest) return `Subject: Statement of account, ${c.name}\n\nHello ${c.contact.split(",")[0]},\n\nYour account is current at ${fmt(c.openBalance, c.currency)} on ${c.terms} terms. A statement of account is attached for your records. Thank you for keeping the account in good standing.\n\nDaniel Reyes, VP Finance, Ridgeline Construction Group Inc.`;
  return `Subject: Payment timing for draw ${oldest.id} and the open balance of ${fmt(c.openBalance, c.currency)}\n\nHello ${c.contact.split(",")[0]},\n\nDraw ${oldest.id} for ${fmt(oldest.amount, c.currency)} was due ${oldest.due} and is still open. The total balance on the account is ${fmt(c.openBalance, c.currency)}. Could you confirm when payment will be made, or let me know if anything is holding it up?\n\nThank you,\nDaniel Reyes, VP Finance, Ridgeline Construction Group Inc.`;
}

export function assessmentFor(c: ArCustomer): CustomerReply {
  const overdue = c.invoices.filter((i) => i.status === "Overdue");
  if (c.id === flagshipCustomerId) return {
    intro: "Northgate Industrial Developments owes $1,286,000 across 2 items. The account is current; the open question is the unapproved change order:",
    items: ["Progress draw #9 for $874,000 was certified on November 13 and is due December 10, inside terms.", "Retainage of $412,000 is held to substantial completion on JOB-114. It is not past due and is released under the contract at completion.", "Change order CO-114-07 ($512,000) was performed in October but is unapproved, so it is excluded from billings; JE-2026-0719 in Accounting reverses the margin that was recognized on it."],
    verdict: "No collection action needed. Keep billing draws on certification and pursue the CO-114-07 approval with the owner's lender.",
    next: "Review the drafted note to Steven Marsh confirming draw #9 timing and the change order approval path.",
    confidence: "High",
    sources: ["Open draws", "Contract file", "WIP schedule"],
  };
  if (c.id === "CUS-7202") return {
    intro: "Harbourview Developments owes $912,000 across 3 progress draws, and the full balance is over 60 days:",
    items: ["Draws #6, #7 and #8 on JOB-131 are unpaid, the oldest at 96 days. No payment has been received since August 20.", "The owner's construction financing lapsed in October and draws have been paused since then, so the usual certification path to payment is closed.", "The lien preservation deadline under the Ontario Construction Act is December 12, 2026. Missing it would give up the lien remedy on this balance."],
    verdict: "Escalate now: send the final demand and prepare lien preservation before December 12.",
    next: "Review the final demand draft to Peter Aldous, then instruct counsel on lien preservation if payment is not arranged by December 5.",
    confidence: "High",
    sources: ["Open draws", "Contract file", "Correspondence log"],
  };
  if (c.status === "Credit Hold Recommended") return {
    intro: `${c.name} owes ${fmt(c.openBalance, c.currency)}, which is above its ${fmt(c.creditLimit, c.currency)} credit limit:`,
    items: [`The oldest invoice is ${c.oldestInvoiceDays} days old, with ${fmt(c.over60, c.currency)} over 60 days.`, "Two payment promises made for November were not kept, and the last payment was partial.", "New work continues to be billed against an account that is already over its limit."],
    verdict: "Place the account on credit hold until the over 60 day balance is cleared.",
    next: "Approve the hold, then Alfie will draft the customer notification for your review.",
    confidence: "High",
    sources: ["Open draws", "Contract file", "Payment history"],
  };
  return {
    intro: `${c.name} owes ${fmt(c.openBalance, c.currency)} across ${c.invoices.length} open item${c.invoices.length === 1 ? "" : "s"}. ${overdue.length ? `${overdue.length} item${overdue.length === 1 ? " is" : "s are"} past due, the oldest at ${c.oldestInvoiceDays} days.` : "Nothing is past due."}`,
    items: c.creditNote ? [c.creditNote] : [],
    verdict: c.status === "On Hold" ? "Draws are paused. Escalate with a final demand." : c.status === "Current" ? "No action needed. The account is in good standing." : "Monitor, with a reminder this week.",
    confidence: "High",
    sources: ["Open draws", "Payment history", "Contract file"],
  };
}

export function reviewForCustomer(c: ArCustomer): { status: string; title: string; detail: string } {
  const oldest = oldestOverdue(c);
  if (c.id === flagshipCustomerId) return { status: "Owner review · Change order pending", title: "Draw #9 for $874,000 is certified; CO-114-07 approval sits with the owner's lender", detail: "Alfie drafted a note to Steven Marsh at Northgate Industrial Developments. The account is current, draw #9 was certified on November 13, and $412,000 of retainage is held to substantial completion, so Alfie does not recommend any collection action. The November draw excludes the unapproved change order." };
  if (c.id === "CUS-7202") return { status: "Draws paused · Lien deadline Dec 12, 2026", title: "$912,000 is over 60 days and the lien preservation deadline is December 12", detail: "Harbourview's construction financing lapsed in October and no payment has been received since August 20. Alfie recommends the final demand now and lien preservation under the Ontario Construction Act before the December 12, 2026 deadline." };
  if (c.status === "Credit Hold Recommended") return { status: "Credit review · Hold recommended", title: `Alfie recommends a credit hold for ${c.name}`, detail: `The balance of ${fmt(c.openBalance, c.currency)} is above the ${fmt(c.creditLimit, c.currency)} credit limit and the oldest invoice is ${c.oldestInvoiceDays} days old. Two November payment promises were not kept.` };
  if (c.status === "On Hold") return { status: "Draws paused", title: "Draws on this account have been paused", detail: `No payment has been received since ${c.lastPayment}, and the full balance of ${fmt(c.openBalance, c.currency)} is over 60 days. Alfie recommends a final demand.` };
  if (oldest) return { status: "Collection review", title: `${oldest.id} for ${fmt(oldest.amount, c.currency)} is past due`, detail: `The oldest item on this account is ${oldest.ageDays} days old. Alfie has a collection draft ready for your review.` };
  return { status: "Account in good standing", title: `Open balance ${fmt(c.openBalance, c.currency)}, nothing past due`, detail: "Alfie is monitoring aging and draw certification. No action is needed on this account today." };
}

export function customerDocsFor(c: ArCustomer): { docs: CustomerDoc[]; sections: Record<string, DocSection[]> } {
  const docs: CustomerDoc[] = [
    { id: "s1", name: `statement_${c.id}.pdf`, label: "November Statement of Account", date: "Nov 14, 2026", summary: `Statement of account for ${c.name} at November 14, 2026: open balance ${fmt(c.openBalance, c.currency)} across ${c.invoices.length} items, oldest ${c.oldestInvoiceDays} days.` },
    { id: "s2", name: `contract_file_${c.id}.pdf`, label: "Construction Contract and Terms", date: "On file", summary: `Contract file for ${c.name}: progress draws certified monthly, terms ${c.terms}, contact ${c.contact}. Retainage is held on draws and released at substantial completion.` },
    { id: "s3", name: `master_agreement_${c.id}.pdf`, label: "Master Construction Agreement", date: "On file", summary: `Construction agreement between ${c.entity} and ${c.name}, covering scope, progress draws, change order approval, and payment terms of ${c.terms} from certification.` },
    { id: "s4", name: `correspondence_${c.id}.pdf`, label: "Collection and Lien Correspondence", date: "Nov 14, 2026", summary: `Correspondence log for ${c.name}: statements and reminders sent, certification exchanges, and replies received from ${c.contact}.` },
  ];
  const sections: Record<string, DocSection[]> = {
    s1: [
      { heading: "Open items", body: c.invoices.map((i) => `${i.id}: ${fmt(i.amount, c.currency)}, issued ${i.issued}, due ${i.due}`).join(". ") + "." },
      { heading: "Aging", body: `Current ${fmt(c.current, c.currency)}; 1 to 30 days ${fmt(c.days1to30, c.currency)}; 31 to 60 days ${fmt(c.days31to60, c.currency)}; over 60 days ${fmt(c.over60, c.currency)}. Total open ${fmt(c.openBalance, c.currency)}.` },
    ],
    s2: [
      { heading: "Draw and retainage terms", body: `Progress draws are certified monthly by the project consultant and payable ${c.terms.toLowerCase()} from certification. Retainage is held on each draw and released at substantial completion. Unapproved change orders are not billable.` },
      { heading: "Account contacts", body: `Owner contact: ${c.contact}. Ridgeline account owner: ${c.owner}.` },
    ],
    s3: [
      { heading: "Payment terms", body: `Certified draws are payable ${c.terms.toLowerCase()} from certification. Change orders require written owner approval before the work is billable.` },
    ],
    s4: [
      { heading: "Recent correspondence", body: c.id === flagshipCustomerId ? "November 13: progress draw #9 certified by the consultant. October: change order CO-114-07 performed; the owner's lender approval is still pending, and the November draw excludes it." : c.id === "CUS-7202" ? "October: the owner advised its construction financing had lapsed and draws were paused. November 14: Alfie flagged the lien preservation deadline of December 12, 2026 under the Ontario Construction Act." : "Statements are issued monthly. Reminders follow the standard sequence at 7, 21 and 35 days past due, each approved by a person before sending." },
    ],
  };
  return { docs, sections };
}

export function customerAuditFor(c: ArCustomer): ArAuditEvent[] {
  if (c.id === flagshipCustomerId) return seedCustomerAudit;
  const events: ArAuditEvent[] = [
    { time: "Nov 16, 09:48", actor: "Alfie", actorType: "Alfie", action: "Collection assessment updated", source: "Aging and draw history", approval: "Not required", next: c.status === "Credit Hold Recommended" ? "Credit hold recommended" : c.status === "On Hold" ? "Final demand and lien preservation recommended" : "Monitoring" },
    { time: "Nov 14, 15:02", actor: "Alfie", actorType: "Alfie", action: "Statement of account prepared", source: "Open draws at Nov 14", approval: "Not required", next: "Ready for review" },
    ...c.payments.slice(0, 2).map((p): ArAuditEvent => ({ time: p.date, actor: "System", actorType: "System", action: "Payment received", source: "Bank feed", approval: "Not required", next: `${p.appliedTo} paid · ${fmt(p.amount, c.currency)}` })),
  ];
  if (c.status === "On Hold") events.splice(1, 0, { time: "Oct 9, 10:15", actor: "Alicia Ford", actorType: "User", action: "Draws paused", source: "Owner financing notice", approval: "Approved", prev: "Watch", next: "On Hold" });
  return events;
}

export function customerReplyFor(q: string, fileNames: readonly string[], c: ArCustomer): { reply: CustomerReply; actions: string[] } {
  const p = q.toLowerCase();
  const overdue = c.invoices.filter((i) => i.status === "Overdue");
  if (fileNames.length) return { reply: { intro: `I reviewed the ${fileNames.length === 1 ? "uploaded file" : `${fileNames.length} uploaded files`} against this customer account. Nothing in it changes the open balance or aging.`, note: "Uploaded files are used in this conversation only and have not been added to the customer record.", sources: [...fileNames] }, actions: ["Ask Follow-up"] };
  if (p.includes("lien")) return { reply: c.id === "CUS-7202" ? { intro: "Lien position on the Harbourview account:", fields: [["Balance at risk", "$912,000 across draws #6, #7 and #8"], ["Last payment", "August 20, 2026"], ["Draws status", "Paused since October, owner financing lapsed"], ["Lien preservation deadline", "December 12, 2026, Ontario Construction Act"]], note: "Preserving the lien keeps the strongest remedy available on this balance. Alfie has the final demand drafted; counsel handles the preservation filing itself.", verdict: "Send the final demand now and prepare lien preservation before December 12.", confidence: "High", sources: ["Contract file", "Correspondence log"] } : { intro: `No lien action is open on ${c.name}. The account has no balance over 60 days, so no preservation deadline is running.`, fields: [["Open balance", fmt(c.openBalance, c.currency)], ["Over 60 days", fmt(c.over60, c.currency)]], confidence: "High", sources: ["Aging", "Contract file"] }, actions: ["Ask Follow-up"] };
  if (p.includes("draft") || p.includes("collection note") || p.includes("reminder") || p.includes("demand")) return { reply: { intro: c.id === "CUS-7202" ? `Draft final demand to ${c.contact}, for your review before sending:` : `Draft collection note to ${c.contact}, for your review before sending:`, draft: collectionDraftFor(c), note: "Nothing has been sent. Sending requires your approval, and the sent note is logged to the account history.", sources: ["Open draws", "Correspondence log"] }, actions: ["Approve and Send", "Ask Follow-up"] };
  if (p.includes("overdue")) return { reply: { intro: overdue.length ? `${overdue.length} item${overdue.length === 1 ? " is" : "s are"} past due on this account:` : "No items are past due on this account.", fields: overdue.map((i) => [i.id, `${fmt(i.amount, c.currency)} · due ${i.due} · ${i.ageDays} days old`] as [string, string]), verdict: overdue.length ? `${fmt(overdue.reduce((s, i) => s + i.amount, 0), c.currency)} is past due of the ${fmt(c.openBalance, c.currency)} open balance.` : "The account is current.", confidence: "High", sources: ["Open draws"] }, actions: ["Draft a collection note.", "Ask Follow-up"] };
  if (p.includes("retainage")) return { reply: c.id === flagshipCustomerId ? { intro: "Retainage on the Northgate account:", fields: [["Retainage held", "$412,000"], ["Basis", "10% held on JOB-114 draws to date"], ["Release", "At substantial completion of JOB-114"], ["Group position", "Retainage receivable of $6.8M across all jobs"]], note: "Retainage is not past due and does not age like a draw. It is released under the contract once substantial completion is certified.", verdict: "No action needed on retainage. Draw #9 is the live collection item.", confidence: "High", sources: ["Contract file", "WIP schedule"] } : { intro: `Retainage for ${c.name} is tracked on the job's WIP schedule rather than as an aging item; the group retainage receivable is $6.8M. Nothing on this account is past due.`, confidence: "High", sources: ["WIP schedule"] }, actions: ["Ask Follow-up"] };
  if (p.includes("credit") || p.includes("hold")) return { reply: { intro: "Credit assessment for this account:", fields: [["Open balance", fmt(c.openBalance, c.currency)], ["Credit limit", fmt(c.creditLimit, c.currency)], ["Utilization", `${Math.round((c.openBalance / c.creditLimit) * 100)}%`], ["Over 60 days", fmt(c.over60, c.currency)], ["Oldest item", `${c.oldestInvoiceDays} days`]], note: c.creditNote, verdict: c.status === "Credit Hold Recommended" ? "Place the account on credit hold." : c.status === "On Hold" ? "Draws already paused. Escalate with the final demand and lien preservation." : "No credit hold recommended at this time.", confidence: "High", sources: ["Contract file", "Aging"] }, actions: c.status === "Credit Hold Recommended" ? ["Place Credit Hold", "Ask Follow-up"] : ["Ask Follow-up"] };
  if (p.includes("behaviour") || p.includes("behavior") || p.includes("paid") || p.includes("payment")) return { reply: { intro: "Recent payment behaviour:", fields: c.payments.map((pay) => [pay.date, `${fmt(pay.amount, c.currency)} · ${pay.appliedTo} · ${pay.note}`] as [string, string]), note: c.id === "CUS-7202" ? "Payments stopped after August 20, when the owner's construction financing lapsed. Draws #6 to #8 have not been paid at all." : "Payment timing is drawn from the bank feed matched to certified draws.", confidence: "High", sources: ["Payment history", "Bank feed"] }, actions: ["Ask Follow-up"] };
  if (p.includes("statement")) return { reply: { intro: "The November statement of account is ready in Documents.", fields: [["Open balance", fmt(c.openBalance, c.currency)], ["Items listed", `${c.invoices.length}`], ["Prepared", "November 14, 2026"]], note: "Review it in the Documents tab. Sending it to the owner is a separate, approved step.", sources: ["Statement of account"] }, actions: ["Review Documents", "Ask Follow-up"] };
  return { reply: assessmentFor(c), actions: ["Draft a collection note.", "Recommend a credit action.", "Ask Follow-up"] };
}
