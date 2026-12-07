import type { AccountingAnswers, AuditEvent, EntryStatus, JournalEntry } from "@/lib/worlds/enterprise/accounting-data";

export const entryStatuses: readonly EntryStatus[] = ["Needs Review", "In Preparation", "Awaiting Approval", "Approved", "Posted"];

export const entities: readonly string[] = ["General Fund", "Water and Wastewater", "Capital Projects", "City of Hallowfield (consolidated)"];

export const entries: JournalEntry[] = [
  {
    id: "JE-2026-3318",
    title: "Duplicate payment recovery, Northfield Winter Services invoice WS-2291",
    type: "Recovery",
    entity: "General Fund",
    status: "Needs Review",
    priority: "High",
    preparedBy: "Alfie",
    reviewer: "Karen Doyle",
    updated: "32m ago",
    updatedDays: 0,
    period: "October 2026 · Post-close adjustment",
    entryDate: "October 31, 2026",
    amount: 41250,
    source: "Alfie duplicate payment review",
    lines: [
      { account: "1420", accountName: "Accounts receivable, vendor recovery", entity: "General Fund", debit: 41250, credit: 0, memo: "Recovery receivable, Northfield Winter Services Inc. invoice WS-2291 paid twice" },
      { account: "5310", accountName: "Winter maintenance, contracted services", entity: "General Fund", debit: 0, credit: 41250, memo: "Reverse duplicate October expense, cheque payment of October 21" },
    ],
    evidence: [
      {
        id: "ev1",
        name: "invoice_ws-2291.pdf",
        label: "Vendor Invoice WS-2291, Northfield Winter Services",
        size: "84 KB",
        summary: "Northfield Winter Services Inc. invoice WS-2291 for October winter maintenance standby and early season callouts, $41,250, received October 9, 2026 and approved for payment by Public Works.",
        sections: [
          { heading: "Invoice detail", body: "Invoice WS-2291 covers the October standby retainer and three early season callouts under the winter maintenance contract, totalling $41,250. The invoice was received once and approved once." },
          { heading: "Approval", body: "Public Works confirmed the standby period and callouts, and the invoice was approved for payment within the Director's authority under the procurement bylaw." },
        ],
      },
      {
        id: "ev2",
        name: "eft_payment_record_oct14.pdf",
        label: "EFT Payment Record, October 14",
        size: "62 KB",
        summary: "Electronic funds transfer record showing invoice WS-2291 paid to Northfield Winter Services Inc. on October 14, 2026, from the General Fund operating account.",
        sections: [
          { heading: "Payment", body: "The EFT batch of October 14 paid invoice WS-2291 in full at $41,250. The payment cleared the operating account the same day and was recorded against the Public Works winter maintenance account." },
        ],
      },
      {
        id: "ev3",
        name: "cheque_record_oct21.pdf",
        label: "Cheque Record, October 21",
        size: "58 KB",
        summary: "Cheque record showing invoice WS-2291 paid a second time to Northfield Winter Services Inc. on October 21, 2026, during the billing system cutover.",
        sections: [
          { heading: "Second payment", body: "A cheque for $41,250 against the same invoice was issued on October 21 and cleared on October 23. The cheque run was prepared from the legacy billing system export during the cutover week, when the invoice still showed as unpaid in that system." },
          { heading: "How it happened", body: "The invoice was paid by EFT from the City ERP on October 14. The legacy system had not received the payment status back before its final cheque run, so the same invoice was selected again. It is a cutover timing error, identified in the duplicate payment review." },
        ],
      },
      {
        id: "ev4",
        name: "alfie_duplicate_payment_workpaper.pdf",
        label: "Alfie Duplicate Payment Workpaper",
        size: "126 KB",
        summary: "Alfie's duplicate payment review workpaper. It matches the two payments to the single invoice, supports the $41,250 recovery receivable in JE-2026-3318, and attaches a draft recovery letter to the vendor.",
        sections: [
          { heading: "Match", body: "Vendor, invoice number and amount agree exactly across the EFT record of October 14 and the cheque record of October 21. Only one invoice exists, so one of the two payments is recoverable in full." },
          { heading: "Treatment", body: "This entry records a recovery receivable of $41,250 and reverses the duplicate expense. The cash comes back either as a vendor refund or as a credit against the November winter maintenance billing, whichever the vendor prefers." },
          { heading: "Follow-ups", body: "Alfie has drafted a recovery letter to Northfield Winter Services setting out both payment records. The duplicate payment clearing difference in Reconciliations clears when this entry posts." },
        ],
      },
    ],
    analysis: {
      intro: "I matched October vendor payments to their invoices and found one invoice paid twice:",
      items: [
        "Northfield Winter Services invoice WS-2291, $41,250 for October winter maintenance standby and callouts, was paid by EFT on October 14 from the City ERP.",
        "The same invoice was paid again by cheque on October 21. The cheque run came from the legacy billing system during the cutover week, when the invoice still showed as unpaid there.",
        "Vendor, invoice number and amount agree exactly, and only one invoice exists, so the second payment is recoverable in full.",
        "This entry records the $41,250 recovery receivable and reverses the duplicate expense. I have also drafted the recovery letter to the vendor.",
      ],
      next: "Deputy Treasurer review, then Treasurer approval. Post-close adjustments above $10,000 require both.",
      confidence: "High",
      sources: ["Vendor Invoice WS-2291", "EFT Payment Record, October 14", "Cheque Record, October 21", "City ERP payables, October"],
    },
  },
  {
    id: "JE-2026-3326",
    title: "Winter materials accrual, November",
    type: "Accrual",
    entity: "General Fund",
    status: "Needs Review",
    priority: "Medium",
    preparedBy: "Aisha Rahman",
    reviewer: "Karen Doyle",
    updated: "2h ago",
    updatedDays: 0,
    period: "November 2026",
    entryDate: "November 30, 2026",
    amount: 124900,
    source: "Alfie accrual review",
    lines: [
      { account: "5320", accountName: "Winter maintenance materials", entity: "General Fund", debit: 124900, credit: 0, memo: "Salt and sand delivered in November, invoices not yet received" },
      { account: "2210", accountName: "Accrued liabilities", entity: "General Fund", debit: 0, credit: 124900, memo: "Winter materials received and not yet invoiced at November 30" },
    ],
    evidence: [
      {
        id: "ev1",
        name: "salt_sand_delivery_summary_november.pdf",
        label: "Salt and Sand Delivery Summary, November",
        size: "96 KB",
        summary: "Delivery summary for winter materials received at the Public Works yard in November 2026, supporting the $124,900 accrual for salt and sand delivered and not yet invoiced.",
        sections: [
          { heading: "Basis", body: "Deliveries are measured from yard receiving records priced at the contract rates. Winter materials are running at 109% of the annual budget after the early cold snap, so the accrual also feeds the forecast to year-end." },
        ],
      },
    ],
    analysis: {
      intro: "This accrual covers November salt and sand deliveries that had not been invoiced at month end:",
      items: [
        "Yard receiving records support $124,900 of material delivered in November, priced at contract rates.",
        "Winter materials are at 109% of the annual budget after the early cold snap, which is flagged in Budget Execution and in the forecast to year-end.",
        "The accrual reverses as the supplier invoices are recorded in December.",
      ],
      next: "Deputy Treasurer review and posting.",
      confidence: "High",
      sources: ["Salt and Sand Delivery Summary, November"],
    },
  },
  {
    id: "JE-2026-3324",
    title: "Prepaid insurance amortization, November",
    type: "Prepaid",
    entity: "General Fund",
    status: "In Preparation",
    priority: "Low",
    preparedBy: "Aisha Rahman",
    reviewer: "Karen Doyle",
    updated: "1h ago",
    updatedDays: 0,
    period: "November 2026",
    entryDate: "November 30, 2026",
    amount: 58300,
    source: "City ERP prepaid schedule",
    lines: [
      { account: "6140", accountName: "Insurance expense", entity: "General Fund", debit: 58300, credit: 0, memo: "November amortization of the municipal insurance program" },
      { account: "1450", accountName: "Prepaid expenses", entity: "General Fund", debit: 0, credit: 58300, memo: "Prepaid insurance, policy year to June 2027" },
    ],
    evidence: [
      {
        id: "ev1",
        name: "prepaid_schedule_november_2026.pdf",
        label: "Prepaid Schedule, November 2026",
        size: "88 KB",
        summary: "Prepaid expense schedule for the municipal insurance program. The annual premium was prepaid in July 2026 and is allocated evenly over the policy year at $58,300 per month.",
        sections: [
          { heading: "Allocation", body: "The monthly allocation is $58,300. After the November entry the prepaid balance covers December 2026 to June 2027, and the schedule agrees to the City ERP prepaid balance with no variance." },
        ],
      },
    ],
    analysis: {
      intro: "This is the November amortization of the municipal insurance program, posted from the prepaid schedule:",
      items: [
        "The annual premium was prepaid in July and is allocated evenly over the policy year, $58,300 per month.",
        "The allocation agrees to the prepaid schedule in the City ERP with no variance.",
      ],
      next: "Finish preparation, then Deputy Treasurer review.",
      confidence: "High",
      sources: ["Prepaid Schedule, November 2026"],
    },
  },
  {
    id: "JE-2026-3322",
    title: "Transfer to the roads reserve fund, November",
    type: "Reserve transfer",
    entity: "General Fund",
    status: "In Preparation",
    priority: "Medium",
    preparedBy: "Tom Bergeron",
    reviewer: "Karen Doyle",
    updated: "3h ago",
    updatedDays: 0,
    period: "November 2026",
    entryDate: "November 30, 2026",
    amount: 92700,
    source: "2026 budget, council approved",
    lines: [
      { account: "6710", accountName: "Transfer to reserve funds", entity: "General Fund", debit: 92700, credit: 0, memo: "November contribution to the roads reserve fund per the approved budget" },
      { account: "3110", accountName: "Roads reserve fund", entity: "General Fund", debit: 0, credit: 92700, memo: "Reserve contribution for future road resurfacing" },
    ],
    evidence: [
      {
        id: "ev1",
        name: "reserve_continuity_schedule_2026.pdf",
        label: "Reserve Continuity Schedule, 2026",
        size: "104 KB",
        summary: "Reserve and reserve fund continuity schedule for 2026. The November roads reserve contribution of $92,700 follows the council approved budget, within total reserves of $46.2M.",
        sections: [
          { heading: "Basis", body: "The contribution is the monthly instalment of the annual roads reserve funding in the approved 2026 budget. Reserve balances are reported to council quarterly and in the year-end financial statements." },
        ],
      },
    ],
    analysis: {
      intro: "This is the November contribution to the roads reserve fund under the council approved budget:",
      items: [
        "The $92,700 contribution is the monthly instalment of the annual roads reserve funding.",
        "Total reserves and reserve funds stand at $46.2M, reported to council in the quarterly financial report.",
      ],
      next: "Finish preparation, then Deputy Treasurer review.",
      confidence: "High",
      sources: ["Reserve Continuity Schedule, 2026"],
    },
  },
  {
    id: "JE-2026-3320",
    title: "Debenture interest accrual, October",
    type: "Accrual",
    entity: "City of Hallowfield (consolidated)",
    status: "Awaiting Approval",
    priority: "High",
    preparedBy: "Aisha Rahman",
    reviewer: "Donna Leclerc",
    updated: "4h ago",
    updatedDays: 0,
    period: "October 2026 · Post-close adjustment",
    entryDate: "October 31, 2026",
    amount: 186400,
    source: "Debenture schedule",
    lines: [
      { account: "6510", accountName: "Debenture interest expense", entity: "City of Hallowfield (consolidated)", debit: 186400, credit: 0, memo: "October interest accrued on outstanding debentures" },
      { account: "2230", accountName: "Accrued debenture interest", entity: "City of Hallowfield (consolidated)", debit: 0, credit: 186400, memo: "Interest payable at the next semi-annual payment dates" },
    ],
    evidence: [
      {
        id: "ev1",
        name: "debenture_schedule_october_2026.pdf",
        label: "Debenture Schedule, October 2026",
        size: "132 KB",
        summary: "Debenture schedule at October 31, 2026. Outstanding debenture debt is $88.5M and the October interest accrual is $186,400, calculated issue by issue from the semi-annual payment dates.",
        sections: [
          { heading: "Calculation", body: "Interest is accrued monthly on each debenture issue from its last semi-annual payment date. Annual debt servicing remains within the provincial annual repayment limit, as reported in Treasury." },
        ],
      },
    ],
    analysis: {
      intro: "This accrual records October interest on the City's outstanding debentures:",
      items: [
        "Outstanding debenture debt is $88.5M. The October accrual of $186,400 is calculated issue by issue from the semi-annual payment dates.",
        "Annual debt servicing stays within the provincial annual repayment limit.",
        "As a post-close adjustment above the $10,000 threshold, it is with the Treasurer for approval after Deputy Treasurer review.",
      ],
      next: "Treasurer approval, then posting.",
      confidence: "High",
      sources: ["Debenture Schedule, October 2026"],
    },
  },
  {
    id: "JE-2026-3316",
    title: "Tax stabilization reserve draw, October",
    type: "Reserve transfer",
    entity: "General Fund",
    status: "Approved",
    priority: "Medium",
    preparedBy: "Tom Bergeron",
    reviewer: "Donna Leclerc",
    updated: "Yesterday",
    updatedDays: 1,
    period: "October 2026 · Post-close adjustment",
    entryDate: "October 31, 2026",
    amount: 47500,
    source: "2026 budget, council approved",
    lines: [
      { account: "3120", accountName: "Tax stabilization reserve", entity: "General Fund", debit: 47500, credit: 0, memo: "Approved draw to smooth the winter maintenance variance" },
      { account: "4620", accountName: "Transfer from reserve funds", entity: "General Fund", debit: 0, credit: 47500, memo: "Draw recorded in October per the approved budget policy" },
    ],
    evidence: [
      {
        id: "ev1",
        name: "reserve_policy_extract.pdf",
        label: "Reserve Policy Extract",
        size: "76 KB",
        summary: "Extract of the City's reserve policy. Draws from the tax stabilization reserve for winter maintenance variances above the policy threshold are pre-approved in the annual budget.",
        sections: [
          { heading: "Basis", body: "Winter materials are running at 109% of budget after the early cold snap. The policy permits a stabilization draw for the variance, reported to council in the quarterly financial report." },
        ],
      },
    ],
    analysis: {
      intro: "This draw from the tax stabilization reserve follows the reserve policy for winter maintenance variances:",
      items: [
        "Winter materials are at 109% of the annual budget after the early cold snap, above the policy threshold for a stabilization draw.",
        "The draw was reviewed and approved by the Treasurer as a post-close adjustment.",
      ],
      next: "Approved. Posts with the next fund consolidation run.",
      confidence: "High",
      sources: ["Reserve Policy Extract"],
    },
  },
  {
    id: "JE-2026-3314",
    title: "October payroll allocation",
    type: "Payroll",
    entity: "City of Hallowfield (consolidated)",
    status: "Posted",
    priority: "Low",
    preparedBy: "Payroll system",
    reviewer: "Karen Doyle",
    updated: "9d ago",
    updatedDays: 9,
    period: "October 2026",
    entryDate: "October 31, 2026",
    amount: 9840000,
    source: "Payroll system",
    lines: [
      { account: "5110", accountName: "Salaries, wages and benefits", entity: "City of Hallowfield (consolidated)", debit: 9840000, credit: 0, memo: "October payroll allocated to departments and funds" },
      { account: "2180", accountName: "Payroll clearing", entity: "City of Hallowfield (consolidated)", debit: 0, credit: 9840000, memo: "October pay runs, including Fire Services overtime" },
    ],
    evidence: [
      {
        id: "ev1",
        name: "payroll_summary_october.pdf",
        label: "Payroll Summary, October",
        size: "118 KB",
        summary: "Payroll summary for October 2026. Salaries, wages and benefits of $9.84M were allocated to departments and funds and posted in the October close.",
        sections: [
          { heading: "Composition", body: "The October total includes Fire Services overtime, which is running at 118% of its annual budget with two vacancies covered by overtime. The driver is carried into Budget Execution and the forecast to year-end." },
        ],
      },
    ],
    analysis: {
      intro: "Posted to the City ERP on October 31, 2026 as part of the October close:",
      items: ["October payroll of $9.84M was allocated to departments and funds.", "Fire Services overtime inside the total is at 118% of its annual budget, tracked as an off-plan line in Budget Execution."],
      next: "Posted. No further action.",
      confidence: "High",
      sources: ["Payroll Summary, October"],
    },
  },
  {
    id: "JE-2026-3312",
    title: "Provincial transfer accrual, October instalment",
    type: "Revenue",
    entity: "General Fund",
    status: "Posted",
    priority: "Low",
    preparedBy: "Aisha Rahman",
    reviewer: "Karen Doyle",
    updated: "10d ago",
    updatedDays: 10,
    period: "October 2026",
    entryDate: "October 31, 2026",
    amount: 1800000,
    source: "Provincial allocation notice",
    lines: [
      { account: "1440", accountName: "Accounts receivable, Province of Ontario", entity: "General Fund", debit: 1800000, credit: 0, memo: "October instalment of provincial transfers including OMPF" },
      { account: "4210", accountName: "Provincial transfers revenue", entity: "General Fund", debit: 0, credit: 1800000, memo: "Ontario Municipal Partnership Fund and other transfers, October" },
    ],
    evidence: [
      {
        id: "ev1",
        name: "provincial_allocation_notice_2026.pdf",
        label: "Provincial Allocation Notice, 2026",
        size: "92 KB",
        summary: "Provincial allocation notice for 2026 transfers of $21.6M including the Ontario Municipal Partnership Fund, paid in monthly instalments. The October instalment of $1.8M was accrued and posted in the October close.",
        sections: [
          { heading: "Schedule", body: "Transfers are recognized monthly on the allocation schedule. The year to date position agrees to the allocation notice with no variance." },
        ],
      },
    ],
    analysis: {
      intro: "Posted to the City ERP on October 31, 2026 as part of the October close:",
      items: ["The October provincial transfer instalment of $1.8M was accrued on the allocation schedule, within annual transfers of $21.6M including the Ontario Municipal Partnership Fund."],
      next: "Posted. No further action.",
      confidence: "High",
      sources: ["Provincial Allocation Notice, 2026"],
    },
  },
  {
    id: "JE-2026-3310",
    title: "Water and wastewater billing revenue, October",
    type: "Revenue",
    entity: "Water and Wastewater",
    status: "Posted",
    priority: "Low",
    preparedBy: "Legacy billing system",
    reviewer: "Lisa Fournier",
    updated: "11d ago",
    updatedDays: 11,
    period: "October 2026",
    entryDate: "October 31, 2026",
    amount: 2640000,
    source: "Legacy tax and utility billing",
    lines: [
      { account: "1430", accountName: "Utility accounts receivable", entity: "Water and Wastewater", debit: 2640000, credit: 0, memo: "October water and wastewater billings" },
      { account: "4310", accountName: "Water and wastewater user fees", entity: "Water and Wastewater", debit: 0, credit: 2640000, memo: "Rate-supported revenue recognized on billing" },
    ],
    evidence: [
      {
        id: "ev1",
        name: "utility_billing_summary_october.pdf",
        label: "Utility Billing Summary, October",
        size: "110 KB",
        summary: "Water and wastewater billing summary for October 2026. Billings of $2.64M were recognized in the rate-supported fund and posted in the October close. Utility arrears stand at $612K.",
        sections: [
          { heading: "Arrears", body: "Utility arrears of $612K are aged in Receivables with payment plans where accounts are in difficulty. The legacy billing feed behind this summary is the lagging source flagged in Reconciliations." },
        ],
      },
    ],
    analysis: {
      intro: "Posted to the City ERP on October 31, 2026 as part of the October close:",
      items: ["October water and wastewater billings of $2.64M were recognized in the rate-supported fund.", "Utility arrears of $612K are tracked in Receivables."],
      next: "Posted. No further action.",
      confidence: "High",
      sources: ["Utility Billing Summary, October"],
    },
  },
  {
    id: "JE-2026-3308",
    title: "Capital project spending transfer, October",
    type: "Capital",
    entity: "Capital Projects",
    status: "Posted",
    priority: "Low",
    preparedBy: "Aisha Rahman",
    reviewer: "Karen Doyle",
    updated: "12d ago",
    updatedDays: 12,
    period: "October 2026",
    entryDate: "October 31, 2026",
    amount: 3120000,
    source: "City ERP capital module",
    lines: [
      { account: "1610", accountName: "Tangible capital assets, work in progress", entity: "Capital Projects", debit: 3120000, credit: 0, memo: "October capital project spending capitalized" },
      { account: "2110", accountName: "Accounts payable, capital", entity: "Capital Projects", debit: 0, credit: 3120000, memo: "Capital invoices recorded in October, within the $58.3M capital budget" },
    ],
    evidence: [
      {
        id: "ev1",
        name: "capital_spending_summary_october.pdf",
        label: "Capital Spending Summary, October",
        size: "124 KB",
        summary: "Capital spending summary for October 2026. Project spending of $3.12M was capitalized in the Capital Projects fund, within the $58.3M capital budget for 2026.",
        sections: [
          { heading: "Composition", body: "The October total covers road resurfacing, facility renewal and water infrastructure projects. The three Grand River Asphalt resurfacing contracts are inside the roads program total and are addressed separately in Procurement." },
        ],
      },
    ],
    analysis: {
      intro: "Posted to the City ERP on October 31, 2026 as part of the October close:",
      items: ["October capital spending of $3.12M was capitalized within the $58.3M capital budget."],
      next: "Posted. No further action.",
      confidence: "High",
      sources: ["Capital Spending Summary, October"],
    },
  },
];

