// Illustrative sample data for the Contracts and Change Orders module
// (Construction pack). Figures follow INDUSTRY_BRIEFS.md: approved
// change orders $8.4M across 23 orders; pending change orders $1.9M
// across 7, including CO-114-07 at $512,000 priced and awaiting owner
// approval; potential claims $640,000; the Harbourview lien preservation
// deadline is December 12, 2026. Per-job registers are derived so the
// approved amounts agree to the WIP schedule's per-job change order
// totals and sum to $8.4M.

export const moduleAvailable = true;

export interface ContractsSummary {
  approvedValue: string;
  approvedCount: string;
  pendingValue: string;
  pendingCount: string;
  potentialClaims: string;
  lienDeadline: string;
  note: string;
}

export const contractsSummary: ContractsSummary = {
  approvedValue: "$8.4M",
  approvedCount: "23",
  pendingValue: "$1.9M",
  pendingCount: "7",
  potentialClaims: "$640,000",
  lienDeadline: "December 12, 2026",
  note: "Approved change orders form part of the $186.4M revised contract value on the WIP schedule. Pending change orders are excluded from contract value and from earned revenue, except where work has been performed and company policy constrains recognition to costs incurred, which is the CO-114-07 position corrected by JE-2026-0719. Potential claims are not recognized in revenue.",
};

export interface ChangeOrder {
  id: string;
  description: string;
  amount: number;
  status: string;
  note?: string;
}

export interface ContractRegister {
  jobId: string;
  jobName: string;
  owner: string;
  entity: string;
  contractValue: number;
  orders: ChangeOrder[];
}

// Approved orders by register: JOB-101 $1,800,000 (5), JOB-122 $1,200,000
// (4), JOB-131 $1,200,000 (3), JOB-114 $1,600,000 (4), JOB-087 $700,000
// (2), other jobs $1,900,000 (5). Total $8,400,000 across 23 orders.
// Pending orders total $1,900,000 across 7.
export const contractRegisters: ContractRegister[] = [
  {
    jobId: "JOB-101",
    jobName: "Lakeshore General Hospital Expansion",
    owner: "Lakeshore Health Authority",
    entity: "Ridgeline Builders Inc.",
    contractValue: 48000000,
    orders: [
      { id: "CO-101-01", description: "Infection control hoarding and phasing additions", amount: 385000, status: "Approved" },
      { id: "CO-101-02", description: "Medical gas system upgrade, second floor", amount: 462000, status: "Approved" },
      { id: "CO-101-03", description: "Winter conditions, extended general conditions", amount: 298000, status: "Approved" },
      { id: "CO-101-04", description: "Additional structural steel, atrium link", amount: 415000, status: "Approved" },
      { id: "CO-101-05", description: "Nurse call system changes, owner requested", amount: 240000, status: "Approved" },
      { id: "CO-101-06", description: "Imaging suite shielding additions", amount: 386000, status: "Pending approval", note: "Priced and submitted October 27. With the owner's project manager for review; no work performed yet, so nothing is recognized." },
    ],
  },
  {
    jobId: "JOB-122",
    jobName: "Riverbend Water Treatment Plant",
    owner: "City of Riverbend",
    entity: "Ridgeline Builders Inc.",
    contractValue: 34600000,
    orders: [
      { id: "CO-122-01", description: "Additional dewatering, high water table", amount: 356000, status: "Approved" },
      { id: "CO-122-02", description: "UV disinfection capacity increase", amount: 488000, status: "Approved" },
      { id: "CO-122-03", description: "SCADA integration changes", amount: 196000, status: "Approved" },
      { id: "CO-122-04", description: "Access road reinstatement", amount: 160000, status: "Approved" },
      { id: "CO-122-05", description: "Chemical feed system changes", amount: 274000, status: "Pending approval", note: "Priced November 4. Municipal approval runs through the city's capital committee, expected in December." },
    ],
  },
  {
    jobId: "JOB-131",
    jobName: "Harbourview Residences Tower B",
    owner: "Harbourview Developments",
    entity: "Ridgeline Builders Inc.",
    contractValue: 29800000,
    orders: [
      { id: "CO-131-01", description: "Upgraded glazing package", amount: 524000, status: "Approved" },
      { id: "CO-131-02", description: "Parkade level waterproofing additions", amount: 388000, status: "Approved" },
      { id: "CO-131-03", description: "Balcony enclosure changes", amount: 288000, status: "Approved" },
      { id: "CO-131-04", description: "Amenity space fit-out", amount: 318000, status: "Pending approval", note: "Priced in October. Approval is unlikely to move while the owner's construction financing is lapsed; no work has been performed and nothing is recognized." },
    ],
  },
  {
    jobId: "JOB-114",
    jobName: "Northgate Logistics Centre",
    owner: "Northgate Industrial Developments",
    entity: "Ridgeline Builders Inc.",
    contractValue: 26500000,
    orders: [
      { id: "CO-114-01", description: "Additional dock levellers, six bays", amount: 342000, status: "Approved" },
      { id: "CO-114-02", description: "Fire protection upgrade, ESFR sprinklers", amount: 518000, status: "Approved" },
      { id: "CO-114-03", description: "Site services extension, storm pond", amount: 396000, status: "Approved" },
      { id: "CO-114-04", description: "EV charging infrastructure rough-in", amount: 344000, status: "Approved" },
      { id: "CO-114-07", description: "Additional racking foundations and mezzanine", amount: 512000, status: "Priced, awaiting owner approval", note: "The flagship item. Work performed in October at a cost of $438,000 and recognized at full price in error; JE-2026-0719 reverses the $74,000 margin. The owner's lender approval is pending and part of the scope is disputed." },
    ],
  },
  {
    jobId: "JOB-087",
    jobName: "Elm Park Secondary School",
    owner: "Elm Park District School Board",
    entity: "Ridgeline Builders Inc.",
    contractValue: 18200000,
    orders: [
      { id: "CO-087-01", description: "Gymnasium structural upgrade", amount: 428000, status: "Approved" },
      { id: "CO-087-02", description: "Classroom fit-out additions, portables removal", amount: 272000, status: "Approved" },
      { id: "CO-087-03", description: "Theatre lighting changes", amount: 142000, status: "Pending approval", note: "Submitted to the school board's facilities committee; decision expected at the December meeting." },
    ],
  },
  {
    jobId: "JOB-OTH",
    jobName: "Other active jobs",
    owner: "Various owners",
    entity: "All three entities",
    contractValue: 29300000,
    orders: [
      { id: "CO-OTH-01", description: "JOB-140 Municipal Works Yard, bay additions", amount: 465000, status: "Approved" },
      { id: "CO-OTH-02", description: "JOB-147 Cold storage fit-out, freezer slab", amount: 388000, status: "Approved" },
      { id: "CO-OTH-03", description: "JOB-152 Arena refrigeration plant changes", amount: 505000, status: "Approved" },
      { id: "CO-OTH-04", description: "JOB-155 Fire hall apparatus bay extension", amount: 296000, status: "Approved" },
      { id: "CO-OTH-05", description: "JOB-161 Water depot, paving and fencing", amount: 246000, status: "Approved" },
      { id: "CO-140-02", description: "JOB-140 Municipal Works Yard, wash bay", amount: 168000, status: "Pending approval", note: "Priced November 8, with the municipality for review." },
      { id: "CO-155-01", description: "JOB-155 Fire hall apparatus bay, gear storage", amount: 100000, status: "Pending approval", note: "Priced November 11, with the owner for review." },
    ],
  },
];

