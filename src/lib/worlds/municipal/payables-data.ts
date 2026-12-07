import type { Bill, BillAuditEvent, BillCurrency, BillDetail, BillReply, BillStatus } from "@/lib/worlds/enterprise/payables-data";

export type { Bill, BillAuditEvent, BillCurrency, BillPriority, BillStatus, MatchStatus } from "@/lib/worlds/enterprise/payables-data";
export type { BillDetail, BillDoc, BillMatchRow, BillPolicyRow, BillReply, DocSection } from "@/lib/worlds/enterprise/payables-data";

// Illustrative sample data for the City of Hallowfield. Figures follow
// INDUSTRY_BRIEFS.md. Alfie surfaces exception patterns with evidence and
// never claims wrongdoing; people decide what the pattern means.

export const billStatuses: readonly BillStatus[] = ["New", "Matching", "Needs Review", "Awaiting Approval", "Approved", "Scheduled", "Paid", "On Hold"];

export const bills: Bill[] = [
  { id: "BILL-8104", vendor: "Grand River Asphalt Inc.", entity: "Capital Projects", category: "Road resurfacing contract", invoiceNumber: "GRA-3082", status: "On Hold", priority: "High", owner: "Steven Park", received: "2h ago", receivedDays: 0, due: "Dec 4, 2026", dueMonth: "Dec 2026", dueDays: 18, amount: 99_200, currency: "CAD", match: "Variance", poNumber: "CT-2026-114", issues: 1 },
  { id: "BILL-8111", vendor: "Lakeshore Salt & Sand Ltd.", entity: "General Fund", category: "Winter maintenance materials", invoiceNumber: "LSS-7741", status: "On Hold", priority: "High", owner: "Aisha Rahman", received: "4h ago", receivedDays: 0, due: "Nov 27, 2026", dueMonth: "Nov 2026", dueDays: 11, amount: 18_640, currency: "CAD", match: "Duplicate held", poNumber: "PO-51208", issues: 1 },
  { id: "BILL-8112", vendor: "True North Fleet Services", entity: "General Fund", category: "Fleet maintenance", invoiceNumber: "TNF-6619", status: "Matching", priority: "Medium", owner: "Aisha Rahman", received: "1h ago", receivedDays: 0, due: "Dec 1, 2026", dueMonth: "Dec 2026", dueDays: 15, amount: 7_840, currency: "CAD", match: "No PO", issues: 1 },
  { id: "BILL-8110", vendor: "Clearwater Process Chemicals", entity: "Water and Wastewater", category: "Treatment chemicals", invoiceNumber: "CPC-44710", status: "Awaiting Approval", priority: "Medium", owner: "Aisha Rahman", received: "Yesterday", receivedDays: 1, due: "Nov 24, 2026", dueMonth: "Nov 2026", dueDays: 8, amount: 64_300, currency: "CAD", match: "Matched", poNumber: "PO-51196", issues: 0 },
  { id: "BILL-8109", vendor: "GreenScape Parks Maintenance", entity: "General Fund", category: "Parks maintenance", invoiceNumber: "GSP-2214", status: "Approved", priority: "Low", owner: "Aisha Rahman", received: "Yesterday", receivedDays: 1, due: "Nov 25, 2026", dueMonth: "Nov 2026", dueDays: 9, amount: 22_150, currency: "CAD", match: "Matched", poNumber: "PO-51188", issues: 0 },
  { id: "BILL-8108", vendor: "Civic Mutual Insurance", entity: "General Fund", category: "Insurance", invoiceNumber: "CMI-2026-11", status: "Approved", priority: "Low", owner: "Karen Doyle", received: "2d ago", receivedDays: 2, due: "Nov 30, 2026", dueMonth: "Nov 2026", dueDays: 14, amount: 142_600, currency: "CAD", match: "Matched", poNumber: "CT-2025-031", issues: 0 },
  { id: "BILL-8107", vendor: "Hallowfield Hydro", entity: "General Fund", category: "Utilities", invoiceNumber: "HH-991204", status: "Scheduled", priority: "Low", owner: "Aisha Rahman", received: "2d ago", receivedDays: 2, due: "Nov 19, 2026", dueMonth: "Nov 2026", dueDays: 3, amount: 48_920, currency: "CAD", match: "Matched", issues: 0 },
  { id: "BILL-8106", vendor: "Summit Engineering Consultants", entity: "Capital Projects", category: "Professional services", invoiceNumber: "SEC-1187", status: "Needs Review", priority: "Medium", owner: "Steven Park", received: "3d ago", receivedDays: 3, due: "Nov 26, 2026", dueMonth: "Nov 2026", dueDays: 10, amount: 38_450, currency: "CAD", match: "Variance", poNumber: "PO-51174", issues: 1 },
  { id: "BILL-8105", vendor: "Northfield Winter Services Inc.", entity: "General Fund", category: "Winter maintenance", invoiceNumber: "WS-2410", status: "Awaiting Approval", priority: "Medium", owner: "Aisha Rahman", received: "3d ago", receivedDays: 3, due: "Nov 28, 2026", dueMonth: "Nov 2026", dueDays: 12, amount: 86_300, currency: "CAD", match: "Matched", poNumber: "CT-2026-078", issues: 0 },
  { id: "BILL-8103", vendor: "Grand River Asphalt Inc.", entity: "Capital Projects", category: "Road resurfacing contract", invoiceNumber: "GRA-3017", status: "Scheduled", priority: "Medium", owner: "Steven Park", received: "Oct 30", receivedDays: 17, due: "Nov 20, 2026", dueMonth: "Nov 2026", dueDays: 4, amount: 97_900, currency: "CAD", match: "Matched", poNumber: "CT-2026-109", issues: 0 },
  { id: "BILL-8102", vendor: "Grand River Asphalt Inc.", entity: "Capital Projects", category: "Road resurfacing contract", invoiceNumber: "GRA-2940", status: "Paid", priority: "Low", owner: "Steven Park", received: "Oct 9", receivedDays: 38, due: "Oct 30, 2026", dueMonth: "Oct 2026", dueDays: -17, amount: 98_400, currency: "CAD", match: "Matched", poNumber: "CT-2026-104", issues: 0 },
  { id: "BILL-8101", vendor: "Library Systems Canada", entity: "General Fund", category: "Software", invoiceNumber: "LSC-8841", status: "New", priority: "Low", owner: "Aisha Rahman", received: "5h ago", receivedDays: 0, due: "Dec 5, 2026", dueMonth: "Dec 2026", dueDays: 19, amount: 12_480, currency: "CAD", match: "Matched", issues: 0 },
  { id: "BILL-8096", vendor: "Lakeshore Salt & Sand Ltd.", entity: "General Fund", category: "Winter maintenance materials", invoiceNumber: "LSS-7741", status: "Scheduled", priority: "Low", owner: "Aisha Rahman", received: "Oct 29", receivedDays: 18, due: "Nov 27, 2026", dueMonth: "Nov 2026", dueDays: 11, amount: 18_640, currency: "CAD", match: "Matched", poNumber: "PO-51208", issues: 0 },
];

