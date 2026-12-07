import { CircleDollarSign, ClipboardCheck, FileSearch, Landmark, Receipt, Scale, ShieldCheck, TrendingUp } from "lucide-react";
import type { AgentStatus } from "@/lib/worlds/enterprise/agents-data";

export type { AgentStatus };

export const agents = [
  { id: "reconciliation", name: "Reconciliation Agent", description: "Matches bank and subledger activity to the ledger, isolates exceptions including duplicate payment patterns, and prepares reconciliation reviews for sign-off.", department: "Reconciliations", status: "Active" as AgentStatus, lastRun: "12 min ago", createdBy: "Aisha Rahman", access: "Accounting Team", icon: Scale },
  { id: "close", name: "Close Agent", description: "Tracks the close checklist across funds and departments, chases overdue tasks and drafts flux explanations for the Deputy Treasurer on a PSAB basis.", department: "Close", status: "Active" as AgentStatus, lastRun: "34 min ago", createdBy: "Donna Leclerc", access: "Finance Leadership", icon: ClipboardCheck },
  { id: "ap-processing", name: "AP Processing Agent", description: "Extracts vendor bills, runs the three-way match against purchase orders, awarded contracts and receiving records, holds duplicates, and routes approvals by procurement bylaw authority.", department: "Payables", status: "Active" as AgentStatus, lastRun: "48 min ago", createdBy: "Aisha Rahman", access: "Accounting Team", icon: Receipt },
  { id: "ar-collections", name: "AR Collections Agent", description: "Monitors property tax and utility arrears aging, drafts arrears follow-ups and recommends next steps for approval, marking legacy billing data as stale when its sync lags.", department: "Receivables", status: "Paused" as AgentStatus, lastRun: "Yesterday", createdBy: "Lisa Fournier", access: "Revenue Team", icon: CircleDollarSign },
  { id: "fpa-analysis", name: "FP&A Analysis Agent", description: "Builds budget versus actual analysis by department and fund, forecast scenarios and council report commentary from the same figures as Reports.", department: "Planning", status: "Active" as AgentStatus, lastRun: "1 hr ago", createdBy: "Tom Bergeron", access: "Budget Team", icon: TrendingUp },
  { id: "treasury", name: "Treasury Agent", description: "Rolls the 13 week cash forecast around tax instalment dates, tracks debenture schedules and reserve continuity, and flags concentration across bank balances.", department: "Treasury", status: "Draft" as AgentStatus, lastRun: "Not run", createdBy: "Karen Doyle", access: "Finance Leadership", icon: Landmark },
  { id: "compliance-monitoring", name: "Compliance Monitoring Agent", description: "Monitors activity against approval policies and segregation of duties, and packages exceptions for review.", department: "Compliance", status: "Active" as AgentStatus, lastRun: "2 hrs ago", createdBy: "Donna Leclerc", access: "Internal Audit (read-only) + Finance Leadership", icon: ShieldCheck },
  { id: "procurement-monitor", name: "Procurement Monitor Agent", description: "Compares contract awards with the procurement bylaw thresholds, groups related awards to the same vendor and program, and surfaces exception patterns with evidence for people to review. It draws no conclusion about intent: splitting can be legitimate, Alfie asks the question, humans answer.", department: "Procurement", status: "Active" as AgentStatus, lastRun: "26 min ago", createdBy: "Steven Park", access: "Procurement Review Group", icon: FileSearch },
];

export const knowledgeOptions = ["Procurement bylaw and delegated authority schedule", "PSAB reporting standards", "Approval policies", "Chart of accounts and fund structure", "Close procedures", "Council financial report templates", "City ERP general ledger", "Bank feeds", "Vendor master", "Tax and utility billing records", "Debenture and reserve schedules", "Budget and forecast models"];
export const dataAccessOptions = ["Read journal entries", "Read bank transactions", "Read vendor bills", "Read tax and utility accounts", "Read documents", "Read budgets and forecasts", "Read contract awards and purchase orders"];
export const actionOptions = ["Prepare journal entry", "Prepare bill approval", "Draft arrears follow-up", "Prepare reconciliation", "Prepare council report", "Send notification", "Update close checklist", "Request information", "Prepare payment run", "Flag exception pattern", "Prepare procurement briefing note"];
export const workflowBlocks = ["New Contract Award", "Retrieve Vendor Record", "Check Bylaw Threshold", "Group Related Awards", "Check Approval Authority", "Decision", "Human Review", "Prepare Briefing Note", "Record Outcome"];

// ---------- Agent test page scenario ----------
import { Database, FileText, Wrench, type LucideIcon } from "lucide-react";
import type { AgentTestScenario } from "@/lib/worlds/enterprise/agents-data";

export type { AgentTestScenario };

export const agentTestScenario: AgentTestScenario = {
  agentName: "Procurement Monitor Agent",
  prompt: "Review the three Grand River Asphalt resurfacing awards and tell me what requires attention.",
  trace: [
    { icon: FileText, title: "Knowledge", copy: "Procurement Bylaw and Delegated Authority Schedule · Approval Policies" },
    { icon: Database, title: "Data accessed", copy: "Contract awards · Vendor payment history · 2026 resurfacing program" },
    { icon: Wrench, title: "Actions", copy: "Read-only retrieval · Analysis" },
    { icon: ShieldCheck, title: "Permission result", copy: "Write actions blocked · Approval enforced" },
  ],
  intro:
    "I compared the Public Works resurfacing awards with the procurement bylaw thresholds. Three items require attention:",
  points: [
    {
      lead: "The pattern:",
      text: "Three contracts to Grand River Asphalt Inc. for the same 2026 resurfacing program were awarded within five weeks: $98,400 on September 8, $97,900 on September 29 and $99,200 on October 13. Each sits just under the $100,000 competitive tender threshold, and together they total $295,500.",
    },
    {
      lead: "What this does not show:",
      text: "The pattern alone establishes nothing about intent or wrongdoing. Separate road segments, scheduling or contractor capacity can make separate awards legitimate. Alfie surfaces the awards, dates, amounts and bylaw threshold side by side and asks the question; people answer it.",
    },
    {
      lead: "Next step:",
      text: "A briefing note is prepared for the Treasurer and the Manager, Procurement, and BILL-8104, the $99,200 progress billing on the third contract, is held pending procurement review. The duplicate payment item is separate: JE-2026-3318 records the $41,250 recovery receivable for invoice WS-2291, paid by EFT on October 14 and again by cheque on October 21.",
    },
  ],
};
