// Illustrative sample data for the Procurement module (Municipal pack).
// Figures follow INDUSTRY_BRIEFS.md: the split-award pattern flag is three
// Grand River Asphalt Inc. resurfacing awards at $98,400, $97,900 and
// $99,200, combined $295,500, each just under the $100,000 competitive
// tender threshold in the procurement bylaw, same 2026 resurfacing
// program, awarded within five weeks. Hard rule: this is an exception
// pattern to review with evidence, never an accusation. Splitting can be
// legitimate; Alfie asks the question, humans answer it.

export const moduleAvailable = true;

export interface ProcurementSummary {
  awardsYearToDate: string;
  awardCount: string;
  soleSourceAwards: string;
  tenderThreshold: string;
  expiringContracts: string;
  note: string;
}

export const procurementSummary: ProcurementSummary = {
  awardsYearToDate: "$92.6M",
  awardCount: "214 awards",
  soleSourceAwards: "18 awards, $3.8M",
  tenderThreshold: "$100,000",
  expiringContracts: "11 contracts, $14.2M",
  note: "Awards are stated at October 31, 2026, against the procurement bylaw: department head approval to $25,000, Director approval to $100,000 with competitive quotes, competitive tender above $100,000, council award above $500,000. Alfie monitors award patterns against those thresholds and surfaces exceptions with the underlying awards attached. A flag is a question for review, not a finding: there are legitimate reasons awards can sit just under a threshold, and the people who ran the procurement are the ones who can answer.",
};

export interface ContractAward {
  id: string;
  description: string;
  department: string;
  vendor: string;
  method: string;
  value: number;
  date: string;
  status: string;
  flag?: string;
  note: string;
}

export const contractAwards: ContractAward[] = [
  {
    id: "PW-2026-118",
    description: "Road resurfacing, Elm Street segment",
    department: "Public Works",
    vendor: "Grand River Asphalt Inc.",
    method: "Competitive quotes",
    value: 98400,
    date: "Sep 8, 2026",
    status: "In progress",
    flag: "Split-award pattern, 1 of 3",
    note: "First of three resurfacing awards to the same vendor in five weeks, each priced just under the $100,000 tender threshold. On its own this award followed the bylaw process for its value.",
  },
  {
    id: "PW-2026-131",
    description: "Road resurfacing, King Street segment",
    department: "Public Works",
    vendor: "Grand River Asphalt Inc.",
    method: "Competitive quotes",
    value: 97900,
    date: "Sep 29, 2026",
    status: "In progress",
    flag: "Split-award pattern, 2 of 3",
    note: "Second segment of the same 2026 resurfacing program, awarded three weeks after the first, again just under the tender threshold.",
  },
  {
    id: "PW-2026-142",
    description: "Road resurfacing, Victoria Avenue segment",
    department: "Public Works",
    vendor: "Grand River Asphalt Inc.",
    method: "Competitive quotes",
    value: 99200,
    date: "Oct 13, 2026",
    status: "Payment held",
    flag: "Split-award pattern, 3 of 3",
    note: "Third segment, five weeks after the first award. The progress billing on this contract, BILL-8104 for $99,200, is held in Payables pending the procurement review described below.",
  },
  {
    id: "PW-2026-096",
    description: "Winter maintenance, Zone 2 snow clearing",
    department: "Public Works",
    vendor: "Northfield Winter Services Inc.",
    method: "Competitive tender",
    value: 1840000,
    date: "Jun 16, 2026",
    status: "Active",
    note: "Tendered multi-year contract, council award. The duplicate payment of invoice WS-2291 under this contract is a payment processing item, recorded in JE-2026-3318, and is separate from how the contract was awarded.",
  },
  {
    id: "CS-2026-044",
    description: "ERP support and hosting renewal",
    department: "Corporate Services",
    vendor: "Civic Systems Group",
    method: "Sole source",
    value: 486000,
    date: "Aug 25, 2026",
    status: "Active",
    flag: "Sole source, third renewal",
    note: "Third consecutive sole-source renewal for the City ERP. The bylaw permits it for proprietary systems, with a market review at least every five years; the last review was in 2022, so Alfie has scheduled the question for the 2027 renewal.",
  },
  {
    id: "PR-2026-027",
    description: "Arena refrigeration plant replacement",
    department: "Parks, Recreation and Culture",
    vendor: "True North Refrigeration Ltd.",
    method: "Competitive tender",
    value: 2310000,
    date: "May 12, 2026",
    status: "In progress",
    note: "Capital project, tendered with four bids received. Award was 6% under the engineer's estimate.",
  },
  {
    id: "WW-2026-019",
    description: "Wastewater pump station upgrades",
    department: "Water and Wastewater",
    vendor: "Lakeshore Infrastructure Corp.",
    method: "Competitive tender",
    value: 4120000,
    date: "Apr 7, 2026",
    status: "In progress",
    note: "Rate-supported capital work, tendered, council award. Progress billings track the certified schedule.",
  },
  {
    id: "FS-2026-011",
    description: "Fire apparatus, pumper replacement",
    department: "Fire Services",
    vendor: "Dominion Fire Equipment Inc.",
    method: "Co-operative purchasing",
    value: 1180000,
    date: "Mar 3, 2026",
    status: "Delivered",
    note: "Purchased through a co-operative buying group, which the bylaw treats as a competitive process.",
  },
];