export const getBill = (id: string) => bills.find((b) => b.id === id);
export const cad = (v: number) => v.toLocaleString("en-US", { style: "currency", currency: "CAD", maximumFractionDigits: 0 });
export const usd = (v: number) => v.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
export const fmt = (v: number, c: BillCurrency) => (c === "USD" ? usd(v) : cad(v));
export const compactFmt = (v: number, c: BillCurrency) => (v >= 1_000_000 ? `$${(v / 1_000_000).toFixed(1).replace(/\.0$/, "")}M` : fmt(v, c));

/** Approval authority under the City procurement bylaw. */
export const approverFor = (amount: number) =>
  amount > 500_000 ? "Council award" : amount > 100_000 ? "Competitive tender" : amount > 25_000 ? "Director" : "Department head";

export const seedBillAudit: BillAuditEvent[] = [
  { time: "Nov 16, 11:20", actor: "Steven Park", actorType: "User", action: "Procurement review opened", source: "Procurement work queue", result: "Payment held pending review of the three resurfacing awards; briefing note requested for the Treasurer" },
  { time: "Nov 16, 10:58", actor: "Alfie", actorType: "Alfie", action: "Award pattern check run", source: "Contract register · procurement bylaw", result: "Three awards to one vendor in five weeks, each under the $100,000 tender threshold, $295,500 combined" },
  { time: "Nov 16, 10:58", actor: "Alfie", actorType: "Alfie", action: "Duplicate check completed", source: "Vendor invoice history", result: "No duplicate found for GRA-3082" },
  { time: "Nov 16, 10:57", actor: "Alfie", actorType: "Alfie", action: "Progress billing captured", source: "Vendor invoice upload", result: "GRA-3082 · $99,200 extracted to bill file" },
  { time: "Nov 16, 09:14", actor: "System", actorType: "System", action: "Bill received", source: "Vendor feed", result: "BILL-8104 created" },
];

