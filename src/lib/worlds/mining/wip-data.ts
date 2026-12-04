// WIP Schedule is a Construction pack module. In this workspace the
// module is not included, so the file exports the same names as the
// construction file with empty collections; the route renders a
// pack-not-included panel from moduleAvailable.

import type {
  WipJob,
  WipSummary,
  WipTieIn,
} from "@/lib/worlds/construction/wip-data";

export const moduleAvailable = false;

export const wipSummary: WipSummary = {
  originalContracts: "",
  approvedChangeOrders: "",
  revisedContractValue: "",
  costsIncurred: "",
  earnedRevenue: "",
  billingsToDate: "",
  netOverBilled: "",
  retainageReceivable: "",
  note: "",
};

export const wipJobs: WipJob[] = [];

export const wipTieIn: WipTieIn = {
  entryId: "",
  recognizedRevenue: "",
  costsIncurred: "",
  marginReversed: "",
  status: "",
  points: [],
};

export const alfieWipNotes: readonly string[] = [];
