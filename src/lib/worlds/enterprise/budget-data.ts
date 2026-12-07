// Budget Execution is a Municipal pack module. In this workspace the
// module is not included, so the file exports the same names as the
// municipal file with empty collections; the route renders a
// pack-not-included panel from moduleAvailable.

import type {
  BudgetRow,
  BudgetSummary,
  DraftBudget,
  OffPlanLine,
  RevenueLine,
} from "@/lib/worlds/municipal/budget-data";

export const moduleAvailable = false;

export const budgetSummary: BudgetSummary = {
  operatingBudget: "",
  ytdActual: "",
  ytdBudget: "",
  forecastYearEnd: "",
  capitalBudget: "",
  draftNextYear: "",
  note: "",
};

export const departmentRows: BudgetRow[] = [];

export const fundRows: BudgetRow[] = [];

export const offPlanLines: OffPlanLine[] = [];

export const revenueMix: RevenueLine[] = [];

export const draftBudget: DraftBudget = {
  operating: "",
  levyIncrease: "",
  status: "",
  points: [],
};

export const alfieBudgetNotes: readonly string[] = [];