// Route content for the Accounting pages (register and entry workspace).
// World-specific narrative lives here so the routes stay world-agnostic.

export const flagshipEntryId = "JE-2026-3318";

export const flagshipKeywords: readonly string[] = ["duplicate payment", "northfield", "recovery"];

export const flagshipPrompt = "Explain the duplicate payment.";

export const accountingMetrics: readonly (readonly [string, string, string, boolean])[] = [["Open Entries", "6", "November and post-close", true], ["Needs Review", "2", "+1 today", true], ["Awaiting Approval", "1", "With the Treasurer", true], ["Post-Close Adjustments", "3", "October period", true], ["Posted in October", "4", "In this register", false]];

export const accountingExamples: readonly string[] = ["Show me the entries that need my attention today.", "Explain the duplicate payment.", "Which entries are waiting on approval?", "Show me the open post-close adjustments."];

export const accountingAnswers: AccountingAnswers = {
  flagship: {
    intro: "The duplicate payment sits in JE-2026-3318, the October post-close adjustment Alfie prepared.",
    note: "Northfield Winter Services invoice WS-2291, $41,250, was paid by EFT on October 14 and again by cheque on October 21, when the legacy billing system still showed it as unpaid during the cutover week. Alfie prepared the entry recording the recovery receivable and drafted the recovery letter. Sources: invoice WS-2291, EFT payment record, cheque record.",
  },
  approval: {
    intro: "2 entries are in the approval path.",
    note: "JE-2026-3320 ($186,400 debenture interest accrual) is with you as Treasurer. JE-2026-3318 ($41,250) needs your approval after Deputy Treasurer review because it is a post-close adjustment above the $10,000 threshold.",
  },
  postClose: {
    intro: "3 October post-close adjustments are still open.",
    note: "October closed in 6 days against the 7 day target. Post-close adjustments above $10,000 need Deputy Treasurer review and Treasurer approval before they post.",
  },
  attention: {
    intro: "You have 2 entries that need your attention today, based on status, priority, and the close calendar.",
    note: "JE-2026-3318 is the open item behind the duplicate payment clearing exception, and the vendor recovery letter Alfie drafted depends on it. Sources: journal register, close checklist.",
  },
};