export const entities: readonly string[] = ["General Fund", "Water and Wastewater", "Capital Projects"];

export const entityShortNames: Record<string, string> = {
  "General Fund": "General",
  "Water and Wastewater": "Water/Wastewater",
  "Capital Projects": "Capital",
};

export const erpName = "City ERP";

export const treasurerName = "Donna Leclerc";

export const flagshipBillId = "BILL-8104";
export const duplicateBillId = "BILL-8111";

// The City reports in CAD only, so no fund bills in USD.
export const newBillDefaults = { owner: "Aisha Rahman", firstNumber: 8113, usdEntity: "" };

export const payablesMetrics: readonly (readonly [string, string, string, boolean])[] = [["Due This Week", "$1.86M", "34 bills · 3 funds", true], ["Awaiting Approval", "6", "Bylaw authority checks open", true], ["Needs Review", "5", "Procurement pattern open", true], ["Held by Alfie", "2", "Duplicate and split-award review", false], ["Payment Terms", "Net 30", "Procurement bylaw thresholds", true]];

export const payablesExamples: readonly string[] = ["Which bills need my approval?", "What is due this week?", "Show me bills with match exceptions.", "What did Alfie hold?", "Summarize payables by fund.", "Show me the Grand River Asphalt bills."];

export type PayablesAnswer = { intro: string; note: string };

export const payablesAnswers: { approval: PayablesAnswer; due: PayablesAnswer; exception: PayablesAnswer; hold: PayablesAnswer; vendor: PayablesAnswer; fallback: PayablesAnswer } = {
  approval: { intro: "2 bills in this queue are waiting on an approval decision. BILL-8104 is held pending procurement review before any approval step.", note: "Approval authority follows the procurement bylaw: department head to $25,000, Director to $100,000 with competitive quotes, competitive tender above $100,000, council award above $500,000." },
  due: { intro: "5 bills in this queue fall due by November 22.", note: "Across all three funds, $1.86M falls due this week. Vendor payments run weekly from the General Fund operating account once approval and receiving are on file." },
  exception: { intro: "4 bills have exceptions that block payment.", note: "BILL-8104: held for the split-award pattern review, three resurfacing awards of $98,400, $97,900 and $99,200 to one vendor, each under the $100,000 tender threshold. BILL-8111: duplicate held. BILL-8106: rate variance against the engineering agreement. BILL-8112: no purchase order on file, so it needs a reviewer decision before approval." },
  hold: { intro: "Alfie held 2 bills this week, for different reasons.", note: "BILL-8111 duplicates BILL-8096, the same invoice LSS-7741 for $18,640, already scheduled for November 27. BILL-8104 is held pending procurement review of the award pattern; the work itself is verified, and the question is whether three contracts under the threshold should have been one tender. Neither hold is a finding of wrongdoing; both wait on a person." },
  vendor: { intro: "3 bills from Grand River Asphalt Inc., all on the 2026 road resurfacing program.", note: "Combined $295,500 across three contracts, each awarded just under the $100,000 tender threshold within five weeks. The first is paid, the second is scheduled, and the third, BILL-8104, is held pending procurement review by Steven Park." },
  fallback: { intro: "You have 2 bills that need your attention, based on due date, amount, and open exceptions.", note: "BILL-8104 waits on the procurement review and the briefing note for you as Treasurer. BILL-8111 stays held until the duplicate is confirmed." },
};

export const payablesVendorKeywords: readonly string[] = ["grand river", "asphalt"];
export const payablesVendorName = "Grand River Asphalt Inc.";

export const billPrompts: readonly string[] = ["Summarize this bill.", "Explain the split-award pattern.", "Show me the three awards.", "What approvals are required?", "Is this bill a duplicate?", "What happens if we release the hold?", "Draft a message to the vendor.", "When should this bill be paid?"];

const currentForStatus = (s: BillStatus) => (s === "New" ? 1 : s === "Matching" ? 2 : s === "Needs Review" || s === "On Hold" ? 3 : s === "Awaiting Approval" ? 4 : s === "Approved" || s === "Scheduled" ? 5 : 6);

