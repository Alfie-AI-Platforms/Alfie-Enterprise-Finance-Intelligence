import type {
  Automation,
  AutomationStatus,
  ChatBoardPackReply,
  ChatCashReply,
  ChatPlanningReply,
  ChatRetrievedReply,
  ChatSeedReply,
  Conversation,
  DataSource,
  DataSourceStatus,
  Execution,
  OrgDocument,
  ReportAskReply,
  ReportInsight,
  TriggerType,
} from "@/lib/worlds/enterprise/workspace-data";

export type {
  Automation,
  AutomationStatus,
  Conversation,
  DataSource,
  DataSourceStatus,
  Execution,
  OrgDocument,
  TriggerType,
};

export const seedConversations: Conversation[] = [
  {
    id: "conv-1",
    title: "November close tracking",
    folder: "Accounting",
    updated: "18 min ago",
    preview: "Close progress, the open post-close adjustment JE-2026-0719, and the job items that need attention.",
  },
  {
    id: "conv-2",
    title: "Northgate change order CO-114-07 explained",
    folder: "Accounting",
    updated: "1 hr ago",
    preview:
      "Why Alfie constrained revenue on the unapproved change order to costs incurred, and the $74,000 margin reversal it prepared.",
  },
  {
    id: "conv-3",
    title: "November board pack draft",
    folder: "Reports",
    updated: "Yesterday",
    preview: "Cross module draft combining Accounting, Planning and Treasury figures for the board.",
  },
  {
    id: "conv-4",
    title: "Bill approval policy",
    folder: "General",
    updated: "Yesterday",
    preview: "Answer sourced from the Accounting Policies Manual in Documents, section 6.1.",
  },
  {
    id: "conv-5",
    title: "Gross margin movement explained",
    folder: "Planning",
    updated: "2 days ago",
    preview: "Why gross margin is 11.8% against a 12.6% budget, by job, from the FP&A Analysis Agent.",
  },
  {
    id: "conv-6",
    title: "Surety bonding facility key terms",
    folder: "Documents",
    updated: "3 days ago",
    preview: "Key terms extracted from the surety bonding facility agreement in Documents, including committed capacity.",
  },
  {
    id: "conv-7",
    title: "Old spreadsheet forecast comparison",
    folder: "General",
    updated: "Last week",
    preview: "Archived comparison from September.",
    archived: true,
  },
];

export const conversationFolders = [
  "All conversations",
  "General",
  "Accounting",
  "Payables",
  "Planning",
  "Reports",
  "Documents",
];

export const orgDocuments: OrgDocument[] = [
  {
    id: "DOC-1042",
    name: "November 2026 Board Pack",
    type: "Board pack",
    category: "Board & Executive",
    department: "Finance",
    owner: "Daniel Reyes",
    uploaded: "Nov 12, 2026",
    modified: "Nov 15, 2026",
    version: "1.2",
    status: "Published",
    classification: "Confidential",
    access: "Finance leadership, Executives",
    association: "October 2026 close",
    pages: 38,
  },
  {
    id: "DOC-1038",
    name: "Surety Bonding Facility Agreement",
    type: "Bonding agreement",
    category: "Contracts",
    department: "Treasury",
    owner: "Brian Sweeney",
    uploaded: "Aug 30, 2026",
    modified: "Oct 15, 2026",
    version: "1.4",
    status: "Approved",
    classification: "Highly Restricted",
    access: "Finance leads, Executives",
    association: "$150.0M surety bonding facility",
    pages: 64,
  },
  {
    id: "DOC-1033",
    name: "Ridgeline Builders October 2026 Financial Statements",
    type: "Financial statements",
    category: "Finance",
    department: "Accounting",
    owner: "Alicia Ford",
    uploaded: "Nov 08, 2026",
    modified: "Nov 08, 2026",
    version: "1.0",
    status: "Published",
    classification: "Confidential",
    access: "Finance, Executives",
    association: "October 2026 reporting period",
    pages: 24,
  },
  {
    id: "DOC-1031",
    name: "Accounting Policies Manual",
    type: "Internal procedure",
    category: "Procedures",
    department: "Accounting",
    owner: "Paul Girard",
    uploaded: "Jun 04, 2026",
    modified: "Oct 22, 2026",
    version: "5.1",
    status: "Published",
    classification: "General Internal",
    access: "All departments",
    association: "Accounting operations",
    pages: 118,
  },
  {
    id: "DOC-1027",
    name: "Audit Engagement Letter 2026",
    type: "Audit letter",
    category: "Audit",
    department: "Finance",
    owner: "Daniel Reyes",
    uploaded: "Sep 18, 2026",
    modified: "Oct 30, 2026",
    version: "1.1",
    status: "Approved",
    classification: "Restricted",
    access: "Finance leads, Auditors",
    association: "FY2026 audit",
    pages: 9,
  },
  {
    id: "DOC-1019",
    name: "FY2025 Audited Financial Statements",
    type: "Financial statements",
    category: "Finance",
    department: "Finance",
    owner: "Paul Girard",
    uploaded: "Mar 02, 2026",
    modified: "Mar 02, 2026",
    version: "1.2",
    status: "Archived",
    classification: "Restricted",
    access: "Finance leads",
    association: "FY2025 reporting period",
    pages: 52,
  },
  {
    id: "DOC-1012",
    name: "Q3 2026 Lender Compliance Certificate",
    type: "Compliance certificate",
    category: "Treasury",
    department: "Treasury",
    owner: "Brian Sweeney",
    uploaded: "Nov 05, 2026",
    modified: "Nov 05, 2026",
    version: "1.0",
    status: "Approved",
    classification: "Restricted",
    access: "Treasury, Lender",
    association: "Debt service coverage 1.28x",
    pages: 6,
  },
  {
    id: "DOC-1008",
    name: "Atlantic Chart of Accounts and Job Cost Mapping",
    type: "Migration mapping",
    category: "Migration",
    department: "Accounting",
    owner: "Alicia Ford",
    uploaded: "Nov 10, 2026",
    modified: "Nov 14, 2026",
    version: "1.0",
    status: "Draft",
    classification: "Confidential",
    access: "Accounting, Migration team",
    association: "QuickBooks to Sage 300 CRE migration",
    pages: 14,
  },
  {
    id: "DOC-1003",
    name: "October 2026 Bank Statements Pack",
    type: "Bank statements",
    category: "Treasury",
    department: "Treasury",
    owner: "Brian Sweeney",
    uploaded: "Nov 04, 2026",
    modified: "Nov 04, 2026",
    version: "1.0",
    status: "Published",
    classification: "Restricted",
    access: "Accounting, Treasury",
    association: "October 2026 reconciliations",
    pages: 42,
  },
  {
    id: "DOC-0991",
    name: "2025 Corporate Tax Return (T2)",
    type: "Tax filing",
    category: "Tax",
    department: "Finance",
    owner: "Paul Girard",
    uploaded: "Jun 28, 2026",
    modified: "Jun 28, 2026",
    version: "1.0",
    status: "Archived",
    classification: "Highly Restricted",
    access: "Finance leads",
    association: "2025 tax year",
    pages: 88,
  },
];