export interface VendorConcentration {
  vendor: string;
  category: string;
  awards: number;
  value: number;
  sharePct: number;
  note: string;
}

// Top five vendors by award value year to date: $31.8M of $92.6M awarded.
export const vendorConcentration: VendorConcentration[] = [
  {
    vendor: "Lakeshore Infrastructure Corp.",
    category: "Water and wastewater construction",
    awards: 6,
    value: 12400000,
    sharePct: 13.4,
    note: "Largest vendor by value, all tendered capital work. Concentration reflects two large plant projects in the same year, not repeat small awards.",
  },
  {
    vendor: "Northfield Winter Services Inc.",
    category: "Winter maintenance",
    awards: 4,
    value: 6800000,
    sharePct: 7.3,
    note: "Snow clearing zones and materials. Contracts were tendered; the October duplicate payment is a processing item, not an award pattern.",
  },
  {
    vendor: "Grand River Asphalt Inc.",
    category: "Road resurfacing and paving",
    awards: 9,
    value: 5400000,
    sharePct: 5.8,
    note: "Nine awards year to date. Six were tendered or co-operative; the three September and October resurfacing segments are the pattern flagged below.",
  },
  {
    vendor: "True North Refrigeration Ltd.",
    category: "Recreation facilities",
    awards: 3,
    value: 3900000,
    sharePct: 4.2,
    note: "Arena plant work across two facilities, tendered.",
  },
  {
    vendor: "Civic Systems Group",
    category: "Corporate systems",
    awards: 5,
    value: 3300000,
    sharePct: 3.6,
    note: "City ERP licensing, hosting and support. Includes the sole-source renewal flagged above.",
  },
];

export interface ExpiringContract {
  name: string;
  vendor: string;
  department: string;
  expiry: string;
  annualValue: number;
  renewal: string;
  note: string;
}

