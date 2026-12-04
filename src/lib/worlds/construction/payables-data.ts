import type { Bill, BillAuditEvent, BillCurrency, BillDetail, BillReply, BillStatus } from "@/lib/worlds/enterprise/payables-data";

export type { Bill, BillAuditEvent, BillCurrency, BillPriority, BillStatus, MatchStatus } from "@/lib/worlds/enterprise/payables-data";
export type { BillDetail, BillDoc, BillMatchRow, BillPolicyRow, BillReply, DocSection } from "@/lib/worlds/enterprise/payables-data";

export const billStatuses: readonly BillStatus[] = ["New", "Matching", "Needs Review", "Awaiting Approval", "Approved", "Scheduled", "Paid", "On Hold"];

export const bills: Bill[] = [
  { id: "BILL-7204", vendor: "Apex Mechanical Inc.", entity: "Ridgeline Builders Inc.", category: "Subcontractor progress draw", invoiceNumber: "AM-3308", status: "Needs Review", priority: "High", owner: "Ryan Novak", received: "2h ago", receivedDays: 0, due: "Dec 2, 2026", dueMonth: "Dec 2026", dueDays: 16, amount: 438_600, currency: "CAD", match: "Variance", poNumber: "SC-101-07", issues: 1 },
  { id: "BILL-7211", vendor: "Summit Crane Rentals", entity: "Ridgeline Builders Inc.", category: "Equipment rental", invoiceNumber: "SCR-2291", status: "On Hold", priority: "High", owner: "Ryan Novak", received: "4h ago", receivedDays: 0, due: "Nov 27, 2026", dueMonth: "Nov 2026", dueDays: 11, amount: 23_750, currency: "CAD", match: "Duplicate held", poNumber: "PO-8841", issues: 1 },
  { id: "BILL-7212", vendor: "GTA Formwork Supplies", entity: "Ridgeline Builders Inc.", category: "Materials", invoiceNumber: "GFS-1187", status: "Matching", priority: "Medium", owner: "Alicia Ford", received: "1h ago", receivedDays: 0, due: "Dec 1, 2026", dueMonth: "Dec 2026", dueDays: 15, amount: 8_940, currency: "CAD", match: "No PO", issues: 1 },
  { id: "BILL-7210", vendor: "Rocky Mountain Steel Erectors", entity: "Ridgeline Constructors LLC", category: "Steel erection", invoiceNumber: "RMSE-2210", status: "Awaiting Approval", priority: "Medium", owner: "Ryan Novak", received: "Yesterday", receivedDays: 1, due: "Nov 24, 2026", dueMonth: "Nov 2026", dueDays: 8, amount: 64_200, currency: "USD", match: "Matched", poNumber: "PO-7712", issues: 0 },
  { id: "BILL-7209", vendor: "Apex Mechanical Inc.", entity: "Ridgeline Builders Inc.", category: "Subcontractor progress draw", invoiceNumber: "AM-3271", status: "Scheduled", priority: "Medium", owner: "Ryan Novak", received: "Yesterday", receivedDays: 1, due: "Nov 20, 2026", dueMonth: "Nov 2026", dueDays: 4, amount: 402_300, currency: "CAD", match: "Matched", poNumber: "SC-101-07", issues: 0 },
  { id: "BILL-7208", vendor: "Atlantic Ready-Mix Ltd.", entity: "Ridgeline Atlantic Ltd.", category: "Concrete supply", invoiceNumber: "ARM-90231", status: "Awaiting Approval", priority: "Medium", owner: "Alicia Ford", received: "Yesterday", receivedDays: 1, due: "Nov 23, 2026", dueMonth: "Nov 2026", dueDays: 7, amount: 57_800, currency: "CAD", match: "Matched", poNumber: "PO-3305", issues: 0 },
  { id: "BILL-7207", vendor: "Marsh Insurance Brokers", entity: "Ridgeline Builders Inc.", category: "Insurance and bonding", invoiceNumber: "MIB-447", status: "Approved", priority: "Low", owner: "Alicia Ford", received: "2d ago", receivedDays: 2, due: "Nov 25, 2026", dueMonth: "Nov 2026", dueDays: 9, amount: 128_400, currency: "CAD", match: "Matched", poNumber: "PO-8819", issues: 0 },
  { id: "BILL-7206", vendor: "Hydro One Networks", entity: "Ridgeline Builders Inc.", category: "Utilities", invoiceNumber: "INV-99120", status: "Scheduled", priority: "Low", owner: "Ryan Novak", received: "2d ago", receivedDays: 2, due: "Nov 19, 2026", dueMonth: "Nov 2026", dueDays: 3, amount: 31_260, currency: "CAD", match: "Matched", issues: 0 },
  { id: "BILL-7205", vendor: "Ellis Engineering Group", entity: "Ridgeline Builders Inc.", category: "Professional services", invoiceNumber: "EEG-118", status: "Needs Review", priority: "Medium", owner: "Alicia Ford", received: "3d ago", receivedDays: 3, due: "Nov 26, 2026", dueMonth: "Nov 2026", dueDays: 10, amount: 46_900, currency: "CAD", match: "Variance", poNumber: "PO-8790", issues: 1 },
  { id: "BILL-7203", vendor: "United Rentals", entity: "Ridgeline Builders Inc.", category: "Equipment rental", invoiceNumber: "UR-66231", status: "Paid", priority: "Low", owner: "Ryan Novak", received: "4d ago", receivedDays: 4, due: "Nov 14, 2026", dueMonth: "Nov 2026", dueDays: -2, amount: 18_750, currency: "CAD", match: "Matched", poNumber: "PO-8770", issues: 0 },
  { id: "BILL-7202", vendor: "East Coast Aggregates", entity: "Ridgeline Atlantic Ltd.", category: "Materials", invoiceNumber: "ECA-3092", status: "Paid", priority: "Low", owner: "Alicia Ford", received: "5d ago", receivedDays: 5, due: "Nov 12, 2026", dueMonth: "Nov 2026", dueDays: -4, amount: 12_480, currency: "CAD", match: "Matched", poNumber: "PO-3319", issues: 0 },
  { id: "BILL-7201", vendor: "Procore Technologies", entity: "Ridgeline Builders Inc.", category: "Software", invoiceNumber: "PRO-88410", status: "New", priority: "Low", owner: "Ryan Novak", received: "5h ago", receivedDays: 0, due: "Dec 5, 2026", dueMonth: "Dec 2026", dueDays: 19, amount: 9_600, currency: "CAD", match: "Matched", issues: 0 },
  { id: "BILL-7196", vendor: "Summit Crane Rentals", entity: "Ridgeline Builders Inc.", category: "Equipment rental", invoiceNumber: "SCR-2291", status: "Scheduled", priority: "Low", owner: "Ryan Novak", received: "Oct 29", receivedDays: 18, due: "Nov 27, 2026", dueMonth: "Nov 2026", dueDays: 11, amount: 23_750, currency: "CAD", match: "Matched", poNumber: "PO-8841", issues: 0 },
];

