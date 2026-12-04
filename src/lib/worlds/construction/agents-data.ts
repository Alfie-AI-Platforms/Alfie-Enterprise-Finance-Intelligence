import { CircleDollarSign, ClipboardCheck, HardHat, Landmark, Receipt, Scale, ShieldCheck, TrendingUp } from "lucide-react";
import type { AgentStatus } from "@/lib/worlds/enterprise/agents-data";

export type { AgentStatus };

export const agents = [
  { id: "reconciliation", name: "Reconciliation Agent", description: "Matches bank and subledger activity to the ledger, isolates exceptions and prepares reconciliation reviews for sign-off.", department: "Reconciliations", status: "Active" as AgentStatus, lastRun: "12 min ago", createdBy: "Paul Girard", access: "Accounting Team", icon: Scale },
  { id: "close", name: "Close Agent", description: "Tracks the close checklist across entities and jobs, chases overdue tasks and drafts flux explanations for the Controller.", department: "Close", status: "Active" as AgentStatus, lastRun: "34 min ago", createdBy: "Daniel Reyes", access: "Finance Leadership", icon: ClipboardCheck },
  { id: "ap-processing", name: "AP Processing Agent", description: "Extracts subcontractor and vendor bills, runs the three-way match against purchase orders and site verification, and routes approvals by amount.", department: "Payables", status: "Active" as AgentStatus, lastRun: "48 min ago", createdBy: "Ryan Novak", access: "AP Team", icon: Receipt },
  { id: "ar-collections", name: "AR Collections Agent", description: "Monitors owner aging, drafts collection follow-ups and recommends credit actions for approval.", department: "Receivables", status: "Paused" as AgentStatus, lastRun: "Yesterday", createdBy: "Daniel Reyes", access: "Receivables Team", icon: CircleDollarSign },
  { id: "fpa-analysis", name: "FP&A Analysis Agent", description: "Builds budget versus actual analysis, forecast scenarios and board pack commentary from the same figures as Reports.", department: "Planning", status: "Active" as AgentStatus, lastRun: "1 hr ago", createdBy: "Jennifer Wu", access: "FP&A Team", icon: TrendingUp },
  { id: "treasury", name: "Treasury Agent", description: "Rolls the 13 week cash forecast, tracks covenant headroom and bonding capacity, and flags concentration across bank balances.", department: "Treasury", status: "Draft" as AgentStatus, lastRun: "Not run", createdBy: "Brian Sweeney", access: "Treasury Team", icon: Landmark },
  { id: "compliance-monitoring", name: "Compliance Monitoring Agent", description: "Monitors activity against approval policies and segregation of duties, and packages exceptions for review.", department: "Compliance", status: "Active" as AgentStatus, lastRun: "2 hrs ago", createdBy: "Michael Torres", access: "Compliance + Finance Leadership", icon: ShieldCheck },
  { id: "wip-review", name: "WIP Review Agent", description: "Recomputes percent complete from cost to date and cost to complete by job, compares earned revenue against billings, and flags over-billing, under-billing and unapproved change order revenue for review.", department: "WIP and Contracts", status: "Active" as AgentStatus, lastRun: "26 min ago", createdBy: "Alicia Ford", access: "Project Accounting Team", icon: HardHat },
];

export const knowledgeOptions = ["Accounting policies manual", "Approval policies", "Chart of accounts", "Close procedures", "Board pack templates", "Surety bonding facility agreement", "Sage 300 CRE general ledger", "Bank feeds", "Vendor master", "Customer master", "Job cost and WIP schedules", "Budget and forecast models"];
export const dataAccessOptions = ["Read journal entries", "Read bank transactions", "Read vendor bills", "Read customer invoices", "Read documents", "Read budgets and forecasts", "Read job costs and WIP schedules"];
export const actionOptions = ["Prepare journal entry", "Prepare bill approval", "Draft collection follow-up", "Prepare reconciliation", "Prepare report", "Send notification", "Update close checklist", "Request information", "Prepare payment run", "Flag exception", "Prepare WIP adjustment"];
export const workflowBlocks = ["New Bill", "Retrieve Vendor Record", "Extract Invoice", "Three-Way Match", "Check Approval Policy", "Decision", "Human Review", "Prepare Approval", "Record Outcome"];

// ---------- Agent test page scenario ----------
import { Database, FileText, Wrench, type LucideIcon } from "lucide-react";
import type { AgentTestScenario } from "@/lib/worlds/enterprise/agents-data";

export type { AgentTestScenario };

export const agentTestScenario: AgentTestScenario = {
  agentName: "Reconciliation Agent",
  prompt: "Review the equipment clearing difference of $38,600 and tell me what requires attention.",
  trace: [
    { icon: FileText, title: "Knowledge", copy: "Accounting Policies Manual v5 · Close Procedures" },
    { icon: Database, title: "Data accessed", copy: "Equipment rate schedules · Job cost postings · Reconciliation history" },
    { icon: Wrench, title: "Actions", copy: "Read-only retrieval · Analysis" },
    { icon: ShieldCheck, title: "Permission result", copy: "Write actions blocked · Approval enforced" },
  ],
  intro:
    "I reviewed the equipment clearing account against the November equipment run and the job cost postings. Three items require attention:",
  points: [
    {
      lead: "Root cause:",
      text: "$38,600 of internal equipment charges was posted to jobs in the first half of November without the matching cost entries in the equipment clearing account, so the account carries the charges with nothing to clear against.",
    },
    {
      lead: "Largest item:",
      text: "The largest share sits on JOB-101, the Lakeshore General Hospital Expansion, where crane and hoist time was charged to the job ahead of the equipment cost run. Alfie ages each charge so the team can clear the oldest items first.",
    },
    {
      lead: "Next step:",
      text: "No correcting entry is needed yet; the balance clears as the November equipment cost allocation posts (JE-2026-0721, $186,500, is in review). Anything still open at month end is reviewed with the equipment manager, and the exception stays open on the reconciliation until then.",
    },
  ],
};
