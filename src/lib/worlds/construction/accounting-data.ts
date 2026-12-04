import type { AccountingAnswers, AuditEvent, EntryStatus, JournalEntry } from "@/lib/worlds/enterprise/accounting-data";

export const entryStatuses: readonly EntryStatus[] = ["Needs Review", "In Preparation", "Awaiting Approval", "Approved", "Posted"];

export const entities: readonly string[] = ["Ridgeline Builders Inc.", "Ridgeline Atlantic Ltd.", "Ridgeline Constructors LLC", "Ridgeline Construction Group (consolidated)"];

export const entries: JournalEntry[] = [
  {
    id: "JE-2026-0719",
    title: "Unapproved change order margin reversal, JOB-114 Northgate Logistics Centre",
    type: "WIP",
    entity: "Ridgeline Builders Inc.",
    status: "Needs Review",
    priority: "High",
    preparedBy: "Alfie",
    reviewer: "Paul Girard",
    updated: "28m ago",
    updatedDays: 0,
    period: "October 2026 · Post-close adjustment",
    entryDate: "October 31, 2026",
    amount: 74000,
    source: "Alfie WIP review",
    lines: [
      { account: "4010", accountName: "Contract revenue", entity: "Ridgeline Builders Inc.", debit: 74000, credit: 0, memo: "Reverse margin recognized on unapproved change order CO-114-07, JOB-114" },
      { account: "2060", accountName: "Deferred contract revenue", entity: "Ridgeline Builders Inc.", debit: 0, credit: 74000, memo: "CO-114-07 revenue constrained to costs incurred until owner approval is probable" },
    ],
    evidence: [
      {
        id: "ev1",
        name: "wip_schedule_job114_october.pdf",
        label: "WIP Schedule Extract, JOB-114, October",
        size: "168 KB",
        summary: "Extract of the October 2026 work in progress schedule for JOB-114 Northgate Logistics Centre. The schedule carries change order CO-114-07 at its full price of $512,000 in earned revenue, against costs incurred of $438,000.",
        sections: [
          { heading: "Change order in WIP", body: "CO-114-07 (additional racking foundations and a mezzanine) was added to the JOB-114 WIP schedule in October at $512,000. Costs of $438,000 were incurred on the work in October, so the schedule recognized $74,000 of margin on the change order." },
          { heading: "Billing treatment", body: "The November progress draw on JOB-114 excludes CO-114-07, so the recognized revenue is not yet billed. The exposure sits in earned revenue, not in receivables." },
        ],
      },
      {
        id: "ev2",
        name: "change_order_co-114-07.pdf",
        label: "Change Order CO-114-07, Priced",
        size: "96 KB",
        summary: "Priced change order CO-114-07 for JOB-114: additional racking foundations and a mezzanine, priced at $512,000. The pricing is signed by Ridgeline; the owner approval block is unsigned.",
        sections: [
          { heading: "Scope and price", body: "Additional racking foundations and a mezzanine level for the Northgate Logistics Centre, priced at $512,000 from the October estimate." },
          { heading: "Approval status", body: "The owner, Northgate Industrial Developments, has not signed. Their written approval is waiting on their lender's consent, and part of the mezzanine scope is disputed, so approval is not yet probable." },
        ],
      },
      {
        id: "ev3",
        name: "owner_correspondence_northgate.pdf",
        label: "Owner Correspondence, Northgate Industrial Developments",
        size: "74 KB",
        summary: "Email thread with Northgate Industrial Developments through November 12, 2026, covering CO-114-07: the work was directed so the racking programme held its dates, and written approval is pending the owner's lender.",
        sections: [
          { heading: "Direction to proceed", body: "The owner's project manager directed the work in October so the racking installation dates held, and confirmed the pricing was received. The same thread states that written approval follows their lender's consent." },
          { heading: "Disputed scope", body: "The owner questions part of the mezzanine scope, which is a second reason approval cannot be treated as probable today." },
        ],
      },
      {
        id: "ev4",
        name: "alfie_wip_review_workpaper.pdf",
        label: "Alfie WIP Review Workpaper",
        size: "142 KB",
        summary: "Alfie's October WIP review workpaper for JOB-114. It applies the company policy on unapproved change orders to CO-114-07 and supports the $74,000 reversal in entry JE-2026-0719.",
        sections: [
          { heading: "Policy", body: "Company policy, following the revenue standard: revenue on an unapproved change order is constrained to costs incurred until approval is probable. Costs of $438,000 stay recognized; the $74,000 margin does not." },
          { heading: "Calculation", body: "$512,000 recognized less $438,000 of costs incurred leaves $74,000 of margin to reverse. If the owner approves the change order, the margin is recognized in the month approval lands." },
          { heading: "Follow-ups", body: "Alfie has drafted a letter to the owner setting out the position, and the November progress draw on JOB-114 already excludes the change order." },
        ],
      },
    ],
    analysis: {
      intro: "I reviewed the October WIP schedule for JOB-114 Northgate Logistics Centre and found revenue recognized on a change order the owner has not approved:",
      items: [
        "Change order CO-114-07, additional racking foundations and a mezzanine, was priced at $512,000. The work was performed in October, costs of $438,000 were incurred, and the full $512,000 was recognized in October WIP revenue.",
        "Northgate Industrial Developments has not approved the change order. Their lender's approval is pending, and part of the mezzanine scope is disputed, so approval is not probable today.",
        "Under company policy, revenue on an unapproved change order is constrained to costs incurred until approval is probable. The $438,000 of costs stays recognized; the $74,000 margin comes out.",
        "This entry reverses the $74,000. I have also drafted a letter to the owner, and the November progress draw on JOB-114 already excludes the change order.",
      ],
      next: "Controller review, then CFO approval. Post-close adjustments above $10,000 require both.",
      confidence: "High",
      sources: ["WIP Schedule Extract, JOB-114, October", "Change Order CO-114-07, Priced", "Owner Correspondence, Northgate Industrial Developments", "Sage 300 CRE job cost, JOB-114"],
    },
  },
  {
    id: "JE-2026-0727",
    title: "Audit and bonding fee accrual, November",
    type: "Accrual",
    entity: "Ridgeline Construction Group (consolidated)",
    status: "Needs Review",
    priority: "Medium",
    preparedBy: "Alicia Ford",
    reviewer: "Paul Girard",
    updated: "3h ago",
    updatedDays: 0,
    period: "November 2026",
    entryDate: "November 30, 2026",
    amount: 217300,
    source: "Alfie fee accrual review",
    lines: [
      { account: "6350", accountName: "Professional and bonding fees", entity: "Ridgeline Construction Group (consolidated)", debit: 217300, credit: 0, memo: "Audit fee accrual and surety bonding premium for November" },
      { account: "2210", accountName: "Accrued liabilities", entity: "Ridgeline Construction Group (consolidated)", debit: 0, credit: 217300, memo: "Audit and bonding fees accrued at November 30" },
    ],
    evidence: [
      {
        id: "ev1",
        name: "audit_bonding_fee_schedule_2026.pdf",
        label: "Audit and Bonding Fee Schedule, 2026",
        size: "118 KB",
        summary: "Fee schedule supporting the November accrual of $217,300: the annual audit engagement fee and the surety bonding premium charged on work in progress.",
        sections: [
          { heading: "Basis", body: "The accrual covers the November portion of the annual audit fee under the engagement letter, plus the bonding premium calculated at the surety's rate against October certified billings across the $150.0M facility." },
          { heading: "Agreement to prior months", body: "The accrual method is unchanged from prior months. The year to date accrual agrees to the fee schedule with no variance." },
        ],
      },
    ],
    analysis: {
      intro: "This accrual covers the November audit fee portion and the surety bonding premium on work in progress:",
      items: [
        "The audit portion follows the engagement letter, accrued evenly over the audit year.",
        "The bonding portion is calculated at the surety's rate against October certified billings, consistent with the committed position of $92.0M on the $150.0M facility.",
        "The method is unchanged from prior months and the year to date accrual agrees to the fee schedule.",
      ],
      next: "Controller review and posting.",
      confidence: "High",
      sources: ["Audit and Bonding Fee Schedule, 2026"],
    },
  },
  {
    id: "JE-2026-0725",
    title: "Prepaid insurance amortization, November",
    type: "Prepaid",
    entity: "Ridgeline Builders Inc.",
    status: "In Preparation",
    priority: "Low",
    preparedBy: "Alicia Ford",
    reviewer: "Paul Girard",
    updated: "1h ago",
    updatedDays: 0,
    period: "November 2026",
    entryDate: "November 30, 2026",
    amount: 58400,
    source: "Sage 300 CRE prepaid schedule",
    lines: [
      { account: "6320", accountName: "Insurance expense", entity: "Ridgeline Builders Inc.", debit: 58400, credit: 0, memo: "November amortization of builder's risk and liability premiums" },
      { account: "1450", accountName: "Prepaid expenses", entity: "Ridgeline Builders Inc.", debit: 0, credit: 58400, memo: "Prepaid insurance, policy year to June 2027" },
    ],
    evidence: [
      {
        id: "ev1",
        name: "prepaid_schedule_november_2026.pdf",
        label: "Prepaid Schedule, November 2026",
        size: "92 KB",
        summary: "Prepaid expense schedule for the group insurance program. The annual premium of $700,800 was prepaid in July 2026 and is allocated evenly over the policy year.",
        sections: [
          { heading: "Allocation", body: "The monthly allocation is $58,400. After the November entry, the prepaid balance is $408,800, covering December 2026 to June 2027." },
          { heading: "Agreement to the ledger", body: "The schedule agrees to the prepaid balance in Sage 300 CRE with no variance." },
        ],
      },
    ],
    analysis: {
      intro: "This is the November amortization of the group insurance program, posted from the prepaid schedule:",
      items: [
        "The annual premium of $700,800 was prepaid in July and is allocated evenly over the policy year, $58,400 per month.",
        "The schedule balance after this entry is $408,800, covering December 2026 to June 2027.",
        "The allocation agrees to the prepaid schedule in Sage 300 CRE with no variance.",
      ],
      next: "Finish preparation, then Controller review.",
      confidence: "High",
      sources: ["Prepaid Schedule, November 2026"],
    },
  },
  {
    id: "JE-2026-0723",
    title: "Subcontractor accrual, Apex Mechanical, October",
    type: "Accrual",
    entity: "Ridgeline Builders Inc.",
    status: "Awaiting Approval",
    priority: "High",
    preparedBy: "Alfie",
    reviewer: "Margaret Chen",
    updated: "2h ago",
    updatedDays: 0,
    period: "October 2026 · Post-close adjustment",
    entryDate: "October 31, 2026",
    amount: 342000,
    source: "Alfie subcontractor accrual review",
    lines: [
      { account: "5110", accountName: "Subcontractor costs", entity: "Ridgeline Builders Inc.", debit: 342000, credit: 0, memo: "Apex Mechanical work performed in October, not yet billed" },
      { account: "2120", accountName: "Accrued subcontractor costs", entity: "Ridgeline Builders Inc.", debit: 0, credit: 342000, memo: "Reverses when the Apex Mechanical October invoice is recorded" },
    ],
    evidence: [
      {
        id: "ev1",
        name: "procore_daily_logs_apex_october.pdf",
        label: "Procore Daily Logs, Apex Mechanical, October",
        size: "186 KB",
        summary: "Procore daily logs for Apex Mechanical crews through October 30, 2026. The logs show the mechanical work performed in October for which no invoice had been received at close.",
        sections: [
          { heading: "Work performed", body: "Daily logs show Apex Mechanical crews on site through October 30, with the October scope reported complete by the site superintendent." },
        ],
      },
      {
        id: "ev2",
        name: "apex_progress_summary_october.pdf",
        label: "Apex Mechanical Progress Summary, October",
        size: "104 KB",
        summary: "Site-verified progress summary for Apex Mechanical at October 31, 2026, supporting $342,000 of work performed and not yet billed.",
        sections: [
          { heading: "Measurement", body: "The accrual is measured on the site-verified percent complete at October 31, the same basis used for progress draws, so the accrual and the eventual invoice are directly comparable." },
        ],
      },
    ],
    analysis: {
      intro: "Alfie's accrual review found October subcontractor work with no invoice recorded by close:",
      items: [
        "Procore daily logs and the site progress summary support $342,000 of Apex Mechanical work performed in October. No invoice had been received when October closed.",
        "The accrual is measured on the site-verified percent complete, the same basis as the progress draws, and reverses when the October invoice is recorded.",
        "October job costs are understated without it, which would also distort the WIP margins for the affected jobs.",
      ],
      next: "CFO approval, as a post-close adjustment above the $10,000 threshold, then posting.",
      confidence: "High",
      sources: ["Procore Daily Logs, Apex Mechanical, October", "Apex Mechanical Progress Summary, October"],
    },
  },
  {
    id: "JE-2026-0721",
    title: "Equipment depreciation allocation, November",
    type: "Depreciation",
    entity: "Ridgeline Construction Group (consolidated)",
    status: "In Preparation",
    priority: "Medium",
    preparedBy: "Alicia Ford",
    reviewer: "Paul Girard",
    updated: "45m ago",
    updatedDays: 0,
    period: "November 2026",
    entryDate: "November 30, 2026",
    amount: 186500,
    source: "Sage 300 CRE equipment module",
    lines: [
      { account: "5210", accountName: "Equipment costs, JOB-101 Lakeshore General Hospital Expansion", entity: "Ridgeline Builders Inc.", debit: 86200, credit: 0, memo: "Owned equipment charged to JOB-101 at internal rates, November" },
      { account: "5210", accountName: "Equipment costs, JOB-122 Riverbend Water Treatment Plant", entity: "Ridgeline Builders Inc.", debit: 54800, credit: 0, memo: "Owned equipment charged to JOB-122 at internal rates, November" },
      { account: "5210", accountName: "Equipment costs, JOB-114 Northgate Logistics Centre", entity: "Ridgeline Builders Inc.", debit: 45500, credit: 0, memo: "Owned equipment charged to JOB-114 at internal rates, November" },
      { account: "1590", accountName: "Accumulated depreciation, equipment", entity: "Ridgeline Construction Group (consolidated)", debit: 0, credit: 186500, memo: "November equipment depreciation per the equipment register" },
    ],
    evidence: [
      {
        id: "ev1",
        name: "equipment_register_extract.pdf",
        label: "Equipment Register Extract",
        size: "214 KB",
        summary: "Extract of the owned equipment register supporting the November depreciation allocation of $186,500, charged to jobs at internal rates from equipment hours recorded in Procore.",
        sections: [
          { heading: "Allocation basis", body: "Depreciation is allocated to jobs on equipment hours from the Procore daily logs. JOB-101 carries the largest share in November, reflecting the crane and hoist time on the hospital expansion." },
          { heading: "Clearing effect", body: "Completing this allocation posts the cost side of the internal equipment charges and clears most of the $38,600 equipment clearing difference carried in Reconciliations." },
        ],
      },
    ],
    analysis: {
      intro: "The November equipment depreciation allocation is drafted from the equipment register and ready to finish:",
      items: [
        "The allocation totals $186,500, charged to jobs at internal rates on equipment hours from the Procore daily logs.",
        "JOB-101 carries the largest share at $86,200, reflecting crane and hoist time on the hospital expansion.",
        "Finishing this entry posts the cost entries behind the internal equipment charges and clears most of the $38,600 equipment clearing difference in Reconciliations.",
      ],
      next: "Finish preparation, then Controller review.",
      confidence: "High",
      sources: ["Equipment Register Extract"],
    },
  },
  {
    id: "JE-2026-0718",
    title: "October contract revenue recognition",
    type: "Revenue",
    entity: "Ridgeline Construction Group (consolidated)",
    status: "Posted",
    priority: "Low",
    preparedBy: "Sage 300 CRE",
    reviewer: "Paul Girard",
    updated: "9d ago",
    updatedDays: 9,
    period: "October 2026",
    entryDate: "October 31, 2026",
    amount: 11800000,
    source: "Sage 300 CRE billing",
    lines: [
      { account: "1210", accountName: "Accounts receivable", entity: "Ridgeline Construction Group (consolidated)", debit: 11800000, credit: 0, memo: "October progress billings per the WIP schedule" },
      { account: "4010", accountName: "Contract revenue", entity: "Ridgeline Construction Group (consolidated)", debit: 0, credit: 11800000, memo: "October earned revenue recognized on percent complete" },
    ],
    evidence: [
      {
        id: "ev1",
        name: "october_wip_summary.pdf",
        label: "October WIP Summary",
        size: "158 KB",
        summary: "Consolidated WIP summary for October 2026. Earned revenue of $11.8M was recognized across the active jobs and posted as the October summary entry.",
        sections: [
          { heading: "Composition", body: "The $11.8M October total is the consolidated sum of earned revenue on the active jobs, recognized on percent complete under the group revenue policy. The JOB-114 change order item inside this total is addressed separately by JE-2026-0719." },
        ],
      },
    ],
    analysis: {
      intro: "Posted to Sage 300 CRE on October 31, 2026 as part of the October close:",
      items: ["October earned revenue of $11.8M was recognized on percent complete across the active jobs.", "This is the summary posting from the WIP schedule; job-level detail sits in the WIP module and Receivables."],
      next: "Posted. No further action.",
      confidence: "High",
      sources: ["October WIP Summary"],
    },
  },
  {
    id: "JE-2026-0716",
    title: "Labour burden allocation, October",
    type: "Payroll",
    entity: "Ridgeline Construction Group (consolidated)",
    status: "Posted",
    priority: "Low",
    preparedBy: "Alicia Ford",
    reviewer: "Paul Girard",
    updated: "10d ago",
    updatedDays: 10,
    period: "October 2026",
    entryDate: "October 31, 2026",
    amount: 428600,
    source: "Sage 300 CRE",
    lines: [
      { account: "5120", accountName: "Labour burden, jobs", entity: "Ridgeline Construction Group (consolidated)", debit: 428600, credit: 0, memo: "October labour burden allocated to jobs on direct labour hours" },
      { account: "2180", accountName: "Labour burden clearing", entity: "Ridgeline Construction Group (consolidated)", debit: 0, credit: 428600, memo: "Employer taxes, benefits and workers compensation, October" },
    ],
    evidence: [
      {
        id: "ev1",
        name: "labour_burden_summary_october.pdf",
        label: "Labour Burden Summary, October",
        size: "126 KB",
        summary: "Labour burden summary for October 2026. Employer taxes, benefits and workers compensation of $428,600 were allocated to jobs on direct labour hours and posted in the October close.",
        sections: [
          { heading: "Allocation", body: "Burden is allocated on direct labour hours from the Procore daily logs at the blended group rate. The clearing account balance for October is nil after this entry." },
        ],
      },
    ],
    analysis: {
      intro: "Posted to Sage 300 CRE on October 31, 2026 as part of the October close:",
      items: ["October labour burden of $428,600 was allocated to jobs on direct labour hours.", "The labour burden clearing account is nil for October after this entry."],
      next: "Posted. No further action.",
      confidence: "High",
      sources: ["Labour Burden Summary, October"],
    },
  },
  {
    id: "JE-2026-0715",
    title: "Intercompany management fee, October",
    type: "Intercompany",
    entity: "Ridgeline Builders Inc.",
    status: "Posted",
    priority: "Low",
    preparedBy: "Alicia Ford",
    reviewer: "Paul Girard",
    updated: "11d ago",
    updatedDays: 11,
    period: "October 2026",
    entryDate: "October 31, 2026",
    amount: 64000,
    source: "Sage 300 CRE",
    lines: [
      { account: "2140", accountName: "Intercompany receivable, Ridgeline Constructors LLC", entity: "Ridgeline Builders Inc.", debit: 64000, credit: 0, memo: "October management fee charged to the Denver entity" },
      { account: "4250", accountName: "Management fee income", entity: "Ridgeline Builders Inc.", debit: 0, credit: 64000, memo: "Monthly management fee per the intercompany services agreement" },
    ],
    evidence: [
      {
        id: "ev1",
        name: "intercompany_services_agreement_extract.pdf",
        label: "Intercompany Services Agreement Extract",
        size: "172 KB",
        summary: "Extract of the intercompany services agreement. Head office provides management, finance and bonding support to the Atlantic and Denver entities for a combined monthly fee of $64,000.",
        sections: [
          { heading: "Fee basis", body: "The monthly fee of $64,000 is fixed under the agreement and is eliminated on consolidation with the matching expense in the receiving entities." },
        ],
      },
    ],
    analysis: {
      intro: "Posted to Sage 300 CRE on October 31, 2026 as part of the October close:",
      items: ["The October management fee of $64,000 was charged under the intercompany services agreement.", "The fee eliminates on consolidation against the matching expense in the receiving entities."],
      next: "Posted. No further action.",
      confidence: "High",
      sources: ["Intercompany Services Agreement Extract"],
    },
  },
  {
    id: "JE-2026-0710",
    title: "Deficiency and warranty provision update, October",
    type: "Accrual",
    entity: "Ridgeline Builders Inc.",
    status: "Approved",
    priority: "Medium",
    preparedBy: "Alicia Ford",
    reviewer: "Daniel Reyes",
    updated: "Yesterday",
    updatedDays: 1,
    period: "October 2026 · Post-close adjustment",
    entryDate: "October 31, 2026",
    amount: 31200,
    source: "Alfie warranty review",
    lines: [
      { account: "6640", accountName: "Warranty and deficiency expense", entity: "Ridgeline Builders Inc.", debit: 31200, credit: 0, memo: "Warranty provision update on completed Ontario jobs, October review" },
      { account: "2240", accountName: "Warranty provision", entity: "Ridgeline Builders Inc.", debit: 0, credit: 31200, memo: "Provision held against deficiency and warranty obligations" },
    ],
    evidence: [
      {
        id: "ev1",
        name: "deficiency_list_summary_october.pdf",
        label: "Deficiency List Summary, October",
        size: "108 KB",
        summary: "Deficiency and warranty summary for October 2026, supporting the $31,200 update to the warranty provision on completed jobs.",
        sections: [
          { heading: "Basis", body: "The update follows the October deficiency lists on recently completed jobs and brings the provision in line with the group's policy of expected rectification cost over the remaining warranty term." },
        ],
      },
    ],
    analysis: {
      intro: "This update brings the warranty provision in line with the October deficiency experience on completed jobs:",
      items: [
        "The provision is calculated on the group's provisioning policy, using expected rectification cost over the remaining warranty term.",
        "The entry was reviewed and approved by the VP Finance as a post-close adjustment.",
      ],
      next: "Approved. Posts with the next consolidation run.",
      confidence: "High",
      sources: ["Deficiency List Summary, October"],
    },
  },
  {
    id: "JE-2026-0708",
    title: "Surety bonding premium amortization, October",
    type: "Prepaid",
    entity: "Ridgeline Builders Inc.",
    status: "Posted",
    priority: "Low",
    preparedBy: "Alicia Ford",
    reviewer: "Paul Girard",
    updated: "12d ago",
    updatedDays: 12,
    period: "October 2026",
    entryDate: "October 31, 2026",
    amount: 47900,
    source: "Sage 300 CRE prepaid schedule",
    lines: [
      { account: "6350", accountName: "Professional and bonding fees", entity: "Ridgeline Builders Inc.", debit: 47900, credit: 0, memo: "October amortization of prepaid surety bonding premiums" },
      { account: "1450", accountName: "Prepaid expenses", entity: "Ridgeline Builders Inc.", debit: 0, credit: 47900, memo: "Prepaid bonding premiums, facility year to March 2027" },
    ],
    evidence: [
      {
        id: "ev1",
        name: "bonding_prepaid_schedule_october.pdf",
        label: "Bonding Prepaid Schedule, October",
        size: "88 KB",
        summary: "Prepaid schedule for surety bonding premiums on the $150.0M facility. The October amortization of $47,900 was posted in the October close.",
        sections: [
          { heading: "Allocation", body: "Premiums are prepaid at bond issuance and amortized over the bonded project terms. The schedule agrees to the prepaid balance in Sage 300 CRE with no variance." },
        ],
      },
    ],
    analysis: {
      intro: "Posted to Sage 300 CRE on October 31, 2026 as part of the October close:",
      items: ["October bonding premium amortization of $47,900 was posted from the prepaid schedule."],
      next: "Posted. No further action.",
      confidence: "High",
      sources: ["Bonding Prepaid Schedule, October"],
    },
  },
];

