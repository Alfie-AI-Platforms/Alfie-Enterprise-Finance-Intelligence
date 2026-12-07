import type { OrgUser, UserStatus } from "@/lib/worlds/enterprise/admin-data";

export type { OrgUser, UserStatus };

export const orgUsers: OrgUser[] = [
  {
    id: "USR-001",
    name: "Donna Leclerc",
    email: "donna.leclerc@hallowfield.ca",
    employeeId: "HF-1001",
    title: "Director of Finance and Treasurer",
    department: "Finance",
    roles: ["Organization Administrator", "Treasurer"],
    manager: "Michael Osei",
    status: "Active",
    invitation: "Accepted",
    added: "Jan 06, 2026",
    lastLogin: "Today, 09:38 AM",
    auth: "SSO + MFA + hardware key",
    sessions: 2,
  },
  {
    id: "USR-002",
    name: "Michael Osei",
    email: "michael.osei@hallowfield.ca",
    employeeId: "HF-1002",
    title: "Chief Administrative Officer",
    department: "Executive Office",
    roles: ["Chief Administrative Officer", "Approver (group)"],
    manager: "City Council",
    status: "Active",
    invitation: "Accepted",
    added: "Jan 06, 2026",
    lastLogin: "Today, 08:20 AM",
    auth: "SSO + MFA + hardware key",
    sessions: 1,
  },
  {
    id: "USR-003",
    name: "Karen Doyle",
    email: "karen.doyle@hallowfield.ca",
    employeeId: "HF-1011",
    title: "Deputy Treasurer",
    department: "Finance",
    roles: ["Deputy Treasurer"],
    manager: "Donna Leclerc",
    status: "Active",
    invitation: "Accepted",
    added: "Jan 06, 2026",
    lastLogin: "Today, 09:05 AM",
    auth: "SSO + MFA + hardware key",
    sessions: 1,
  },
  {
    id: "USR-004",
    name: "Steven Park",
    email: "steven.park@hallowfield.ca",
    employeeId: "HF-1024",
    title: "Manager, Procurement",
    department: "Procurement",
    roles: ["Procurement Manager"],
    manager: "Donna Leclerc",
    status: "Active",
    invitation: "Accepted",
    added: "Jan 12, 2026",
    lastLogin: "Today, 10:02 AM",
    auth: "SSO + MFA",
    sessions: 1,
  },
  {
    id: "USR-005",
    name: "Aisha Rahman",
    email: "aisha.rahman@hallowfield.ca",
    employeeId: "HF-1030",
    title: "Manager, Accounting",
    department: "Accounting",
    roles: ["Accounting Manager"],
    manager: "Karen Doyle",
    status: "Active",
    invitation: "Accepted",
    added: "Jan 06, 2026",
    lastLogin: "Today, 08:51 AM",
    auth: "SSO + MFA",
    sessions: 1,
  },
  {
    id: "USR-006",
    name: "Tom Bergeron",
    email: "tom.bergeron@hallowfield.ca",
    employeeId: "HF-1042",
    title: "Budget Manager",
    department: "Budget",
    roles: ["Budget Manager"],
    manager: "Karen Doyle",
    status: "Active",
    invitation: "Accepted",
    added: "Feb 02, 2026",
    lastLogin: "Today, 08:44 AM",
    auth: "SSO + MFA",
    sessions: 1,
  },
  {
    id: "USR-007",
    name: "Lisa Fournier",
    email: "lisa.fournier@hallowfield.ca",
    employeeId: "HF-1055",
    title: "Manager, Revenue",
    department: "Revenue",
    roles: ["Revenue Manager"],
    manager: "Karen Doyle",
    status: "Active",
    invitation: "Accepted",
    added: "Jan 06, 2026",
    lastLogin: "Today, 07:46 AM",
    auth: "SSO + MFA",
    sessions: 1,
  },
  {
    id: "USR-008",
    name: "Greg Halloran",
    email: "greg.halloran@hallowfield.ca",
    employeeId: "HF-1068",
    title: "Director, Public Works",
    department: "Public Works",
    roles: ["Department Head"],
    manager: "Michael Osei",
    status: "Active",
    invitation: "Accepted",
    added: "Feb 16, 2026",
    lastLogin: "Today, 09:17 AM",
    auth: "SSO + MFA",
    sessions: 1,
  },
  {
    id: "USR-009",
    name: "Nadia Chen",
    email: "nadia.chen@hallowfield.ca",
    employeeId: "HF-1073",
    title: "Internal Audit",
    department: "Internal Audit",
    roles: ["Internal Auditor", "Read-Only Employee"],
    manager: "City Council",
    status: "Active",
    invitation: "Accepted",
    added: "Mar 02, 2026",
    lastLogin: "Today, 08:31 AM",
    auth: "SSO + MFA",
    sessions: 1,
  },
];