export const getBill = (id: string) => bills.find((b) => b.id === id);
export const cad = (v: number) => v.toLocaleString("en-US", { style: "currency", currency: "CAD", maximumFractionDigits: 0 });
export const usd = (v: number) => v.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
export const fmt = (v: number, c: BillCurrency) => (c === "USD" ? usd(v) : cad(v));
export const compactFmt = (v: number, c: BillCurrency) => (v >= 1_000_000 ? `$${(v / 1_000_000).toFixed(1).replace(/\.0$/, "")}M` : fmt(v, c));

/** Approval thresholds under the AP approval policy. Amounts are compared in CAD terms. */
export const approverFor = (amount: number) => (amount > 50_000 ? "VP Finance" : amount >= 10_000 ? "Controller" : "AP Manager");

export const seedBillAudit: BillAuditEvent[] = [
  { time: "Nov 16, 11:20", actor: "Ryan Novak", actorType: "User", action: "Exception reviewed", source: "AP work queue", result: "Verification variance confirmed with the JOB-101 site team; $31,800 held and the verified balance routed to VP Finance" },
  { time: "Nov 16, 10:58", actor: "Alfie", actorType: "Alfie", action: "Verification match run", source: "SC-101-07 · Procore site verification", result: "Progress variance: $438,600 billed against $406,800 site-verified" },
  { time: "Nov 16, 10:58", actor: "Alfie", actorType: "Alfie", action: "Duplicate check completed", source: "Vendor invoice history", result: "No duplicate found for AM-3308" },
  { time: "Nov 16, 10:57", actor: "Alfie", actorType: "Alfie", action: "Progress draw captured", source: "Subcontractor portal upload", result: "AM-3308 · $438,600 extracted to bill file" },
  { time: "Nov 16, 09:14", actor: "System", actorType: "System", action: "Bill received", source: "Subcontractor portal", result: "BILL-7204 created" },
];