// Route content for the Accounting pages (register and entry workspace).
// World-specific narrative lives here so the routes stay world-agnostic.

export const flagshipEntryId = "JE-2026-0719";

export const flagshipKeywords: readonly string[] = ["change order", "wip"];

export const flagshipPrompt = "Explain the unapproved change order.";

export const accountingMetrics: readonly (readonly [string, string, string, boolean])[] = [["Open Entries", "6", "November and post-close", true], ["Needs Review", "2", "+1 today", true], ["Awaiting Approval", "1", "With the CFO", true], ["Post-Close Adjustments", "3", "October period", true], ["Posted in October", "4", "In this register", false]];

export const accountingExamples: readonly string[] = ["Show me the entries that need my attention today.", "Explain the unapproved change order.", "Which entries are waiting on approval?", "Show me the open post-close adjustments."];

export const accountingAnswers: AccountingAnswers = {
  flagship: {
    intro: "The unapproved change order sits in JE-2026-0719, the October post-close adjustment Alfie prepared.",
    note: "Change order CO-114-07 on JOB-114 was priced at $512,000 and recognized in full in October WIP revenue against costs of $438,000. Northgate Industrial Developments has not approved it, their lender's consent is pending and part of the scope is disputed, so Alfie prepared the entry reversing the $74,000 margin. Sources: WIP schedule extract for JOB-114, change order CO-114-07.",
  },
  approval: {
    intro: "2 entries are in the approval path.",
    note: "JE-2026-0723 ($342,000) is with the CFO. JE-2026-0719 ($74,000) needs CFO approval after Controller review because it is a post-close adjustment above the $10,000 threshold.",
  },
  postClose: {
    intro: "3 October post-close adjustments are still open.",
    note: "October closed in 8 days against the 9 day target. Post-close adjustments above $10,000 need Controller review and CFO approval before they post.",
  },
  attention: {
    intro: "You have 2 entries that need your attention today, based on status, priority, and the close calendar.",
    note: "JE-2026-0719 is the open item holding the October WIP sign-off, and the owner letter Alfie drafted depends on it. Sources: journal register, close checklist.",
  },
};

