import { activeWorkspaceId } from "./workspace";
import * as enterprise from "./worlds/enterprise/contracts-data";
import * as manufacturing from "./worlds/manufacturing/contracts-data";
import * as mining from "./worlds/mining/contracts-data";
import * as construction from "./worlds/construction/contracts-data";

const active = activeWorkspaceId === "manufacturing" ? manufacturing : activeWorkspaceId === "mining" ? mining : activeWorkspaceId === "construction" ? construction : enterprise;

export const { moduleAvailable, contractsSummary, contractRegisters, contractsFlagship, contractClaims, lienNotice, alfieContractNotes } = active;
export type { ContractsSummary, ChangeOrder, ContractRegister, ContractsFlagship, ContractClaim, LienNotice } from "./worlds/construction/contracts-data";
