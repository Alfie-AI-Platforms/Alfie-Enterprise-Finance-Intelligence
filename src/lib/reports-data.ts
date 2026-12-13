import { dataWorkspaceId as activeWorkspaceId } from "./workspace";
import * as enterprise from "./worlds/enterprise/reports-data";
import * as manufacturing from "./worlds/manufacturing/reports-data";
import * as mining from "./worlds/mining/reports-data";
import * as construction from "./worlds/construction/reports-data";
import * as municipal from "./worlds/municipal/reports-data";

const active = activeWorkspaceId === "manufacturing" ? manufacturing : activeWorkspaceId === "mining" ? mining : activeWorkspaceId === "construction" ? construction : activeWorkspaceId === "municipal" ? municipal : enterprise;

export const { reportKpis, performanceTrend, entityPerformance, moneyM, reportLibrary, reportContent, reportCategories, scheduledReports, reportAudit, executiveTargets } = active;
export type { ReportKpi, LibraryReport } from "./worlds/enterprise/reports-data";