export const entities: readonly string[] = ["Ridgeline Builders Inc.", "Ridgeline Atlantic Ltd.", "Ridgeline Constructors LLC"];

export const entityShortNames: Record<string, string> = {
  "Ridgeline Builders Inc.": "Builders",
  "Ridgeline Atlantic Ltd.": "Atlantic",
  "Ridgeline Constructors LLC": "Constructors",
};

export const erpName = "Sage 300 CRE";

export const treasurerName = "Brian Sweeney";

export const flagshipBillId = "BILL-7204";
export const duplicateBillId = "BILL-7211";

export const newBillDefaults = { owner: "Ryan Novak", firstNumber: 7213, usdEntity: "Ridgeline Constructors LLC" };

export const payablesMetrics: readonly (readonly [string, string, string, boolean])[] = [["Due This Week", "$2.14M", "21 bills · 3 entities", true], ["Awaiting Approval", "5", "2 need VP Finance", true], ["Needs Review", "7", "Verification exceptions open", true], ["Held by Alfie", "1", "Duplicate BILL-7211", false], ["DPO", "45 days", "Subcontractor draws on certification", true]];

export const payablesExamples: readonly string[] = ["Which bills need my approval?", "What is due this week?", "Show me bills with match exceptions.", "What did Alfie hold?", "Summarize payables by entity.", "Show me the Apex Mechanical bills."];

export type PayablesAnswer = { intro: string; note: string };

export const payablesAnswers: { approval: PayablesAnswer; due: PayablesAnswer; exception: PayablesAnswer; hold: PayablesAnswer; vendor: PayablesAnswer; fallback: PayablesAnswer } = {
  approval: { intro: "3 bills are waiting on a decision. BILL-7204 and BILL-7210 are above the $50,000 threshold, so they need you as VP Finance.", note: "Approval policy: AP Manager up to $10,000, Controller to $50,000, VP Finance above $50,000. BILL-7208 is matched and waiting in the Controller queue before it routes upward." },
  due: { intro: "5 bills in this queue fall due by November 22.", note: "Across all three entities, $2.14M falls due this week. Subcontractor draws are paid on Fridays from the RBC operating account once they are approved and the site verification is on file." },
  exception: { intro: "4 bills have match exceptions that block payment.", note: "BILL-7204: progress billed ahead of site verification by $31,800. BILL-7211: duplicate held. BILL-7205: rate variance against the engineering agreement. BILL-7212: no purchase order on file, so it needs a reviewer decision before approval." },
  hold: { intro: "Alfie held 1 bill before it could be paid twice.", note: "BILL-7211 carries the same vendor invoice number (SCR-2291), amount ($23,750) and purchase order as BILL-7196, which is already scheduled for payment on November 27. The held bill stays out of the payment run until a person confirms it is a duplicate." },
  vendor: { intro: "2 open bills from Apex Mechanical Inc., the mechanical subcontractor on JOB-101 Lakeshore General Hospital Expansion.", note: "Combined open balance $840,900. BILL-7209 (draw #7) is verified and scheduled for the November 20 payment run. BILL-7204 (draw #8) is held at a $31,800 verification variance." },
  fallback: { intro: "You have 3 bills that need your attention, based on due date, amount, and open exceptions.", note: "BILL-7204 needs your approval as VP Finance once the verification variance is decided. BILL-7211 stays held until the duplicate is confirmed." },
};

export const payablesVendorKeywords: readonly string[] = ["apex", "mechanical"];
export const payablesVendorName = "Apex Mechanical Inc.";

export const billPrompts: readonly string[] = ["Summarize this bill.", "Explain the progress variance.", "Show me the verification match.", "What approvals are required?", "Is this bill a duplicate?", "What happens if we pay the verified amount only?", "Draft a message to the vendor.", "When should this bill be paid?"];