/*
 * Readable content for the in-app document preview, keyed by document id.
 * Viewing a document shows its summary and opening sections in the
 * workspace, so reading never requires a download. The full governed record
 * (versions, approvals, retention) stays on the document itself.
 */
export const documentPreviews: Record<
  string,
  { summary: string; sections: { heading: string; body: string }[] }
> = {
  "DOC-1042": {
    summary:
      "The board pack for November 2026, built on the October close. It presents consolidated results, backlog, WIP and cash position, and the one open post-close item, with each figure traceable to the module report behind it.",
    sections: [
      {
        heading: "Results for the year to October",
        body: "Revenue is $118.6M against a budget of $112.4M (+5.5%). Gross margin is 11.8% against a 12.6% budget and EBITDA is $6.9M, a margin of 5.8%. October revenue was $11.8M and the month closed in 8 days against a 9 day target.",
      },
      {
        heading: "Cash, backlog and bonding",
        body: "Cash is $14.2M CAD equivalent across 6 bank accounts. Backlog is $212.0M and active contract value is $186.4M. The revolver is drawn $4.5M of $20.0M and the term loan is $6.0M; the surety bonding facility has $92.0M committed against a $150.0M aggregate. Debt service coverage is 1.28x against a 1.15x minimum, and the 13 week forecast low point is $9.8M in week 7.",
      },
      {
        heading: "Item for the board",
        body: "One post-close adjustment remains open: $74,000 of margin recognized in October on change order CO-114-07, which the owner has not approved. Correcting entry JE-2026-0719 is prepared and awaits CFO approval, and a draft letter to the owner is ready with it.",
      },
    ],
  },
  "DOC-1038": {
    summary:
      "The surety bonding facility agreement for the $150.0M aggregate facility: how bonds are issued against it, the reporting the surety requires, and how committed capacity is tracked. At October 31, $92.0M of the facility was committed.",
    sections: [
      {
        heading: "Facility",
        body: "An aggregate bonding facility of $150.0M. Bonds are issued per project against the facility, and committed capacity at October 31, 2026 was $92.0M, leaving $58.0M of aggregate headroom for new work.",
      },
      {
        heading: "Reporting obligations",
        body: "Ridgeline delivers a monthly work on hand report and WIP schedule to the surety, plus quarterly financial statements and an annual audited statement. Bonding capacity for new bids is confirmed against the latest reported position.",
      },
      {
        heading: "Indemnity",
        body: "The group and its principals provide the indemnities set out in Schedule A. Changes to ownership, banking facilities or backlog concentration must be notified to the surety within the period the agreement allows.",
      },
    ],
  },
  "DOC-1033": {
    summary:
      "The October 2026 financial statements for Ridgeline Builders Inc. in Ontario, the group's largest entity: income statement, balance sheet and the notes that explain the WIP position.",
    sections: [
      {
        heading: "Results",
        body: "The entity runs the group's largest jobs, including JOB-101, the Lakeshore General Hospital Expansion at $48.0M, and JOB-114, the Northgate Logistics Centre at $26.5M. Revenue is ahead of budget for the year while gross margin runs behind plan on labour cost pressure.",
      },
      {
        heading: "WIP notes",
        body: "JOB-101 is over-billed by $1,240,000, with billings ahead of earned revenue on the schedule of values. On JOB-114, revenue on unapproved change order CO-114-07 is constrained to the $438,000 of costs incurred, and the $74,000 of margin recognized in October is reversed by JE-2026-0719, described in the WIP schedule review.",
      },
      {
        heading: "Basis of preparation",
        body: "Prepared from the Sage 300 CRE general ledger for the entity, on the group accounting policies in the Accounting Policies Manual (DOC-1031). Figures are final for the October close, subject to the open post-close adjustment.",
      },
    ],
  },
  "DOC-1031": {
    summary:
      "The operating manual for group accounting: how journals are prepared and approved, how the close runs, how WIP revenue is recognized, and what evidence every entry and reconciliation must carry. Alfie's accounting preparation follows the same steps.",
    sections: [
      {
        heading: "6.1 Journal entries and approvals",
        body: "Every entry names a preparer and an approver, and the two are never the same person. Standard entries are approved by the Controller. Post-close adjustments above $10,000 require CFO approval before they post.",
      },
      {
        heading: "6.2 Bills and payments",
        body: "Subcontractor and vendor bills are approved on a three-way match against the purchase order and the site-verified progress record. Bills above $50,000 require VP Finance approval. Retainage is withheld on subcontractor draws at the contract rate. The person who creates a payment never releases it.",
      },
      {
        heading: "6.3 The close calendar and WIP revenue",
        body: "The group close targets 9 business days: subledger cutoffs, reconciliations, accruals and estimates, consolidation, then reporting. October 2026 closed in 8 days. Revenue on an unapproved change order is constrained to costs incurred until approval is probable; margin on unapproved work is not recognized.",
      },
    ],
  },
  "DOC-1027": {
    summary:
      "The engagement letter for the FY2026 audit: scope, responsibilities, timing and fees, signed by Ridgeline and the audit firm. The prepared by client list that supports the audit is RPT-403.",
    sections: [
      {
        heading: "Scope",
        body: "The audit covers the consolidated financial statements of Ridgeline Construction Group Inc. for the year ending December 31, 2026, and the entity statements of the three operating companies.",
      },
      {
        heading: "Responsibilities",
        body: "Management is responsible for the statements, internal control and providing complete records. The auditors are responsible for their opinion. Alfie workpapers are available to the audit team with the same evidence trail people see in the workspace.",
      },
      {
        heading: "Timing",
        body: "Interim work in November 2026, fieldwork from January 2027, and signed statements targeted inside the deadline in the credit agreement.",
      },
    ],
  },
  "DOC-1019": {
    summary:
      "The audited consolidated financial statements of Ridgeline Construction Group Inc. for the year ended December 31, 2025, with comparatives for 2024. The auditor's report is unqualified.",
    sections: [
      {
        heading: "Basis of preparation",
        body: "The statements are prepared under Canadian accounting standards for private enterprises (ASPE). Significant accounting policies and judgements are set out in Note 2.",
      },
      {
        heading: "Results for the year",
        body: "The statements present revenue, gross margin, EBITDA and cash flow for 2025, and the opening position from which the FY2026 budget and backlog plan were built.",
      },
      {
        heading: "Notes to the statements",
        body: "Notes cover the revolver and term loan, work in progress and retainage, the surety bonding facility and commitments, including the hospital expansion contract signed for 2026.",
      },
    ],
  },
  "DOC-1012": {
    summary:
      "The Q3 2026 compliance certificate delivered to the lender, signed by the Treasurer: the covenant calculations, on the credit agreement's definitions, for the quarter ended September 30, 2026.",
    sections: [
      {
        heading: "Debt service coverage calculation",
        body: "Debt service coverage of 1.28x against the 1.15x minimum in the credit agreement, calculated on covenant EBITDA less scheduled debt service on the revolver and term loan.",
      },
      {
        heading: "Certificate",
        body: "The Treasurer certifies that no event of default has occurred and that the calculations follow the agreement's definitions. Supporting schedules are in the lender compliance package, RPT-402.",
      },
      {
        heading: "Next test",
        body: "The next quarterly test is December 31, 2026. Treasury tracks headroom monthly in the 13 week forecast so a tightening trend is visible before a test date.",
      },
    ],
  },
  "DOC-1008": {
    summary:
      "The chart of accounts and job cost mapping for moving Ridgeline Atlantic in Halifax from QuickBooks to the group Sage 300 CRE ledger: which QuickBooks accounts and job structures map where, which are retired, and the trial balance evidence from the trial load.",
    sections: [
      {
        heading: "Mapping coverage",
        body: "196 of 214 QuickBooks accounts are mapped (92%). The 18 unmapped accounts are legacy Atlantic accounts with no activity since 2024; each is listed with its proposed treatment rather than dropped quietly.",
      },
      {
        heading: "Trial balance difference",
        body: "The October trial balance differs by $3,940 across 5 accounts between QuickBooks and the trial load, including job cost balances that QuickBooks carries at the job level. The difference is under review with the Atlantic accounting team and blocks the full load until resolved.",
      },
      {
        heading: "Cutover",
        body: "Cutover is planned for Jan 19, 2027, after the December close. QuickBooks stays read-only through the 30 day hypercare window.",
      },
    ],
  },
  "DOC-1003": {
    summary:
      "The October 2026 bank statements for the group's 6 operating accounts at RBC and Bank of America, as received from the bank feeds and used in the October reconciliations.",
    sections: [
      {
        heading: "Accounts covered",
        body: "Four CAD accounts at RBC covering the Ontario and Atlantic operations and the group operating account, and two USD accounts at Bank of America for the Denver entity. Closing balances total $14.2M CAD equivalent.",
      },
      {
        heading: "Reconciliation status",
        body: "All 6 accounts reconciled for October. The pack is the evidence behind the October reconciliation sign-off in the Reconciliations module.",
      },
      {
        heading: "Known item",
        body: "An equipment clearing difference of $38,600 is open in the November cycle, not in this pack; it is tracked as the lead exception in Reconciliations.",
      },
    ],
  },
  "DOC-0991": {
    summary:
      "The 2025 federal corporate tax return (T2) for Ridgeline Construction Group Inc. as filed, with the schedules that support the filing position for each entity.",
    sections: [
      {
        heading: "Filing position",
        body: "The return consolidates the Canadian entities' results for the 2025 tax year. The USD entity in Denver files separately in the United States; its figures here are for group reporting only.",
      },
      {
        heading: "Schedules",
        body: "Schedules cover capital cost allowance, subcontractor reporting and the bonding and insurance positions for the year.",
      },
      {
        heading: "Retention",
        body: "Filed returns and supporting working papers are retained for 7 years under the financial records schedule and are Highly Restricted: access is limited to Finance leads.",
      },
    ],
  },
};

