// Illustrative sample data for the WIP Schedule module (Construction pack).
// Figures follow INDUSTRY_BRIEFS.md: original contracts $178.0M plus
// approved change orders $8.4M give the revised contract value of $186.4M;
// costs incurred to date $98.7M; earned revenue to date $112.3M; billings
// to date $115.9M; net over-billed position $3.6M; retainage receivable
// $6.8M. Per-job rows are derived so every column sums to those totals,
// carrying the JOB-101 over-billing of $1,240,000, the JOB-087
// under-billing of $386,000 and the JOB-114 CO-114-07 flag.

export const moduleAvailable = true;

export interface WipSummary {
  originalContracts: string;
  approvedChangeOrders: string;
  revisedContractValue: string;
  costsIncurred: string;
  earnedRevenue: string;
  billingsToDate: string;
  netOverBilled: string;
  retainageReceivable: string;
  note: string;
}

export const wipSummary: WipSummary = {
  originalContracts: "$178.0M",
  approvedChangeOrders: "$8.4M",
  revisedContractValue: "$186.4M",
  costsIncurred: "$98.7M",
  earnedRevenue: "$112.3M",
  billingsToDate: "$115.9M",
  netOverBilled: "$3.6M",
  retainageReceivable: "$6.8M",
  note: "Work in progress is stated at October 31, 2026, on the percentage of completion method: earned revenue is costs incurred over estimated total cost, applied to the revised contract value. Billings ahead of earned revenue are contract liabilities; earned revenue ahead of billings is a contract asset. Earned revenue for JOB-114 still includes the unapproved change order CO-114-07 at full price; the correction prepared in JE-2026-0719 is set out below and is not yet reflected in these totals.",
};

export interface WipJob {
  id: string;
  name: string;
  owner: string;
  entity: string;
  originalContract: number;
  approvedChangeOrders: number;
  contractValue: number;
  costsIncurred: number;
  estimatedTotalCost: number;
  earnedRevenue: number;
  billingsToDate: number;
  retainageHeld: number;
  pctComplete: number;
  status: string;
  flag?: string;
  note: string;
}

