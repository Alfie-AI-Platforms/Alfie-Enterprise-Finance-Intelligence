import { BookOpen, Building2, CircleDollarSign, ClipboardCheck, FileBarChart, Landmark, Receipt, Sparkle, TrendingUp, type LucideIcon } from "lucide-react";
import type { FileLink, QueueItem } from "@/lib/worlds/enterprise/home-data";

export const homeMetrics = [
  ["Cash Position", "$14.2M", "6 accounts · CAD equivalent", "text-positive"],
  ["November Close", "18 of 64", "Job cost cutoffs under way", "text-warning"],
  ["AP Due This Week", "$2.14M", "Subcontractor draws scheduled", "text-warning"],
  ["AR Over 60 Days", "$912K", "All of it Harbourview Developments", "text-warning"],
];
export const homePrompts = ["Why is JOB-114 margin overstated?", "What does the WIP schedule say about over-billing?", "Which bills are waiting on my approval?", "What does the 13 week cash forecast say?"];

export const homeQueue: QueueItem[] = [
  { icon: BookOpen, title: "Entry JE-2026-0719: unapproved change order margin of $74,000", detail: "Alfie found the full $512,000 of change order CO-114-07 recognized in October WIP revenue on JOB-114 against costs of $438,000, while owner approval is still pending, and prepared the entry reversing the $74,000 margin. Post-close adjustments above $10,000 need CFO approval after your review.", chip: "CFO approval", chipTone: "bg-status-paused text-status-paused-foreground", link: { to: "/accounting/$entryId", params: { entryId: "JE-2026-0719" } }, linkLabel: "Open entry file" },
  { icon: TrendingUp, title: "Forecast review FR-2026-014: FY2026 forecast update", detail: "Jennifer Wu has submitted the updated FY2026 forecast, raising revenue from $136.8M to $139.6M. The 2.0 percent increase exceeds her 1.5 percent authority, so it is with you for approval.", chip: "Awaiting approval", chipTone: "bg-status-paused text-status-paused-foreground", link: { to: "/planning/reviews" }, linkLabel: "Open forecast review" },
  { icon: Receipt, title: "Payables: a duplicate bill was held for you", detail: "Alfie held BILL-7211 from Summit Crane Rentals because it duplicates BILL-7196, same invoice number and amount. BILL-7204 from Apex Mechanical, $438,600, is ready for your review, with $31,800 held pending verification.", chip: "Decisions needed", chipTone: "bg-secondary text-secondary-foreground", link: { to: "/payables" }, linkLabel: "Open payables" },
  { icon: ClipboardCheck, title: "November close: job cost cutoffs under way", detail: "18 of 64 tasks are complete. Subledger cutoffs start November 28, and the equipment clearing difference of $38,600 is the one reconciliation item Alfie cannot clear on its own.", chip: "In progress", chipTone: "bg-status-active text-status-active-foreground", link: { to: "/close" }, linkLabel: "Open close checklist" },
];

export const homeRecentFiles: readonly { icon: LucideIcon; title: string; meta: string; link: FileLink }[] = [
  { icon: BookOpen, title: "Entry JE-2026-0719", meta: "WIP · Ridgeline Builders", link: { to: "/accounting/$entryId", params: { entryId: "JE-2026-0719" } } },
  { icon: Receipt, title: "Payables queue", meta: "Bills, approvals and duplicates", link: { to: "/payables" } },
  { icon: CircleDollarSign, title: "Receivables", meta: "$912K over 60 days", link: { to: "/receivables" } },
  { icon: FileBarChart, title: "Reports library", meta: "Board, lender and surety reports", link: { to: "/reports" } },
];

export const homeActivities: readonly (readonly [LucideIcon, string, string])[] = [[FileBarChart, "October WIP schedule review completed", "Jobs · 24 minutes ago"], [Landmark, "Reconciled 16 of 23 accounts", "Treasury · 1 hour ago"], [Sparkle, "Flagged 5 anomalies in October job costs", "Accounting · 3 hours ago"]];
export const homeContextItems: readonly (readonly [string, string, LucideIcon])[] = [["Current context", "Construction", Building2], ["Active workspace", "Accounting", BookOpen]];
