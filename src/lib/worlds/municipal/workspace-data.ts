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
  HelpService,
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
  HelpService,
  OrgDocument,
  TriggerType,
};

/**
 * City of Hallowfield workspace content. Hallowfield and everyone in it
 * are fictional; figures are sample data for a mid November 2026
 * budget season snapshot: October closed, November open, draft 2027
 * budget before council. Alfie surfaces exception patterns with
 * evidence and leaves conclusions to people.
 */

export const seedConversations: Conversation[] = [
  {
    id: "conv-1",
    title: "November close tracking",
    folder: "Accounting",
    updated: "18 min ago",
    preview: "Close progress at 11 of 47 tasks, the duplicate payment recovery JE-2026-3318, and the items that need attention.",
  },
  {
    id: "conv-2",
    title: "Resurfacing awards pattern explained",
    folder: "Procurement",
    updated: "1 hr ago",
    preview:
      "Three Grand River Asphalt awards under the $100,000 tender threshold, $295,500 combined, set out with dates and amounts for human review.",
  },
  {
    id: "conv-3",
    title: "Quarterly council financial report draft",
    folder: "Reports",
    updated: "Yesterday",
    preview: "Cross module draft combining budget execution, treasury and arrears figures for council.",
  },
  {
    id: "conv-4",
    title: "Procurement bylaw approval thresholds",
    folder: "General",
    updated: "Yesterday",
    preview: "Answer sourced from the Procurement Bylaw in Documents, including the $100,000 competitive tender threshold.",
  },
  {
    id: "conv-5",
    title: "Fire overtime variance explained",
    folder: "Planning",
    updated: "2 days ago",
    preview: "Why Fire Services overtime is forecast at 118% of budget, from the FP&A Analysis Agent.",
  },
  {
    id: "conv-6",
    title: "Draft 2027 budget levy scenarios",
    folder: "Planning",
    updated: "3 days ago",
    preview: "The $221.9M draft operating budget and the proposed 3.4% tax levy increase, with downside scenarios.",
  },
  {
    id: "conv-7",
    title: "Old assessment growth comparison",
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
  "Procurement",
  "Planning",
  "Reports",
  "Documents",
];

export const orgDocuments: OrgDocument[] = [
  {
    id: "DOC-2042",
    name: "Quarterly Council Financial Report, Q3 2026",
    type: "Council report",
    category: "Council & Executive",
    department: "Corporate Services",
    owner: "Donna Leclerc",
    uploaded: "Nov 12, 2026",
    modified: "Nov 15, 2026",
    version: "1.2",
    status: "Published",
    classification: "Confidential",
    access: "Finance leadership, Executives, Council",
    association: "October 2026 close",
    pages: 34,
  },
  {
    id: "DOC-2038",
    name: "Procurement Bylaw",
    type: "Bylaw",
    category: "Bylaws & Policies",
    department: "Corporate Services",
    owner: "Steven Park",
    uploaded: "Jan 20, 2026",
    modified: "Oct 15, 2026",
    version: "3.0",
    status: "Approved",
    classification: "General Internal",
    access: "All departments",
    association: "Competitive tender threshold $100,000",
    pages: 46,
  },
  {
    id: "DOC-2033",
    name: "City of Hallowfield October 2026 Financial Statements",
    type: "Financial statements",
    category: "Finance",
    department: "Corporate Services",
    owner: "Aisha Rahman",
    uploaded: "Nov 08, 2026",
    modified: "Nov 08, 2026",
    version: "1.0",
    status: "Published",
    classification: "Confidential",
    access: "Finance, Executives",
    association: "October 2026 reporting period",
    pages: 26,
  },
  {
    id: "DOC-2031",
    name: "Financial Policies Manual",
    type: "Internal procedure",
    category: "Procedures",
    department: "Corporate Services",
    owner: "Karen Doyle",
    uploaded: "Jun 04, 2026",
    modified: "Oct 22, 2026",
    version: "4.1",
    status: "Published",
    classification: "General Internal",
    access: "All departments",
    association: "Finance operations",
    pages: 112,
  },
  {
    id: "DOC-2027",
    name: "Audit Engagement Letter 2026",
    type: "Audit letter",
    category: "Audit",
    department: "Corporate Services",
    owner: "Donna Leclerc",
    uploaded: "Sep 18, 2026",
    modified: "Oct 30, 2026",
    version: "1.1",
    status: "Approved",
    classification: "Restricted",
    access: "Finance leads, Auditors, Internal Audit",
    association: "FY2026 audit",
    pages: 9,
  },
  {
    id: "DOC-2019",
    name: "FY2025 Audited Financial Statements",
    type: "Financial statements",
    category: "Finance",
    department: "Corporate Services",
    owner: "Karen Doyle",
    uploaded: "Mar 02, 2026",
    modified: "Mar 02, 2026",
    version: "1.2",
    status: "Archived",
    classification: "Restricted",
    access: "Finance leads",
    association: "FY2025 reporting period",
    pages: 68,
  },
  {
    id: "DOC-2012",
    name: "Debenture Schedule and Annual Repayment Limit Certificate",
    type: "Debt schedule",
    category: "Treasury",
    department: "Corporate Services",
    owner: "Karen Doyle",
    uploaded: "Nov 05, 2026",
    modified: "Nov 05, 2026",
    version: "1.0",
    status: "Approved",
    classification: "Restricted",
    access: "Finance leads, Executives",
    association: "Debenture debt $88.5M",
    pages: 8,
  },
  {
    id: "DOC-2008",
    name: "Legacy Tax Billing to City ERP Migration Mapping",
    type: "Migration mapping",
    category: "Migration",
    department: "Corporate Services",
    owner: "Lisa Fournier",
    uploaded: "Nov 10, 2026",
    modified: "Nov 14, 2026",
    version: "1.0",
    status: "Draft",
    classification: "Confidential",
    access: "Revenue, Migration team",
    association: "Legacy tax and utility billing cutover, March 2027",
    pages: 18,
  },
  {
    id: "DOC-2003",
    name: "October 2026 Bank Statements Pack",
    type: "Bank statements",
    category: "Treasury",
    department: "Corporate Services",
    owner: "Aisha Rahman",
    uploaded: "Nov 04, 2026",
    modified: "Nov 04, 2026",
    version: "1.0",
    status: "Published",
    classification: "Restricted",
    access: "Accounting, Treasury",
    association: "October 2026 reconciliations",
    pages: 30,
  },
  {
    id: "DOC-1991",
    name: "2025 Financial Information Return",
    type: "Provincial filing",
    category: "Finance",
    department: "Corporate Services",
    owner: "Karen Doyle",
    uploaded: "May 28, 2026",
    modified: "May 28, 2026",
    version: "1.0",
    status: "Archived",
    classification: "Restricted",
    access: "Finance leads",
    association: "2025 provincial reporting",
    pages: 54,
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
  "DOC-2042": {
    summary:
      "The quarterly financial report to council for Q3 2026, built on the October close. It presents budget execution, reserves, debt and arrears, with each figure traceable to the module report behind it. Hallowfield figures in this workspace are sample data.",
    sections: [
      {
        heading: "Budget execution to October 31",
        body: "Operating spending is $171.9M against a $176.4M year-to-date budget, on a $214.6M annual operating budget. The forecast to year-end is $212.8M. Two lines run off plan: Fire Services overtime is forecast at $1.9M against a $1.6M budget, 118%, with two vacancies covered by overtime, and winter maintenance materials are at 109% after an early cold snap.",
      },
      {
        heading: "Reserves, debt and cash",
        body: "Reserves and reserve funds are $46.2M. Debenture debt is $88.5M, with debt servicing inside the provincial annual repayment limit. Cash and investments are $61.4M across 5 accounts, and the 13 week forecast low point is $48.6M in week 9, ahead of the February tax instalment.",
      },
      {
        heading: "Items for council",
        body: "The draft 2027 operating budget of $221.9M, with a proposed tax levy increase of 3.4%, comes before council in December. Tax arrears over 90 days are $2.4M and utility arrears are $612K. October closed in 6 days against a 7 day target.",
      },
    ],
  },
  "DOC-2038": {
    summary:
      "The procurement bylaw that governs how the city buys goods, services and construction: approval authority by amount, when competitive quotes or a competitive tender are required, and when council awards the contract.",
    sections: [
      {
        heading: "Approval authority",
        body: "A department head may approve to $25,000. A Director may approve to $100,000 with competitive quotes. Above $100,000 a competitive tender is required, and council awards contracts above $500,000.",
      },
      {
        heading: "One requirement, one procurement",
        body: "A single requirement is not to be divided into smaller purchases to stay under a threshold. Whether separate awards are one requirement or genuinely separate needs is a judgement for Procurement and the department, made on the evidence of scope, timing and program.",
      },
      {
        heading: "Exceptions and reporting",
        body: "Sole-source and other exceptions are documented with reasons and reported quarterly. Alfie flags award patterns that sit close to a threshold so people can review them; a flag is a question, not a finding.",
      },
    ],
  },
  "DOC-2033": {
    summary:
      "The October 2026 financial statements for the City of Hallowfield, prepared under Canadian public sector accounting standards (PSAB): statement of operations, financial position and the notes that explain fund balances.",
    sections: [
      {
        heading: "Results to October 31",
        body: "Operating spending of $171.9M runs $4.5M under the $176.4M year-to-date budget. The capital budget is $58.3M for 2026. Revenue is anchored by the property tax levy of $142.8M, with user fees and charges of $38.4M, provincial transfers of $21.6M including the Ontario Municipal Partnership Fund, and investment income and other revenue of $11.8M.",
      },
      {
        heading: "Funds",
        body: "The General Fund is tax supported, Water and Wastewater is rate supported, and Capital Projects carries the capital program. Departments roll up within funds: Public Works, Fire Services, Parks, Recreation and Culture, Planning and Development, Corporate Services and the Library Board.",
      },
      {
        heading: "Basis of preparation",
        body: "Prepared from the City ERP general ledger on PSAB standards and the Financial Policies Manual (DOC-2031). Figures are final for the October close, subject to the open duplicate payment recovery recorded in JE-2026-3318.",
      },
    ],
  },
  "DOC-2031": {
    summary:
      "The operating manual for city finance: how journals are prepared and approved, how the close runs, how reserves and debt are managed, and what evidence every entry and reconciliation must carry. Alfie's preparation follows the same steps.",
    sections: [
      {
        heading: "6.1 Journal entries and approvals",
        body: "Every entry names a preparer and an approver, and the two are never the same person. Post-close adjustments above $10,000 need Deputy Treasurer review and Treasurer approval before they post.",
      },
      {
        heading: "6.2 Bills and payments",
        body: "Vendor bills are approved on a three-way match against the purchase order and the receiving or progress record, within the authority limits in the Procurement Bylaw. The person who creates a payment never releases it. Duplicate payments are recovered through a receivable and a recovery letter, not netted against later bills without approval.",
      },
      {
        heading: "6.3 The close calendar",
        body: "The monthly close targets 7 business days across 47 tasks: subledger cutoffs, reconciliations, accruals and estimates, fund reporting, then council reporting. October 2026 closed in 6 days. November is open with 11 of 47 tasks complete, and year-end preparation tasks run through November.",
      },
    ],
  },
  "DOC-2027": {
    summary:
      "The engagement letter for the FY2026 audit: scope, responsibilities, timing and fees, signed by the city and the audit firm. Internal Audit, led by Nadia Chen, has read-only access to the workspace evidence.",
    sections: [
      {
        heading: "Scope",
        body: "The audit covers the consolidated financial statements of the City of Hallowfield for the year ending December 31, 2026, prepared under PSAB standards, including the Library Board.",
      },
      {
        heading: "Responsibilities",
        body: "Management is responsible for the statements, internal control and providing complete records. The auditors are responsible for their opinion. Alfie workpapers are available to the audit team with the same evidence trail people see in the workspace.",
      },
      {
        heading: "Timing",
        body: "Interim work in November 2026, year-end fieldwork from February 2027, and signed statements targeted ahead of the provincial Financial Information Return deadline.",
      },
    ],
  },
  "DOC-2019": {
    summary:
      "The audited consolidated financial statements of the City of Hallowfield for the year ended December 31, 2025, with comparatives for 2024. The auditor's report is unqualified.",
    sections: [
      {
        heading: "Basis of preparation",
        body: "The statements are prepared under Canadian public sector accounting standards (PSAB). Significant accounting policies and judgements are set out in Note 2.",
      },
      {
        heading: "Results for the year",
        body: "The statements present revenue, expenses, annual surplus and accumulated surplus for 2025, and the opening position from which the 2026 operating budget of $214.6M and capital budget of $58.3M were built.",
      },
      {
        heading: "Notes to the statements",
        body: "Notes cover debenture debt, reserves and reserve funds, tangible capital assets, and commitments, including the road resurfacing program that continues into 2026.",
      },
    ],
  },
  "DOC-2012": {
    summary:
      "The debenture schedule and annual repayment limit certificate: outstanding debenture debt of $88.5M, scheduled principal and interest, and confirmation that debt servicing stays within the provincial annual repayment limit.",
    sections: [
      {
        heading: "Debt position",
        body: "Debenture debt outstanding is $88.5M. Scheduled debt servicing is calculated against the provincial annual repayment limit, and the city remains inside the limit with headroom disclosed in the certificate.",
      },
      {
        heading: "Accruals",
        body: "JE-2026-3320 records a debenture interest accrual of $186,400 for the November close, prepared by Alfie and routed for review under the usual approval policy.",
      },
      {
        heading: "Next issuance",
        body: "New debenture issuance follows the capital plan and council approval. Treasury tracks the 13 week cash forecast, with a low point of $48.6M in week 9, so issuance timing is visible well ahead of need.",
      },
    ],
  },
  "DOC-2008": {
    summary:
      "The mapping for moving tax and utility billing from the legacy system to the City ERP: which account structures and arrears histories map where, which records need cleansing, and the evidence from the trial load. Cutover is planned for March 2027.",
    sections: [
      {
        heading: "Mapping coverage",
        body: "Tax accounts, utility accounts and arrears aging map to the City ERP revenue modules. Records with incomplete mailing details are listed for cleansing by Revenue rather than dropped quietly.",
      },
      {
        heading: "Why the move matters",
        body: "The legacy billing sync is the lagging feed in Reconciliations and carries a Needs attention status. A duplicate payment of $41,250 to Northfield Winter Services Inc. in October, invoice WS-2291 paid by EFT on October 14 and again by cheque on October 21 during the billing system cutover work, is recorded for recovery in JE-2026-3318.",
      },
      {
        heading: "Cutover",
        body: "Cutover is planned for March 2027, after the February tax instalment. The legacy system stays read-only through the hypercare window.",
      },
    ],
  },
  "DOC-2003": {
    summary:
      "The October 2026 bank statements for the city's 5 accounts, as received from the bank feeds and used in the October reconciliations. Cash and investments total $61.4M.",
    sections: [
      {
        heading: "Accounts covered",
        body: "Five accounts covering general operations, water and wastewater, capital projects and investments. Closing balances and investments total $61.4M.",
      },
      {
        heading: "Reconciliation status",
        body: "All 5 accounts reconciled for October. Across 19 reconciled accounts the auto-match rate is 96.1%, and this pack is the evidence behind the October reconciliation sign-off.",
      },
      {
        heading: "Known item",
        body: "A duplicate payment clearing item of $41,250 is open in the November cycle, tied to JE-2026-3318; it is tracked as the lead exception in Reconciliations.",
      },
    ],
  },
  "DOC-1991": {
    summary:
      "The 2025 Financial Information Return as filed with the province, with the schedules that support the filing position across funds and service areas.",
    sections: [
      {
        heading: "Filing position",
        body: "The return reports revenue, expenses, assets and liabilities by fund and service area for the 2025 year, on the provincial schedule definitions.",
      },
      {
        heading: "Schedules",
        body: "Schedules cover taxation, user fees, provincial transfers including the Ontario Municipal Partnership Fund, reserves and reserve funds, and debenture debt.",
      },
      {
        heading: "Retention",
        body: "Filed returns and supporting working papers are retained under the municipal records schedule and are Restricted: access is limited to Finance leads.",
      },
    ],
  },
};

export const documentCategories = [
  "All categories",
  "Council & Executive",
  "Bylaws & Policies",
  "Procedures",
  "Audit",
  "Finance",
  "Treasury",
  "Migration",
];

export const ingestionSteps = [
  "Receive the document",
  "Validate file type and size",
  "Scan for malicious content",
  "Extract text and metadata",
  "Run OCR where necessary",
  "Identify document type",
  "Identify funds and business references",
  "Suggest category and classification",
  "Check for potential duplicates",
  "Confirm classification and association",
  "Store with metadata",
];

export const dataSources: DataSource[] = [
  {
    id: "ds-city-erp",
    name: "City ERP",
    category: "Financial Systems",
    vendor: "Municipal ERP (sample data)",
    status: "Connected",
    access: "Read and approved writes",
    lastSync: "12 minutes ago",
    nextSync: "Hourly",
    records: "General, Water and Wastewater and Capital Projects funds, full history",
    freshness: "Current",
    datasets: ["General ledger", "Chart of accounts", "Journal entries", "Trial balance", "AP subledger", "Procurement awards", "Budget and forecast"],
    departments: ["Corporate Services", "All departments"],
    agents: ["Reconciliation Agent", "Close Agent", "AP Processing Agent", "Procurement Monitor Agent"],
    chatAvailable: true,
    reporting: true,
    automation: true,
  },
  {
    id: "ds-legacy-billing",
    name: "Legacy Tax and Utility Billing",
    category: "Legacy Systems",
    vendor: "Legacy billing system (sample data)",
    status: "Needs Attention",
    access: "Read only",
    lastSync: "Nov 13, 2026",
    nextSync: "Paused, see error",
    records: "Property tax and utility accounts, arrears aging",
    freshness: "Stale, 3 days",
    datasets: ["Tax accounts", "Utility accounts", "Arrears aging", "Payment history"],
    departments: ["Corporate Services"],
    agents: ["Reconciliation Agent", "AR Collections Agent"],
    chatAvailable: true,
    reporting: false,
    automation: false,
    error:
      "Sync stale 3 days: tax and utility payment postings since Nov 13 have not imported, so arrears figures are labelled as of the last successful sync until the feed recovers. Migration to the City ERP is planned for March 2027.",
  },
  {
    id: "ds-bank-feeds",
    name: "Bank Feeds",
    category: "Banking and Payments",
    vendor: "City banking partner (sample data)",
    status: "Connected",
    access: "Read only",
    lastSync: "26 minutes ago",
    nextSync: "Every 4 hours",
    records: "5 accounts, cash and investments $61.4M",
    freshness: "Current",
    datasets: ["Account balances", "Transactions", "Investment holdings"],
    departments: ["Corporate Services"],
    agents: ["Reconciliation Agent", "Treasury Agent"],
    chatAvailable: true,
    reporting: true,
    automation: true,
  },
  {
    id: "ds-payroll",
    name: "Payroll System",
    category: "Financial Systems",
    vendor: "Payroll provider (sample data)",
    status: "Connected",
    access: "Read only",
    lastSync: "1 hour ago",
    nextSync: "Each pay run",
    records: "Payroll by department, including Fire Services overtime",
    freshness: "Current",
    datasets: ["Payroll register", "Overtime hours and cost", "Vacancy coverage"],
    departments: ["Corporate Services", "Fire Services"],
    agents: ["Close Agent", "FP&A Analysis Agent"],
    chatAvailable: true,
    reporting: true,
    automation: true,
  },
  {
    id: "ds-docs",
    name: "Municipal Document Library",
    category: "Document and Collaboration",
    vendor: "Document management (sample data)",
    status: "Connected",
    access: "Read only",
    lastSync: "2 hours ago",
    nextSync: "Every 2 hours",
    records: "6,840 documents indexed",
    freshness: "Current",
    datasets: ["Bylaws and policies", "Council reports", "Templates"],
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
    records: "64 files this quarter",
    freshness: "Current",
    datasets: ["Budget files", "Forecast models", "Capital project sheets"],
    departments: ["Corporate Services"],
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
  "Document and Collaboration",
  "Legacy Systems",
];

export const commonFields = [
  "Account code",
  "Journal entry number",
  "Vendor identifier",
  "Tax or utility account",
  "Fund",
  "Department",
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
    actor: "Donna Leclerc (Admin)",
    action: "Sync failure investigated",
    detail: "Legacy Tax and Utility Billing, stale sync flagged and arrears figures labelled as of Nov 13",
  },
  {
    time: "Nov 14, 16:40",
    actor: "System",
    action: "Synchronization completed",
    detail: "City ERP, 31,204 records processed, 0 rejected",
  },
  {
    time: "Nov 13, 11:15",
    actor: "Donna Leclerc (Admin)",
    action: "Access permissions changed",
    detail: "Internal Audit confirmed read-only across finance modules for Nadia Chen",
  },
  {
    time: "Nov 10, 08:00",
    actor: "System",
    action: "Synchronization delayed",
    detail: "Legacy Tax and Utility Billing, payment posting file arrived incomplete",
  },
];

export const automations: Automation[] = [
  {
    id: "AUT-01",
    name: "New Bill Processing",
    category: "Payables",
    purpose:
      "Retrieve a new vendor bill, extract the invoice, run the three-way match against the purchase order and progress record, and route it for approval under the procurement bylaw.",
    trigger: "Event",
    triggerDetail: "A new vendor bill is received",
    status: "Active",
    agents: ["AP Processing Agent"],
    sources: ["City ERP", "Municipal Document Library"],
    approval: "Director approval to $100,000 with competitive quotes; tender above $100,000",
    lastRun: "22 min ago",
    runs: 342,
  },
  {
    id: "AUT-02",
    name: "Duplicate Bill and Payment Detection",
    category: "Payables",
    purpose: "Check every new bill and payment against invoice number, vendor and amount, and hold anything that duplicates an existing bill or payment.",
    trigger: "Condition",
    triggerDetail: "Invoice number and amount match an existing bill or payment",
    status: "Active",
    agents: ["AP Processing Agent"],
    sources: ["City ERP"],
    approval: "Manager, Accounting confirms before a held bill is released or rejected",
    lastRun: "Yesterday",
    runs: 87,
  },
  {
    id: "AUT-03",
    name: "Daily Bank Reconciliation",
    category: "Reconciliations",
    purpose:
      "Match bank feed transactions to the ledger each morning across the 19 reconciled accounts and queue the exceptions for the accounting team.",
    trigger: "Scheduled",
    triggerDetail: "Daily, 6:00 AM",
    status: "Active",
    agents: ["Reconciliation Agent"],
    sources: ["Bank Feeds", "City ERP"],
    approval: "No approval, exceptions are queued for review",
    lastRun: "Today, 6:00 AM",
    runs: 228,
  },
  {
    id: "AUT-04",
    name: "Procurement Threshold Monitor",
    category: "Procurement",
    purpose:
      "Watch contract awards against the procurement bylaw thresholds and surface patterns, such as several awards to one vendor just under the $100,000 tender threshold, with the evidence side by side for human review.",
    trigger: "Condition",
    triggerDetail: "Awards to one vendor cluster just under a bylaw threshold",
    status: "Active",
    agents: ["Procurement Monitor Agent"],
    sources: ["City ERP", "Municipal Document Library"],
    approval: "Manager, Procurement and Treasurer review the briefing note; Alfie makes no finding",
    lastRun: "Today, 8:15 AM",
    runs: 41,
  },
  {
    id: "AUT-05",
    name: "Close Checklist Monitoring",
    category: "Close",
    purpose:
      "Watch the 47 close tasks across funds and departments during the close window, chase overdue tasks and flag blockers to the Manager, Accounting.",
    trigger: "Scheduled",
    triggerDetail: "Daily during the close window",
    status: "Active",
    agents: ["Close Agent"],
    sources: ["City ERP"],
    approval: "No approval, notifications only",
    lastRun: "Today, 7:00 AM",
    runs: 72,
  },
  {
    id: "AUT-06",
    name: "Tax and Utility Arrears Follow-up",
    category: "Receivables",
    purpose: "Flag tax and utility accounts in arrears beyond policy thresholds and prepare follow-up drafts for approval.",
    trigger: "Condition",
    triggerDetail: "Account in arrears beyond the policy threshold",
    status: "Paused",
    agents: ["AR Collections Agent"],
    sources: ["Legacy Tax and Utility Billing", "City ERP"],
    approval: "Manager, Revenue approval required before follow-ups are sent",
    lastRun: "Oct 28",
    runs: 64,
  },
  {
    id: "AUT-07",
    name: "Budget Variance Watch",
    category: "Accounting",
    purpose:
      "Compare spending against the year-to-date budget by department and fund, and prepare the variance explanation for lines running off plan, such as Fire overtime and winter materials.",
    trigger: "Scheduled",
    triggerDetail: "Monthly, 4th business day",
    status: "Active",
    agents: ["FP&A Analysis Agent"],
    sources: ["City ERP", "Payroll System"],
    approval: "Budget Manager review before variances go to the council report",
    lastRun: "Nov 06",
    runs: 10,
  },
  {
    id: "AUT-08",
    name: "Debt and Reserve Continuity Check",
    category: "Treasury",
    purpose:
      "Recalculate debenture debt servicing against the provincial annual repayment limit and check reserve continuity each month, alerting Treasury if headroom tightens.",
    trigger: "Condition",
    triggerDetail: "Debt servicing headroom below the configured buffer",
    status: "Active",
    agents: ["Treasury Agent"],
    sources: ["City ERP", "Bank Feeds"],
    approval: "No approval, alerts only",
    lastRun: "Nov 05",
    runs: 9,
  },
  {
    id: "AUT-09",
    name: "Daily Cash Position Summary",
    category: "Treasury",
    purpose: "Summarize balances across the 5 bank and investment accounts each morning for the Treasury group.",
    trigger: "Scheduled",
    triggerDetail: "Daily, 7:30 AM",
    status: "Draft",
    agents: ["Treasury Agent"],
    sources: ["Bank Feeds"],
    approval: "Creator approval to activate",
    lastRun: "Not run yet",
    runs: 0,
  },
  {
    id: "AUT-10",
    name: "Sync Failure Watch",
    category: "General Business",
    purpose:
      "Notify administrators when a data source sync fails twice in a row, as happened with the legacy tax and utility billing feed.",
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
  "Procurement",
  "General Business",
];

export const executions: Execution[] = [
  {
    id: "EXE-9501",
    automation: "New Bill Processing",
    trigger: "Event, bill BILL-8104",
    started: "Today, 09:12",
    status: "Awaiting Approval",
    steps: "5 of 7 complete",
    outcome:
      "Three-way match prepared for the Grand River Asphalt Inc. progress billing of $99,200 on the third resurfacing contract. The bill is held pending procurement review of the award pattern. Waiting for the Manager, Procurement to decide; Alfie has made no finding.",
  },
  {
    id: "EXE-9498",
    automation: "Daily Bank Reconciliation",
    trigger: "Scheduled, daily",
    started: "Today, 06:00",
    status: "Completed",
    steps: "6 of 6 complete",
    outcome: "Transactions matched across 19 accounts at a 96.1% auto-match rate. Exceptions queued, led by the duplicate payment clearing item of $41,250 tied to JE-2026-3318.",
  },
  {
    id: "EXE-9495",
    automation: "Duplicate Bill and Payment Detection",
    trigger: "Condition, bill BILL-8111",
    started: "Today, 08:47",
    status: "Completed",
    steps: "4 of 4 complete",
    outcome: "BILL-8111 held: it duplicates BILL-8096. Manager, Accounting notified before any payment is released.",
  },
  {
    id: "EXE-9491",
    automation: "Procurement Threshold Monitor",
    trigger: "Condition, award pattern",
    started: "Today, 08:15",
    status: "Completed",
    steps: "4 of 4 complete",
    outcome:
      "Briefing note prepared for the Treasurer and the Manager, Procurement: three Grand River Asphalt Inc. resurfacing awards of $98,400 on September 8, $97,900 on September 29 and $99,200 on October 13, each under the $100,000 tender threshold, $295,500 combined. Splitting can be legitimate; the note asks the question and people answer it.",
  },
  {
    id: "EXE-9488",
    automation: "Debt and Reserve Continuity Check",
    trigger: "Condition, monthly test",
    started: "Nov 05, 07:15",
    status: "Completed",
    steps: "4 of 4 complete",
    outcome:
      "Debenture debt of $88.5M confirmed with servicing inside the provincial annual repayment limit, and reserves and reserve funds of $46.2M agreed to the continuity schedule. Treasury notified with supporting schedules.",
  },
  {
    id: "EXE-9485",
    automation: "Tax and Utility Arrears Follow-up",
    trigger: "Condition, arrears aging",
    started: "Today, 08:05",
    status: "Running",
    steps: "2 of 4 complete",
    outcome: "Reviewing arrears aging as of the last legacy billing sync on Nov 13: tax arrears over 90 days of $2.4M and utility arrears of $612K, including Hallowfield Crossing Retail Inc. at $286,000.",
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
      "Detect a new bill, extract the invoice, run the three-way match, check the procurement bylaw authority, route to the approver by amount.",
  },
  {
    name: "Procurement Threshold Monitor",
    category: "Procurement",
    steps:
      "Retrieve contract awards, compare amounts against bylaw thresholds by vendor and program, set the evidence side by side, prepare a briefing note, route for human review.",
  },
  {
    name: "Close Checklist Monitoring",
    category: "Close",
    steps:
      "Retrieve close task status by fund and department, identify overdue tasks and blockers, summarize progress, notify owners and the Manager, Accounting.",
  },
  {
    name: "Budget Variance Watch",
    category: "Accounting",
    steps:
      "Retrieve actuals and year-to-date budget by department, flag off-plan lines, draft variance explanations, route to the Budget Manager.",
  },
];

export const submissionWorkflowSteps = [
  {
    step: "Retrieve the bill",
    state: "Completed",
    detail: "BILL-8104, Grand River Asphalt Inc., $99,200",
  },
  {
    step: "Extract information from the invoice",
    state: "Completed",
    detail: "Progress billing on the third 2026 resurfacing contract, purchase order and progress record extracted",
  },
  {
    step: "Run the three-way match",
    state: "Completed",
    detail: "Billed amount agrees to the contract and the Public Works progress record",
  },
  {
    step: "Check the duplicate register",
    state: "Completed",
    detail: "No duplicate of this progress billing in Payables",
  },
  {
    step: "Check the procurement bylaw",
    state: "Completed",
    detail: "Award pattern flagged: three awards under the $100,000 tender threshold, $295,500 combined, held for procurement review",
  },
  {
    step: "Request human approval",
    state: "Awaiting Approval",
    detail: "Assigned to Steven Park, Manager, Procurement, due today. The automation is paused here.",
  },
  {
    step: "Record the workflow outcome",
    state: "Pending",
    detail: "Runs only after approval, and writes back to the bill record in the City ERP",
  },
];

// ---------------------------------------------------------------------------
// Route-level workspace content: canned chat replies (chats.tsx), report
// insights and ask replies (reports.tsx), agent overview details
// (agents.$agentId.index.tsx). Shapes match the enterprise workspace.
// ---------------------------------------------------------------------------

export const chatSeedCloseReply: ChatSeedReply = {
  retrieved:
    "Close checklist status from the Close workspace, synced 9 minutes ago. 11 of 47 November tasks are complete; October closed in 6 days against a 7 day target.",
  analysis:
    "Three items need attention this week: JE-2026-3318, the $41,250 duplicate payment recovery, is waiting on Treasurer approval after Deputy Treasurer review; BILL-8104 is held pending procurement review of the resurfacing award pattern; and the legacy tax and utility billing feed has not synced for 3 days, so arrears figures carry an as-of date.",
  recommendation:
    "Start with JE-2026-3318. It is above the $10,000 post-close threshold, so it needs your approval before the recovery receivable posts and the draft recovery letter goes out.",
};

export const chatBoardPackReply: ChatBoardPackReply = {
  analysis:
    "Spending is $171.9M against a $176.4M year-to-date budget, the forecast to year-end is $212.8M on a $214.6M operating budget, and cash and investments are $61.4M. Fire overtime at 118% and winter materials at 109% are the off-plan lines. The full breakdown is in the draft council report, separated into what was retrieved, what I analyzed, and what I recommend.",
  sources: ["City ERP", "Bank Feeds", "Budget Execution workspace"],
};

export const chatJournalReply: ChatRetrievedReply = {
  retrieved:
    "Journal entries and account balances from the City ERP, synced 12 minutes ago, limited to the entries your role can access.",
  sources: ["City ERP", "Documents: Financial Policies Manual"],
};

export const chatBillReply: ChatRetrievedReply = {
  retrieved:
    "Vendor bills, purchase orders and progress records from the City ERP, checked against the approval authority in the Procurement Bylaw.",
  sources: ["City ERP", "Documents: Procurement Bylaw"],
};

export const chatReceivableReply: ChatRetrievedReply = {
  retrieved: "Tax and utility account balances and arrears aging from the legacy billing system, as of its last successful sync on Nov 13.",
  sources: ["Legacy Tax and Utility Billing"],
};

export const chatPlanningReply: ChatPlanningReply = {
  analysis:
    "The year is tracking under budget in total, $171.9M spent against $176.4M year to date, with a $212.8M forecast on the $214.6M operating budget. The pressure is specific: Fire Services overtime is forecast at $1.9M against $1.6M, 118%, and winter materials are at 109%. Forecast review FR-2026-019 by Tom Bergeron is at approval stage, and the draft 2027 budget of $221.9M with a 3.4% levy increase goes to council in December.",
  sources: ["Planning workspace", "City ERP", "Payroll System"],
};

export const chatCashReply: ChatCashReply = {
  retrieved:
    "Financial figures from the City ERP and bank feeds, synced 12 minutes ago. These are the same figures shown in Reports.",
  analysis:
    "Cash and investments are $61.4M across 5 accounts, reserves and reserve funds are $46.2M, and debenture debt is $88.5M with servicing inside the provincial annual repayment limit. The 13 week forecast low point is $48.6M in week 9, ahead of the February tax instalment. Sample figures in this workspace are illustrative until your systems are connected.",
  sources: ["City ERP", "Bank Feeds", "Treasury workspace"],
};

export const reportAskReplies: ReportAskReply[] = [
  {
    match: ["procurement", "tender", "threshold", "asphalt", "award"],
    agents: "Procurement Monitor Agent",
    answer:
      "One award pattern is flagged for review. Public Works road resurfacing has three contracts to Grand River Asphalt Inc. at $98,400 on September 8, $97,900 on September 29 and $99,200 on October 13, each just under the $100,000 competitive tender threshold in the procurement bylaw, in the same 2026 resurfacing program and awarded within five weeks. Combined they are $295,500. Alfie has set the awards, dates, amounts and threshold side by side in a briefing note for the Treasurer and the Manager, Procurement, and BILL-8104, the $99,200 progress billing, is held pending that review. Splitting a requirement can be legitimate, for example where work is genuinely separate, so this is an exception pattern with evidence, not a finding. People decide what it means.",
    sources: "City ERP · RPT-509 Procurement Awards and Threshold Review · Documents: Procurement Bylaw",
  },
  {
    match: ["budget", "variance", "spending", "overtime", "winter"],
    agents: "FP&A Analysis Agent",
    answer:
      "Operating spending is $171.9M year to date against a $176.4M year-to-date budget, on a $214.6M annual operating budget, and the forecast to year-end is $212.8M. Two lines run off plan: Fire Services overtime is forecast at $1.9M against a $1.6M budget, 118%, because two vacancies are covered by overtime, and winter maintenance materials are at 109% after an early cold snap. The capital budget is $58.3M. These figures come from the City ERP, refreshed 12 minutes ago.",
    sources: "City ERP · RPT-507 Consolidated Operating Performance",
  },
  {
    match: ["revenue", "levy", "tax increase", "2027"],
    agents: "FP&A Analysis Agent",
    answer:
      "The 2026 operating budget of $214.6M is funded by the property tax levy of $142.8M, user fees and charges of $38.4M, provincial transfers of $21.6M including the Ontario Municipal Partnership Fund, and investment income and other revenue of $11.8M. The draft 2027 operating budget is $221.9M with a proposed tax levy increase of 3.4%, before council in December. Downside scenarios cover lower assessment growth, a provincial transfer reduction and a severe winter.",
    sources: "City ERP · RPT-510 Draft 2027 Budget Book",
  },
  {
    match: ["cash", "reserves", "debt", "liquidity", "debenture"],
    agents: "Treasury Agent",
    answer:
      "Cash and investments are $61.4M across 5 accounts, and the 13 week forecast low point is $48.6M in week 9, ahead of the February tax instalment. Reserves and reserve funds are $46.2M. Debenture debt is $88.5M, with debt servicing inside the provincial annual repayment limit. AP due this week is $1.86M.",
    sources: "Bank Feeds · RPT-508 Reserves, Debt and Annual Repayment Limit",
  },
  {
    match: ["close", "closing"],
    agents: "Close Agent",
    answer:
      "October closed in 6 days against the 7 day target. November is open with 11 of 47 tasks complete, and year-end preparation tasks run through November. One post-close item needs Treasurer approval: JE-2026-3318, the $41,250 duplicate payment recovery receivable for Northfield Winter Services Inc. invoice WS-2291, paid by EFT on October 14 and again by cheque on October 21.",
    sources: "Close workspace · RPT-511 Close Performance Report",
  },
  {
    match: ["arrears", "receivables", "utility", "collections"],
    agents: "AR Collections Agent, Reconciliation Agent",
    answer:
      "Tax arrears over 90 days are $2.4M and utility arrears are $612K, as of the last legacy billing sync on Nov 13. The largest single account is Hallowfield Crossing Retail Inc. at $286,000 in tax arrears, with a tax sale process note: under Ontario rules an arrears certificate can be registered after two years. Follow-up drafts wait for Manager, Revenue approval before anything is sent.",
    sources: "Legacy Tax and Utility Billing · RPT-501 Quarterly Council Financial Report",
  },
  {
    match: ["executive", "summarize", "summary", "performance", "council"],
    agents: "Close, Reconciliation, FP&A, Treasury and Procurement Monitor Agents",
    answer:
      "Executive summary: spending is $171.9M against a $176.4M year-to-date budget with a $212.8M forecast, October closed in 6 days, and cash and investments are $61.4M against reserves of $46.2M and debenture debt of $88.5M. Three items need management attention: Fire overtime at 118% and winter materials at 109%; tax arrears over 90 days of $2.4M; and one procurement exception pattern, three resurfacing awards totalling $295,500 just under the $100,000 tender threshold, set out with evidence for human review. The draft 2027 budget of $221.9M with a 3.4% levy proposal goes to council in December. Every figure here traces to a library report listed below.",
    sources: "RPT-501 Quarterly Council Financial Report · RPT-507 · RPT-508 · RPT-509",
  },
];

export const reportInsights: ReportInsight[] = [
  {
    title: "Under budget in total, off plan in places",
    description:
      "Spending of $171.9M runs $4.5M under the year-to-date budget and the forecast is $212.8M on a $214.6M budget, but Fire Services overtime is forecast at 118% and winter materials at 109%. The total is comfortable because other departments run under; the two off-plan lines are structural and seasonal, and both carry into the draft 2027 budget discussion.",
  },
  {
    title: "Arrears are the collection risk",
    description:
      "Tax arrears over 90 days are $2.4M and utility arrears are $612K, with Hallowfield Crossing Retail Inc. the largest single account at $286,000. The legacy billing feed is stale since Nov 13, so arrears figures carry an as-of date until the sync recovers or the March 2027 migration to the City ERP lands.",
  },
  {
    title: "Exception patterns, flagged with evidence",
    description:
      "Three resurfacing awards to Grand River Asphalt Inc. totalling $295,500 sit just under the $100,000 tender threshold, and a $41,250 duplicate payment is recorded for recovery in JE-2026-3318. Alfie surfaces both patterns with the underlying records side by side and prepares the briefing note and recovery letter. Whether either pattern has a legitimate explanation is for people to decide.",
  },
];

export const reportEntityFilterOptions: string[] = [
  "General Fund only",
  "Water and Wastewater only",
  "Capital Projects only",
];

export const reportBuilderSources: string[] = [
  "City ERP",
  "Legacy Tax and Utility Billing",
  "Bank Feeds",
  "Payroll System",
  "Spreadsheet Uploads",
];

export const agentConnectedSystems =
  "City ERP · Legacy Tax and Utility Billing · Bank Feeds · Payroll System · Document Repository";

export const agentRecentRuns: [string, string, string][] = [
  ["BILL-8111", "Duplicate held", "12 min ago"],
  ["JE-2026-3318", "Approval package prepared", "31 min ago"],
  ["BILL-8104", "Held pending procurement review", "1 hr ago"],
];

// ---------- Help page system status ----------

export const helpServices: HelpService[] = [
  { name: "Alfie workspace", status: "Operational", tone: "text-positive" },
  { name: "Document processing", status: "Operational", tone: "text-positive" },
  { name: "Report generation", status: "Operational", tone: "text-positive" },
  { name: "Legacy tax and utility billing connector", status: "Degraded, sync delayed", tone: "text-warning" },
];