function flagshipDetail(bill: Bill): BillDetail {
  return {
    docs: [
      { id: "d1", name: "progress_billing_GRA-3082.pdf", label: "Vendor Progress Billing", size: "186 KB", summary: "Grand River Asphalt Inc. progress billing GRA-3082 dated November 10, 2026, under contract CT-2026-114 for the third segment of the 2026 road resurfacing program. Amount billed $99,200. Quantities verified by Public Works on November 12." },
      { id: "d2", name: "contract_award_records_2026.pdf", label: "Contract Award Records", size: "142 KB", summary: "Award records for the 2026 resurfacing program: CT-2026-104 awarded September 29 at $98,400, CT-2026-109 awarded October 20 at $97,900, and CT-2026-114 awarded November 3 at $99,200, all to Grand River Asphalt Inc. Each award sits just under the $100,000 competitive tender threshold." },
      { id: "d3", name: "procurement_bylaw_excerpt.pdf", label: "Procurement Bylaw Excerpt", size: "88 KB", summary: "Excerpt of the City procurement bylaw: department head authority to $25,000, Director authority to $100,000 with competitive quotes, competitive tender required above $100,000, council award above $500,000. Requirements must not be divided to avoid a threshold." },
      { id: "d4", name: "alfie_pattern_briefing_note.pdf", label: "Alfie Pattern Briefing Note", size: "64 KB", summary: "Briefing note prepared by Alfie for the Treasurer and the Manager of Procurement: the three awards, dates, amounts and the bylaw threshold side by side, the legitimate explanations to test (separate segments, seasonal timing, quote results), and a recommendation to hold payment on the third billing until the review is complete." },
    ],
    docSections: {
      d1: [
        { heading: "Billing detail", body: "Progress billing GRA-3082 covers resurfacing of the third program segment, milling and asphalt placement verified by Public Works inspection on November 12, 2026. Amount billed $99,200 against contract CT-2026-114." },
        { heading: "Terms", body: "Terms Net 30 from the billing date, due December 4, 2026. Payment is held pending the procurement review; the hold is on the award process question, not on the quality or quantity of the work." },
      ],
      d2: [
        { heading: "The three awards", body: "CT-2026-104: $98,400, awarded September 29, 2026, segment A. CT-2026-109: $97,900, awarded October 20, 2026, segment B. CT-2026-114: $99,200, awarded November 3, 2026, segment C. All three went to Grand River Asphalt Inc. within five weeks, each under the $100,000 tender threshold, $295,500 combined." },
        { heading: "Quote records", body: "Competitive quotes are on file for each contract individually, as the bylaw requires at Director authority. The open question is whether the program was one requirement that should have been tendered as a whole." },
      ],
      d3: [
        { heading: "Thresholds", body: "Department head to $25,000. Director to $100,000 with competitive quotes. Competitive tender above $100,000. Council award above $500,000. The bylaw also states that a requirement must not be divided into separate contracts to avoid a threshold." },
      ],
      d4: [
        { heading: "What Alfie found, and what it does not claim", body: "The pattern is consistent with a requirement divided to stay under the tender threshold. It is also consistent with three genuinely separate segments priced by the market at similar amounts, which the quote records can test. Alfie makes no finding either way. The briefing note lays out the evidence, the explanations to check, and the options: release the hold, consolidate future segments into one tender, or refer the file to Internal Audit." },
      ],
    },
    matchRows: [
      { label: "CT-2026-104 · Segment A, awarded Sep 29", invoiced: "$98,400", ordered: "Quotes on file", received: "Work verified, paid", state: "warn" },
      { label: "CT-2026-109 · Segment B, awarded Oct 20", invoiced: "$97,900", ordered: "Quotes on file", received: "Work verified, scheduled", state: "warn" },
      { label: "CT-2026-114 · Segment C, awarded Nov 3", invoiced: "$99,200", ordered: "Quotes on file", received: "Work verified, held", state: "warn" },
    ],
    matchedAmount: 0,
    heldAmount: 99_200,
    policyRows: [
      ["Tender threshold", "warn", "Pattern flagged for review", "Three awards under $100,000 to one vendor in five weeks, $295,500 combined, procurement bylaw threshold"],
      ["Competitive quotes", "ok", "On file per contract", "Quotes obtained for each award at Director authority, as the bylaw requires"],
      ["Work verification", "ok", "Quantities verified", "Public Works verified the segment C quantities on November 12, 2026"],
      ["Vendor status", "ok", "Approved vendor", "Grand River Asphalt Inc., vendor master VM-0312, banking verified"],
      ["Duplicate check", "ok", "No duplicate found", "Billing GRA-3082 has not been recorded before"],
    ],
    analysis: {
      intro: "I captured progress billing GRA-3082 from Grand River Asphalt Inc. and checked it against the contract register. The billing itself is clean. The pattern around it needs a person's review:",
      items: ["The work is verified: Public Works confirmed the segment C quantities on November 12, and the amount matches contract CT-2026-114.", "This is the third resurfacing contract awarded to the same vendor in five weeks: $98,400 on September 29, $97,900 on October 20, and $99,200 on November 3, each just under the $100,000 competitive tender threshold in the procurement bylaw.", "Combined, the three awards total $295,500 for one resurfacing program. The bylaw intends a requirement of that size to be tendered, and it states a requirement must not be divided to avoid a threshold."],
      verdict: "Held pending procurement review. This is an exception pattern with evidence, not a finding: separate segments and market pricing could explain it, and the quote records are where that gets tested.",
      next: "Steven Park reviews the award file against the briefing note. Options: release the hold, consolidate future segments into one tender, or refer the file to Internal Audit.",
      confidence: "High",
      sources: ["Progress Billing GRA-3082", "Contract Award Records 2026", "Procurement Bylaw Excerpt", "Alfie Pattern Briefing Note"],
    },
    current: 3,
    review: { status: "Held pending procurement review", title: "Three resurfacing awards just under the tender threshold", detail: "Alfie verified the work on this $99,200 billing. The question is the pattern: $98,400, $97,900 and $99,200 to one vendor in five weeks, $295,500 combined, each under the $100,000 tender threshold. Payment is held while Steven Park reviews the award file. No finding has been made." },
  };
}