export interface ContractsFlagship {
  title: string;
  entryId: string;
  status: string;
  intro: string;
  points: readonly string[];
  sources: readonly string[];
}

export const contractsFlagship: ContractsFlagship = {
  title: "CO-114-07, recognized before it was approved",
  entryId: "JE-2026-0719",
  status: "Correction prepared",
  intro: "One of the seven pending change orders is unlike the others: the work is already done. CO-114-07 on JOB-114 was priced at $512,000, performed in October at a cost of $438,000, and taken into WIP revenue at full price, even though Northgate Industrial Developments has not approved it and their lender's approval is still pending.",
  points: [
    "Company policy constrains revenue on an unapproved change order to costs incurred until approval is probable. On that basis $438,000 of the recognition stands and the $74,000 margin does not.",
    "JE-2026-0719 reverses the margin in Accounting. It is a post-close adjustment above $10,000, so it needs Controller review and CFO approval before it posts.",
    "The November progress draw on JOB-114 excludes CO-114-07, and a draft letter to the owner asks for a decision on the change order and separates the disputed scope from the rest.",
    "The other six pending orders, $1,388,000 in total, have no work performed and nothing recognized, which is the treatment CO-114-07 should have had.",
  ],
  sources: ["WIP schedule, October", "Change order log, Procore", "Revenue recognition policy, unapproved change orders", "Owner correspondence, JOB-114"],
};

export interface ContractClaim {
  id: string;
  jobId: string;
  jobName: string;
  description: string;
  amount: number;
  status: string;
  note: string;
}

export const contractClaims: ContractClaim[] = [
  {
    id: "CL-131-01",
    jobId: "JOB-131",
    jobName: "Harbourview Residences Tower B",
    description: "Prolongation and extended general conditions during the owner's financing lapse",
    amount: 285000,
    status: "Potential, not recognized",
    note: "Costs are being logged against the claim while draws are paused. Recovery depends on the owner's refinancing, so the claim is disclosed here and kept out of revenue and the WIP schedule.",
  },
  {
    id: "CL-122-01",
    jobId: "JOB-122",
    jobName: "Riverbend Water Treatment Plant",
    description: "Differing site conditions, rock excavation beyond the geotechnical baseline",
    amount: 355000,
    status: "Potential, not recognized",
    note: "Notice was given inside the contract window and quantities are surveyed. The city's engineer has not accepted the baseline comparison yet; nothing is recognized until entitlement is agreed.",
  },
];

export interface LienNotice {
  jobId: string;
  jobName: string;
  owner: string;
  amount: string;
  deadline: string;
  act: string;
  note: string;
}

export const lienNotice: LienNotice = {
  jobId: "JOB-131",
  jobName: "Harbourview Residences Tower B",
  owner: "Harbourview Developments",
  amount: "$912,000",
  deadline: "December 12, 2026",
  act: "Ontario Construction Act",
  note: "Harbourview Developments owes $912,000, all of it over 60 days, with progress draws paused since the construction financing lapsed. To preserve lien rights under the Ontario Construction Act, the lien must be registered by December 12, 2026. Alfie has diarized the deadline and prepared the arrears summary from Receivables; registering the lien is a legal step for the CFO and counsel, not an accounting entry.",
};

export const alfieContractNotes: readonly string[] = [
  "Seven change orders worth $1.9M are priced and waiting on owners. Only one, CO-114-07, has work performed against it, and it is the one that was recognized early; the register and the WIP schedule now tell the same story.",
  "Pending approvals are ageing into the winter: the two municipal decisions (CO-122-05 and CO-087-03) both land in December committee cycles, and CO-131-04 will not move until Harbourview's financing is resolved.",
  "Potential claims of $640,000 are tracked here and recognized nowhere. If the Riverbend differing site conditions claim settles at the surveyed quantities, it converts to a change order and enters contract value then, not before.",
];