const currentForStatus = (s: BillStatus) => (s === "New" ? 1 : s === "Matching" ? 2 : s === "Needs Review" || s === "On Hold" ? 3 : s === "Awaiting Approval" ? 4 : s === "Approved" || s === "Scheduled" ? 5 : 6);

function flagshipDetail(bill: Bill): BillDetail {
  return {
    docs: [
      { id: "d1", name: "progress_draw_AM-3308.pdf", label: "Subcontractor Progress Draw #8", size: "238 KB", summary: "Apex Mechanical Inc. progress draw application AM-3308 dated November 12, 2026, for JOB-101 Lakeshore General Hospital Expansion under subcontract SC-101-07. Work billed for the October period totals $438,600 against the schedule of values. A 10% retainage applies to the draw." },
      { id: "d2", name: "schedule_of_values_SC-101-07.pdf", label: "Schedule of Values", size: "104 KB", summary: "Schedule of values for subcontract SC-101-07: HVAC air handling units, ductwork and piping rough-in, and medical gas systems, with percent complete claimed by line for draw #8." },
      { id: "d3", name: "site_verification_report.pdf", label: "Site Verification Report", size: "96 KB", summary: "Site verification for the October period, prepared from Procore daily logs and the JOB-101 superintendent's review signed November 13, 2026: $406,800 of the billed work is verified in place. Ductwork rough-in on level 4 and part of the medical gas installation were billed ahead of work in place." },
      { id: "d4", name: "subcontract_SC-101-07_excerpt.pdf", label: "Subcontract Excerpt", size: "58 KB", summary: "Excerpt of subcontract SC-101-07 with Apex Mechanical Inc.: progress draws are payable on site-verified work only, with 10% retainage withheld and released at substantial completion of the subcontract work." },
    ],
    docSections: {
      d1: [
        { heading: "Draw lines", body: "Line 1: HVAC air handling units, $186,400 billed for the period. Line 2: ductwork and piping rough-in, $158,200. Line 3: medical gas systems, $94,000. Total billed for the period $438,600. Retainage of 10% is withheld from the verified amount under the subcontract." },
        { heading: "Terms", body: "Draw #8 covers work performed in October 2026 under subcontract SC-101-07 for JOB-101. Payment is due December 2, 2026, subject to site verification of the work billed." },
      ],
      d2: [
        { heading: "Percent complete claimed", body: "HVAC air handling units 82% complete. Ductwork and piping rough-in 64% complete. Medical gas systems 47% complete. The claimed percentages drive the amounts billed on draw #8." },
        { heading: "Contract values", body: "Subcontract SC-101-07 totals $6,240,000 across the three schedule lines. Draws #1 to #7 billed $3,912,500 to September 30, all site-verified and paid or scheduled." },
      ],
      d3: [
        { heading: "Verified work in place", body: "Verified at November 13, 2026 from Procore daily logs and superintendent review: HVAC air handling units $186,400 as billed. Ductwork and piping rough-in $141,600 against $158,200 billed. Medical gas systems $78,800 against $94,000 billed. Total verified $406,800." },
        { heading: "Variance note", body: "Level 4 ductwork was billed at the full claimed percentage before the run was complete, and one medical gas zone was billed before pressure testing. The unverified $31,800 is expected to verify in the November period if the work completes as scheduled." },
      ],
      d4: [
        { heading: "Verification and retainage", body: "Only site-verified work is payable on a progress draw. Retainage of 10% is withheld from each draw and held to substantial completion; group retainage payable stands at $4.1M across all subcontracts." },
      ],
    },
    matchRows: [
      { label: "Line 1 · HVAC air handling units", invoiced: "$186,400", ordered: "SC-101-07", received: "$186,400 verified", state: "ok" },
      { label: "Line 2 · Ductwork and piping rough-in", invoiced: "$158,200", ordered: "SC-101-07", received: "$141,600 verified", state: "warn" },
      { label: "Line 3 · Medical gas systems", invoiced: "$94,000", ordered: "SC-101-07", received: "$78,800 verified", state: "warn" },
    ],
    matchedAmount: 406_800,
    heldAmount: 31_800,
    policyRows: [
      ["Bill amount", "warn", "VP Finance approval required", "$438,600 exceeds the $50,000 threshold, AP Approval Policy §3.2"],
      ["Site verification", "warn", "Variance on two lines", "Progress billed exceeds site-verified work by $31,800, §2.1"],
      ["Retainage", "ok", "10% withheld", "$40,680 withheld on the verified amount, released at substantial completion"],
      ["Vendor status", "ok", "Approved subcontractor", "Apex Mechanical Inc., vendor master VM-118, banking verified October 2026"],
      ["Duplicate check", "ok", "No duplicate found", "Draw AM-3308 has not been recorded before"],
    ],
    analysis: {
      intro: "I captured progress draw #8 (AM-3308) from Apex Mechanical Inc. and matched it against the schedule of values in subcontract SC-101-07 and the site verification report for JOB-101. Most of the draw is clean:",
      items: ["Line 1 matches in full: $186,400 of HVAC air handling units billed, verified in place, and claimed at the same percentage on the schedule of values.", "The duplicate check is clear and the subcontractor's banking details on file are verified.", "Lines 2 and 3 are billed ahead of work in place: $158,200 against $141,600 verified on ductwork rough-in, and $94,000 against $78,800 verified on medical gas systems, a progress variance of $31,800."],
      verdict: "Ready for approval at the site-verified amount of $406,800, with the $31,800 variance held and 10% retainage withheld.",
      next: "Approve the verified amount and hold the variance pending the November verification, or send the draw back to Apex for correction.",
      confidence: "High",
      sources: ["Progress Draw AM-3308", "Schedule of Values SC-101-07", "Site Verification Report", "AP Approval Policy v3.1"],
    },
    current: 4,
    review: { status: "VP Finance approval · Exception open", title: "Progress billed ahead of site verification by $31,800", detail: "Alfie verified $406,800 of this $438,600 draw in place. Apex billed ductwork and medical gas progress that the site team has not verified yet. The draw is above $50,000, so the decision sits with you as VP Finance." },
  };
}

