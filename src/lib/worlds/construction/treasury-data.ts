// Illustrative sample data for the Treasury module. Figures follow
// INDUSTRY_BRIEFS.md: cash of $14.2M CAD equivalent across 6 bank accounts, a
// 13 week forecast with its lowest point of $9.8M in week 7, a $20.0M
// revolving facility drawn $4.5M, a $6.0M term loan, a surety bonding
// facility of $150.0M aggregate with $92.0M committed and a debt service
// coverage covenant of 1.28x against a 1.15x minimum.

import type { BankAccount, ForecastWeek, TreasuryScenario, TreasuryCopy } from "@/lib/worlds/enterprise/treasury-data";

export type { BankAccount, ForecastWeek, TreasuryScenario, TreasuryCopy } from "@/lib/worlds/enterprise/treasury-data";

export const reportingFxRate = 1.37; // USD/CAD used for consolidated reporting

export const bankAccounts: BankAccount[] = [
  { id: "BA-01", account: "RBC Operating", bank: "RBC Royal Bank", entity: "Builders", currency: "CAD", balanceNative: "$5,402,610", balanceCad: 5.4, type: "Operating", feed: "Connected" },
  { id: "BA-02", account: "RBC USD Account", bank: "RBC Royal Bank", entity: "Corporate", currency: "USD", balanceNative: "US$1,900,000", balanceCad: 2.6, type: "Operating, USD", feed: "Connected" },
  { id: "BA-03", account: "Bank of America US Operating", bank: "Bank of America", entity: "Constructors", currency: "USD", balanceNative: "US$1,460,000", balanceCad: 2.0, type: "Operating, USD", feed: "Connected" },
  { id: "BA-04", account: "RBC Payroll", bank: "RBC Royal Bank", entity: "Corporate", currency: "CAD", balanceNative: "$1,604,880", balanceCad: 1.6, type: "Payroll", feed: "Connected" },
  { id: "BA-05", account: "RBC Atlantic Operating", bank: "RBC Royal Bank", entity: "Atlantic", currency: "CAD", balanceNative: "$1,398,240", balanceCad: 1.4, type: "Operating", feed: "Connected" },
  { id: "BA-06", account: "Money Market", bank: "RBC Royal Bank", entity: "Corporate", currency: "CAD", balanceNative: "$1,200,000", balanceCad: 1.2, type: "Investment", feed: "Connected" },
];

export const totalCashCad = 14.2; // $M, CAD equivalent, sum of the accounts above

export const forecastWeeks: ForecastWeek[] = [
  { week: "Nov 16", inflows: 2.4, outflows: 3.1, balance: 13.5 },
  { week: "Nov 23", inflows: 2.2, outflows: 2.9, balance: 12.8 },
  { week: "Nov 30", inflows: 2.6, outflows: 3.3, balance: 12.1 },
  { week: "Dec 7", inflows: 2.3, outflows: 3.0, balance: 11.4 },
  { week: "Dec 14", inflows: 2.8, outflows: 2.4, balance: 11.8 },
  { week: "Dec 21", inflows: 2.1, outflows: 3.2, balance: 10.7 },
  { week: "Dec 28", inflows: 2.0, outflows: 2.9, balance: 9.8 },
  { week: "Jan 4", inflows: 3.1, outflows: 2.2, balance: 10.7 },
  { week: "Jan 11", inflows: 3.4, outflows: 2.0, balance: 12.1 },
  { week: "Jan 18", inflows: 3.0, outflows: 2.1, balance: 13.0 },
  { week: "Jan 25", inflows: 3.2, outflows: 2.0, balance: 14.2 },
  { week: "Feb 1", inflows: 3.0, outflows: 2.2, balance: 15.0 },
  { week: "Feb 8", inflows: 2.9, outflows: 2.1, balance: 15.8 },
];

export const forecastNote =
  "The week 7 low of $9.8M falls in the holiday week: certified draws slow over the break while subcontractor payments and payroll continue, and the Harbourview balance of $912,000 stays unpaid with its draws paused. Collections recover from week 8 as the December certified draws fall due, and the revolving facility covers the low with room to spare.";

export const treasuryScenarios: TreasuryScenario[] = [
  {
    name: "Base case",
    assumption: "Owner draws collected at DSO 52 days, subcontractor payables at DPO 45 days, retainage releases and scheduled debt payments as budgeted.",
    lowPoint: "$9.8M in week 7",
    endCash: "$15.8M",
    impact: "Cash stays positive in every week. The revolver, drawn $4.5M of $20.0M, is not drawn further in the base case.",
  },
  {
    name: "Downside, labour and schedule",
    assumption: "The Planning downside scenario: labour escalation of 6%, the hospital phase 2 start slips one quarter and USD/CAD at 1.43 through the quarter.",
    lowPoint: "$8.9M in week 7",
    endCash: "$14.6M",
    impact: "Cash stays positive in every week. Treasury would stage the January equipment purchases and draw the revolver only if the hospital slip extends past one quarter.",
  },
  {
    name: "Delayed collections",
    assumption: "The Harbourview balance of $912,000 remains unpaid through the quarter and Northgate draw #9 slips by 30 days.",
    lowPoint: "$9.1M in week 7",
    endCash: "$15.0M",
    impact: "The low point arrives with less headroom. The lien preservation work in Receivables protects the Harbourview balance, and the revolver covers the timing gap.",
  },
];

export const termLoan = {
  balance: "$6.0M",
  facility: "Senior term loan",
  covenant: "Debt service coverage",
  leverage: "1.28x",
  covenantMax: "1.15x",
  headroom: "0.13x of headroom",
  testDate: "Tested quarterly, next test Dec 31, 2026",
  status: "Compliant",
  note: "The revolving facility of $20.0M is drawn $4.5M. The surety bonding facility is $150.0M aggregate with $92.0M committed; bonding supports bid capacity and sits outside the debt covenant. The Q3 covenant calculation is complete and the certificate is in the lender compliance package in Reports. The November calculation is a close task owned by Brian Sweeney.",
};

export const treasuryCopy: TreasuryCopy = {
  metaDescription:
    "Cash across every Ridgeline bank account, a 13 week forecast, debt service coverage headroom, the surety facility and USD exposure.",
  headerDescription:
    "Cash position and liquidity for Ridgeline Construction Group: every bank account, a rolling 13 week forecast, debt, revolver and surety headroom, and the USD exposure that sits behind the consolidated numbers.",
  forecastLow: "$9.8M in week 7",
  covenantKpi: "1.28x vs 1.15x min",
  covenantLine: "Debt service coverage at 1.28x against the 1.15x minimum.",
  explainPrompt: "Explain the 13 week cash forecast and why week 7 is the lowest point.",
};

export const usdExposure = {
  usdCash: "US$3.36M",
  usdCashCad: "$4.6M CAD equivalent at 1.37",
  detail:
    "Ridgeline Constructors LLC in Denver bills and collects in USD, and the group holds a USD account at RBC for US suppliers and equipment. USD cash is US$3.36M across the RBC USD account and Bank of America US Operating.",
  sensitivity:
    "At the Planning downside rate of USD/CAD 1.43, translated USD cash rises by about $0.20M. The same move raises the CAD cost of USD denominated equipment and materials for the Denver jobs, which is why the downside scenario in Planning nets the two effects.",
  intercompany:
    "No intercompany USD balances are open at month end. The Denver entity settles intercompany charges monthly through Bank of America, most recently on October 31.",
};