export const roleTemplates = [
  "Organization Owner",
  "Organization Administrator",
  "Security Administrator",
  "Department Administrator",
  "Department Manager",
  "Chief Administrative Officer",
  "Treasurer",
  "Deputy Treasurer",
  "Department Head",
  "Accounting Manager",
  "Procurement Manager",
  "Budget Manager",
  "Revenue Manager",
  "Senior Accountant",
  "Accountant",
  "AP Specialist",
  "Revenue Specialist",
  "Reporting Analyst",
  "Internal Auditor",
  "Read-Only Employee",
];

export const departments = [
  "Executive Office",
  "Finance",
  "Accounting",
  "Procurement",
  "Budget",
  "Revenue",
  "Public Works",
  "Fire Services",
  "Parks, Recreation and Culture",
  "Planning and Development",
  "Corporate Services",
  "Library Board",
  "Internal Audit",
];

export const orgGroups = [
  {
    name: "Finance Leadership",
    members: 4,
    manager: "Donna Leclerc",
    usedFor: "Treasurer approvals, council financial reporting",
  },
  {
    name: "Accounting Close Team",
    members: 6,
    manager: "Aisha Rahman",
    usedFor: "Close tasks, journal approvals, year-end preparation",
  },
  {
    name: "Procurement Review Group",
    members: 4,
    manager: "Steven Park",
    usedFor: "Bylaw threshold checks, tender and award reviews",
  },
  {
    name: "Budget Team",
    members: 5,
    manager: "Tom Bergeron",
    usedFor: "Budget execution, forecast reviews, draft 2027 budget",
  },
  {
    name: "Revenue Team",
    members: 5,
    manager: "Lisa Fournier",
    usedFor: "Property tax and utility billing, arrears follow-up",
  },
  {
    name: "Department Heads",
    members: 7,
    manager: "Michael Osei",
    usedFor: "Department approvals to $25,000, budget accountability",
  },
  {
    name: "Internal Audit (read-only)",
    members: 1,
    manager: "Nadia Chen",
    usedFor: "Read-only access to records, reports and audit history",
  },
];

export const accessReviews = [
  {
    name: "Q4 2026 privileged access review",
    owner: "Donna Leclerc",
    scope: "All users with administrator, treasurer or approval roles",
    due: "Nov 27, 2026",
    status: "In Progress",
    progress: "4 of 6 reviewed",
  },
  {
    name: "Procurement authority review",
    owner: "Steven Park",
    scope: "Department head authority to $25,000 and Director authority to $100,000 under the procurement bylaw",
    due: "Dec 04, 2026",
    status: "In Progress",
    progress: "3 of 7 department heads confirmed",
  },
  {
    name: "Internal Audit read-only confirmation",
    owner: "Donna Leclerc",
    scope: "Nadia Chen: view access only, no create, edit, approve or execute permission in any module",
    due: "Nov 20, 2026",
    status: "In Progress",
    progress: "Role checked, module matrix check remaining",
  },
  {
    name: "Direct permission assignments",
    owner: "Donna Leclerc",
    scope: "2 users hold direct permissions outside their roles",
    due: "Nov 27, 2026",
    status: "Not Started",
    progress: "2 assignments to confirm or revoke",
  },
];

