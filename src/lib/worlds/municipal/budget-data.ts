// Illustrative sample data for the Budget Execution module (Municipal
// pack). Figures follow INDUSTRY_BRIEFS.md: operating budget 2026
// $214.6M, year to date to October 31 actual $171.9M against a $176.4M
// year-to-date budget, forecast to year-end $212.8M, Fire Services
// overtime at 118% of annual budget ($1.9M forecast against $1.6M),
// winter maintenance materials at 109%, draft 2027 budget $221.9M with a
// proposed 3.4% tax levy increase. Department and fund rows are derived
// so every column sums to those totals. Amounts in the rows are $M.

export const moduleAvailable = true;

export interface BudgetSummary {
  operatingBudget: string;
  ytdActual: string;
  ytdBudget: string;
  forecastYearEnd: string;
  capitalBudget: string;
  draftNextYear: string;
  note: string;
}

export const budgetSummary: BudgetSummary = {
  operatingBudget: "$214.6M",
  ytdActual: "$171.9M",
  ytdBudget: "$176.4M",
  forecastYearEnd: "$212.8M",
  capitalBudget: "$58.3M",
  draftNextYear: "$221.9M, levy +3.4%",
  note: "Execution is stated at October 31, 2026, in budget season: the 2026 operating budget is ten months spent, the draft 2027 budget is before council in December, and the calendar year-end close is ahead. Year-to-date spending of $171.9M sits $4.5M under the year-to-date budget, and the forecast to year-end of $212.8M lands $1.8M under the $214.6M operating budget. Two lines run the other way and are named below, because a favourable total can hide an unfavourable line.",
};

export interface BudgetRow {
  name: string;
  fund: string;
  annualBudget: number;
  ytdBudget: number;
  ytdActual: number;
  forecast: number;
  status: string;
  flag?: string;
  note: string;
}

// Column sums: annual budget $214.6M, year-to-date budget $176.4M,
// year-to-date actual $171.9M, forecast $212.8M.
export const departmentRows: BudgetRow[] = [
  {
    name: "Public Works",
    fund: "General Fund",
    annualBudget: 58.4,
    ytdBudget: 48.9,
    ytdActual: 47.6,
    forecast: 57.9,
    status: "On plan",
    flag: "Winter materials 109%",
    note: "The department total is on plan, but winter maintenance materials are already at 109% of the annual budget after an early cold snap, with the hardest months still ahead. The forecast assumes an average December; a severe winter is the downside scenario in Planning.",
  },
  {
    name: "Fire Services",
    fund: "General Fund",
    annualBudget: 34.2,
    ytdBudget: 28.7,
    ytdActual: 29.4,
    forecast: 35.1,
    status: "Over plan",
    flag: "Overtime 118% of budget",
    note: "The only department forecast over its annual budget, by $0.9M. Overtime is the driver: two vacancies covered by overtime all year take the line to $1.9M forecast against a $1.6M budget, 118%. The vacancies are the fix, and both recruitments are in the draft 2027 budget.",
  },
  {
    name: "Parks, Recreation and Culture",
    fund: "General Fund",
    annualBudget: 28.6,
    ytdBudget: 24.1,
    ytdActual: 23.2,
    forecast: 28.1,
    status: "On plan",
    note: "Under plan year to date on facility energy and seasonal staffing. Arena refrigeration work is capital, tracked in the capital budget, not here.",
  },
  {
    name: "Planning and Development",
    fund: "General Fund",
    annualBudget: 14.8,
    ytdBudget: 11.9,
    ytdActual: 11.1,
    forecast: 14.2,
    status: "On plan",
    note: "Permit volumes are softer than budgeted, which lowers both fee revenue and inspection contract costs. The forecast carries the softer volume through year-end.",
  },
  {
    name: "Corporate Services",
    fund: "General Fund",
    annualBudget: 31.4,
    ytdBudget: 25.8,
    ytdActual: 24.9,
    forecast: 30.6,
    status: "On plan",
    note: "Finance, HR and IT. Under plan on vacant positions held open during the billing system migration; the legacy tax billing cutover to the City ERP is scheduled for March 2027.",
  },
  {
    name: "Library Board",
    fund: "General Fund",
    annualBudget: 9.6,
    ytdBudget: 8.0,
    ytdActual: 7.8,
    forecast: 9.5,
    status: "On plan",
    note: "Board-approved budget tracking to plan. Materials spending is seasonal and weighted to the fall.",
  },
  {
    name: "Water and Wastewater",
    fund: "Water and Wastewater",
    annualBudget: 37.6,
    ytdBudget: 29.0,
    ytdActual: 27.9,
    forecast: 37.4,
    status: "On plan",
    note: "Rate-supported, so this fund balances on user fees rather than the tax levy. Chemical and energy costs are the watch items; both are inside the forecast.",
  },
];