export const documentCategories = [
  "All categories",
  "Board & Executive",
  "Contracts",
  "Procedures",
  "Audit",
  "Finance",
  "Treasury",
  "Migration",
  "Tax",
];

export const ingestionSteps = [
  "Receive the document",
  "Validate file type and size",
  "Scan for malicious content",
  "Extract text and metadata",
  "Run OCR where necessary",
  "Identify document type",
  "Identify entities and business references",
  "Suggest category and classification",
  "Check for potential duplicates",
  "Confirm classification and association",
  "Store with metadata",
];

export const dataSources: DataSource[] = [
  {
    id: "ds-sage300cre",
    name: "Sage 300 CRE",
    category: "Financial Systems",
    vendor: "Sage",
    status: "Connected",
    access: "Read and approved writes",
    lastSync: "12 minutes ago",
    nextSync: "Hourly",
    records: "Ontario and Denver ledgers, full history",
    freshness: "Current",
    datasets: ["General ledger", "Chart of accounts", "Journal entries", "Trial balance", "AP and AR subledgers", "Job cost", "WIP schedule"],
    departments: ["Accounting", "Finance"],
    agents: ["Reconciliation Agent", "Close Agent", "AP Processing Agent", "WIP Review Agent"],
    chatAvailable: true,
    reporting: true,
    automation: true,
  },
  {
    id: "ds-rbc",
    name: "RBC Royal Bank Feed",
    category: "Banking and Payments",
    vendor: "RBC Royal Bank",
    status: "Connected",
    access: "Read only",
    lastSync: "26 minutes ago",
    nextSync: "Every 4 hours",
    records: "4 CAD accounts",
    freshness: "Current",
    datasets: ["Account balances", "Transactions"],
    departments: ["Treasury", "Accounting"],
    agents: ["Reconciliation Agent", "Treasury Agent"],
    chatAvailable: true,
    reporting: true,
    automation: true,
  },
  {
    id: "ds-bofa",
    name: "Bank of America Feed",
    category: "Banking and Payments",
    vendor: "Bank of America",
    status: "Connected",
    access: "Read only",
    lastSync: "1 hour ago",
    nextSync: "Every 4 hours",
    records: "2 USD accounts (Denver)",
    freshness: "Current",
    datasets: ["Account balances", "Transactions"],
    departments: ["Treasury", "Accounting"],
    agents: ["Reconciliation Agent", "Treasury Agent"],
    chatAvailable: false,
    reporting: true,
    automation: true,
  },
  {
    id: "ds-procore",
    name: "Procore",
    category: "Project Systems",
    vendor: "Procore",
    status: "Needs Attention",
    access: "Read only",
    lastSync: "Nov 13, 2026",
    nextSync: "Paused, see error",
    records: "Project records, daily logs and progress quantities, all active jobs",
    freshness: "Stale, 3 days",
    datasets: ["Daily logs", "Progress quantities", "Submittals", "Change events"],
    departments: ["Accounting", "Finance"],
    agents: ["WIP Review Agent", "Close Agent"],
    chatAvailable: true,
    reporting: false,
    automation: false,
    error:
      "Sync stale 3 days: site daily logs and progress quantities since Nov 13 have not imported. November percent complete on jobs that rely on field reporting is estimated until the sync recovers.",
  },
  {
    id: "ds-quickbooks-atlantic",
    name: "QuickBooks (Ridgeline Atlantic)",
    category: "Legacy Systems",
    vendor: "Intuit QuickBooks",
    status: "Authentication Expired",
    access: "Read only",
    lastSync: "Oct 31, 2026",
    nextSync: "Blocked until the connection is refreshed",
    records: "Atlantic ledger, to Oct 31, 2026",
    freshness: "Stale, 17 days",
    datasets: ["Atlantic general ledger", "Atlantic job cost", "Atlantic AP and AR"],
    departments: ["Accounting"],
    agents: ["Close Agent"],
    chatAvailable: false,
    reporting: false,
    automation: false,
    error:
      "Connection expired on Nov 10. Alfie cannot retrieve current Atlantic data from this source until an administrator refreshes the connection. Atlantic reporting uses the Oct 31 position and says so, ahead of the January migration to Sage 300 CRE.",
  },
  {
    id: "ds-docs",
    name: "SharePoint Document Library",
    category: "Document and Collaboration",
    vendor: "Microsoft SharePoint",
    status: "Connected",
    access: "Read only",
    lastSync: "2 hours ago",
    nextSync: "Every 2 hours",
    records: "4,120 documents indexed",
    freshness: "Current",
    datasets: ["Published procedures", "Templates", "Board records"],
    departments: ["All departments"],
    agents: ["All agents, within their permissions"],
    chatAvailable: true,
    reporting: false,
    automation: true,
  },
  {
    id: "ds-uploads",
    name: "Spreadsheet Uploads",
    category: "Financial Systems",
    vendor: "Manual uploads (Excel, CSV)",
    status: "Connected",
    access: "Read only",
    lastSync: "Yesterday, 4:20 PM",
    nextSync: "On upload",
    records: "88 files this quarter",
    freshness: "Current",
    datasets: ["Budget files", "Forecast models", "WIP schedules", "Bonding reports"],
    departments: ["Planning", "Accounting"],
    agents: ["FP&A Analysis Agent", "Close Agent"],
    chatAvailable: true,
    reporting: true,
    automation: false,
  },
];