export const platformModules = [
  "Accounting",
  "Close",
  "Reconciliations",
  "Payables",
  "Receivables",
  "Planning",
  "Treasury",
  "Procurement",
  "Budget Execution",
  "Reports",
  "Chat",
  "Documents",
  "Data Sources",
  "Automations",
  "Users & Access",
  "Policies & Permissions",
  "Settings",
];
export const permissionActions = [
  "View",
  "Create",
  "Edit",
  "Delete",
  "Approve",
  "Execute",
  "Administer",
];

// Baseline effective access per role family, used by the module matrix and the permission tester.
export function baselineAccess(role: string, module: string, action: string): boolean {
  if (role === "Organization Owner" || role === "Organization Administrator") return true;
  if (role === "Security Administrator")
    return module === "Users & Access" ||
      module === "Policies & Permissions" ||
      module === "Settings"
      ? true
      : action === "View";
  // Internal Audit is read-only everywhere, including policies and audit history.
  if (role === "Internal Auditor") return action === "View" && module !== "Settings";
  if (role === "Read-Only Employee")
    return (
      action === "View" &&
      module !== "Users & Access" &&
      module !== "Policies & Permissions" &&
      module !== "Settings"
    );
  if (role === "Chief Administrative Officer" || role === "Treasurer") {
    if (module === "Users & Access" || module === "Policies & Permissions" || module === "Settings")
      return action === "View";
    return action !== "Administer" && action !== "Delete";
  }
  if (role === "Deputy Treasurer") {
    if (module === "Users & Access" || module === "Policies & Permissions" || module === "Settings")
      return action === "View";
    return action !== "Administer";
  }
  const home: Record<string, string> = {
    "Accounting Manager": "Accounting",
    "Senior Accountant": "Accounting",
    Accountant: "Accounting",
    "AP Specialist": "Payables",
    "Revenue Manager": "Receivables",
    "Revenue Specialist": "Receivables",
    "Procurement Manager": "Procurement",
    "Budget Manager": "Planning",
    "Reporting Analyst": "Reports",
    "Department Head": "Budget Execution",
    "Department Manager": "",
    "Department Administrator": "",
  };
  const shared = ["Chat", "Documents"];
  if (shared.includes(module)) return action === "View" || action === "Create";
  if (module === "Reports")
    return action === "View" || (role === "Reporting Analyst" && action !== "Administer");
  if (home[role] && module === home[role]) {
    if (role.endsWith("Manager") || role === "Department Head")
      return action !== "Administer";
    return ["View", "Create", "Edit", "Execute"].includes(action);
  }
  if (module === "Close" && home[role] === "Accounting") return action !== "Administer";
  if (module === "Reconciliations" && home[role] === "Accounting") return action !== "Administer";
  if (module === "Budget Execution" && role === "Budget Manager") return action !== "Administer";
  if (module === "Procurement" && role === "Department Head")
    return action === "View" || action === "Create";
  if (module === "Payables" && role === "Procurement Manager") return action === "View";
  if (module === "Data Sources" || module === "Automations") return action === "View";
  return false;
}

