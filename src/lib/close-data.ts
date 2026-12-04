import { activeWorkspaceId } from "./workspace";
import * as enterprise from "./worlds/enterprise/close-data";
import * as manufacturing from "./worlds/manufacturing/close-data";
import * as mining from "./worlds/mining/close-data";
import * as construction from "./worlds/construction/close-data";

const active = activeWorkspaceId === "manufacturing" ? manufacturing : activeWorkspaceId === "mining" ? mining : activeWorkspaceId === "construction" ? construction : enterprise;

export const { closeGroups, closePeriod, closeTasks, entityCloseStatus, octoberClose, postCloseAdjustment, closeRoles, closeDescription } = active;
export type { CloseGroup, CloseTaskStatus, CloseTask, EntityCloseStatus } from "./worlds/enterprise/close-data";