function duplicateDetail(bill: Bill): BillDetail {
  return {
    docs: [
      { id: "d1", name: "invoice_SCR-2291.pdf", label: "Vendor Invoice", size: "64 KB", summary: "Summit Crane Rentals invoice SCR-2291 dated November 14, 2026, for Ridgeline Builders Inc. Tower crane rental for JOB-101, October period, total $23,750, purchase order PO-8841 referenced." },
      { id: "d2", name: "original_bill_BILL-7196.pdf", label: "Original Bill BILL-7196", size: "58 KB", summary: "The same invoice SCR-2291 was captured on October 29 as BILL-7196 and is scheduled for payment on November 27. Vendor, amount, invoice number and purchase order are identical." },
    ],
    docSections: {
      d1: [
        { heading: "Invoice detail", body: "Tower crane rental for the JOB-101 hospital site, October 2026 period, totalling $23,750. Invoice date November 14, 2026, terms Net 30." },
        { heading: "Capture note", body: "This copy arrived through the vendor portal resend on November 16. The invoice number, amount and purchase order match a bill already in the payment queue." },
      ],
      d2: [
        { heading: "Original capture", body: "BILL-7196 was created on October 29 from the first copy of SCR-2291. It passed verification against PO-8841 and is scheduled in the November 27 payment run." },
      ],
    },
    matchRows: [{ label: "Whole invoice", invoiced: "$23,750", ordered: "PO-8841", received: "Matched on BILL-7196", state: "warn" }],
    matchedAmount: 0,
    heldAmount: 23_750,
    policyRows: [
      ["Duplicate check", "warn", "Exact duplicate of BILL-7196", "Same vendor, invoice number, amount and purchase order, AP Approval Policy §2.4"],
      ["Bill amount", "ok", "Controller level", "$23,750 is within the Controller band, but the duplicate hold overrides approval routing"],
      ["Vendor status", "ok", "Approved vendor", "Summit Crane Rentals, vendor master VM-204, banking verified"],
    ],
    analysis: {
      intro: "I held this bill before it entered the payment queue. It is an exact duplicate of BILL-7196:",
      fields: [["This bill", "BILL-7211 · captured Nov 16 from a vendor portal resend"], ["Original bill", "BILL-7196 · captured Oct 29 · scheduled for Nov 27"], ["Invoice", "SCR-2291 · Summit Crane Rentals"], ["Amount", "$23,750 on both bills"], ["Purchase order", "PO-8841 on both bills"]],
      verdict: "Duplicate. BILL-7196 will be paid once, on November 27.",
      next: "Confirm the duplicate so this bill is rejected from the queue, or release the hold if you believe it is a separate charge.",
      confidence: "High",
      sources: ["Vendor Invoice SCR-2291", "Bill BILL-7196", "AP Approval Policy §2.4"],
    },
    current: 3,
    review: { status: "Held by Alfie · Duplicate", title: "This bill duplicates BILL-7196", detail: "Same vendor, invoice number SCR-2291, amount $23,750 and purchase order PO-8841. The original is already scheduled for payment on November 27, so paying this copy would pay the vendor twice." },
  };
}