export const sourceCategories = [
  "All categories",
  "Financial Systems",
  "Banking and Payments",
  "Project Systems",
  "Document and Collaboration",
  "Legacy Systems",
];

export const commonFields = [
  "Account code",
  "Journal entry number",
  "Vendor identifier",
  "Customer identifier",
  "Entity",
  "Job",
  "Cost code",
  "Amount",
  "Currency",
  "Transaction date",
  "Due date",
  "Approval status",
  "Source document",
];

export const sourceAudit = [
  {
    time: "Nov 15, 09:02",
    actor: "Daniel Reyes (Admin)",
    action: "Sync failure investigated",
    detail: "Procore, stale sync flagged and percent complete on affected jobs set to estimated",
  },
  {
    time: "Nov 14, 16:40",
    actor: "System",
    action: "Synchronization completed",
    detail: "Sage 300 CRE, 24,318 records processed, 0 rejected",
  },
  {
    time: "Nov 13, 11:15",
    actor: "Daniel Reyes (Admin)",
    action: "Access permissions changed",
    detail: "Bank of America Feed removed from general Chat, Treasury reporting kept",
  },
  {
    time: "Nov 10, 08:00",
    actor: "System",
    action: "Authentication failed",
    detail: "QuickBooks (Ridgeline Atlantic), connection expired",
  },
];