export const newEntryDefaults = { preparedBy: "Daniel Reyes", reviewer: "Paul Girard", firstNumber: 728 };

export const erpName = "Sage 300 CRE";

export const entryPrompts: readonly string[] = ["Analyze this entry.", "What requires my attention?", "Explain the unapproved change order.", "Walk me through the entry lines.", "Check this entry against policy.", "What information is missing?", "Prepare a summary for the CFO."];

export const entryWorkflow: readonly string[] = ["Prepared", "Evidence Attached", "Alfie Analysis", "Controller Review", "CFO Approval", "Posted to Sage 300 CRE", "Closed"];

export const flagshipIssue = "October WIP revenue on JOB-114 stays overstated until this entry posts.";

export const flagshipRouteNext = "Route to Margaret Chen (CFO) after Controller review.";

export const flagshipMissingItems: string[] = ["Controller review has not yet been recorded (Paul Girard).", "CFO approval is outstanding (Margaret Chen), required above the $10,000 post-close threshold."];

export const flagshipReviewBar = {
  title: "Unapproved change order margin of $74,000 needs a reversal decision",
  detail: "Alfie found the full $512,000 of CO-114-07 recognized in October WIP revenue on JOB-114 while owner approval is still pending, and prepared this entry to reverse the $74,000 margin and constrain the revenue to the $438,000 of costs incurred. As a post-close adjustment above the $10,000 threshold, it also needs CFO approval after Controller review.",
};

