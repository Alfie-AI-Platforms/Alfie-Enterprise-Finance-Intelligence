import type {
  NotificationItem,
  NotificationKind,
  NotificationLink,
} from "@/lib/worlds/enterprise/notifications-data";

export type { NotificationItem, NotificationKind, NotificationLink };

/**
 * Workspace notifications for the signed-in user, Donna Leclerc,
 * Treasurer. Frontend only: the list is sample data and read state is
 * kept in the browser (localStorage "alfie.notifications.v1") until
 * the backend lands.
 */

export const notifications: NotificationItem[] = [
  {
    id: "n1",
    kind: "entry",
    title: "JE-2026-3318 needs Treasurer approval",
    detail: "The $41,250 duplicate payment recovery for Northfield Winter Services Inc. invoice WS-2291 is above the $10,000 post-close threshold. Deputy Treasurer review is complete.",
    time: "12 min ago",
    link: { to: "/accounting/$entryId", params: { entryId: "JE-2026-3318" } },
  },
  {
    id: "n2",
    kind: "automation",
    title: "Automation paused at bill approval",
    detail: "New Bill Processing run EXE-9501 is holding BILL-8104 from Grand River Asphalt Inc. ($99,200) pending procurement review of the resurfacing award pattern.",
    time: "48 min ago",
    link: { to: "/automations" },
  },
  {
    id: "n3",
    kind: "system",
    title: "Duplicate payment clearing exception of $41,250",
    detail: "Invoice WS-2291 was paid by EFT on October 14 and again by cheque on October 21. The Reconciliation Agent has tied the clearing item to JE-2026-3318 and the draft recovery letter.",
    time: "1 hr ago",
    link: { to: "/reconciliations" },
  },
  {
    id: "n4",
    kind: "system",
    title: "Legacy tax and utility billing sync is stale",
    detail: "Last successful sync was Nov 13. Tax and utility payment postings since then have not imported, so arrears figures carry an as-of date until the feed recovers.",
    time: "2 hrs ago",
    link: { to: "/data-sources" },
  },
  {
    id: "n5",
    kind: "report",
    title: "Quarterly council financial report is ready",
    detail: "RPT-501 generated on the October close: spending $171.9M against a $176.4M year-to-date budget, forecast $212.8M, cash and investments $61.4M.",
    time: "Yesterday",
    link: { to: "/reports" },
  },
  {
    id: "n6",
    kind: "billing",
    title: "Invoice INV-2026-0118 was paid",
    detail: "$13,760 charged to the Visa ending 5520 on Nov 3, 2026.",
    time: "Nov 3",
    link: { to: "/billing" },
  },
];
