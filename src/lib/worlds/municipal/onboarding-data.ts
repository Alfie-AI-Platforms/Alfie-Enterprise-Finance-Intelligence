import type { OnboardingGroup, OnboardingItem } from "@/lib/worlds/enterprise/onboarding-data";

export type { OnboardingGroup, OnboardingItem };

/**
 * Onboarding checklist for this workspace: what the City of Hallowfield
 * and the Alfie implementation team set up between kickoff and go-live,
 * with the neighbouring Township of Alder Creek (sample) joining under
 * a shared finance services agreement as the current focus.
 * Hallowfield, Alder Creek and everyone in them are fictional; this is
 * sample progress, frontend only. Checking an item here updates the
 * page state in the browser, nothing is provisioned behind it.
 */

export const onboardingGroups: OnboardingGroup[] = [
  {
    title: "Organization and funds",
    items: [
      {
        id: "ob-1",
        label: "Organization profile confirmed",
        detail:
          "City of Hallowfield, Ontario, population about 118,000. Reporting currency CAD, PSAB standards, calendar fiscal year, Canadian data residency, English and French resident communications.",
        done: true,
      },
      {
        id: "ob-2",
        label: "Funds and departments set up",
        detail:
          "General Fund (tax supported), Water and Wastewater (rate supported) and Capital Projects, with Public Works, Fire Services, Parks, Recreation and Culture, Planning and Development, Corporate Services and the Library Board rolling up within funds.",
        done: true,
      },
      {
        id: "ob-3",
        label: "Plan and billing confirmed",
        detail:
          "Alfie Enterprise Finance annual plan and module seats are in place, including Procurement and Budget Execution. Billing contact is Karen Doyle, Deputy Treasurer.",
        done: true,
        link: { to: "/billing", label: "Open Billing" },
      },
    ],
  },
  {
    title: "Connect City ERP and bank feeds",
    items: [
      {
        id: "ob-4",
        label: "City ERP connected as the primary system",
        detail:
          "General ledger, payables, procurement and budget data sync hourly. Chart of accounts, journals and subledgers are readable by the modules that need them.",
        done: true,
        link: { to: "/data-sources", label: "Open Data Sources" },
      },
      {
        id: "ob-5",
        label: "Bank feeds connected",
        detail:
          "Feeds for the City's 5 accounts are live, and balances reconcile to the $61.4M cash and investments position in the Treasury view.",
        done: true,
        link: { to: "/data-sources", label: "Open Data Sources" },
      },
      {
        id: "ob-6",
        label: "Legacy tax and utility billing sync healthy",
        detail:
          "Connected, but flagged Needs attention: the nightly sync lags a day, so November receipts and arrears movements appear late. Tax arrears over 90 days are $2.4M and utility arrears $612K until the Mar 15, 2027 cutover to the City ERP.",
        done: false,
        link: { to: "/data-sources", label: "Open Data Sources" },
      },
      {
        id: "ob-7",
        label: "Payroll system connected",
        detail:
          "Payroll summaries sync for Accounting and Budget Execution, including Fire Services overtime. Employee level detail stays in the payroll system.",
        done: true,
        link: { to: "/data-sources", label: "Open Data Sources" },
      },
    ],
  },
  {
    title: "Historical migration",
    items: [
      {
        id: "ob-8",
        label: "Historical tax and utility payment archive migrated",
        detail:
          "684,210 payment records and 41,906 tax certificates from 2019 to 2023, validated and searchable.",
        done: true,
        link: { to: "/migration", label: "Open Migration" },
      },
      {
        id: "ob-9",
        label: "Legacy billing trial load validated",
        detail:
          "Arrears totals agree to the legacy system; 38 accounts carry an aging bucket exception and 381 accounts carry address or roll number exceptions. Under review with Lisa Fournier, Manager, Revenue, before the Mar 15, 2027 cutover.",
        done: false,
        link: { to: "/migration", label: "Open Migration" },
      },
      {
        id: "ob-10",
        label: "Township shared-services history assessed",
        detail:
          "Assessment for the Township of Alder Creek (sample neighbouring township) started Nov 2, 2026. Segregated workspace, separate funds, township users read-only on their own records.",
        done: false,
        link: { to: "/migration", label: "Open Migration" },
      },
    ],
  },
  {
    title: "Shared services, approvals and users",
    items: [
      {
        id: "ob-11",
        label: "Shared-service scope confirmed",
        detail:
          "Hallowfield provides month-end close, payables processing, revenue billing support and procurement support to Alder Creek (sample) from Apr 12, 2027. The township keeps its own levy, bank accounts, budget and council approvals; Tom Bergeron, Budget Manager, supports its budget cycle without deciding it.",
        done: true,
      },
      {
        id: "ob-12",
        label: "Segregation and approval policies configured",
        detail:
          "Township records sit in a segregated workspace: township users are read-only on their own data, Hallowfield preparers cannot approve township payments, and every access is logged. Hallowfield approvals follow the procurement bylaw, owned by Steven Park, Manager, Procurement: department head to $25,000, Director to $100,000 with competitive quotes, tender above $100,000, council award above $500,000. Post-close adjustments above $10,000 need Deputy Treasurer review and Treasurer approval.",
        done: true,
        link: { to: "/permissions", label: "Open Permissions" },
      },
      {
        id: "ob-13",
        label: "First access review scheduled",
        detail:
          "Access review covering both the City team and township read-only users, to be scheduled before go-live and owned by Donna Leclerc, Treasurer, as Organization Administrator.",
        done: false,
        link: { to: "/users", label: "Open Users & Access" },
      },
    ],
  },
  {
    title: "Alfie configuration and go-live",
    items: [
      {
        id: "ob-14",
        label: "Alfie instructions published",
        detail:
          "Organization instructions are in draft at v6: PSAB terminology, fund accounting, escalation and authority rules, and the standing rule that Alfie surfaces exception patterns with evidence and never claims wrongdoing. Version 7 publishes with go-live.",
        done: false,
        link: { to: "/settings", label: "Open Settings" },
      },
      {
        id: "ob-15",
        label: "Agents enabled",
        detail:
          "Reconciliation, Close, AP Processing and Procurement Monitor agents are configured and in testing, with Aisha Rahman, Manager, Accounting, reviewing close and reconciliation output. Activation follows the first access review.",
        done: false,
        link: { to: "/agents", label: "Open Agents" },
      },
      {
        id: "ob-16",
        label: "Shared-services go-live sign-off",
        detail:
          "Sign-off by Donna Leclerc and the township treasurer once the legacy billing cutover, agent activation and training are complete. Alder Creek (sample) goes live Apr 12, 2027.",
        done: false,
      },
    ],
  },
];

