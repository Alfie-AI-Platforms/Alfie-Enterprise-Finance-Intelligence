import type {
  MigrationObject,
  MigrationPhase,
  MigrationProject,
  PhaseState,
} from "@/lib/worlds/enterprise/migration-data";

export type { MigrationObject, MigrationPhase, MigrationProject, PhaseState };

/**
 * Migration console data: the projects moving the City of Hallowfield
 * from its legacy tax and utility billing system onto the City ERP and
 * Alfie, the phases each project moves through, and the reconciliation
 * evidence behind them. Hallowfield and everyone in it are fictional;
 * these are sample records, frontend only. Batch execution and
 * connectors are backend work reserved for the engineering team.
 */

const phaseNames = ["Assess", "Map", "Trial load", "Validate", "Cutover", "Hypercare"];
const phases = (states: PhaseState[], details: string[]): MigrationPhase[] =>
  phaseNames.map((name, i) => ({
    name,
    detail: details[i] ?? "",
    state: states[i] ?? "Pending",
  }));

export const migrationProjects: MigrationProject[] = [
  {
    id: "MIG-01",
    name: "Legacy tax and utility billing to City ERP",
    sourceSystem: "Legacy tax and utility billing system (Needs attention)",
    scope:
      "Property tax accounts, water and wastewater utility accounts, arrears balances and payment history into the City ERP billing module, reporting to the General Fund and the Water and Wastewater fund",
    status: "Trial load",
    owner: "Lisa Fournier, Manager, Revenue",
    started: "Sep 8, 2026",
    targetCutover: "Mar 15, 2027",
    phases: phases(
      ["Complete", "Complete", "In progress", "Pending", "Pending", "Pending"],
      [
        "Inventory complete: 48,620 property tax accounts, 41,380 utility accounts and 6,842 accounts carrying an arrears balance. The legacy sync into Alfie is lagging and flagged Needs attention, so counts are taken from the legacy system of record, not the sync.",
        "Roll numbers, service addresses and rate classes mapped to the City ERP account structure with Lisa Fournier. Legacy account numbers are kept as a searchable reference on every migrated account.",
        "Trial load of the October 31 position is in the City ERP sandbox. Tax arrears over 90 days of $2.4M and utility arrears of $612K agree to the legacy totals; aging detail is under review account by account.",
        "Full validation follows a clean trial reconciliation, signed off by Karen Doyle, Deputy Treasurer. The migration does not proceed on an unresolved money difference, and arrears aging must agree before any resident notice is produced from the new system.",
        "Final delta load over the March 13 and 14, 2027 weekend, after the February tax instalment is processed. Billing runs from the City ERP from Mar 15, 2027, with Donna Leclerc, Treasurer, approving the switch.",
        "30-day watch with daily reconciliation of receipts and arrears after cutover. The legacy system stays read-only as the fallback, and resident statements carry both account numbers for the first two cycles.",
      ],
    ),
    objects: [
      { object: "Property tax accounts", total: 48620, moved: 48620, exceptions: 214 },
      {
        object: "Utility accounts (water and wastewater)",
        total: 41380,
        moved: 41380,
        exceptions: 167,
      },
      { object: "Accounts with arrears balances", total: 6842, moved: 6842, exceptions: 38 },
      { object: "Payment history records (2022 to 2026)", total: 912450, moved: 0, exceptions: 0 },
    ],
    validation: [
      "Trial load arrears agree to the legacy system in total: tax arrears over 90 days $2.4M and utility arrears $612K. On 38 accounts the aging bucket differs between the two systems while the balance agrees; Alfie surfaces the pattern with both records side by side and Revenue staff decide the correct bucket.",
      "214 tax accounts and 167 utility accounts carry address or roll number exceptions, mostly service addresses that do not match the assessment roll format. Nothing unmapped is dropped quietly; each exception is listed for Lisa Fournier's team to clear before cutover.",
      "The legacy sync is flagged Needs attention: payments posted in the legacy system after the nightly sync cutoff appear a day late in Alfie. Receipts reconciliation runs against the legacy system directly until the City ERP is the system of record.",
      "Every migrated account keeps its legacy account number as a searchable reference, so anything referenced in a resident letter or a tax certificate can still be found.",
    ],
  },
  {
    id: "MIG-02",
    name: "Historical tax and utility payment archive",
    sourceSystem: "Legacy billing archive and scanned payment records",
    scope:
      "Property tax and utility payment records from 2019 to 2023, for the General Fund and the Water and Wastewater fund",
    status: "Complete",
    owner: "Aisha Rahman, Manager, Accounting",
    started: "Aug 11, 2026",
    targetCutover: "Completed Oct 6, 2026",
    phases: phases(
      ["Complete", "Complete", "Complete", "Complete", "Complete", "Complete"],
      [
        "Inventory complete: 684,210 payment records and 41,906 tax certificates issued between 2019 and 2023.",
        "Account and fund mapping signed off by Aisha Rahman; duplicate account records merged by agreement with Revenue, never silently.",
        "Trial load of 10,000 payment records reconciled on counts and receipt totals by year.",
        "Full load validated; the 58 extraction exceptions were reprocessed and cleared.",
        "Archive switched to Alfie on Oct 6, 2026. The legacy archive is read-only.",
        "Hypercare closed Nov 5, 2026 with zero open exceptions.",
      ],
    ),
    objects: [
      { object: "Payment records", total: 684210, moved: 684210, exceptions: 0 },
      { object: "Tax certificates issued", total: 41906, moved: 41906, exceptions: 0 },
    ],
    validation: [
      "Payment counts and receipt totals match the source archive for every year, 2019 to 2023, split between the General Fund and the Water and Wastewater fund.",
      "Duplicate account records were merged only where Revenue confirmed the match in writing.",
      "Full text index rebuilt, so archived payment records and tax certificates are searchable and previewable in place.",
    ],
  },
  {
    id: "MIG-03",
    name: "Neighbouring township shared-services history",
    sourceSystem: "Township of Alder Creek finance system (sample neighbouring township)",
    scope:
      "Chart of accounts, opening balances, open payables and receivables, and tax and utility account summaries for the Township of Alder Creek (sample), kept in a separate, segregated workspace under the shared finance services agreement",
    status: "Assess",
    owner: "Karen Doyle, Deputy Treasurer",
    started: "Nov 2, 2026",
    targetCutover: "Apr 12, 2027",
    phases: phases(
      ["In progress", "Pending", "Pending", "Pending", "Pending", "Pending"],
      [
        "Inventory under way with the township treasurer: chart of accounts, fund structure, open items and account counts. The township keeps its own levy, bank accounts and council approvals; Hallowfield provides the finance service, not the decisions.",
        "Field mapping follows the assessment. Township records map into a segregated workspace with its own funds and departments; no township balance is ever combined with a Hallowfield fund.",
        "Trial load of the December 31, 2026 opening position follows a signed-off mapping, after the legacy billing cutover on Mar 15, 2027 frees the Revenue team.",
        "Validation by Karen Doyle with the township treasurer. Township users hold read-only access to their own records throughout, and access is tested before any record moves.",
        "Go-live Apr 12, 2027: shared close, payables and revenue support begin from the segregated workspace. The township system stays read-only as the fallback.",
        "30-day watch through the first shared month-end close, with daily reconciliation of township receipts and payables.",
      ],
    ),
    objects: [
      { object: "Chart of accounts lines", total: 186, moved: 0, exceptions: 0 },
      { object: "Open payables and receivables items", total: 940, moved: 0, exceptions: 0 },
      { object: "Tax and utility account summaries", total: 7240, moved: 0, exceptions: 0 },
    ],
    validation: [
      "Assessment only: no township records have moved yet.",
      "Segregation is designed before data moves: separate workspace, separate funds, township users read-only on their own records, and Hallowfield preparers cannot approve township payments. Every access is logged.",
      "Exception patterns in township records, if any surface during the trial load, are reported to the township treasurer with the evidence. Alfie surfaces patterns; the township decides what they mean.",
    ],
  },
];

