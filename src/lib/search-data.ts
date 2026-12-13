import { dataWorkspaceId as activeWorkspaceId } from "./workspace";
import * as enterprise from "./worlds/enterprise/search-data";
import * as manufacturing from "./worlds/manufacturing/search-data";
import * as mining from "./worlds/mining/search-data";
import * as construction from "./worlds/construction/search-data";
import * as municipal from "./worlds/municipal/search-data";

const active = activeWorkspaceId === "manufacturing" ? manufacturing : activeWorkspaceId === "mining" ? mining : activeWorkspaceId === "construction" ? construction : activeWorkspaceId === "municipal" ? municipal : enterprise;

export const { searchIndex, searchEntries } = active;
export type { SearchLink, SearchEntry } from "./worlds/enterprise/search-data";