export const automations: Automation[] = [
  {
    id: "AUT-01",
    name: "New Bill Processing",
    category: "Payables",
    purpose:
      "Retrieve a new subcontractor or vendor bill, extract the invoice, run the three-way match against the purchase order and site verification, and route it for approval by amount.",
    trigger: "Event",
    triggerDetail: "A new vendor bill is received",
    status: "Active",
    agents: ["AP Processing Agent"],
    sources: ["Sage 300 CRE", "SharePoint Document Library"],
    approval: "VP Finance approval for bills above $50,000",
    lastRun: "22 min ago",
    runs: 218,
  },
  {
    id: "AUT-02",
    name: "Duplicate Bill Detection",
    category: "Payables",
    purpose: "Check every new bill against invoice number, vendor and amount, and hold anything that duplicates an existing bill.",
    trigger: "Condition",
    triggerDetail: "Invoice number and amount match an existing bill",
    status: "Active",
    agents: ["AP Processing Agent"],
    sources: ["Sage 300 CRE"],
    approval: "AP Manager confirms before a held bill is released or rejected",
    lastRun: "Yesterday",
    runs: 51,
  },
  {
    id: "AUT-03",
    name: "Daily Bank Reconciliation",
    category: "Reconciliations",
    purpose:
      "Match bank feed transactions to the ledger each morning and queue the exceptions for the accounting team.",
    trigger: "Scheduled",
    triggerDetail: "Daily, 6:00 AM",
    status: "Active",
    agents: ["Reconciliation Agent"],
    sources: ["RBC Royal Bank Feed", "Bank of America Feed", "Sage 300 CRE"],
    approval: "No approval, exceptions are queued for review",
    lastRun: "Today, 6:00 AM",
    runs: 212,
  },
  {
    id: "AUT-04",
    name: "Intercompany Reconciliation",
    category: "Accounting",
    purpose:
      "Compare intercompany balances by entity pair each month, convert Denver at the period rate, and prepare an exception report for the Controller.",
    trigger: "Scheduled",
    triggerDetail: "Monthly, 3rd business day",
    status: "Active",
    agents: ["Reconciliation Agent"],
    sources: ["Sage 300 CRE"],
    approval: "Controller review of exceptions before any correcting entry",
    lastRun: "Nov 05",
    runs: 11,
  },
  {
    id: "AUT-05",
    name: "Close Checklist Monitoring",
    category: "Close",
    purpose:
      "Watch close task status across entities and jobs during the close window, chase overdue tasks and flag blockers to the Controller.",
    trigger: "Scheduled",
    triggerDetail: "Daily during the close window",
    status: "Active",
    agents: ["Close Agent"],
    sources: ["Sage 300 CRE"],
    approval: "No approval, notifications only",
    lastRun: "Today, 7:00 AM",
    runs: 64,
  },
  {
    id: "AUT-06",
    name: "AR Aging and Collection Drafts",
    category: "Receivables",
    purpose: "Flag invoices unpaid beyond their due date and prepare collection follow-up drafts for approval.",
    trigger: "Condition",
    triggerDetail: "Invoice unpaid 7 days past due date",
    status: "Paused",
    agents: ["AR Collections Agent"],
    sources: ["Sage 300 CRE"],
    approval: "Approval required before follow-ups are sent",
    lastRun: "Oct 28",
    runs: 58,
  },
  {
    id: "AUT-07",
    name: "WIP Schedule Review",
    category: "WIP and Contracts",
    purpose:
      "Recompute percent complete by job from cost to date and cost to complete, compare earned revenue against billings, and prepare the WIP exception list for the Project Accounting team.",
    trigger: "Scheduled",
    triggerDetail: "Monthly, 4th business day",
    status: "Active",
    agents: ["WIP Review Agent"],
    sources: ["Sage 300 CRE", "Procore"],
    approval: "Controller review before any WIP adjustment entry is prepared",
    lastRun: "Nov 06",
    runs: 10,
  },
  {
    id: "AUT-08",
    name: "Covenant Compliance Check",
    category: "Treasury",
    purpose:
      "Recalculate debt service coverage on the credit agreement definitions each month and alert Treasury if headroom falls below the configured buffer.",
    trigger: "Condition",
    triggerDetail: "Coverage below 1.22x, or headroom below 0.07x",
    status: "Active",
    agents: ["Treasury Agent"],
    sources: ["Sage 300 CRE", "RBC Royal Bank Feed", "Bank of America Feed"],
    approval: "No approval, alerts only",
    lastRun: "Nov 05",
    runs: 9,
  },
  {
    id: "AUT-09",
    name: "Daily Cash Position Summary",
    category: "Treasury",
    purpose: "Summarize balances across the 6 bank accounts each morning for the Treasury group.",
    trigger: "Scheduled",
    triggerDetail: "Daily, 7:30 AM",
    status: "Draft",
    agents: ["Treasury Agent"],
    sources: ["RBC Royal Bank Feed", "Bank of America Feed"],
    approval: "Creator approval to activate",
    lastRun: "Not run yet",
    runs: 0,
  },
  {
    id: "AUT-10",
    name: "Sync Failure Watch",
    category: "General Business",
    purpose:
      "Notify administrators when a data source sync fails twice in a row, as happened with the Procore feed.",
    trigger: "Condition",
    triggerDetail: "Two consecutive sync failures on any source",
    status: "In Testing",
    agents: ["Compliance Monitoring Agent"],
    sources: ["All data sources"],
    approval: "Admin approval to activate",
    lastRun: "Test run, Nov 16",
    runs: 3,
  },
];

