import type {
  NotificationItem,
  NotificationKind,
  NotificationLink,
} from "@/lib/worlds/enterprise/notifications-data";

export type { NotificationItem, NotificationKind, NotificationLink };

/**
 * Workspace notifications for the signed-in user. Frontend only: the
 * list is sample data and read state is kept in the browser
 * (localStorage "alfie.notifications.v1") until the backend lands.
 */

export const notifications: NotificationItem[] = [
  {
    id: "n1",
    kind: "entry",
    title: "JE-2026-0719 needs CFO approval",
    detail: "The $74,000 post-close reversal of unapproved change order margin on JOB-114 is above the $10,000 threshold. Controller review is complete.",
    time: "12 min ago",
    link: { to: "/accounting/$entryId", params: { entryId: "JE-2026-0719" } },
  },
  {
    id: "n2",
    kind: "automation",
    title: "Automation paused at bill approval",
    detail: "New Bill Processing run EXE-9101 is holding BILL-7204 from Apex Mechanical Inc. ($438,600) until the VP Finance decides.",
    time: "48 min ago",
    link: { to: "/automations" },
  },
  {
    id: "n3",
    kind: "system",
    title: "Equipment clearing exception of $38,600",
    detail: "Internal equipment charges posted to jobs do not have matching cost entries. The Reconciliation Agent has isolated them to the November equipment run.",
    time: "1 hr ago",
    link: { to: "/reconciliations" },
  },
  {
    id: "n4",
    kind: "system",
    title: "Procore daily log sync is stale",
    detail: "Last successful sync was 3 days ago. Site daily logs and progress quantities have not imported, so November percent complete on jobs that rely on field reporting is estimated.",
    time: "2 hrs ago",
    link: { to: "/data-sources" },
  },
  {
    id: "n5",
    kind: "report",
    title: "November board pack is ready",
    detail: "RPT-401 generated on the October close: revenue $118.6M year to date, gross margin 11.8%, EBITDA margin 5.8%.",
    time: "Yesterday",
    link: { to: "/reports" },
  },
  {
    id: "n6",
    kind: "billing",
    title: "Invoice INV-2026-0118 was paid",
    detail: "$15,308 charged to the Visa ending 8841 on Nov 3, 2026.",
    time: "Nov 3",
    link: { to: "/billing" },
  },
];
