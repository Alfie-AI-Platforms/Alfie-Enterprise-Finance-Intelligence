import { dataWorkspaceId as activeWorkspaceId } from "./workspace";
import * as enterprise from "./worlds/enterprise/procurement-data";
import * as manufacturing from "./worlds/manufacturing/procurement-data";
import * as mining from "./worlds/mining/procurement-data";
import * as construction from "./worlds/construction/procurement-data";
import * as municipal from "./worlds/municipal/procurement-data";

const active = activeWorkspaceId === "manufacturing" ? manufacturing : activeWorkspaceId === "mining" ? mining : activeWorkspaceId === "construction" ? construction : activeWorkspaceId === "municipal" ? municipal : enterprise;

export const { moduleAvailable, procurementSummary, contractAwards, vendorConcentration, expiringContracts, procurementFlagship, alfieProcurementNotes } = active;
export type { ContractAward, ExpiringContract, ProcurementFlagship, ProcurementSummary, VendorConcentration } from "./worlds/municipal/procurement-data";