function duplicateDetail(bill: Bill): BillDetail {
  return {
    docs: [
      { id: "d1", name: "invoice_LSS-7741.pdf", label: "Vendor Invoice", size: "58 KB", summary: "Lakeshore Salt & Sand Ltd. invoice LSS-7741 dated November 13, 2026, for the General Fund. Winter maintenance materials, total $18,640, purchase order PO-51208 referenced." },
      { id: "d2", name: "original_bill_BILL-8096.pdf", label: "Original Bill BILL-8096", size: "52 KB", summary: "The same invoice LSS-7741 was captured on October 29 as BILL-8096 and is scheduled for payment on November 27. Vendor, amount, invoice number and purchase order are identical." },
    ],
    docSections: {
      d1: [
        { heading: "Invoice detail", body: "Winter maintenance materials delivered to the Public Works yard in October, totalling $18,640. Invoice date November 13, 2026, terms Net 30." },
        { heading: "Capture note", body: "This copy arrived through the vendor portal resend on November 16. The invoice number, amount and purchase order match a bill already in the payment queue." },
      ],
      d2: [
        { heading: "Original capture", body: "BILL-8096 was created on October 29 from the first copy of LSS-7741. It matched against PO-51208 and the receiving record and is scheduled in the November 27 payment run." },
      ],
    },
    matchRows: [{ label: "Whole invoice", invoiced: "$18,640", ordered: "PO-51208", received: "Matched on BILL-8096", state: "warn" }],
    matchedAmount: 0,
    heldAmount: 18_640,
    policyRows: [
      ["Duplicate check", "warn", "Exact duplicate of BILL-8096", "Same vendor, invoice number, amount and purchase order"],
      ["Bill amount", "ok", "Department head level", "$18,640 is within department head authority, but the duplicate hold overrides approval routing"],
      ["Vendor status", "ok", "Approved vendor", "Lakeshore Salt & Sand Ltd., vendor master VM-0455, banking verified"],
    ],
    analysis: {
      intro: "I held this bill before it entered the payment queue. It is an exact duplicate of BILL-8096:",
      fields: [["This bill", "BILL-8111 · captured Nov 16 from a vendor portal resend"], ["Original bill", "BILL-8096 · captured Oct 29 · scheduled for Nov 27"], ["Invoice", "LSS-7741 · Lakeshore Salt & Sand Ltd."], ["Amount", "$18,640 on both bills"], ["Purchase order", "PO-51208 on both bills"]],
      verdict: "Duplicate. BILL-8096 will be paid once, on November 27.",
      next: "Confirm the duplicate so this bill is rejected from the queue, or release the hold if you believe it is a separate charge.",
      confidence: "High",
      sources: ["Vendor Invoice LSS-7741", "Bill BILL-8096", "Procurement Bylaw"],
    },
    current: 3,
    review: { status: "Held by Alfie · Duplicate", title: "This bill duplicates BILL-8096", detail: "Same vendor, invoice number LSS-7741, amount $18,640 and purchase order PO-51208. The original is already scheduled for payment on November 27, so paying this copy would pay the vendor twice." },
  };
}