export const approvalAuthorities = [
  {
    action: "Contract award under the procurement bylaw",
    levels:
      "Department head to $25,000 · Director to $100,000 with competitive quotes · competitive tender above $100,000 · council award above $500,000",
    chain: "Department Head → Director → Competitive tender → Council (above $500,000)",
  },
  {
    action: "Bill payment approval",
    levels:
      "Accounting prepares and matches the bill to the purchase order or awarded contract · department head confirms receipt to $25,000 · Director approval to $100,000 · payment on an award above $100,000 follows the tender or council award on file",
    chain: "Accounting → Department Head → Director",
  },
  {
    action: "Journal entry approval",
    levels:
      "Preparer can never approve their own entry (segregation of duties) · Manager, Accounting reviews standard entries · Deputy Treasurer approves",
    chain: "Preparer → Manager, Accounting → Deputy Treasurer",
  },
  {
    action: "Post-close adjustment approval",
    levels:
      "Deputy Treasurer reviews post-close adjustments · Treasurer approval above $10,000",
    chain: "Deputy Treasurer → Treasurer",
  },
  {
    action: "Bank payment release",
    levels:
      "Deputy Treasurer prepares the payment run · a second authorized signer releases it (dual control)",
    chain: "Deputy Treasurer → Second signer",
  },
  {
    action: "Financial period close",
    levels: "Deputy Treasurer sign off · Treasurer final sign off, PSAB reporting basis",
    chain: "Deputy Treasurer → Treasurer",
  },
  {
    action: "Tax and utility arrears actions",
    levels:
      "Manager, Revenue prepares the recommendation · Treasurer approves write-offs and arrears actions; tax sale steps follow the Ontario arrears process on the account file",
    chain: "Manager, Revenue → Treasurer",
  },
  {
    action: "Budget and forecast approval",
    levels:
      "Budget Manager prepares the forecast review and draft budget · Treasurer reviews · Chief Administrative Officer recommends · council approves the adopted budget",
    chain: "Budget Manager → Treasurer → Chief Administrative Officer → Council",
  },
  {
    action: "Council report publication",
    levels: "Owner submits · Treasurer or Chief Administrative Officer reviews before the council agenda",
    chain: "Owner → Treasurer / Chief Administrative Officer",
  },
  {
    action: "Automation activation",
    levels: "Creator configures · separate administrator or approver activates",
    chain: "Creator → Approver → Active",
  },
];

export const delegations = [
  {
    from: "Greg Halloran (Director, Public Works)",
    to: "Steven Park (Manager, Procurement)",
    scope: "Public Works requisition approvals to $25,000 only, within the procurement bylaw",
    period: "Nov 12 to Nov 19, 2026",
    status: "Active",
  },
  {
    from: "Karen Doyle (Deputy Treasurer)",
    to: "Aisha Rahman (Manager, Accounting)",
    scope: "Journal entry approvals for standard entries",
    period: "Oct 05 to Oct 16, 2026",
    status: "Expired",
  },
];

export const sodRules = [
  {
    rule: "Bill creator cannot approve the same bill",
    appliesTo: "Payables",
    status: "Enforced",
  },
  {
    rule: "Journal entry preparer cannot approve their own entry",
    appliesTo: "Accounting",
    status: "Enforced",
  },
  {
    rule: "Payment creator cannot release the same payment",
    appliesTo: "Treasury",
    status: "Enforced",
  },
  {
    rule: "The person who requests goods or services cannot be the sole approver of the award, and cannot both confirm receipt and approve payment",
    appliesTo: "Procurement",
    status: "Enforced",
  },
  {
    rule: "Vendor bank detail changes are verified independently before the next payment run",
    appliesTo: "Payables",
    status: "Enforced",
  },
  {
    rule: "Internal Audit access is read-only: no posting, approval or payment permission, and no approval delegation can be assigned to it",
    appliesTo: "Platform wide",
    status: "Enforced",
  },
  {
    rule: "Automation creator cannot be the sole activator of a sensitive automation",
    appliesTo: "Automations",
    status: "Enforced",
  },
  {
    rule: "No user can grant themselves additional privileges",
    appliesTo: "Platform wide",
    status: "Enforced",
  },
  {
    rule: "Accountant cannot both post to and reconcile the same bank account in one period",
    appliesTo: "Reconciliations",
    status: "Warning only, under review",
  },
];

