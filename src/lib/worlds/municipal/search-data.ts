import type { SearchEntry, SearchLink } from "@/lib/worlds/enterprise/search-data";

export type { SearchEntry, SearchLink };

/**
 * The global search index. Entries are defined alongside the module
 * data they point to, so a result always matches what the destination
 * page shows. Search runs entirely in the browser over this index
 * (frontend only, no backend yet). This file is self-contained: it
 * imports nothing from the module data files.
 */

const pages: SearchEntry[] = [
  { title: "Home", kind: "Page", detail: "Your queue, recent files and activity", link: { to: "/" } },
  { title: "Accounting", kind: "Page", detail: "Journal entry queue and entry files", link: { to: "/accounting" } },
  { title: "Close", kind: "Page", detail: "Close checklist, fund status and sign-off", link: { to: "/close" } },
  { title: "Reconciliations", kind: "Page", detail: "Account reconciliations and the exceptions queue", link: { to: "/reconciliations" } },
  { title: "Payables", kind: "Page", detail: "Vendor bill queue and bill files", link: { to: "/payables" } },
  { title: "Receivables", kind: "Page", detail: "Tax and utility accounts, arrears aging and follow-up", link: { to: "/receivables" } },
  { title: "Planning & FP&A", kind: "Page", detail: "Budget vs actual, forecast reviews and scenarios", link: { to: "/planning" } },
  { title: "Treasury", kind: "Page", detail: "Cash and investments, 13 week forecast, reserves and debenture debt", link: { to: "/treasury" } },
  { title: "Reports", kind: "Page", detail: "KPIs, report library, builder and schedules", link: { to: "/reports" } },
  { title: "Chats", kind: "Page", detail: "Conversations with Alfie", link: { to: "/chats" } },
  { title: "Documents", kind: "Page", detail: "The governed document library", link: { to: "/documents" } },
  { title: "Data Sources", kind: "Page", detail: "Connected systems, sync health and access levels", link: { to: "/data-sources" } },
  { title: "Migration", kind: "Page", detail: "Move legacy tax and utility billing onto the City ERP", link: { to: "/migration" } },
  { title: "Automations", kind: "Page", detail: "Automation runs, approvals and schedules", link: { to: "/automations" } },
  { title: "Agents", kind: "Page", detail: "Alfie agents, builder and tests", link: { to: "/agents" } },
  { title: "Users & Access", kind: "Page", detail: "People, roles and access reviews", link: { to: "/users" } },
  { title: "Policies & Permissions", kind: "Page", detail: "Permission matrix, approval thresholds and separation of duties", link: { to: "/permissions" } },
  { title: "Billing", kind: "Page", detail: "Plan, module seats, usage, payment method and invoices", link: { to: "/billing" } },
  { title: "Settings", kind: "Page", detail: "Organization configuration, retention and audit log", link: { to: "/settings" } },
  { title: "Onboarding", kind: "Page", detail: "Setup checklist and go-live plan for this workspace", link: { to: "/onboarding" } },
  { title: "Profile", kind: "Page", detail: "Your details, security and recent activity", link: { to: "/profile" } },
  { title: "Preferences", kind: "Page", detail: "Appearance, notifications and workspace defaults", link: { to: "/preferences" } },
  { title: "Help", kind: "Page", detail: "Guides, support and system status", link: { to: "/help" } },
];

const journalEntries: { id: string; title: string; detail: string }[] = [
  { id: "JE-2026-3318", title: "Duplicate payment recovery, Northfield Winter Services invoice WS-2291", detail: "Post-close adjustment · $41,250 · Awaiting Treasurer approval" },
  { id: "JE-2026-3320", title: "Debenture interest accrual, October", detail: "Accrual · $186,400 · Awaiting Approval" },
  { id: "JE-2026-3322", title: "Transfer to the roads reserve fund, November", detail: "Reserve transfer · $92,700 · In Preparation" },
  { id: "JE-2026-3324", title: "Prepaid insurance amortization, November", detail: "Recurring allocation · $58,300 · In Preparation" },
  { id: "JE-2026-3326", title: "Winter materials accrual, November", detail: "Accrual · $124,900 · Needs Review" },
];