// Column sums: original contracts $178.0M, approved change orders $8.4M,
// revised value $186.4M, costs $98.7M, earned $112.3M, billings $115.9M,
// net over-billed $3.6M, retainage $6.8M.
export const wipJobs: WipJob[] = [
  {
    id: "JOB-101",
    name: "Lakeshore General Hospital Expansion",
    owner: "Lakeshore Health Authority",
    entity: "Ridgeline Builders Inc.",
    originalContract: 46200000,
    approvedChangeOrders: 1800000,
    contractValue: 48000000,
    costsIncurred: 26400000,
    estimatedTotalCost: 42000000,
    earnedRevenue: 30171000,
    billingsToDate: 31411000,
    retainageHeld: 2350000,
    pctComplete: 63,
    status: "In Progress",
    flag: "Over-billed $1,240,000",
    note: "Billings run $1,240,000 ahead of earned revenue because the schedule of values is front-loaded on the structural phases. The position unwinds as the fit-out phases earn; Alfie watches the margin on the remaining phases, where a fade would first show.",
  },
  {
    id: "JOB-122",
    name: "Riverbend Water Treatment Plant",
    owner: "City of Riverbend",
    entity: "Ridgeline Builders Inc.",
    originalContract: 33400000,
    approvedChangeOrders: 1200000,
    contractValue: 34600000,
    costsIncurred: 15800000,
    estimatedTotalCost: 30600000,
    earnedRevenue: 17866000,
    billingsToDate: 18240000,
    retainageHeld: 1280000,
    pctComplete: 52,
    status: "In Progress",
    note: "Municipal plant build, just past half complete. Billings track the monthly progress draws closely; the $374,000 over-billing is timing on the October draw, certified after month end.",
  },
  {
    id: "JOB-131",
    name: "Harbourview Residences Tower B",
    owner: "Harbourview Developments",
    entity: "Ridgeline Builders Inc.",
    originalContract: 28600000,
    approvedChangeOrders: 1200000,
    contractValue: 29800000,
    costsIncurred: 19300000,
    estimatedTotalCost: 26900000,
    earnedRevenue: 21381000,
    billingsToDate: 22050000,
    retainageHeld: 1460000,
    pctComplete: 72,
    status: "Draws paused",
    flag: "Owner financing lapsed",
    note: "The owner's construction financing has lapsed and progress draws are paused; $912,000 is over 60 days in Receivables and the lien preservation deadline under the Ontario Construction Act is December 12, 2026. Earned revenue is stated on work performed; no new margin is being taken on disputed amounts.",
  },
  {
    id: "JOB-114",
    name: "Northgate Logistics Centre",
    owner: "Northgate Industrial Developments",
    entity: "Ridgeline Builders Inc.",
    originalContract: 24900000,
    approvedChangeOrders: 1600000,
    contractValue: 26500000,
    costsIncurred: 14650000,
    estimatedTotalCost: 23400000,
    earnedRevenue: 16592000,
    billingsToDate: 17150000,
    retainageHeld: 890000,
    pctComplete: 63,
    status: "In Progress",
    flag: "CO-114-07 unapproved, see JE-2026-0719",
    note: "Earned revenue includes change order CO-114-07 at its full $512,000 price even though the owner has not approved it. Under company policy the revenue should be constrained to the $438,000 of costs incurred; JE-2026-0719 reverses the $74,000 margin. Costs incurred on this job include the $438,000 spent on the change order work in October.",
  },
  {
    id: "JOB-087",
    name: "Elm Park Secondary School",
    owner: "Elm Park District School Board",
    entity: "Ridgeline Builders Inc.",
    originalContract: 17500000,
    approvedChangeOrders: 700000,
    contractValue: 18200000,
    costsIncurred: 8900000,
    estimatedTotalCost: 16100000,
    earnedRevenue: 10061000,
    billingsToDate: 9675000,
    retainageHeld: 420000,
    pctComplete: 55,
    status: "In Progress",
    flag: "Under-billed $386,000",
    note: "Earned revenue runs $386,000 ahead of billings. The November progress draw was submitted late, on November 14, so the under-billing is a timing item rather than a dispute; it clears when the draw is certified.",
  },
  {
    id: "JOB-OTH",
    name: "Other active jobs",
    owner: "Various owners",
    entity: "All three entities",
    originalContract: 27400000,
    approvedChangeOrders: 1900000,
    contractValue: 29300000,
    costsIncurred: 13650000,
    estimatedTotalCost: 24640000,
    earnedRevenue: 16229000,
    billingsToDate: 17374000,
    retainageHeld: 400000,
    pctComplete: 55,
    status: "In Progress",
    note: "Fourteen smaller contracts across Ontario, Atlantic Canada and the Denver office, each under $5M of revised value. Individually immaterial to the schedule; reviewed in aggregate for margin fade and billing position.",
  },
];

export interface WipTieIn {
  entryId: string;
  recognizedRevenue: string;
  costsIncurred: string;
  marginReversed: string;
  status: string;
  points: readonly string[];
}

export const wipTieIn: WipTieIn = {
  entryId: "JE-2026-0719",
  recognizedRevenue: "$512,000",
  costsIncurred: "$438,000",
  marginReversed: "$74,000",
  status: "Correction prepared",
  points: [
    "Change order CO-114-07 on JOB-114, additional racking foundations and a mezzanine, was priced at $512,000. The work was performed in October, $438,000 of costs were incurred, and the full $512,000 was recognized in October WIP revenue.",
    "The owner, Northgate Industrial Developments, has not approved the change order: their lender's approval is pending and part of the scope is disputed. An unapproved change order is not part of the $186.4M revised contract value.",
    "Under company policy, revenue on an unapproved change order is constrained to costs incurred until approval is probable. Entry JE-2026-0719 reverses the $74,000 of margin, leaving the $438,000 cost recovery in revenue.",
    "A draft letter to the owner accompanies the entry, and the November progress draw on JOB-114 excludes the change order. Because it is a post-close adjustment above $10,000, it needs Controller review and CFO approval.",
  ],
};

export const alfieWipNotes: readonly string[] = [
  "The portfolio is net over-billed by $3.6M, but the position is concentrated: JOB-101 alone is $1,240,000 over-billed on a front-loaded schedule of values. If the remaining hospital phases earn slower than billed, the contract liability unwinds against cash already received.",
  "JOB-131 carries the schedule's credit risk, not its billing risk: draws are paused, $912,000 is over 60 days, and the December 12 lien deadline is the date that matters. Retainage of $1,460,000 on this job is held to substantial completion and is only as good as the owner's refinancing.",
  "Gross margin earned to date is 12.1 percent of earned revenue, against a 12.6 percent budget margin. The fade sits in JOB-114 and JOB-131; excluding the CO-114-07 margin that JE-2026-0719 reverses, the underlying margin is steady.",
];