export const newEntryDefaults = { preparedBy: "Donna Leclerc", reviewer: "Karen Doyle", firstNumber: 3328 };

export const erpName = "City ERP";

export const entryPrompts: readonly string[] = ["Analyze this entry.", "What requires my attention?", "Explain the duplicate payment.", "Walk me through the entry lines.", "Check this entry against policy.", "What information is missing?", "Prepare a summary for the CAO."];

export const entryWorkflow: readonly string[] = ["Prepared", "Evidence Attached", "Alfie Analysis", "Deputy Treasurer Review", "Treasurer Approval", "Posted to City ERP", "Closed"];

export const flagshipIssue = "October winter maintenance expense stays overstated, and the $41,250 stays unrecovered, until this entry posts.";

export const flagshipRouteNext = "Route to Donna Leclerc (Treasurer) after Deputy Treasurer review.";

export const flagshipMissingItems: string[] = ["Deputy Treasurer review has not yet been recorded (Karen Doyle).", "Treasurer approval is outstanding (Donna Leclerc), required above the $10,000 post-close threshold."];

export const flagshipReviewBar = {
  title: "Duplicate payment of $41,250 needs a recovery decision",
  detail: "Alfie matched two October payments to the single Northfield Winter Services invoice WS-2291, an EFT on October 14 and a cheque on October 21 issued from the legacy billing system during the cutover week, and prepared this entry to record the recovery receivable. As a post-close adjustment above the $10,000 threshold, it also needs Treasurer approval after Deputy Treasurer review.",
};

