import { dataWorkspaceId as activeWorkspaceId } from "./workspace";
import * as enterprise from "./worlds/enterprise/billing-data";
import * as manufacturing from "./worlds/manufacturing/billing-data";
import * as mining from "./worlds/mining/billing-data";
import * as construction from "./worlds/construction/billing-data";
import * as municipal from "./worlds/municipal/billing-data";

const active = activeWorkspaceId === "manufacturing" ? manufacturing : activeWorkspaceId === "mining" ? mining : activeWorkspaceId === "construction" ? construction : activeWorkspaceId === "municipal" ? municipal : enterprise;

export const { plan, moduleSeats, moduleMonthly, modulesMonthlyTotal, monthlyTotal, activeSeats, licensedSeats, usageThisPeriod, paymentMethod, invoices, invoiceSummary, invoiceSections } = active;
export type { ModuleSeat, UsageItem, Invoice } from "./worlds/enterprise/billing-data";