export const expiringContracts: ExpiringContract[] = [
  {
    name: "Winter maintenance, Zone 1",
    vendor: "Hallowfield Snow Services",
    department: "Public Works",
    expiry: "Apr 30, 2027",
    annualValue: 1620000,
    renewal: "Retender required",
    note: "Tender documents need to be out by January for a spring award. Alfie has put the timeline in front of Procurement now, while there is still room to run a full competition.",
  },
  {
    name: "Transit operations support",
    vendor: "Grand Valley Transit Partners",
    department: "Public Works",
    expiry: "Jun 30, 2027",
    annualValue: 4850000,
    renewal: "Extension option, one year",
    note: "One extension year remains at the contracted rate. The decision point is March 2027; a market review before then would tell council whether the extension is good value.",
  },
  {
    name: "City ERP support and hosting",
    vendor: "Civic Systems Group",
    department: "Corporate Services",
    expiry: "Aug 31, 2027",
    annualValue: 486000,
    renewal: "Sole source, market review due",
    note: "Third sole-source renewal. The bylaw's five-year market review falls due before this renewal, so the 2027 decision needs the review attached.",
  },
  {
    name: "Waste collection, east district",
    vendor: "CleanRoute Environmental",
    department: "Public Works",
    expiry: "Dec 31, 2027",
    annualValue: 5240000,
    renewal: "Retender required",
    note: "Largest expiring contract by value. Service level data from the current term is being assembled for the tender package.",
  },
  {
    name: "Library materials supply",
    vendor: "Northern Book Distributors",
    department: "Library Board",
    expiry: "Feb 28, 2027",
    annualValue: 412000,
    renewal: "Co-operative purchasing",
    note: "Renewal through the library co-operative, which satisfies the bylaw's competitive requirement.",
  },
];

export interface ProcurementFlagship {
  title: string;
  combinedValue: string;
  threshold: string;
  awardCount: string;
  status: string;
  points: string[];
  briefingNote: string;
}

export const procurementFlagship: ProcurementFlagship = {
  title: "Split-award pattern, 2026 road resurfacing program",
  combinedValue: "$295,500",
  threshold: "$100,000",
  awardCount: "3 awards in 5 weeks",
  status: "Briefing note prepared",
  points: [
    "Three contracts to Grand River Asphalt Inc. for segments of the same 2026 resurfacing program: $98,400 on September 8, $97,900 on September 29 and $99,200 on October 13. Each sits just under the $100,000 competitive tender threshold in the procurement bylaw, and together they total $295,500, work the bylaw intends to be one tendered contract.",
    "This is an exception pattern to review, not a finding. Splitting can be legitimate: segments may have been scoped at different times, priced by different crews, or sequenced around utility work and weather windows. Alfie does not know which explanation applies, and the flag does not claim otherwise.",
    "What Alfie can show is the evidence side by side: the three awards, dates, amounts, the shared program, and the threshold. The prepared briefing note puts that in front of the Treasurer and the Manager of Procurement, with the questions a reviewer would ask: was the program scoped as one project, when were the segments defined, and what quotes were obtained for each?",
    "The progress billing on the third contract, BILL-8104 for $99,200, is held in Payables pending that review. Holding payment is a pause, not a penalty; the work was performed, and the review decides how it is paid and how the remaining segments are procured.",
    "Whatever the review concludes, the control point is forward-looking: if resurfacing segments are going to be awarded through the season, bundling them into one tendered program contract is both bylaw-clean and usually better priced. Alfie has drafted that recommendation for the 2027 program.",
  ],
  briefingNote:
    "Briefing note prepared for Donna Leclerc, Director of Finance and Treasurer, and Steven Park, Manager of Procurement: the three awards with dates and amounts, the bylaw threshold, the program scope documents, and the questions above. Nothing in the note asserts wrongdoing by any vendor or staff member; it asks for the procurement record to be reviewed and the conclusion documented, which is what an auditor would ask for.",
};

export const alfieProcurementNotes: readonly string[] = [
  "The resurfacing pattern is the one item that needs a human answer this month: three awards, one vendor, one program, five weeks, each just under the tender threshold. The briefing note is prepared and BILL-8104 is held pending review. The flag is a question, not a conclusion.",
  "Sole-source awards are 18 of 214 year to date, $3.8M of $92.6M awarded. Most are proprietary systems and emergency repairs with the bylaw documentation attached. The one to watch is the City ERP renewal, where the five-year market review falls due before the 2027 decision.",
  "Eleven contracts worth $14.2M expire in the next twelve months. The winter maintenance retender needs documents out in January; starting now keeps a full competition possible instead of a rushed extension.",
  "Vendor concentration is healthy at the top: the largest vendor is 13.4% of award value and it is tendered capital work. The concentration question worth asking is in paving, where nine awards to one vendor include the three flagged segments.",
];