export const agentProfiles = [
  {
    name: "Reconciliation Agent",
    can: [
      "Read authorized bank and ledger records",
      "Match transactions and isolate exceptions, including duplicate payment patterns",
      "Prepare reconciliations and exception explanations",
    ],
    cannot: [
      "Post correcting entries or clear its own exceptions",
      "Access accounts outside the operating user's or automation's permissions",
    ],
    approval: "Correcting entries, exception write-offs",
    external: "No external communication",
  },
  {
    name: "AP Processing Agent",
    can: [
      "Read authorized vendor bills, purchase orders, awarded contracts and receiving records",
      "Run the three-way match, flag variances and hold duplicate bills",
      "Prepare approval packages by amount and procurement bylaw authority",
    ],
    cannot: [
      "Approve or pay a bill, unless an explicitly approved workflow grants that authority",
      "Change vendor bank details or payment terms",
    ],
    approval: "Bill approvals above thresholds, any payment run",
    external: "No vendor communication without approval",
  },
  {
    name: "Close Agent",
    can: [
      "Read close checklists, fund and department status and account balances",
      "Draft flux explanations from the underlying movements on a PSAB basis",
      "Prepare journal entries for human review",
    ],
    cannot: [
      "Approve its own financial actions or post journals silently",
      "Sign off a close step on behalf of a person",
    ],
    approval: "Journal postings, post-close adjustments, period close steps",
    external: "No external communication",
  },
  {
    name: "Procurement Monitor Agent",
    can: [
      "Read authorized contract awards, purchase orders and vendor payment history",
      "Compare awards with the procurement bylaw thresholds and group related awards to the same vendor and program",
      "Surface exception patterns with the awards, dates and amounts side by side, and prepare a briefing note",
    ],
    cannot: [
      "Draw any conclusion about intent or wrongdoing: it presents the pattern and the evidence, and people decide what it means",
      "Cancel or amend an award, hold a payment on its own authority, or contact a vendor",
    ],
    approval: "Releasing a briefing note, holding a bill pending procurement review",
    external: "No vendor or public communication",
  },
];

export const auditEvents = [
  {
    time: "Nov 16, 09:12",
    type: "Automation",
    actor: "Donna Leclerc",
    resource: "Automation AUT-10 Sync Failure Watch",
    detail: "Status changed Draft → In Testing",
    outcome: "Recorded",
  },
  {
    time: "Nov 15, 08:47",
    type: "Data Source",
    actor: "Lisa Fournier",
    resource: "Legacy Tax and Utility Billing",
    detail: "Synchronization lag investigated, tax and utility arrears figures flagged as stale until the sync catches up",
    outcome: "Recorded",
  },
  {
    time: "Nov 14, 11:26",
    type: "AI Configuration",
    actor: "Steven Park",
    resource: "Procurement Monitor Agent",
    detail: "Exception pattern recorded: three Grand River Asphalt Inc. resurfacing awards ($98,400, $97,900, $99,200; $295,500 combined) against the $100,000 tender threshold, briefing note prepared for the Treasurer and Manager, Procurement",
    outcome: "Recorded",
  },
  {
    time: "Nov 13, 16:20",
    type: "Permission",
    actor: "Donna Leclerc",
    resource: "Role: Internal Auditor",
    detail: "Confirmed view-only in every module, no create, edit, approve or execute permission",
    outcome: "Applied",
  },
  {
    time: "Nov 13, 10:04",
    type: "Document",
    actor: "Steven Park",
    resource: "Procurement Bylaw and Delegated Authority Schedule",
    detail: "Uploaded and stored as the current version, classification Internal",
    outcome: "Recorded",
  },
  {
    time: "Nov 12, 14:44",
    type: "User",
    actor: "Donna Leclerc",
    resource: "Greg Halloran → Steven Park",
    detail: "Delegation recorded: Public Works requisition approvals to $25,000, Nov 12 to Nov 19, 2026",
    outcome: "Applied",
  },
  {
    time: "Nov 10, 09:31",
    type: "Accounting",
    actor: "Aisha Rahman",
    resource: "JE-2026-3318",
    detail: "Recovery receivable of $41,250 prepared for the duplicate Northfield Winter Services Inc. payment, awaiting Deputy Treasurer review and Treasurer approval",
    outcome: "Recorded",
  },
  {
    time: "Nov 10, 08:00",
    type: "Data Source",
    actor: "System",
    resource: "Legacy Tax and Utility Billing",
    detail: "Synchronization fell behind, source marked Needs attention",
    outcome: "Flagged",
  },
  {
    time: "Oct 15, 13:02",
    type: "AI Configuration",
    actor: "Donna Leclerc",
    resource: "Alfie organizational instructions",
    detail: "Version 5 → 6, exception pattern wording updated",
    outcome: "Applied",
  },
];

