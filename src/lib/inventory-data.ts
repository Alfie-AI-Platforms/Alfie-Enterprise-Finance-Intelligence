import { dataWorkspaceId as activeWorkspaceId } from "./workspace";
import * as enterprise from "./worlds/enterprise/inventory-data";
import * as manufacturing from "./worlds/manufacturing/inventory-data";
import * as mining from "./worlds/mining/inventory-data";
import * as construction from "./worlds/construction/inventory-data";
import * as municipal from "./worlds/municipal/inventory-data";

const active = activeWorkspaceId === "manufacturing" ? manufacturing : activeWorkspaceId === "mining" ? mining : activeWorkspaceId === "construction" ? construction : activeWorkspaceId === "municipal" ? municipal : enterprise;

export const { moduleAvailable, inventorySummary, inventoryByPlant, inventoryByCategory, slowMovingItems, slowMovingTotal, proposedReserveTotal, alfieInventoryNotes } = active;
export type { InventorySummary, InventoryPlantBalance, InventoryCategoryTotal, SlowMovingItem } from "./worlds/manufacturing/inventory-data";