export const getEntry = (id: string) => entries.find((entry) => entry.id === id);
export const money = (value: number) => `${value < 0 ? "-" : ""}$${Math.abs(value).toLocaleString("en-US", { maximumFractionDigits: 0 })}`;

export const seedAudit: AuditEvent[] = [
  { time: "Nov 14, 10:18", actor: "Alfie", actorType: "Alfie", action: "Entry routed for review", source: "Accounting workflow", result: "With Karen Doyle (Deputy Treasurer)" },
  { time: "Nov 14, 10:15", actor: "Alfie", actorType: "Alfie", action: "Prepared JE-2026-3318", source: "Duplicate payment workpaper", result: "$41,250 recovery receivable drafted, recovery letter attached" },
  { time: "Nov 14, 10:08", actor: "Alfie", actorType: "Alfie", action: "Matched October payments to vendor invoices", source: "City ERP payables", result: "Invoice WS-2291 found paid by EFT and by cheque" },
  { time: "Nov 14, 09:59", actor: "Alfie", actorType: "Alfie", action: "Ran the duplicate payment review", source: "City ERP payables, October", result: "One exact duplicate flagged for review" },
  { time: "Nov 10, 08:05", actor: "System", actorType: "System", action: "October period closed", source: "City ERP", result: "Closed in 6 business days against the 7 day target" },
  { time: "Oct 23, 15:40", actor: "System", actorType: "System", action: "Cheque cleared, Northfield Winter Services", source: "Bank feed", result: "Second payment of invoice WS-2291 settled" },
];
