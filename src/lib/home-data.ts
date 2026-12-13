import { dataWorkspaceId as activeWorkspaceId } from "./workspace";
import * as enterprise from "./worlds/enterprise/home-data";
import * as manufacturing from "./worlds/manufacturing/home-data";
import * as mining from "./worlds/mining/home-data";
import * as construction from "./worlds/construction/home-data";
import * as municipal from "./worlds/municipal/home-data";

const active = activeWorkspaceId === "manufacturing" ? manufacturing : activeWorkspaceId === "mining" ? mining : activeWorkspaceId === "construction" ? construction : activeWorkspaceId === "municipal" ? municipal : enterprise;

export const { homeMetrics, homePrompts, homeQueue, homeRecentFiles, homeActivities, homeContextItems } = active;
export type { FileLink, QueueItem } from "./worlds/enterprise/home-data";
