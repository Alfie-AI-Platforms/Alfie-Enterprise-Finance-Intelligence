import type { OnboardingGroup, OnboardingItem } from "@/lib/worlds/enterprise/onboarding-data";

export type { OnboardingGroup, OnboardingItem };

/**
 * Onboarding checklist for this workspace: what Ridgeline and the
 * Alfie implementation team set up between kickoff and go-live, with
 * Ridgeline Atlantic joining the group workspace as the current focus.
 * Sample progress, frontend only: checking an item here updates the
 * page state in the browser, nothing is provisioned behind it.
 */

export const onboardingGroups: OnboardingGroup[] = [
  {
    title: "Organization and entities",
    items: [
      { id: "ob-1", label: "Organization profile confirmed", detail: "Ridgeline Construction Group Inc., Mississauga. Legal name and consolidated reporting currency (CAD) verified.", done: true },
      { id: "ob-2", label: "Entities and intercompany structure set up", detail: "Builders (Ontario, CAD), Atlantic (Halifax, CAD) and Constructors (Denver, USD), with intercompany accounts mapped between each pair.", done: true },
      { id: "ob-3", label: "Plan and billing confirmed", detail: "Alfie Enterprise Finance annual plan, module seats and payment method are in place.", done: true, link: { to: "/billing", label: "Open Billing" } },
    ],
  },
  {
    title: "Connect Sage 300 CRE and bank feeds",
    items: [
      { id: "ob-4", label: "Sage 300 CRE connected as the primary ERP", detail: "Ontario and Denver sync hourly. Chart of accounts, journals, subledgers, job cost and WIP schedules are readable by the modules that need them.", done: true, link: { to: "/data-sources", label: "Open Data Sources" } },
      { id: "ob-5", label: "Bank feeds connected", detail: "RBC (4 accounts) and Bank of America (2 accounts) feeds are live, and balances reconcile to the Treasury view.", done: true, link: { to: "/data-sources", label: "Open Data Sources" } },
      { id: "ob-6", label: "Procore project records connected", detail: "Connected, but the daily log sync is stale by 3 days. November percent complete on jobs that rely on field reporting is estimated until it recovers.", done: false, link: { to: "/data-sources", label: "Open Data Sources" } },
      { id: "ob-7", label: "Atlantic data available for the close", detail: "Atlantic still runs on QuickBooks ahead of the January migration. Its connection expired Nov 10, so Atlantic reporting uses the Oct 31 position until it is refreshed.", done: false, link: { to: "/data-sources", label: "Open Data Sources" } },
    ],
  },
  {
    title: "Historical migration",
    items: [
      { id: "ob-8", label: "Historical AP archive migrated", detail: "42,318 subcontractor and vendor bills and payment records from 2019 to 2023, validated and searchable.", done: true, link: { to: "/migration", label: "Open Migration" } },
      { id: "ob-9", label: "Atlantic trial load validated", detail: "Trial balance differs by $3,940 across 5 accounts. Under review before the Jan 19, 2027 cutover from QuickBooks.", done: false, link: { to: "/migration", label: "Open Migration" } },
      { id: "ob-10", label: "Denver job cost history assessed", detail: "Assessment started Nov 10, 2026. Access during the assessment is limited to the Controller and the migration team.", done: false, link: { to: "/migration", label: "Open Migration" } },
    ],
  },
  {
    title: "Approval policies and users",
    items: [
      { id: "ob-11", label: "Team invited", detail: "44 users across 8 departments, each with a role from the permission matrix.", done: true, link: { to: "/users", label: "Open Users & Access" } },
      { id: "ob-12", label: "Approval policies configured", detail: "Bills above $50,000 route to VP Finance. Post-close adjustments above $10,000 need CFO approval. Preparers never approve their own work.", done: true, link: { to: "/permissions", label: "Open Permissions" } },
      { id: "ob-13", label: "First access review scheduled", detail: "Quarterly access review to be scheduled before go-live, owned by the Organization Administrator.", done: false, link: { to: "/users", label: "Open Users & Access" } },
    ],
  },
  {
    title: "Alfie configuration and go-live",
    items: [
      { id: "ob-14", label: "Alfie instructions published", detail: "Organization instructions are in draft at v6: terminology, escalation and authority rules for every module, including WIP and change order terminology. Version 7 publishes with go-live.", done: false, link: { to: "/settings", label: "Open Settings" } },
      { id: "ob-15", label: "Agents enabled", detail: "Reconciliation, Close, AP Processing and WIP Review agents are configured and in testing. Activation follows the first access review.", done: false, link: { to: "/agents", label: "Open Agents" } },
      { id: "ob-16", label: "Atlantic go-live sign-off", detail: "Sign-off by the Organization Administrator once the Atlantic cutover, agent activation and training are complete. Group go-live follows in February 2027.", done: false },
    ],
  },
];

export const onboardingTimeline: { date: string; label: string; state: "Complete" | "In progress" | "Scheduled" }[] = [
  { date: "Oct 5, 2026", label: "Kickoff with the Alfie implementation team", state: "Complete" },
  { date: "Oct 19, 2026", label: "Sage 300 CRE and bank feeds connected and syncing", state: "Complete" },
  { date: "Nov 17, 2026", label: "Pilot group live in Accounting", state: "In progress" },
  { date: "Jan 19, 2027", label: "Atlantic cutover from QuickBooks to Sage 300 CRE", state: "Scheduled" },
  { date: "Feb 24, 2027", label: "Atlantic go-live and group sign-off", state: "Scheduled" },
  { date: "May 2027", label: "Denver job cost history migration", state: "Scheduled" },
];

export const implementationTeam: { name: string; role: string; note: string }[] = [
  { name: "Alfie implementation team", role: "Onboarding and migration", note: "Runs the migration process with Ridgeline's finance systems team and reviews exceptions weekly." },
  { name: "Daniel Reyes", role: "Ridgeline sponsor", note: "VP Finance and Organization Administrator. Owns sign-off for access, billing and go-live." },
  { name: "Ridgeline finance systems team", role: "Source systems", note: "Owns the Sage 300 CRE, QuickBooks and Procore extracts and the bank feed connections." },
];

export const onboardingSummary =
  "Pilot group is live in Accounting. Remaining: Procore sync health, Atlantic migration validation, agent activation, training and sign-off. Go-live target Feb 24, 2027.";
