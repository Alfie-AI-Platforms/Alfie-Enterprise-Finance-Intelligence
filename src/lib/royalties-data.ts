import { dataWorkspaceId as activeWorkspaceId } from "./workspace";
import * as enterprise from "./worlds/enterprise/royalties-data";
import * as manufacturing from "./worlds/manufacturing/royalties-data";
import * as mining from "./worlds/mining/royalties-data";
import * as construction from "./worlds/construction/royalties-data";
import * as municipal from "./worlds/municipal/royalties-data";

const active = activeWorkspaceId === "manufacturing" ? manufacturing : activeWorkspaceId === "mining" ? mining : activeWorkspaceId === "construction" ? construction : activeWorkspaceId === "municipal" ? municipal : enterprise;

export const { moduleAvailable, royaltiesSummary, royaltyProduction, royaltyObligations, octoberRoyaltyTotal, accruedRoyaltyTotal, paidRoyaltyTotal, alfieRoyaltyNotes } = active;
export type { RoyaltiesSummary, RoyaltyProductionRow, RoyaltyObligation } from "./worlds/mining/royalties-data";
