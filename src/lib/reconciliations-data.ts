import { activeWorkspaceId } from "./workspace";
import * as enterprise from "./worlds/enterprise/reconciliations-data";
import * as manufacturing from "./worlds/manufacturing/reconciliations-data";
import * as mining from "./worlds/mining/reconciliations-data";
import * as construction from "./worlds/construction/reconciliations-data";

const active = activeWorkspaceId === "manufacturing" ? manufacturing : activeWorkspaceId === "mining" ? mining : activeWorkspaceId === "construction" ? construction : enterprise;

export const { recSummary, recAccounts, recExceptions, alfieRecNotes, recMetaDescription, recDescription, recRunNote, recFlagshipPrompt, recCorrectionLink } = active;
export type { RecAccountStatus, RecAccount, RecException, RecCorrectionLink } from "./worlds/enterprise/reconciliations-data";
