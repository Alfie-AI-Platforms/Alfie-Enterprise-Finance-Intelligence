import type {
  MigrationObject,
  MigrationPhase,
  MigrationProject,
  PhaseState,
} from "@/lib/worlds/enterprise/migration-data";

export type { MigrationObject, MigrationPhase, MigrationProject, PhaseState };

/**
 * Migration console data: the projects moving Ridgeline's entity data
 * from its previous systems onto the group Sage 300 CRE ledger and
 * Alfie, the phases each project moves through, and the reconciliation
 * evidence behind them. Sample records, frontend only: batch execution
 * and connectors are backend work reserved for the engineering team.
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
    name: "Ridgeline Atlantic: QuickBooks to Sage 300 CRE",
    sourceSystem: "QuickBooks (Ridgeline Atlantic)",
    scope: "Atlantic general ledger, chart of accounts, job cost history, AP and AR into the group Sage 300 CRE ledger",
    status: "Trial load",
    owner: "Ridgeline finance systems team",
    started: "Oct 20, 2026",
    targetCutover: "Jan 19, 2027",
    phases: phases(
      ["Complete", "Complete", "In progress", "Pending", "Pending", "Pending"],
      [
        "Inventory complete: 214 chart of accounts lines, 3 fiscal years of transactions, job cost history for 26 Atlantic jobs and 1,120 open AP and AR items.",
        "196 of 214 accounts mapped (92%). The 18 unmapped accounts are legacy Atlantic accounts with no activity since 2024, under review with the Atlantic accounting team.",
        "Trial load of the October trial balance is in the Sage 300 CRE sandbox. Validation is under way with the Atlantic accounting team.",
        "Full validation follows a clean trial reconciliation. The migration does not proceed on an unresolved money difference.",
        "Final delta load and switch of the Atlantic ledgers, planned for the Jan 19 window, after the December close.",
        "30-day watch with daily reconciliation after cutover. QuickBooks stays read-only as the fallback.",
      ],
    ),
    objects: [
      { object: "Chart of accounts lines", total: 214, moved: 196, exceptions: 18 },
      { object: "Trial balance accounts (October)", total: 168, moved: 168, exceptions: 5 },
      { object: "Open AP and AR items", total: 1120, moved: 0, exceptions: 0 },
    ],
    validation: [
      "Trial balance differs by $3,940 across 5 accounts, including job cost balances that QuickBooks carries at the job level. Under review with the Atlantic accounting team before the full load proceeds.",
      "196 of 214 chart of accounts lines are mapped (92%); nothing unmapped is dropped quietly, and each retired account is documented.",
      "Every migrated job keeps its QuickBooks job number as a searchable reference in Sage 300 CRE.",
    ],
  },
  {
    id: "MIG-02",
    name: "Historical AP archive",
    sourceSystem: "Legacy AP spreadsheet archive and scanned invoices",
    scope: "Subcontractor and vendor bills and payment records from 2019 to 2023, for all three entities",
    status: "Complete",
    owner: "Ridgeline finance systems team",
    started: "Aug 11, 2026",
    targetCutover: "Completed Oct 6, 2026",
    phases: phases(
      ["Complete", "Complete", "Complete", "Complete", "Complete", "Complete"],
      [
        "Inventory complete: 42,318 subcontractor and vendor bills and 41,764 payment records across the three entities.",
        "Vendor and account mapping signed off by the AP Manager; duplicate vendor records merged by agreement, never silently.",
        "Trial load of 5,000 bills reconciled on counts and payment totals.",
        "Full load validated; the 44 extraction exceptions were reprocessed and cleared.",
        "Archive switched to Alfie on Oct 6, 2026. The spreadsheet archive is read-only.",
        "Hypercare closed Nov 5, 2026 with zero open exceptions.",
      ],
    ),
    objects: [
      { object: "Vendor bills", total: 42318, moved: 42318, exceptions: 0 },
      { object: "Payment records", total: 41764, moved: 41764, exceptions: 0 },
    ],
    validation: [
      "Bill counts and payment totals match the source archive for every year, 2019 to 2023.",
      "Duplicate vendor records were merged only where the AP Manager confirmed the match in writing.",
      "Full text index rebuilt, so archived bills are searchable and previewable in place.",
    ],
  },
  {
    id: "MIG-03",
    name: "Ridgeline Constructors (Denver) job cost history",
    sourceSystem: "Legacy job cost spreadsheets (Denver)",
    scope: "Job cost history from 2021 to 2026 for the Denver entity: cost code detail, change order registers and WIP schedules",
    status: "Assess",
    owner: "Ridgeline finance systems team",
    started: "Nov 10, 2026",
    targetCutover: "May 2027, to be confirmed",
    phases: phases(
      ["In progress", "Pending", "Pending", "Pending", "Pending", "Pending"],
      [
        "Inventory under way: 6 years of job cost records, change order registers and WIP schedules held in Denver spreadsheets.",
        "Field mapping follows the assessment. Job cost fields are mapped at cost code level; supporting documents stay in the project files.",
        "Trial load of one completed job follows a signed-off mapping.",
        "Validation by the Controller, who owns job cost accounting for the group.",
        "Cutover window to be agreed once the assessment sizes the history.",
        "30-day watch with daily reconciliation after cutover.",
      ],
    ),
    objects: [
      { object: "Job cost records", total: 148, moved: 0, exceptions: 0 },
      { object: "WIP schedules", total: 60, moved: 0, exceptions: 0 },
    ],
    validation: [
      "Assessment only: no records have moved yet.",
      "Access during the assessment is limited to the Controller and the migration team, and every access is logged.",
    ],
  },
];

export const migrationProcess: { step: string; detail: string }[] = [
  {
    step: "Assess",
    detail: "Inventory the source system: record counts, date ranges, document volumes and known data quality issues. Nothing moves yet.",
  },
  {
    step: "Map",
    detail: "Agree the field by field mapping into the group ledger with the business owner of each record type. Retired fields are documented, never dropped quietly.",
  },
  {
    step: "Trial load",
    detail: "Load a representative batch and reconcile counts and money totals against the source before any full load is approved.",
  },
  {
    step: "Validate",
    detail: "Business teams review exceptions in Alfie. A migration does not proceed on unresolved money differences, however small.",
  },
  {
    step: "Cutover",
    detail: "Final delta load in an agreed window, then the workload switches: queues, documents and Alfie context all read from the new ledger.",
  },
  {
    step: "Hypercare",
    detail: "30 days of daily reconciliation. The source stays read-only and available as a fallback for the full window.",
  },
];

export const migrationGuardrails: string[] = [
  "The source system is never written to or deleted from during a migration. It stays read-only until hypercare closes.",
  "Every batch reconciles on counts and money totals before the next batch starts.",
  "Exceptions are reviewed by the business owner of the record, not by the migration team alone.",
  "Migrated records keep their legacy identifiers, so anything referenced in email or paper files can still be found.",
];