function genericDetail(bill: Bill): BillDetail {
  const matched = bill.match === "Matched";
  return {
    docs: [
      { id: "d1", name: `invoice_${bill.invoiceNumber}.pdf`, label: "Vendor Invoice", size: "74 KB", summary: `${bill.vendor} invoice ${bill.invoiceNumber} for the ${bill.entity}. Category: ${bill.category}. Total ${fmt(bill.amount, bill.currency)}, due ${bill.due}.` },
      ...(bill.poNumber ? [{ id: "d2", name: `purchase_order_${bill.poNumber}.pdf`, label: "Purchase Order", size: "52 KB", summary: `Purchase order ${bill.poNumber} issued to ${bill.vendor} for the ${bill.entity}, covering this ${bill.category.toLowerCase()} charge, awarded under the procurement bylaw.` }] : []),
    ],
    docSections: {
      d1: [{ heading: "Invoice detail", body: `Invoice ${bill.invoiceNumber} from ${bill.vendor}, category ${bill.category}, total ${fmt(bill.amount, bill.currency)}, due ${bill.due}. Captured by Alfie from the vendor feed and checked against the vendor master.` }],
      ...(bill.poNumber ? { d2: [{ heading: "Order detail", body: `Purchase order ${bill.poNumber} authorizes this charge for the ${bill.entity}. Amounts on the invoice were compared line by line against the order and the receiving record during the match.` }] } : {}),
    },
    matchRows: [{ label: bill.category, invoiced: fmt(bill.amount, bill.currency), ordered: bill.poNumber ?? "No PO on file", received: matched ? "Received in full" : bill.match === "No PO" ? "Receiving not linked" : "See exceptions", state: matched ? "ok" : "warn" }],
    matchedAmount: matched ? bill.amount : 0,
    heldAmount: matched ? 0 : bill.amount,
    policyRows: [
      ["Bill amount", bill.amount > 100_000 ? "warn" : "ok", `${approverFor(bill.amount)} authority`, `${fmt(bill.amount, bill.currency)} against the procurement bylaw thresholds`],
      ["Three-way match", matched ? "ok" : "warn", matched ? "Matched in full" : bill.match, matched ? "Invoice, purchase order and receiving agree" : "An exception is open on this bill"],
      ["Vendor status", "ok", "Approved vendor", `${bill.vendor}, banking verified on the vendor master`],
      ["Duplicate check", "ok", "No duplicate found", `Invoice ${bill.invoiceNumber} has not been recorded before`],
    ],
    analysis: {
      intro: matched
        ? `I captured invoice ${bill.invoiceNumber} from ${bill.vendor} and matched it in full against ${bill.poNumber ? `purchase order ${bill.poNumber} and its receiving record` : "the recurring charge schedule"}. The duplicate check is clear and vendor banking is verified.`
        : `I captured invoice ${bill.invoiceNumber} from ${bill.vendor}. The match is not complete: ${bill.match === "No PO" ? "there is no purchase order on file for this charge, so a reviewer needs to confirm it is expected before approval." : "an exception is open on this bill."}`,
      verdict: matched ? `Ready for ${approverFor(bill.amount)} approval.` : "Not ready for approval until the exception is resolved.",
      next: matched ? "Route for approval so the bill joins the next payment run before its due date." : "Confirm the charge with the department, or return the bill to the vendor.",
      confidence: "High",
      sources: [`Vendor Invoice ${bill.invoiceNumber}`, ...(bill.poNumber ? [`Purchase Order ${bill.poNumber}`] : []), "Procurement Bylaw"],
    },
    current: currentForStatus(bill.status),
    review: matched
      ? { status: `${approverFor(bill.amount)} approval`, title: `Matched in full at ${fmt(bill.amount, bill.currency)}`, detail: `Invoice, purchase order and receiving agree for this ${bill.vendor} bill. Approval follows the procurement bylaw authority for the amount.` }
      : { status: "Exception open", title: bill.match === "No PO" ? "No purchase order on file" : "Match exception open", detail: `This ${bill.vendor} bill cannot be approved until the exception is resolved. Alfie has prepared the comparison for review.` },
  };
}