export const migrationProcess: { step: string; detail: string }[] = [
  {
    step: "Assess",
    detail:
      "Inventory the source system: account counts, arrears balances, date ranges and known data quality issues. Where a sync is flagged Needs attention, counts come from the system of record. Nothing moves yet.",
  },
  {
    step: "Map",
    detail:
      "Agree the field by field mapping into the City ERP with the business owner of each record type: Revenue for tax and utility accounts, Accounting for fund balances. Retired fields are documented, never dropped quietly.",
  },
  {
    step: "Trial load",
    detail:
      "Load a representative batch and reconcile counts, arrears totals and aging against the source before any full load is approved.",
  },
  {
    step: "Validate",
    detail:
      "Business teams review exceptions in Alfie. A migration does not proceed on unresolved money differences, however small, and resident-facing output is checked before it is produced from the new system.",
  },
  {
    step: "Cutover",
    detail:
      "Final delta load in an agreed window outside instalment and billing deadlines, then the workload switches: queues, documents and Alfie context all read from the City ERP.",
  },
  {
    step: "Hypercare",
    detail:
      "30 days of daily reconciliation. The source stays read-only and available as a fallback for the full window.",
  },
];

export const migrationGuardrails: string[] = [
  "The source system is never written to or deleted from during a migration. It stays read-only until hypercare closes.",
  "Every batch reconciles on counts and money totals, arrears included, before the next batch starts.",
  "Exceptions are reviewed by the business owner of the record, not by the migration team alone. Alfie surfaces exception patterns with evidence; staff decide what they mean.",
  "Migrated accounts keep their legacy account numbers, so anything referenced in a resident letter, tax certificate or paper file can still be found.",
  "Shared-services records stay segregated: a neighbouring municipality's funds, balances and approvals are never combined with Hallowfield's, and its users see only their own records.",
];