export const automationCategories = [
  "All categories",
  "Accounting",
  "Close",
  "Reconciliations",
  "Payables",
  "Receivables",
  "Treasury",
  "WIP and Contracts",
  "General Business",
];

export const executions: Execution[] = [
  {
    id: "EXE-9101",
    automation: "New Bill Processing",
    trigger: "Event, bill BILL-7204",
    started: "Today, 09:12",
    status: "Awaiting Approval",
    steps: "5 of 7 complete",
    outcome:
      "Three-way match prepared, with a site verification exception: Apex Mechanical billed $438,600 against $406,800 site-verified, so $31,800 is held pending verification. Waiting for VP Finance approval because the bill is above $50,000.",
  },
  {
    id: "EXE-9098",
    automation: "Daily Bank Reconciliation",
    trigger: "Scheduled, daily",
    started: "Today, 06:00",
    status: "Completed",
    steps: "6 of 6 complete",
    outcome: "1,860 transactions matched at a 95.2% auto-match rate. 8 exceptions queued, led by the equipment clearing difference of $38,600.",
  },
  {
    id: "EXE-9095",
    automation: "Duplicate Bill Detection",
    trigger: "Condition, bill BILL-7211",
    started: "Today, 08:47",
    status: "Completed",
    steps: "4 of 4 complete",
    outcome: "BILL-7211 ($23,750, Summit Crane Rentals) held: it duplicates BILL-7196. AP Manager notified.",
  },
  {
    id: "EXE-9091",
    automation: "Intercompany Reconciliation",
    trigger: "Scheduled, monthly",
    started: "Nov 05, 09:00",
    status: "Failed",
    steps: "3 of 6 complete",
    outcome:
      "Stopped at Compare balances: QuickBooks data for Ridgeline Atlantic is stale (connection expired). No report was produced from incomplete data, and Accounting was notified.",
  },
  {
    id: "EXE-9088",
    automation: "Covenant Compliance Check",
    trigger: "Condition, monthly test",
    started: "Nov 05, 07:15",
    status: "Completed",
    steps: "4 of 4 complete",
    outcome:
      "Debt service coverage calculated at 1.28x, inside the 1.15x minimum and above the 1.22x alert threshold. Treasury notified with supporting schedules.",
  },
  {
    id: "EXE-9085",
    automation: "AR Aging and Collection Drafts",
    trigger: "Condition, invoice aging",
    started: "Today, 08:05",
    status: "Running",
    steps: "2 of 4 complete",
    outcome: "Reviewing 9 accounts past due, including Harbourview Developments at $912,000 open, all of it over 60 days.",
  },
];