export const onboardingTimeline: {
  date: string;
  label: string;
  state: "Complete" | "In progress" | "Scheduled";
}[] = [
  { date: "Oct 5, 2026", label: "Kickoff with the Alfie implementation team", state: "Complete" },
  {
    date: "Oct 19, 2026",
    label: "City ERP and bank feeds connected and syncing",
    state: "Complete",
  },
  {
    date: "Nov 17, 2026",
    label: "Pilot group live in Accounting and Budget Execution",
    state: "In progress",
  },
  {
    date: "Mar 15, 2027",
    label: "Legacy tax and utility billing cutover to the City ERP",
    state: "Scheduled",
  },
  {
    date: "Apr 12, 2027",
    label: "Township of Alder Creek (sample) shared-services go-live",
    state: "Scheduled",
  },
  {
    date: "May 2027",
    label: "First shared month-end close and hypercare review",
    state: "Scheduled",
  },
];

export const implementationTeam: { name: string; role: string; note: string }[] = [
  {
    name: "Alfie implementation team",
    role: "Onboarding and migration",
    note: "Runs the migration process with the City finance team and reviews exceptions weekly.",
  },
  {
    name: "Donna Leclerc",
    role: "City of Hallowfield sponsor",
    note: "Director of Finance and Treasurer, Organization Administrator. Owns sign-off for access, billing, cutover and go-live.",
  },
  {
    name: "Karen Doyle",
    role: "Shared-services lead",
    note: "Deputy Treasurer and billing contact. Owns the Alder Creek (sample) assessment, segregation design and trial load validation.",
  },
  {
    name: "Lisa Fournier",
    role: "Revenue and billing migration",
    note: "Manager, Revenue. Owns the legacy tax and utility billing inventory, arrears validation and the Mar 15, 2027 cutover readiness.",
  },
];

export const onboardingSummary =
  "Pilot group is live in Accounting and Budget Execution. Remaining: legacy billing sync health, trial load exceptions, first access review, agent activation, training and sign-off. Legacy billing cutover Mar 15, 2027; Township of Alder Creek (sample) shared-services go-live Apr 12, 2027.";
