// Procurement is a Municipal pack module. In this workspace the module
// is not included, so the file exports the same names as the municipal
// file with empty collections; the route renders a pack-not-included
// panel from moduleAvailable.

import type {
  ContractAward,
  ExpiringContract,
  ProcurementFlagship,
  ProcurementSummary,
  VendorConcentration,
} from "@/lib/worlds/municipal/procurement-data";

export const moduleAvailable = false;

export const procurementSummary: ProcurementSummary = {
  awardsYearToDate: "",
  awardCount: "",
  soleSourceAwards: "",
  tenderThreshold: "",
  expiringContracts: "",
  note: "",
};

export const contractAwards: ContractAward[] = [];

export const vendorConcentration: VendorConcentration[] = [];

export const expiringContracts: ExpiringContract[] = [];

export const procurementFlagship: ProcurementFlagship = {
  title: "",
  combinedValue: "",
  threshold: "",
  awardCount: "",
  status: "",
  points: [],
  briefingNote: "",
};

export const alfieProcurementNotes: readonly string[] = [];
