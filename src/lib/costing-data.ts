import { dataWorkspaceId as activeWorkspaceId } from "./workspace";
import * as enterprise from "./worlds/enterprise/costing-data";
import * as manufacturing from "./worlds/manufacturing/costing-data";
import * as mining from "./worlds/mining/costing-data";
import * as construction from "./worlds/construction/costing-data";
import * as municipal from "./worlds/municipal/costing-data";

const active = activeWorkspaceId === "manufacturing" ? manufacturing : activeWorkspaceId === "mining" ? mining : activeWorkspaceId === "construction" ? construction : activeWorkspaceId === "municipal" ? municipal : enterprise;

export const { moduleAvailable, costingSummary, standardCosts, varianceBridge, flagshipAnalysis, alfieCostingNotes, standardRevision } = active;
export type { CostingSummary, StandardCostRow, VarianceComponent, FlagshipAnalysis, StandardRevisionItem } from "./worlds/manufacturing/costing-data";
