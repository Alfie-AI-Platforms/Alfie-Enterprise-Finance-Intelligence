import { dataWorkspaceId as activeWorkspaceId } from "./workspace";
import * as enterprise from "./worlds/enterprise/wip-data";
import * as manufacturing from "./worlds/manufacturing/wip-data";
import * as mining from "./worlds/mining/wip-data";
import * as construction from "./worlds/construction/wip-data";
import * as municipal from "./worlds/municipal/wip-data";

const active = activeWorkspaceId === "manufacturing" ? manufacturing : activeWorkspaceId === "mining" ? mining : activeWorkspaceId === "construction" ? construction : activeWorkspaceId === "municipal" ? municipal : enterprise;

export const { moduleAvailable, wipSummary, wipJobs, wipTieIn, alfieWipNotes } = active;
export type { WipSummary, WipJob, WipTieIn } from "./worlds/construction/wip-data";
