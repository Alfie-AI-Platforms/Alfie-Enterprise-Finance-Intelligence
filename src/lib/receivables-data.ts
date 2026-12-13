import { dataWorkspaceId as activeWorkspaceId } from "./workspace";
import * as enterprise from "./worlds/enterprise/receivables-data";
import * as manufacturing from "./worlds/manufacturing/receivables-data";
import * as mining from "./worlds/mining/receivables-data";
import * as construction from "./worlds/construction/receivables-data";
import * as municipal from "./worlds/municipal/receivables-data";

const active = activeWorkspaceId === "manufacturing" ? manufacturing : activeWorkspaceId === "mining" ? mining : activeWorkspaceId === "construction" ? construction : activeWorkspaceId === "municipal" ? municipal : enterprise;

export const { customerStatuses, customers, getCustomer, cad, usd, fmt, seedCustomerAudit, entities, entityShortNames, customerSegments, erpName, flagshipCustomerId, newCustomerDefaults, receivablesMetrics, receivablesAnswers, slowingCustomerIds, priorityCustomerIds, collectionDraftFor, assessmentFor, reviewForCustomer, customerDocsFor, customerAuditFor, customerReplyFor } = active;
export type { CustomerStatus, ArCurrency, InvoiceStatus, ArInvoice, ArPayment, ArCustomer, ArAuditEvent, ReceivablesAnswer, DocSection, CustomerDoc, CustomerReply } from "./worlds/enterprise/receivables-data";