export function detailForBill(bill: Bill): BillDetail {
  if (bill.id === flagshipBillId) return flagshipDetail(bill);
  if (bill.id === duplicateBillId) return duplicateDetail(bill);
  return genericDetail(bill);
}

export function billAuditFor(bill: Bill): BillAuditEvent[] {
  if (bill.id === flagshipBillId) return seedBillAudit;
  const original = bills.find((b) => b.id !== bill.id && b.invoiceNumber === bill.invoiceNumber);
  return [
    { time: "Nov 16, 10:41", actor: "Alfie", actorType: "Alfie", action: "Three-way match run", source: bill.poNumber ?? "Charge schedule", result: bill.match === "Matched" ? "Matched in full" : `Exception: ${bill.match}` },
    { time: "Nov 16, 10:41", actor: "Alfie", actorType: "Alfie", action: "Duplicate check completed", source: "Vendor invoice history", result: bill.id === duplicateBillId && original ? `Duplicate of ${original.id} found; bill held` : "No duplicate found" },
    { time: "Nov 16, 09:02", actor: "System", actorType: "System", action: "Bill received", source: "Vendor feed", result: `${bill.id} created` },
  ];
}

export const duplicateOutcome = (bill: Bill) => "Duplicate confirmed. BILL-8111 is rejected from the payment queue and BILL-8096 remains the only payable copy of invoice LSS-7741, scheduled for November 27.";