export const automationTemplates = [
  {
    name: "Daily Bank Reconciliation",
    category: "Reconciliations",
    steps:
      "Retrieve bank feed transactions, match to the ledger, calculate the auto-match rate, queue exceptions, notify the accounting team.",
  },
  {
    name: "New Bill Processing",
    category: "Payables",
    steps:
      "Detect a new bill, extract the invoice, run the three-way match, check the approval policy, route to the approver by amount.",
  },
  {
    name: "Monthly WIP Schedule Review",
    category: "WIP and Contracts",
    steps:
      "Retrieve cost to date and cost to complete by job, recompute percent complete, compare earned revenue against billings and the change order register, prepare the exception list, route for Controller review.",
  },
  {
    name: "Close Checklist Monitoring",
    category: "Close",
    steps:
      "Retrieve close task status by entity and job, identify overdue tasks and blockers, summarize progress, notify owners and the Controller.",
  },
  {
    name: "Working Capital Monitoring",
    category: "Treasury",
    steps:
      "Retrieve receivables, payables and retainage balances, calculate DSO and DPO, compare against thresholds, prepare a management summary.",
  },
];

export const submissionWorkflowSteps = [
  {
    step: "Retrieve the bill",
    state: "Completed",
    detail: "BILL-7204, Apex Mechanical Inc., $438,600",
  },
  {
    step: "Extract information from the invoice",
    state: "Completed",
    detail: "Progress draw #8, purchase order and site verification record extracted",
  },
  {
    step: "Run the three-way match",
    state: "Completed",
    detail: "Site verification exception: billed $438,600 against $406,800 site-verified, $31,800 held",
  },
  {
    step: "Check the duplicate register",
    state: "Completed",
    detail: "No duplicate of progress draw #8 in Payables",
  },
  {
    step: "Check the approval policy",
    state: "Completed",
    detail: "Above $50,000, so VP Finance approval is required",
  },
  {
    step: "Request human approval",
    state: "Awaiting Approval",
    detail: "Assigned to Daniel Reyes, due today. The automation is paused here.",
  },
  {
    step: "Record the workflow outcome",
    state: "Pending",
    detail: "Runs only after approval, and writes back to the bill record in Sage 300 CRE",
  },
];

// ---------------------------------------------------------------------------
// Route-level workspace content: canned chat replies (chats.tsx), report
// insights and ask replies (reports.tsx), agent overview details
// (agents.$agentId.index.tsx). Shapes match the enterprise workspace.
// ---------------------------------------------------------------------------

export const chatSeedCloseReply: ChatSeedReply = {
  retrieved:
    "Close checklist status from the Close workspace, synced 9 minutes ago. 18 of 64 tasks are complete and subledger cutoffs start Nov 28.",
  analysis:
    "Three items need attention this week: JE-2026-0719 is waiting on CFO approval, the equipment clearing difference of $38,600 is unreconciled, and the Procore daily log feed has not synced for 3 days, so November percent complete on jobs that rely on field reporting is estimated.",
  recommendation:
    "Start with JE-2026-0719. It is the only item blocked on an executive decision, and it holds the October WIP revenue correction for JOB-114.",
};

export const chatBoardPackReply: ChatBoardPackReply = {
  analysis:
    "Revenue is tracking 5.5% ahead of budget year to date while gross margin is 0.8 points behind plan, and cash is $14.2M. The full breakdown is in the draft, separated into what was retrieved, what I analyzed, and what I recommend.",
  sources: ["Sage 300 CRE", "RBC and Bank of America bank feeds", "Planning workspace"],
};

export const chatJournalReply: ChatRetrievedReply = {
  retrieved:
    "Journal entries and account balances from Sage 300 CRE, synced 12 minutes ago, limited to the entries your role can access.",
  sources: ["Sage 300 CRE", "Documents: Accounting Policies Manual"],
};

export const chatBillReply: ChatRetrievedReply = {
  retrieved:
    "Subcontractor and vendor bills, purchase orders and site verification records from Sage 300 CRE, with progress detail from Procore where it is current.",
  sources: ["Sage 300 CRE", "Documents: Accounting Policies Manual, section 6.2"],
};

export const chatReceivableReply: ChatRetrievedReply = {
  retrieved: "Owner balances and aging from Sage 300 CRE, which are current.",
  sources: ["Sage 300 CRE"],
};

export const chatPlanningReply: ChatPlanningReply = {
  analysis:
    "The movement is in job margins, not volume: backlog is $212.0M and revenue is ahead of budget, while gross margin runs 0.8 points behind plan. Forecast review FR-2026-014, which raises the full year revenue forecast, is at approval stage. The underlying figures are available in Planning & FP&A.",
  sources: ["Planning workspace", "Sage 300 CRE"],
};

export const chatCashReply: ChatCashReply = {
  retrieved:
    "Financial figures from Sage 300 CRE, synced 12 minutes ago. These are the same figures shown in Reports.",
  analysis:
    "Cash is $14.2M across 6 accounts and the debt service coverage covenant sits at 1.28x against a 1.15x minimum, while receivables over 60 days need attention. Sample figures in this workspace are illustrative until your systems are connected.",
  sources: ["Sage 300 CRE", "Treasury workspace"],
};

