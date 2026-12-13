import { dataWorkspaceId as activeWorkspaceId } from "./workspace";
import * as enterprise from "./worlds/enterprise/accounting-data";
import * as manufacturing from "./worlds/manufacturing/accounting-data";
import * as mining from "./worlds/mining/accounting-data";
import * as construction from "./worlds/construction/accounting-data";
import * as municipal from "./worlds/municipal/accounting-data";

const active = activeWorkspaceId === "manufacturing" ? manufacturing : activeWorkspaceId === "mining" ? mining : activeWorkspaceId === "construction" ? construction : activeWorkspaceId === "municipal" ? municipal : enterprise;

export const { entryStatuses, entities, entries, getEntry, money, seedAudit, flagshipEntryId, flagshipKeywords, flagshipPrompt, accountingMetrics, accountingExamples, accountingAnswers, newEntryDefaults, erpName, entryPrompts, entryWorkflow, flagshipIssue, flagshipRouteNext, flagshipMissingItems, flagshipReviewBar } = active;
export type { EntryStatus, Priority, EntryLine, DocSection, EntryEvidence, EntryAnalysis, JournalEntry, AuditEvent, AccountingAnswer, AccountingAnswers } from "./worlds/enterprise/accounting-data";