const bills: { id: string; vendor: string; detail: string }[] = [
  { id: "BILL-8104", vendor: "Grand River Asphalt Inc.", detail: "$99,200 · Held pending procurement review of the resurfacing award pattern" },
  { id: "BILL-8111", vendor: "Lakeshore Salt & Sand Ltd.", detail: "$18,640 · Held by Alfie as a duplicate of BILL-8096" },
  { id: "BILL-8096", vendor: "Lakeshore Salt & Sand Ltd.", detail: "$18,640 · Scheduled for November 27" },
];

const customers: { id: string; name: string; detail: string }[] = [
  { id: "Hallowfield Crossing Retail Inc.", name: "Hallowfield Crossing Retail Inc.", detail: "$286,000 tax arrears · Largest single arrears account · Tax sale process note on file" },
];

const documents: { id: string; name: string; detail: string }[] = [
  { id: "DOC-2042", name: "Quarterly Council Financial Report, Q3 2026", detail: "DOC-2042 · Council & Executive · Corporate Services" },
  { id: "DOC-2038", name: "Procurement Bylaw", detail: "DOC-2038 · Bylaws & Policies · Corporate Services" },
  { id: "DOC-2031", name: "Financial Policies Manual", detail: "DOC-2031 · Procedures · Corporate Services" },
  { id: "DOC-2027", name: "Audit Engagement Letter 2026", detail: "DOC-2027 · Audit · Corporate Services" },
  { id: "DOC-2012", name: "Debenture Schedule and Annual Repayment Limit Certificate", detail: "DOC-2012 · Treasury · Corporate Services" },
];

const reports: { id: string; name: string; detail: string }[] = [
  { id: "RPT-501", name: "Quarterly Council Financial Report", detail: "RPT-501 · Council · Oct 2026" },
  { id: "RPT-502", name: "Financial Information Return Schedules", detail: "RPT-502 · Provincial reporting · FY2026" },
  { id: "RPT-507", name: "Consolidated Operating Performance", detail: "RPT-507 · Budget execution · Oct 2026" },
  { id: "RPT-508", name: "Reserves, Debt and Annual Repayment Limit", detail: "RPT-508 · Treasury · Oct 2026" },
  { id: "RPT-509", name: "Procurement Awards and Threshold Review", detail: "RPT-509 · Procurement · Oct 2026" },
  { id: "RPT-510", name: "Draft 2027 Budget Book", detail: "RPT-510 · Budget · Draft 2027" },
];

export const searchIndex: SearchEntry[] = [
  ...pages,
  ...journalEntries.map((e) => ({
    title: `${e.id} · ${e.title}`,
    kind: "Journal entry" as const,
    detail: e.detail,
    link: { to: "/accounting/$entryId" as const, params: { entryId: e.id } },
  })),
  ...bills.map((b) => ({
    title: `${b.id} · ${b.vendor}`,
    kind: "Bill" as const,
    detail: b.detail,
    link: { to: "/payables/$billId" as const, params: { billId: b.id } },
  })),
  ...customers.map((c) => ({
    title: c.name,
    kind: "Customer" as const,
    detail: c.detail,
    link: { to: "/receivables/$customerId" as const, params: { customerId: c.id } },
  })),
  ...documents.map((d) => ({
    title: d.name,
    kind: "Document" as const,
    detail: d.detail,
    link: { to: "/documents" as const },
  })),
  ...reports.map((r) => ({
    title: r.name,
    kind: "Report" as const,
    detail: r.detail,
    link: { to: "/reports" as const },
  })),
];

export function searchEntries(query: string, limit = 8): SearchEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/);
  return searchIndex
    .filter((e) => {
      const hay = `${e.title} ${e.kind} ${e.detail}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    })
    .slice(0, limit);
}