export function billReplyFor(q: string, fileNames: readonly string[], bill: Bill, detail: BillDetail): { reply: BillReply; actions: string[] } {
  const p = q.toLowerCase();
  if (fileNames.length) return { reply: { intro: `I reviewed the ${fileNames.length === 1 ? "uploaded file" : `${fileNames.length} uploaded files`} against this bill.`, items: ["The document agrees with the vendor and fund on the bill.", "No new exception was raised; the open items on the bill are unchanged."], note: "Uploaded files are used in this conversation only and have not been added to the bill file.", confidence: "Medium", sources: [...fileNames] }, actions: ["Ask Follow-up"] };
  if (bill.id === flagshipBillId && (p.includes("pattern") || p.includes("split") || p.includes("threshold") || p.includes("bylaw"))) return { reply: { intro: "The pattern is in the award history, not in this billing:", fields: [["CT-2026-104 · Sep 29", "$98,400 · segment A · paid"], ["CT-2026-109 · Oct 20", "$97,900 · segment B · scheduled"], ["CT-2026-114 · Nov 3", "$99,200 · segment C · this bill, held"], ["Combined", "$295,500 · one resurfacing program"], ["Bylaw threshold", "$100,000 competitive tender"]], note: "Each award is under the threshold with competitive quotes on file, which the bylaw allows at Director authority. The question the review has to answer is whether the program was one requirement that should have been tendered whole. Separate segments and market pricing are legitimate explanations, and the quote records are where they get tested. Alfie makes no finding either way.", verdict: "Hold payment until Steven Park completes the procurement review.", confidence: "High", sources: ["Contract Award Records 2026", "Procurement Bylaw Excerpt", "Alfie Pattern Briefing Note"] }, actions: ["Show me the three awards.", "Ask Follow-up"] };
  if (bill.id === flagshipBillId && (p.includes("awards") || p.includes("contracts") || p.includes("three"))) return { reply: { intro: "The three resurfacing awards to Grand River Asphalt Inc.:", fields: detail.matchRows.map((r) => [r.label, `Invoiced ${r.invoiced} · ${r.ordered} · ${r.received}`] as [string, string]), verdict: "Three awards in five weeks, $295,500 combined, each under the $100,000 tender threshold.", confidence: "High", sources: ["Contract Award Records 2026"] }, actions: ["Explain the split-award pattern.", "Ask Follow-up"] };
  if (bill.id === flagshipBillId && p.includes("release")) return { reply: { intro: "Releasing the hold would pay the $99,200 on the next run:", fields: [["Paid on release", "$99,200"], ["Work status", "Verified complete by Public Works"], ["Review status", "Procurement review still open"]], note: "The hold is about the award process question, not the work. Releasing before the review closes would settle the payment while the pattern question is unanswered, which is harder to explain to council or the auditor than a short delay. The vendor can be told the billing is in review with a date for the decision.", verdict: "Keep the hold until the review concludes, then release or refer with the evidence on file.", confidence: "High", sources: ["Alfie Pattern Briefing Note", "Procurement Bylaw Excerpt"] }, actions: ["Ask Follow-up"] };
  if (p.includes("match")) return { reply: { intro: "Match detail for this bill:", fields: detail.matchRows.map((r) => [r.label, `Invoiced ${r.invoiced} · Ordered ${r.ordered} · Received ${r.received}`] as [string, string]), verdict: detail.heldAmount ? `${fmt(detail.matchedAmount, bill.currency)} matched in full; ${fmt(detail.heldAmount, bill.currency)} held.` : "Matched in full.", confidence: "High", sources: detail.analysis.sources }, actions: ["Ask Follow-up"] };
  if (p.includes("approval") || p.includes("approve")) return { reply: { intro: "Approvals for this bill under the procurement bylaw:", fields: [["Department review", `${bill.owner} · complete`], ["Procurement check", bill.id === flagshipBillId ? "Steven Park · review open" : bill.amount > 25_000 ? "Steven Park · quotes on file" : "Within department head authority"], ["Approval authority", `${approverFor(bill.amount)}${bill.id === flagshipBillId ? " · on hold pending review" : ""}`], ["Payment release", "Treasurer (Donna Leclerc) · after approval"]], note: "Bylaw thresholds: department head to $25,000, Director to $100,000 with competitive quotes, competitive tender above $100,000, council award above $500,000. Alfie cannot approve or release payments.", confidence: "High", sources: ["Procurement Bylaw"] }, actions: bill.id === flagshipBillId ? ["Ask Follow-up"] : ["Approve Bill", "Ask Follow-up"] };
  if (p.includes("duplicate")) return { reply: bill.id === duplicateBillId ? { intro: "Yes. This bill is an exact duplicate of BILL-8096:", fields: detail.analysis.fields ?? [], verdict: "Held by Alfie before it could be paid twice.", confidence: "High", sources: detail.analysis.sources } : { intro: `No. Invoice ${bill.invoiceNumber} from ${bill.vendor} appears once in the bill queue. Alfie checks vendor, invoice number, amount and purchase order on every capture.`, fields: [["Vendor", bill.vendor], ["Invoice number", bill.invoiceNumber], ["Amount", fmt(bill.amount, bill.currency)], ["Result", "No matching bill found"]], confidence: "High", sources: ["Vendor invoice history"] }, actions: ["Ask Follow-up"] };
  if (p.includes("vendor") && (p.includes("message") || p.includes("draft") || p.includes("email"))) return { reply: { intro: "Draft message to the vendor, for your review before sending:", draft: `Hello ${bill.vendor} team, We are processing invoice ${bill.invoiceNumber} for ${fmt(bill.amount, bill.currency)}.${bill.id === flagshipBillId ? " The work has been verified by Public Works. Payment is briefly held while we complete an internal procurement review of the resurfacing program awards, and we expect to confirm the payment date this week. No action is needed from you." : " We will confirm our payment timing shortly."} Thank you, Aisha Rahman, Manager of Accounting, City of Hallowfield.`, note: "Nothing has been sent. Use Message Vendor to send after review.", sources: ["Bill file"] }, actions: ["Message Vendor", "Ask Follow-up"] };
  if (p.includes("when") || p.includes("paid") || p.includes("pay")) return { reply: { intro: "Payment timing for this bill:", fields: [["Due date", bill.due], ["Payment runs", "Weekly, from the General Fund operating account"], ["Status", bill.id === flagshipBillId ? "Held pending procurement review" : "Pays in the first run after approval"], ["Terms context", "Net 30 standard vendor terms"]], note: bill.id === flagshipBillId ? "The due date is December 4, so the review has time to conclude without the City paying late. The vendor draft explains the short hold." : "Paying on the due date keeps vendor terms in good standing. There is no early payment discount on this invoice.", confidence: "High", sources: ["Bill file", "Treasury payment calendar"] }, actions: ["Ask Follow-up"] };
  return { reply: detail.analysis, actions: bill.id === duplicateBillId ? ["Confirm Duplicate", "Release Hold", "Ask Follow-up"] : bill.id === flagshipBillId ? ["Explain the split-award pattern.", "What approvals are required?", "Ask Follow-up"] : ["Show me the three-way match.", "What approvals are required?", "Ask Follow-up"] };
}
