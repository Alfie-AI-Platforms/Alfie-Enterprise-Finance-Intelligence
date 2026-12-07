import { BookOpen, Building2, CircleDollarSign, ClipboardCheck, FileBarChart, Landmark, Receipt, Scale, Sparkle, TrendingUp, type LucideIcon } from "lucide-react";
import type { FileLink, QueueItem } from "@/lib/worlds/enterprise/home-data";

export const homeMetrics = [
  ["Cash and Investments", "$61.4M", "5 accounts", "text-positive"],
  ["November Close", "11 of 47", "Budget season, year-end ahead", "text-warning"],
  ["AP Due This Week", "$1.86M", "Vendor payments scheduled", "text-warning"],
  ["Tax Arrears Over 90 Days", "$2.4M", "Utility arrears $612K", "text-warning"],
];
export const homePrompts = ["Explain the split-award pattern.", "Which departments are off plan?", "Explain the duplicate payment.", "What does the draft 2027 budget propose?"];

export const homeQueue: QueueItem[] = [
  { icon: Scale, title: "Procurement briefing: three resurfacing awards under the tender threshold", detail: "Alfie found three 2026 road resurfacing contracts awarded to Grand River Asphalt Inc. at $98,400, $97,900 and $99,200, each just under the $100,000 competitive tender threshold in the procurement bylaw, same program, awarded within five weeks. Combined, $295,500. Alfie has prepared a briefing note with the awards, dates and amounts side by side for you and the Manager of Procurement. It is an exception pattern to review, not a conclusion: splitting can be legitimate, and the briefing sets out the questions that settle it.", chip: "Briefing ready", chipTone: "bg-status-paused text-status-paused-foreground", link: { to: "/procurement" }, linkLabel: "Open procurement" },
  { icon: BookOpen, title: "Entry JE-2026-3318: duplicate payment recovery of $41,250", detail: "Alfie matched two October payments to the single Northfield Winter Services invoice WS-2291, an EFT on October 14 and a cheque on October 21 issued from the legacy billing system during the cutover week, and prepared the entry recording the recovery receivable. Post-close adjustments above $10,000 need your approval after Deputy Treasurer review.", chip: "Treasurer approval", chipTone: "bg-status-paused text-status-paused-foreground", link: { to: "/accounting/$entryId", params: { entryId: "JE-2026-3318" } }, linkLabel: "Open entry file" },
  { icon: TrendingUp, title: "Forecast review FR-2026-019: forecast to year-end and draft 2027 budget", detail: "Tom Bergeron has submitted the updated forecast to year-end at $212.8M against the $214.6M operating budget, with Fire Services overtime and winter materials as the off-plan lines, ahead of the draft 2027 budget going to council in December.", chip: "Awaiting approval", chipTone: "bg-status-paused text-status-paused-foreground", link: { to: "/planning/reviews" }, linkLabel: "Open forecast review" },
  { icon: ClipboardCheck, title: "November close: budget season, year-end preparation under way", detail: "11 of 47 tasks are complete. Subledger cutoffs start November 28, the legacy tax billing sync is lagging, and year-end audit preparation has started ahead of the December 31 statements.", chip: "In progress", chipTone: "bg-status-active text-status-active-foreground", link: { to: "/close" }, linkLabel: "Open close checklist" },
];

export const homeRecentFiles: readonly { icon: LucideIcon; title: string; meta: string; link: FileLink }[] = [
  { icon: BookOpen, title: "Entry JE-2026-3318", meta: "Recovery · General Fund", link: { to: "/accounting/$entryId", params: { entryId: "JE-2026-3318" } } },
  { icon: Receipt, title: "Payables queue", meta: "Bills, approvals and duplicates", link: { to: "/payables" } },
  { icon: CircleDollarSign, title: "Receivables", meta: "Tax arrears $2.4M over 90 days", link: { to: "/receivables" } },
  { icon: FileBarChart, title: "Reports library", meta: "Council, FIR and audit reports", link: { to: "/reports" } },
];

export const homeActivities: readonly (readonly [LucideIcon, string, string])[] = [[FileBarChart, "October budget versus actual review completed", "Budget · 26 minutes ago"], [Landmark, "Reconciled 6 of 19 accounts", "Treasury · 1 hour ago"], [Sparkle, "Flagged 5 exceptions in October payments", "Accounting · 3 hours ago"]];
export const homeContextItems: readonly (readonly [string, string, LucideIcon])[] = [["Current context", "Municipal", Building2], ["Active workspace", "Accounting", BookOpen]];
