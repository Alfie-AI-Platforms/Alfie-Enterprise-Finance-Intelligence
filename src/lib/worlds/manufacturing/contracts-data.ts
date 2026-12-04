// Contracts and Change Orders is a Construction pack module. In this
// workspace the module is not included, so the file exports the same
// names as the construction file with empty collections; the route
// renders a pack-not-included panel from moduleAvailable.

import type {
  ContractClaim,
  ContractRegister,
  ContractsFlagship,
  ContractsSummary,
  LienNotice,
} from "@/lib/worlds/construction/contracts-data";

export const moduleAvailable = false;

export const contractsSummary: ContractsSummary = {
  approvedValue: "",
  approvedCount: "",
  pendingValue: "",
  pendingCount: "",
  potentialClaims: "",
  lienDeadline: "",
  note: "",
};

export const contractRegisters: ContractRegister[] = [];

export const contractsFlagship: ContractsFlagship = {
  title: "",
  entryId: "",
  status: "",
  intro: "",
  points: [],
  sources: [],
};

export const contractClaims: ContractClaim[] = [];

export const lienNotice: LienNotice = {
  jobId: "",
  jobName: "",
  owner: "",
  amount: "",
  deadline: "",
  act: "",
  note: "",
};

export const alfieContractNotes: readonly string[] = [];