export const getEntry = (id: string) => entries.find((entry) => entry.id === id);
export const money = (value: number) => `${value < 0 ? "-" : ""}$${Math.abs(value).toLocaleString("en-US", { maximumFractionDigits: 0 })}`;

export const seedAudit: AuditEvent[] = [
  { time: "Nov 14, 10:14", actor: "Alfie", actorType: "Alfie", action: "Entry routed for review", source: "Accounting workflow", result: "With Paul Girard (Controller)" },
  { time: "Nov 14, 10:12", actor: "Alfie", actorType: "Alfie", action: "Prepared JE-2026-0719", source: "WIP review workpaper", result: "$74,000 change order margin reversal drafted" },
  { time: "Nov 14, 10:05", actor: "Alfie", actorType: "Alfie", action: "Compared October WIP revenue to approved change orders", source: "Procore change order log", result: "CO-114-07 recognized in full with no owner approval on file" },
  { time: "Nov 14, 09:57", actor: "Alfie", actorType: "Alfie", action: "Reviewed October WIP schedule", source: "Sage 300 CRE job cost", result: "JOB-114 margin flagged for review" },
  { time: "Nov 1, 08:05", actor: "System", actorType: "System", action: "Ridgeline Builders books closed for October", source: "Sage 300 CRE", result: "WIP revenue left as recognized for October" },
  { time: "Oct 31, 16:20", actor: "Alicia Ford", actorType: "User", action: "Submitted October WIP schedule", source: "Sage 300 CRE job cost", result: "JOB-114 earned revenue includes CO-114-07 at full price" },
];
