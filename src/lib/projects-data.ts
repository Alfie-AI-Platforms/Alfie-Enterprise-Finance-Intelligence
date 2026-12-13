import { dataWorkspaceId as activeWorkspaceId } from "./workspace";
import * as enterprise from "./worlds/enterprise/projects-data";
import * as manufacturing from "./worlds/manufacturing/projects-data";
import * as mining from "./worlds/mining/projects-data";
import * as construction from "./worlds/construction/projects-data";
import * as municipal from "./worlds/municipal/projects-data";

const active = activeWorkspaceId === "manufacturing" ? manufacturing : activeWorkspaceId === "mining" ? mining : activeWorkspaceId === "construction" ? construction : activeWorkspaceId === "municipal" ? municipal : enterprise;

export const { moduleAvailable, projectsSummary, capitalProjects, jvTieIn, alfieProjectNotes } = active;
export type { ProjectsSummary, CapitalProject, JvTieIn } from "./worlds/mining/projects-data";