// Operating funds only; the $58.3M capital budget is reported separately.
// Column sums match the department rows and the summary anchors.
export const fundRows: BudgetRow[] = [
  {
    name: "General Fund",
    fund: "Tax supported",
    annualBudget: 177.0,
    ytdBudget: 147.4,
    ytdActual: 144.0,
    forecast: 175.4,
    status: "On plan",
    note: "Tax-supported operations. Forecast $1.6M under budget, which is the amount that would flow to reserves at year-end if it holds. Fire overtime is the offset inside the total.",
  },
  {
    name: "Water and Wastewater",
    fund: "Rate supported",
    annualBudget: 37.6,
    ytdBudget: 29.0,
    ytdActual: 27.9,
    forecast: 37.4,
    status: "On plan",
    note: "Balanced on rates and fees. Any year-end surplus stays in the water and wastewater reserve funds, not the general tax levy.",
  },
];

export interface OffPlanLine {
  line: string;
  department: string;
  annualBudget: string;
  forecast: string;
  pctOfBudget: string;
  driver: string;
  response: string;
}

export const offPlanLines: OffPlanLine[] = [
  {
    line: "Fire Services overtime",
    department: "Fire Services",
    annualBudget: "$1.6M",
    forecast: "$1.9M",
    pctOfBudget: "118%",
    driver:
      "Two firefighter vacancies covered by overtime for most of the year. Minimum staffing levels mean the shifts are filled regardless; the choice is overtime now or recruits hired, and recruitment takes months.",
    response:
      "Both positions are funded in the draft 2027 budget and the recruit class starts in February. Alfie tracks the line monthly against the forecast so council hears about it in the quarterly report, not at year-end.",
  },
  {
    line: "Winter maintenance materials",
    department: "Public Works",
    annualBudget: "$4.6M",
    forecast: "$5.0M",
    pctOfBudget: "109%",
    driver:
      "An early cold snap in October pulled salt and sand usage forward. The line is at 109% of the annual budget with November and December, usually the heaviest months, still to come.",
    response:
      "The forecast assumes an average December. A severe winter is the stated downside scenario, and the winter reserve exists for exactly this; the quarterly report names the draw if it happens.",
  },
];

export interface RevenueLine {
  source: string;
  amount: number;
  note: string;
}

// Sums to the $214.6M operating budget.
export const revenueMix: RevenueLine[] = [
  {
    source: "Property tax levy",
    amount: 142.8,
    note: "Two thirds of operating revenue. The draft 2027 budget proposes a 3.4% levy increase, before council in December.",
  },
  {
    source: "User fees and charges",
    amount: 38.4,
    note: "Water and wastewater rates are the largest piece, then recreation, permits and transit fares.",
  },
  {
    source: "Provincial transfers",
    amount: 21.6,
    note: "Includes the Ontario Municipal Partnership Fund. A reduction in provincial transfers is one of the downside scenarios in Planning.",
  },
  {
    source: "Investment income and other",
    amount: 11.8,
    note: "Interest on reserves and investments, fines, and miscellaneous revenue.",
  },
];

export interface DraftBudget {
  operating: string;
  levyIncrease: string;
  status: string;
  points: string[];
}

export const draftBudget: DraftBudget = {
  operating: "$221.9M",
  levyIncrease: "3.4%",
  status: "Before council, December 2026",
  points: [
    "The draft 2027 operating budget is $221.9M, up from $214.6M, with a proposed tax levy increase of 3.4%. Council deliberates in December; the scenarios in Planning show what 2.9% and 3.9% would mean in service terms.",
    "The draft funds the two Fire Services vacancies behind this year's overtime overrun, which is the clearest example in the package of a 2026 exception becoming a 2027 decision.",
    "Assessment growth is the swing factor on the revenue side: lower growth is the first downside scenario, ahead of a provincial transfer reduction and a severe winter.",
    "Reserves of $46.2M and debenture debt of $88.5M frame the conversation: debt servicing sits within the provincial annual repayment limit, and the draft budget does not draw on reserves to fund operations.",
  ],
};

export const alfieBudgetNotes: readonly string[] = [
  "The year is landing $1.8M under the operating budget on forecast, but the total is not the story. Fire overtime at 118% and winter materials at 109% are the lines council will ask about, and both have named drivers and responses ready for the quarterly report.",
  "Fire Services is the only department forecast over its annual budget. The cause is two vacancies, not runaway spending, and the draft 2027 budget funds both positions. Alfie keeps the line visible monthly until the recruit class starts.",
  "Winter materials are the genuine uncertainty: 109% spent before the heaviest months. The forecast assumes an average December and the winter reserve is the backstop, so the honest message is a range, not a point estimate.",
  "Budget season is where execution data earns its keep. The draft 2027 levy proposal of 3.4% is easier to defend when every department's 2026 forecast, and the exceptions inside it, are on the same page council is reading.",
];
