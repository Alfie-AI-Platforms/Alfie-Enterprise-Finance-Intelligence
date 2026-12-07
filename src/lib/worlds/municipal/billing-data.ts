import type { DocSection } from "@/components/document-view";
import type { Invoice, ModuleSeat, UsageItem } from "@/lib/worlds/enterprise/billing-data";

export type { Invoice, ModuleSeat, UsageItem };

/**
 * Billing for the organization's own Alfie subscription: plan, module
 * seats, usage, payment method and invoices. This is platform billing
 * (what the City of Hallowfield pays Alfie), not property tax or utility
 * billing and not vendor payments, which live in Receivables and
 * Payables. Figures follow the published module pricing and are sample
 * records until the payment provider is connected.
 *
 * Monthly math: platform fee $2,900 plus module seats $10,860 equals
 * $13,760. Seats: Accounting & Close 7 x $299 = $2,093, Payables &
 * Receivables 13 x $239 = $3,107, Planning & FP&A 7 x $399 = $2,793,
 * Treasury 3 x $249 = $747, Procurement & Budget Execution 8 x $265 =
 * $2,120. Total $2,093 + $3,107 + $2,793 + $747 + $2,120 = $10,860.
 */

export const plan = {
  name: "Alfie Enterprise Finance",
  term: "Annual contract, billed monthly",
  planYear: "Nov 1, 2026 to Oct 31, 2027",
  renews: "Nov 1, 2027",
  platformFeeMonthly: 2900,
  platformFeeNote: "Platform fee $34,800 per year",
  nextInvoiceDate: "Dec 1, 2026",
  nextInvoiceEstimate: 13760,
};

export const moduleSeats: ModuleSeat[] = [
  { module: "Accounting & Close", pricePerSeat: 299, active: 7, licensed: 9 },
  { module: "Payables & Receivables", pricePerSeat: 239, active: 13, licensed: 15 },
  { module: "Planning & FP&A", pricePerSeat: 399, active: 7, licensed: 8 },
  { module: "Treasury", pricePerSeat: 249, active: 3, licensed: 4 },
  { module: "Procurement & Budget Execution", pricePerSeat: 265, active: 8, licensed: 10 },
  { module: "Reports", pricePerSeat: null, active: 38, licensed: 44 },
];

export const moduleMonthly = (m: ModuleSeat) =>
  m.pricePerSeat === null ? 0 : m.pricePerSeat * m.active;

export const modulesMonthlyTotal = moduleSeats.reduce((sum, m) => sum + moduleMonthly(m), 0);
export const monthlyTotal = modulesMonthlyTotal + plan.platformFeeMonthly;
export const activeSeats = moduleSeats
  .filter((m) => m.pricePerSeat !== null)
  .reduce((sum, m) => sum + m.active, 0);
export const licensedSeats = moduleSeats
  .filter((m) => m.pricePerSeat !== null)
  .reduce((sum, m) => sum + m.licensed, 0);

export const usageThisPeriod: UsageItem[] = [
  {
    label: "Alfie analyses",
    used: "4,936",
    detail: "Analyses run Nov 1 to Nov 15 across Accounting, Payables, Revenue, Procurement and Budget Execution. No per-analysis charge on this plan.",
    pct: 100,
  },
  {
    label: "Documents processed",
    used: "2,614",
    detail: "Of 5,000 documents included each month. Processing beyond the allowance is billed at $1.25 per document on the next invoice.",
    pct: 52,
  },
  {
    label: "Automation runs",
    used: "1,187",
    detail: "Scheduled and triggered automations executed this period, including bill processing, daily bank reconciliation, duplicate payment checks and procurement threshold monitoring.",
    pct: 100,
  },
];

export const paymentMethod = {
  brand: "Visa",
  last4: "5520",
  expiry: "08 / 2029",
  holder: "City of Hallowfield",
  contactName: "Karen Doyle",
  contactRole: "Deputy Treasurer",
  contactEmail: "billing@hallowfield.ca",
  address: "1 Civic Square, Hallowfield, ON",
};

export const invoices: Invoice[] = [
  {
    id: "INV-2026-0118",
    date: "Nov 1, 2026",
    period: "November 2026",
    amount: 13760,
    status: "Paid",
    note: "Platform fee $2,900 plus module seats $10,860. Paid Nov 3, 2026 on the card ending 5520.",
  },
  {
    id: "INV-2026-0104",
    date: "Oct 1, 2026",
    period: "October 2026",
    amount: 14010,
    status: "Paid",
    note: "Platform fee $2,900 plus module seats $10,860 plus $250 of document processing above the included allowance (200 documents at $1.25). Paid Oct 3, 2026.",
  },
  {
    id: "INV-2026-0091",
    date: "Sep 1, 2026",
    period: "September 2026",
    amount: 13760,
    status: "Paid",
    note: "Platform fee $2,900 plus module seats $10,860. Paid Sep 3, 2026 on the card ending 5520.",
  },
  {
    id: "INV-2026-0077",
    date: "Aug 1, 2026",
    period: "August 2026",
    amount: 13511,
    status: "Paid",
    note: "Lower than the standard month: platform fee $2,900 plus module seats $10,611, because Treasury ran 2 active seats in August and increased to 3 from September (one seat at $249). Paid Aug 4, 2026.",
  },
];

export const invoiceSummary = (inv: Invoice) =>
  `Invoice ${inv.id} for the ${inv.period} billing period. Total $${inv.amount.toLocaleString()} USD, status ${inv.status.toLowerCase()}. ${inv.note}`;

// Per-invoice seat totals so each invoice reconciles exactly:
// standard month $10,860; August $10,611 (one fewer Treasury seat).
const invoiceSeatsTotal = (inv: Invoice) =>
  inv.id === "INV-2026-0077" ? modulesMonthlyTotal - 249 : modulesMonthlyTotal;
const invoiceOverage = (inv: Invoice) => (inv.id === "INV-2026-0104" ? 250 : 0);

export const invoiceSections = (inv: Invoice): DocSection[] => [
  {
    heading: "Charges",
    body: `Platform fee $${plan.platformFeeMonthly.toLocaleString()}. Module seats $${invoiceSeatsTotal(inv).toLocaleString()} at the seat counts and rates on the Billing page (Accounting & Close $299, Payables & Receivables $239, Planning & FP&A $399, Treasury $249, Procurement & Budget Execution $265 per user per month; Reports bundled).${inv.id === "INV-2026-0077" ? " August seats reflect 2 active Treasury seats, increased to 3 from September." : ""}${invoiceOverage(inv) ? ` Document processing overage $${invoiceOverage(inv).toLocaleString()} (200 documents at $1.25).` : ""} Total $${inv.amount.toLocaleString()}.`,
  },
  {
    heading: "Bill to",
    body: `${paymentMethod.holder}, ${paymentMethod.address}. Billing contact: ${paymentMethod.contactName}, ${paymentMethod.contactRole}, ${paymentMethod.contactEmail}. All amounts in USD. Taxes, where applicable, are calculated by the payment provider and shown on the remittance copy.`,
  },
  {
    heading: "Payment",
    body:
      inv.status === "Paid"
        ? `Paid on the ${paymentMethod.brand} card ending ${paymentMethod.last4}. The charge appears as ALFIE PLATFORM on the card statement.`
        : `Scheduled to charge the ${paymentMethod.brand} card ending ${paymentMethod.last4} on ${inv.date}.`,
  },
];
