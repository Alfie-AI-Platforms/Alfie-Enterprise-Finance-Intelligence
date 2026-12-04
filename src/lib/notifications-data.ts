import { activeWorkspaceId } from "./workspace";
import * as enterprise from "./worlds/enterprise/notifications-data";
import * as manufacturing from "./worlds/manufacturing/notifications-data";
import * as mining from "./worlds/mining/notifications-data";
import * as construction from "./worlds/construction/notifications-data";

const active = activeWorkspaceId === "manufacturing" ? manufacturing : activeWorkspaceId === "mining" ? mining : activeWorkspaceId === "construction" ? construction : enterprise;

export const { notifications } = active;
export type { NotificationKind, NotificationLink, NotificationItem } from "./worlds/enterprise/notifications-data";
