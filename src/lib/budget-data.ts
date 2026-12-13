import { dataWorkspaceId as activeWorkspaceId } from "./workspace";
import * as enterprise from "./worlds/enterprise/budget-data";
import * as manufacturing from "./worlds/manufacturing/budget-data";
import * as mining from "./worlds/mining/budget-data";
import * as construction from "./worlds/construction/budget-data";
import * as municipal from "./worlds/municipal/budget-data";

const active = activeWorkspaceId === "manufacturing" ? manufacturing : activeWorkspaceId === "mining" ? mining : activeWorkspaceId === "construction" ? construction : activeWorkspaceId === "municipal" ? municipal : enterprise;

export const { moduleAvailable, budgetSummary, departmentRows, fundRows, offPlanLines, revenueMix, draftBudget, alfieBudgetNotes } = active;
export type { BudgetRow, BudgetSummary, DraftBudget, OffPlanLine, RevenueLine } from "./worlds/municipal/budget-data";
