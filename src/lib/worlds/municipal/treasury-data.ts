// Illustrative sample data for the Treasury module. Figures follow
// INDUSTRY_BRIEFS.md: cash and investments of $61.4M across 5 accounts, a
// 13 week forecast with its lowest point of $48.6M in week 9 ahead of the
// February tax instalment, debenture debt of $88.5M, reserves and reserve
// funds of $46.2M, and debt servicing within the provincial annual
// repayment limit.

import type { BankAccount, ForecastWeek, TreasuryScenario, TreasuryCopy } from "@/lib/worlds/enterprise/treasury-data";

export type { BankAccount, ForecastWeek, TreasuryScenario, TreasuryCopy } from "@/lib/worlds/enterprise/treasury-data";

export const reportingFxRate = 1.37; // shown for consistency; the City holds CAD only

export const bankAccounts: BankAccount[] = [
  { id: "BA-01", account: "General Operating", bank: "City banking partner", entity: "General Fund", currency: "CAD", balanceNative: "$18,600,000", balanceCad: 18.6, type: "Operating", feed: "Connected" },
  { id: "BA-02", account: "Tax and Utility Collections", bank: "City banking partner", entity: "General Fund", currency: "CAD", balanceNative: "$9,800,000", balanceCad: 9.8, type: "Collections", feed: "Connected" },
  { id: "BA-03", account: "Reserves Investment Portfolio", bank: "Investment custodian", entity: "General Fund", currency: "CAD", balanceNative: "$24,500,000", balanceCad: 24.5, type: "Investment", feed: "Connected" },
  { id: "BA-04", account: "Water and Wastewater Operating", bank: "City banking partner", entity: "Water and Wastewater", currency: "CAD", balanceNative: "$5,700,000", balanceCad: 5.7, type: "Operating", feed: "Connected" },
  { id: "BA-05", account: "Capital Projects Account", bank: "City banking partner", entity: "Capital Projects", currency: "CAD", balanceNative: "$2,800,000", balanceCad: 2.8, type: "Capital", feed: "Connected" },
];

export const totalCashCad = 61.4; // $M, sum of the accounts above

export const forecastWeeks: ForecastWeek[] = [
  { week: "Nov 16", inflows: 3.8, outflows: 5.6, balance: 59.6 },
  { week: "Nov 23", inflows: 3.6, outflows: 5.4, balance: 57.8 },
  { week: "Nov 30", inflows: 3.9, outflows: 5.7, balance: 56.0 },
  { week: "Dec 7", inflows: 3.7, outflows: 5.5, balance: 54.2 },
  { week: "Dec 14", inflows: 4.1, outflows: 5.0, balance: 53.3 },
  { week: "Dec 21", inflows: 3.0, outflows: 4.8, balance: 51.5 },
  { week: "Dec 28", inflows: 2.8, outflows: 4.4, balance: 49.9 },
  { week: "Jan 4", inflows: 3.4, outflows: 4.5, balance: 48.8 },
  { week: "Jan 11", inflows: 3.2, outflows: 3.4, balance: 48.6 },
  { week: "Jan 18", inflows: 4.6, outflows: 3.8, balance: 49.4 },
  { week: "Jan 25", inflows: 6.8, outflows: 4.0, balance: 52.2 },
  { week: "Feb 1", inflows: 11.8, outflows: 4.2, balance: 59.8 },
  { week: "Feb 8", inflows: 8.4, outflows: 4.4, balance: 63.8 },
];

export const forecastNote =
  "The week 9 low of $48.6M is the seasonal trough before the February tax instalment: the final 2026 instalments are in, winter operations and year-end payments continue, and the next major inflow is the February interim tax billing. Cash recovers through late January as instalment payments arrive early, and the February instalment restores the balance. Reserves of $46.2M sit behind the operating position and are not drawn in the forecast.";

export const treasuryScenarios: TreasuryScenario[] = [
  {
    name: "Base case",
    assumption: "Tax and utility collections on the normal instalment cycle, winter operations as budgeted, capital spending on the approved program and scheduled debenture payments as due.",
    lowPoint: "$48.6M in week 9",
    endCash: "$63.8M",
    impact: "Cash stays well above operating needs in every week. The seasonal low is covered by the collections account and the investment portfolio without touching reserves.",
  },
  {
    name: "Downside, severe winter and transfers",
    assumption: "The Planning downside scenario: a severe winter raises winter maintenance costs, provincial transfers come in below budget and assessment growth is lower than forecast.",
    lowPoint: "$46.9M in week 9",
    endCash: "$61.7M",
    impact: "The low point deepens but stays comfortably positive. Treasury would defer two capital tenders to the spring and report the variance in the quarterly council financial report.",
  },
  {
    name: "Delayed tax collections",
    assumption: "February interim instalment payments arrive two weeks late and the large arrears accounts make no payment through the quarter.",
    lowPoint: "$47.8M in week 10",
    endCash: "$62.4M",
    impact: "The trough extends by a week rather than deepening materially. Arrears work in Receivables, including the January arrears certificate date, protects the longer-term position.",
  },
];

export const termLoan = {
  balance: "$88.5M",
  facility: "Debenture debt",
  covenant: "Annual repayment limit",
  leverage: "Within limit",
  covenantMax: "25% of own-source revenue",
  headroom: "Debt servicing inside the provincial limit",
  testDate: "Calculated annually with the Financial Information Return",
  status: "Compliant",
  note: "Debenture debt of $88.5M funds capital works and is repaid from the tax levy and utility rates over the life of the assets. Annual debt servicing sits within the provincial annual repayment limit, which caps debt charges at 25% of own-source revenue. Reserves and reserve funds stand at $46.2M, held in the investment portfolio and the operating accounts. The debenture schedule and reserve continuity are in the quarterly council financial report.",
};

export const treasuryCopy: TreasuryCopy = {
  metaDescription:
    "Cash and investments across every City of Hallowfield account, a 13 week forecast, debenture debt, reserves and the annual repayment limit.",
  headerDescription:
    "Cash position and liquidity for the City of Hallowfield: every account by fund, a rolling 13 week forecast through the February tax instalment, debenture debt and reserves, and debt servicing against the provincial annual repayment limit.",
  forecastLow: "$48.6M in week 9",
  covenantKpi: "Within repayment limit",
  covenantLine: "Debt servicing sits within the provincial annual repayment limit.",
  explainPrompt: "Explain the 13 week cash forecast and why week 9 is the lowest point.",
};

export const usdExposure = {
  usdCash: "None",
  usdCashCad: "All accounts in CAD",
  detail:
    "The City holds no USD accounts and bills taxes, utilities and fees in Canadian dollars. The reporting rate shown on this page is a platform display value; no municipal balance is translated.",
  sensitivity:
    "Currency moves reach the City indirectly, through fuel, materials and equipment pricing in vendor contracts, which is tracked in Planning rather than as a treasury exposure.",
  intercompany:
    "Interfund balances between the General Fund, Water and Wastewater and Capital Projects settle monthly through the operating accounts, most recently on October 31. Reserve transfers follow council-approved policy and are recorded in the reserve continuity schedule.",
};