function genericDetail(bill: Bill): BillDetail {
  const matched = bill.match === "Matched";
  return {
    docs: [
      { id: "d1", name: `invoice_${bill.invoiceNumber}.pdf`, label: "Vendor Invoice", size: "74 KB", summary: `${bill.vendor} invoice ${bill.invoiceNumber} for ${bill.entity}. Category: ${bill.category}. Total ${fmt(bill.amount, bill.currency)}, due ${bill.due}.` },
      ...(bill.poNumber ? [{ id: "d2", name: `purchase_order_${bill.poNumber}.pdf`, label: "Purchase Order", size: "52 KB", summary: `Purchase order ${bill.poNumber} issued to ${bill.vendor} for ${bill.entity}, covering this ${bill.category.toLowerCase()} charge.` }] : []),
    ],
    docSections: {
      d1: [{ heading: "Invoice detail", body: `Invoice ${bill.invoiceNumber} from ${bill.vendor}, category ${bill.category}, total ${fmt(bill.amount, bill.currency)}, due ${bill.due}. Captured by Alfie from the vendor feed and checked against the vendor master.` }],
      ...(bill.poNumber ? { d2: [{ heading: "Order detail", body: `Purchase order ${bill.poNumber} authorizes this charge for ${bill.entity}. Amounts on the invoice were compared line by line against the order and, for job charges, the site verification during the match.` }] } : {}),
    },
    matchRows: [{ label: bill.category, invoiced: fmt(bill.amount, bill.currency), ordered: bill.poNumber ?? "No PO on file", received: matched ? "Verified in full" : bill.match === "No PO" ? "Verification not linked" : "See exceptions", state: matched ? "ok" : "warn" }],
    matchedAmount: matched ? bill.amount : 0,
    heldAmount: matched ? 0 : bill.amount,
    policyRows: [
      ["Bill amount", bill.amount > 50_000 ? "warn" : "ok", `${approverFor(bill.amount)} approval`, `${fmt(bill.amount, bill.currency)} against the approval thresholds, AP Approval Policy §3.2`],
      ["Verification match", matched ? "ok" : "warn", matched ? "Matched in full" : bill.match, matched ? "Invoice, order and site verification agree" : "An exception is open on this bill"],
      ["Vendor status", "ok", "Approved vendor", `${bill.vendor}, banking verified on the vendor master`],
      ["Duplicate check", "ok", "No duplicate found", `Invoice ${bill.invoiceNumber} has not been recorded before`],
    ],
    analysis: {
      intro: matched
        ? `I captured invoice ${bill.invoiceNumber} from ${bill.vendor} and matched it in full against ${bill.poNumber ? `purchase order ${bill.poNumber} and its site verification` : "the recurring charge schedule"}. The duplicate check is clear and vendor banking is verified.`
        : `I captured invoice ${bill.invoiceNumber} from ${bill.vendor}. The match is not complete: ${bill.match === "No PO" ? "there is no purchase order on file for this charge, so a reviewer needs to confirm it is expected before approval." : "an exception is open on this bill."}`,
      verdict: matched ? `Ready for ${approverFor(bill.amount)} approval.` : "Not ready for approval until the exception is resolved.",
      next: matched ? "Route for approval so the bill joins the next payment run before its due date." : "Confirm the charge with the budget owner, or return the bill to the vendor.",
      confidence: "High",
      sources: [`Vendor Invoice ${bill.invoiceNumber}`, ...(bill.poNumber ? [`Purchase Order ${bill.poNumber}`] : []), "AP Approval Policy v3.1"],
    },
    current: currentForStatus(bill.status),
    review: matched
      ? { status: `${approverFor(bill.amount)} approval`, title: `Matched in full at ${fmt(bill.amount, bill.currency)}`, detail: `Invoice, order and verification agree for this ${bill.vendor} bill. Approval routes to the ${approverFor(bill.amount)} under the AP approval policy.` }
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
    { time: "Nov 16, 10:41", actor: "Alfie", actorType: "Alfie", action: "Verification match run", source: bill.poNumber ?? "Charge schedule", result: bill.match === "Matched" ? "Matched in full" : `Exception: ${bill.match}` },
    { time: "Nov 16, 10:41", actor: "Alfie", actorType: "Alfie", action: "Duplicate check completed", source: "Vendor invoice history", result: bill.id === duplicateBillId && original ? `Duplicate of ${original.id} found; bill held` : "No duplicate found" },
    { time: "Nov 16, 09:02", actor: "System", actorType: "System", action: "Bill received", source: "Vendor feed", result: `${bill.id} created` },
  ];
}