export const platformServices = [
  { name: "Application services", status: "Operational", note: "All modules responding normally" },
  {
    name: "AI agent availability",
    status: "Operational",
    note: "6 agents enabled, 2 in draft or paused by configuration",
  },
  {
    name: "Integration health",
    status: "Degraded",
    note: "Legacy tax and utility billing synchronization needs attention; City ERP, bank feeds and payroll current",
  },
  {
    name: "Data synchronization",
    status: "Degraded",
    note: "3 of 4 sources current, 1 needs attention",
  },
  {
    name: "Automation execution",
    status: "Operational",
    note: "1 execution awaiting approval, 1 failed this week with owner notified",
  },
  { name: "Document processing", status: "Operational", note: "Ingestion and OCR queue clear" },
  {
    name: "Background jobs and API",
    status: "Operational",
    note: "No elevated error rates in the last 24 hours",
  },
];

export const retentionPolicies = [
  {
    data: "Conversation history",
    retention: "2 years, then archive",
    hold: "Records hold supported",
  },
  {
    data: "Documents",
    retention: "Per the municipal records retention schedule, 7 years for financial records",
    hold: "Records hold blocks deletion",
  },
  {
    data: "Audit records",
    retention: "7 years, tamper evident",
    hold: "Never deletable by administrators",
  },
  { data: "Automation execution history", retention: "3 years", hold: "Records hold supported" },
  {
    data: "Integration logs",
    retention: "1 year",
    hold: "Security investigations extend on request",
  },
  {
    data: "Generated reports",
    retention: "Council financial reports per the records retention schedule, Finance reports 7 years",
    hold: "Records hold supported",
  },
  {
    data: "User access history",
    retention: "Kept after deactivation, 7 years",
    hold: "Preserved with the user record",
  },
];

// ---------- Settings, users and automations page content ----------
import type { OrgProfile } from "@/lib/worlds/enterprise/admin-data";

export type { OrgProfile };

export const orgProfile: OrgProfile = {
  name: "City of Hallowfield",
  legalName: "City of Hallowfield",
  identifier: "HF-ORG-2026-001",
  industry: "Municipal government",
  address: "1 Civic Square, Hallowfield, ON",
  email: "finance@hallowfield.ca",
  phone: "+1 519 555 0140",
  domain: "hallowfield.ca",
  erpName: "City ERP",
};

export const alfieInstructions =
  "Use City of Hallowfield terminology: funds (General Fund, Water and Wastewater, Capital Projects) and departments, PSAB reporting, council reports. Configuration: Canadian data residency, English and French, PSAB standards. Surface exception patterns with evidence and the applicable bylaw threshold side by side; never state or imply a conclusion about intent or wrongdoing, because people decide what a pattern means. Escalate any journal entry unapproved for more than 2 business days to the Deputy Treasurer. Never present sample or stale data as current: name the source and its sync time.";

export const openIncident =
  "Open incident: the legacy tax and utility billing synchronization needs attention and has fallen behind. Owner: Donna Leclerc, with Lisa Fournier. Alfie marks tax and utility arrears data from this source as stale wherever it would be used.";

export const inviteManagers = ["Donna Leclerc", "Karen Doyle", "Aisha Rahman", "Tom Bergeron"];

export const automationAgentChoices = [
  "Reconciliation Agent",
  "Close Agent",
  "AP Processing Agent",
  "AR Collections Agent",
  "FP&A Analysis Agent",
  "Treasury Agent",
  "Compliance Monitoring Agent",
  "Procurement Monitor Agent",
];

export const automationSourceChoices = [
  "City ERP",
  "Legacy Tax and Utility Billing",
  "Bank Feeds",
  "Payroll System",
];