export const reportAskReplies: ReportAskReply[] = [
  {
    match: ["gross margin", "margin"],
    agents: "FP&A Analysis Agent, WIP Review Agent",
    answer:
      "Gross margin is 11.8% year to date, 0.8 points behind the 12.6% plan. The pressure is labour cost on fixed price work and margin fade on two jobs where cost to complete was revised up in October. Backlog of $212.0M carries a weighted margin of 12.1%, so the work already won prices better than the work being delivered. These figures come from Sage 300 CRE, refreshed 12 minutes ago.",
    sources: "Sage 300 CRE · RPT-407 Consolidated Financial Performance",
  },
  {
    match: ["revenue", "budget"],
    agents: "FP&A Analysis Agent",
    answer:
      "Revenue is $118.6M year to date against a $112.4M budget, 5.5% ahead, with October contributing $11.8M. Progress on the hospital expansion and the water treatment plant is running ahead of the planned schedule of values. Atlantic figures are labelled preliminary while its QuickBooks migration completes.",
    sources: "Sage 300 CRE · RPT-407 Consolidated Financial Performance",
  },
  {
    match: ["cash", "liquidity"],
    agents: "Treasury Agent",
    answer:
      "Cash is $14.2M CAD equivalent across 6 bank accounts, at RBC for the Canadian entities and Bank of America for Denver. The 13 week forecast low point is $9.8M in week 7, when subcontractor payments on the hospital job peak. EBITDA is $6.9M year to date at a 5.8% margin.",
    sources: "RBC and Bank of America bank feeds · Treasury workspace",
  },
  {
    match: ["close", "closing"],
    agents: "Close Agent",
    answer:
      "October closed in 8 days against the 9 day target. November is under way with 18 of 64 tasks complete; subledger cutoffs start Nov 28. One post-close adjustment from October is still open: JE-2026-0719, the $74,000 reversal of unapproved change order margin on JOB-114, waiting on CFO approval.",
    sources: "Close workspace · RPT-411 Close Performance Report",
  },
  {
    match: ["dso", "dpo", "working capital", "receivables"],
    agents: "Reconciliation Agent, FP&A Analysis Agent",
    answer:
      "DSO is 52 days and DPO is 45 days. Retainage is the swing item: $6.8M is held by owners against $4.1M held from subcontractors. Receivables over 60 days are $912K, and all of it is Harbourview Developments, whose construction financing has lapsed and whose draws are paused.",
    sources: "Sage 300 CRE · RPT-408 Working Capital and Retainage Review",
  },
  {
    match: ["covenant", "lender", "loan", "leverage"],
    agents: "Treasury Agent",
    answer:
      "Debt service coverage is 1.28x against a covenant minimum of 1.15x, on a revolver drawn $4.5M of $20.0M and a term loan of $6.0M. The surety bonding facility has $92.0M committed against a $150.0M aggregate. The Q3 compliance certificate was delivered Nov 5 and the next test date is December 31, 2026.",
    sources: "RPT-402 Lender Compliance Package · Treasury workspace",
  },
  {
    match: ["executive", "summarize", "summary", "performance"],
    agents: "Close, Reconciliation, FP&A and Treasury Agents",
    answer:
      "Executive summary: revenue is ahead of budget at $118.6M and the October close landed in 8 days. Two items need management attention: gross margin is 0.8 points behind plan at 11.8% on labour cost pressure, and $912K of receivables at Harbourview Developments is over 60 days with a lien preservation deadline of December 12, 2026. One post-close adjustment, JE-2026-0719 for $74,000, is waiting on CFO approval. Every figure here traces to a library report listed below.",
    sources: "RPT-401 November Board Pack · RPT-407 · RPT-408 · RPT-410",
  },
];

export const reportInsights: ReportInsight[] = [
  {
    title: "Growth vs margin",
    description:
      "Revenue is 5.5% ahead of budget and backlog is $212.0M, but gross margin is 0.8 points behind plan. The work is being won at better prices than it is being delivered: backlog carries a weighted margin of 12.1% against 11.8% earned year to date.",
  },
  {
    title: "Working capital",
    description:
      "Retainage is the lever: $6.8M is held by owners, released only at substantial completion, against $4.1M held from subcontractors. DSO is 52 days, and the $912K at Harbourview Developments is the single largest collection risk, with a lien preservation deadline of December 12, 2026.",
  },
  {
    title: "Legacy figures, flagged",
    description:
      "Ridgeline Atlantic still reports from QuickBooks while its move to Sage 300 CRE completes, so its figures in consolidated reports are flagged as preliminary rather than published as final. The trial load difference of $3,940 is disclosed, not adjusted away.",
  },
];

export const reportEntityFilterOptions: string[] = [
  "Builders only",
  "Atlantic only",
  "Constructors only (USD)",
];

export const reportBuilderSources: string[] = [
  "Sage 300 CRE",
  "RBC Royal Bank Feed",
  "Bank of America Feed",
  "Procore",
  "Spreadsheet Uploads",
];

export const agentConnectedSystems =
  "Sage 300 CRE · RBC and Bank of America Bank Feeds · Procore · Document Repository";

export const agentRecentRuns: [string, string, string][] = [
  ["BILL-7211", "Duplicate held", "12 min ago"],
  ["JE-2026-0719", "Approval package prepared", "31 min ago"],
  ["BILL-7204", "Site verification completed", "1 hr ago"],
];

// ---------- Help page system status ----------
import type { HelpService } from "@/lib/worlds/enterprise/workspace-data";

export type { HelpService };

export const helpServices: HelpService[] = [
  { name: "Alfie workspace", status: "Operational", tone: "text-positive" },
  { name: "Document processing", status: "Operational", tone: "text-positive" },
  { name: "Report generation", status: "Operational", tone: "text-positive" },
  { name: "Procore connector", status: "Degraded, sync delayed", tone: "text-warning" },
];