export const duplicateOutcome = (bill: Bill) => "Duplicate confirmed. BILL-7211 is rejected from the payment queue and BILL-7196 remains the only payable copy of invoice SCR-2291, scheduled for November 27.";

export function billReplyFor(q: string, fileNames: readonly string[], bill: Bill, detail: BillDetail): { reply: BillReply; actions: string[] } {
  const p = q.toLowerCase();
  if (fileNames.length) return { reply: { intro: `I reviewed the ${fileNames.length === 1 ? "uploaded file" : `${fileNames.length} uploaded files`} against this bill.`, items: ["The document agrees with the vendor and entity on the bill.", "No new exception was raised; the open items on the bill are unchanged."], note: "Uploaded files are used in this conversation only and have not been added to the bill file.", confidence: "Medium", sources: [...fileNames] }, actions: ["Ask Follow-up"] };
  if (bill.id === flagshipBillId && p.includes("variance")) return { reply: { intro: "The variance is between the billed progress and the site verification on draw #8:", fields: [["Billed for the period", "$438,600"], ["Site-verified (Nov 13)", "$406,800"], ["Variance held", "$31,800"], ["Retainage withheld", "$40,680 · 10% of the verified amount"]], note: "Ductwork rough-in on level 4 was billed at the full claimed percentage before the run was complete, and one medical gas zone was billed before pressure testing. Under subcontract SC-101-07 only verified work is payable, so the $31,800 waits for the November verification.", verdict: "Hold the $31,800; the verified balance of the draw is payable.", confidence: "High", sources: ["Progress Draw AM-3308", "Schedule of Values SC-101-07", "Site Verification Report", "Subcontract SC-101-07"] }, actions: ["Approve Verified Amount", "Ask Follow-up"] };
  if (bill.id === flagshipBillId && (p.includes("verification") || p.includes("verified") || p.includes("site"))) return { reply: { intro: "Site verification for the October period, signed November 13 from the Procore daily logs:", fields: [["HVAC air handling units", "$186,400 verified as billed"], ["Ductwork and piping rough-in", "$141,600 of $158,200 billed"], ["Medical gas systems", "$78,800 of $94,000 billed"], ["Total verified", "$406,800"]], note: "The verification is the reason the extra $31,800 cannot be paid yet: the work is not in place or not yet tested.", confidence: "High", sources: ["Site Verification Report"] }, actions: ["Explain the progress variance.", "Ask Follow-up"] };
  if (bill.id === flagshipBillId && (p.includes("purchase order") || p.includes("subcontract"))) return { reply: { intro: "Subcontract SC-101-07 covers the mechanical work on JOB-101:", fields: [["Subcontract value", "$6,240,000"], ["Billed to Sep 30 (draws #1 to #7)", "$3,912,500"], ["Payable basis", "Site-verified work only"], ["Retainage", "10% withheld to substantial completion"]], note: "The billed draw exceeds verified work by exactly the unverified progress on lines 2 and 3.", confidence: "High", sources: ["Subcontract SC-101-07", "Schedule of Values"] }, actions: ["Explain the progress variance.", "Ask Follow-up"] };
  if (bill.id === flagshipBillId && p.includes("draw")) return { reply: detail.analysis, actions: ["Explain the progress variance.", "Show me the verification match.", "Ask Follow-up"] };
  if (p.includes("match") || p.includes("verification")) return { reply: { intro: "Verification match, draw against schedule of values against site verification:", fields: detail.matchRows.map((r) => [r.label, `Invoiced ${r.invoiced} · Ordered ${r.ordered} · Received ${r.received}`] as [string, string]), verdict: detail.heldAmount ? `${fmt(detail.matchedAmount, bill.currency)} matched in full; ${fmt(detail.heldAmount, bill.currency)} held.` : "Matched in full.", confidence: "High", sources: detail.analysis.sources }, actions: ["Ask Follow-up"] };
  if (p.includes("approval") || p.includes("approve")) return { reply: { intro: "Approvals for this bill under the AP approval policy:", fields: [["AP review", `${bill.owner} · complete`], ["Controller check", bill.amount > 50_000 ? "Paul Girard · exception confirmed" : "Within band, not required"], ["Final approval", `${approverFor(bill.amount)}${bill.amount > 50_000 ? " · pending" : ""}`], ["Payment release", "Treasurer (Brian Sweeney) · after approval"]], note: "Thresholds: AP Manager to $10,000, Controller to $50,000, VP Finance above $50,000. Alfie cannot approve or release payments.", confidence: "High", sources: ["AP Approval Policy v3.1"] }, actions: bill.amount > 50_000 ? ["Approve Bill", "Ask Follow-up"] : ["Ask Follow-up"] };
  if (p.includes("duplicate")) return { reply: bill.id === duplicateBillId ? { intro: "Yes. This bill is an exact duplicate of BILL-7196:", fields: detail.analysis.fields ?? [], verdict: "Held by Alfie before it could be paid twice.", confidence: "High", sources: detail.analysis.sources } : { intro: `No. Invoice ${bill.invoiceNumber} from ${bill.vendor} appears once in the bill queue. Alfie checks vendor, invoice number, amount and purchase order on every capture.`, fields: [["Vendor", bill.vendor], ["Invoice number", bill.invoiceNumber], ["Amount", fmt(bill.amount, bill.currency)], ["Result", "No matching bill found"]], confidence: "High", sources: ["Vendor invoice history"] }, actions: ["Ask Follow-up"] };
  if (p.includes("verified amount") || p.includes("matched amount")) return { reply: { intro: "Paying the verified amount only:", fields: [["Paid in the next run", fmt(detail.matchedAmount, bill.currency)], ["Held back", fmt(detail.heldAmount, bill.currency)], ["Effect on the bill", "The draw closes at the verified value; the held amount stays open against the subcontract"]], note: "If the held work is verified in the November period, the held amount can be released on draw #9 without re-approval under the subcontract terms.", confidence: "High", sources: detail.analysis.sources }, actions: ["Approve Verified Amount", "Ask Follow-up"] };
  if (p.includes("vendor") && (p.includes("message") || p.includes("draft") || p.includes("email"))) return { reply: { intro: "Draft message to the vendor, for your review before sending:", draft: `Hello ${bill.vendor} team, We are processing invoice ${bill.invoiceNumber} for ${fmt(bill.amount, bill.currency)}.${bill.id === flagshipBillId ? " Site verification for the October period confirms $406,800 of the $438,600 billed on draw #8, so we will pay the verified amount, less 10% retainage, and hold $31,800 until the level 4 ductwork and the remaining medical gas zone are verified. Could you align the draw #9 percentages with the site verification before submitting?" : " We will confirm our payment timing shortly."} Thank you, Ryan Novak, AP Manager, Ridgeline Construction Group Inc.`, note: "Nothing has been sent. Use Message Vendor to send after review.", sources: ["Bill file"] }, actions: ["Message Vendor", "Ask Follow-up"] };
  if (p.includes("when") || p.includes("paid") || p.includes("pay")) return { reply: { intro: "Payment timing for this bill:", fields: [["Due date", bill.due], ["Payment runs", "Fridays, from the entity operating account"], ["Status", "Pays in the first run after approval"], ["DPO context", "Group DPO is 45 days against subcontract terms"]], note: "Paying on the due date keeps DPO on target. There is no early payment discount on this invoice.", confidence: "High", sources: ["Bill file", "Treasury payment calendar"] }, actions: ["Ask Follow-up"] };
  return { reply: detail.analysis, actions: bill.id === duplicateBillId ? ["Confirm Duplicate", "Release Hold", "Ask Follow-up"] : ["Show me the verification match.", "What approvals are required?", "Ask Follow-up"] };
}
