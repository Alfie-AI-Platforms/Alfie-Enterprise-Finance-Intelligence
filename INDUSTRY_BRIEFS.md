# Industry pack briefs: Manufacturing and Mining workspaces

The Enterprise Finance app becomes one app with switchable workspaces. The
existing Meridian world is the "enterprise" workspace. This file is the
canonical contract for the two new industry worlds. Figures here are the
only source; never invent parallel numbers.

## How the worlds are wired (do not change this architecture)

- Enterprise data files live in `src/lib/worlds/enterprise/` (moved, content
  unchanged). Manufacturing files go in `src/lib/worlds/manufacturing/`,
  mining files in `src/lib/worlds/mining/`, same filenames as enterprise.
- `src/lib/<name>-data.ts` is a thin shim that re-exports the active
  workspace's file, selected by `src/lib/workspace.ts` (localStorage key
  `alfie.workspace.v1`, default `enterprise`). Routes and components never
  import world files directly.
- Every world file must export EXACTLY the same value names as its
  enterprise counterpart, with the same shapes. Import types from the
  enterprise file (for example
  `import type { CloseTask } from "@/lib/worlds/enterprise/close-data";`)
  instead of redefining them. Helper functions (money, fmt, getEntry,
  getBill, getCustomer, the seed audit builders, approverFor and so on)
  must exist with the same signatures, operating on the new world's data.
- Rules from AGENTS.md apply: frontend only, sample data labelled as such
  where the enterprise app does, NO em dashes in any user-facing string,
  canonical figures only.
- Sample "today" is mid November 2026 in all three worlds. October 2026 is
  closed. The November close is open. Post-close adjustments above $10,000
  need Controller review and CFO approval in all three worlds.

## Manufacturing workspace: Northline Manufacturing Group Inc.

- Consolidated reporting in CAD. HQ Guelph, Ontario.
- Entities: Northline Precision Inc. (Guelph, ON, Plant 1, precision
  drivetrain components, CAD); Northline Fabrication Ltée (Drummondville,
  QC, Plant 2, fabrication and welding, CAD); Northline Assembly Inc.
  (Fort Wayne, Indiana, Plant 3, final assembly, USD).
- Signed-in user: Sarah Mitchell, VP Finance, Organization Administrator.
- Team: David Osei (Chief Financial Officer), Priya Nair (Controller),
  Lucas Meyer (Manager, Cost Accounting), Anita Roy (Plant Controller,
  Guelph), Kevin Doyle (AP Manager), Julia Santos (FP&A Manager),
  Mark Feldman (Treasurer, also billing contact).
- October close: closed in 7 days against an 8 day target. November close:
  15 of 58 tasks complete.

### Canonical figures

- Cash: $9.6M CAD equivalent across 5 bank accounts.
- October revenue $14.6M. YTD revenue $139.2M against a $142.8M budget
  (-2.5%). Gross margin 26.8% against a 29.0% budget. EBITDA YTD $13.2M,
  margin 9.5%.
- Inventory $31.6M: raw materials $11.4M, work in progress $6.9M, finished
  goods $13.3M. Inventory turns 4.1x.
- DSO 43 days, DPO 37 days. AP due this week $1.87M. AR over 60 days $688K.
- Term loan $18.5M. Equipment loans $6.4M. Covenant: fixed charge coverage
  1.32x against a 1.20x minimum.
- Capex YTD $8.3M, including a $3.9M machining centre for Plant 1.
- Steel: hot-rolled coil standard set January 2026 at $1,040 per tonne;
  actual average since July $1,186 per tonne (+14%).

### Flagship item (the intercompany mismatch of this world)

Standard cost variance on the Series 400 gear housing family, Plant 1's
largest product line. October material variance was $212,000 unfavourable.
Alfie traced it: steel price (standard $1,040 against $1,186 actual),
usage (scrap on Line 3 rose from 2.1% to 3.4% after the August tooling
change), and a smaller labour rate piece. Because standards are stale,
October cost of goods sold is understated and inventory overstated by
$318,000, and reported margin on the two largest customers (AgriCore
Equipment and Prairie Implement) is overstated by about 2.3 points. Alfie
prepared JE-2026-1142 to true up inventory and COGS by $318,000 and
drafted the January standard revision (steel standard to $1,175 per
tonne, scrap factor to 3.0%). It needs Controller review and CFO approval
(above the $10,000 post-close threshold).

### Module notes

- Accounting: JE-2026-1142 flagship (full workspace), plus JE-2026-1144
  prepaid insurance allocation $28,500, JE-2026-1146 depreciation run
  $386,400, JE-2026-1148 revenue cut-off adjustment $74,300, JE-2026-1150
  payroll accrual $612,800.
- Payables: flagship BILL-3307, Lakefront Steel Inc., $214,600, billed at
  $1,212 per tonne against a PO price of $1,186 (price variance); above
  $50,000 so it needs VP Finance approval. Alfie held duplicate BILL-3311
  (invoice STL-2291, $18,940, Northgate Industrial Supply) because it
  duplicates BILL-3298. Approval thresholds mirror Meridian: $10K AP
  Manager, $50K Controller, above that VP Finance.
- Receivables: flagship customer AgriCore Equipment Ltd., $486,000 open,
  largest invoice 58 days old. Alfie recommends a credit hold for Prairie
  Implement Co. ($142,500 open against a $100,000 limit).
- Close: November checklist in groups (Subledgers, Reconciliations,
  Accruals and estimates, Consolidation, Reporting), plant close status,
  the open post-close adjustment JE-2026-1142.
- Reconciliations: 21 accounts, 94.8% auto-matched. Exceptions led by a
  goods received not invoiced (GRNI) clearing difference of $47,300 and a
  lagging Plant 2 payroll feed.
- Treasury: 5 bank accounts, 13 week cash forecast with a low point of
  $6.9M in week 8 (machining centre instalment), term and equipment loan
  schedules, covenant headroom, USD exposure from Plant 3 and US sales.
- Planning: budget versus actual YTD with a margin bridge (steel cost the
  biggest driver), Q4 forecast review FR-2026-021 prepared by Julia Santos
  (a 1.6% forecast cut that exceeds her 1.5% authority, at approval
  stage), FY2027 budget revenue $152.0M, downside scenario (steel +8%
  further, USD/CAD 1.43, agricultural demand -5%).
- Reports: KPI set is Revenue, Gross margin, EBITDA, Operating cash flow,
  Inventory turns, DSO, DPO, Close time. Library: November board pack,
  lender compliance package, plant financial statements, audit PBC list.
- Data sources: Epicor Kinetic (primary ERP, Connected), TD Bank feed
  (Connected), Chase Bank feed (Connected), Plex MES feed (Needs
  attention, Plant 2 sync stale 2 days), Sage 300 at Plant 3 (legacy,
  Authentication expired), spreadsheet uploads.
- Migration: Plant 3 moving from Sage 300 to Epicor Kinetic, cutover
  February 12, 2027. Onboarding: Plant 3 onboarding to the group
  workspace, go-live February 2027.
- Billing: platform fee $2,800 per month, seats $11,436 per month, Visa
  ending 6190, billing contact Mark Feldman.

## Mining workspace: Aurora Ridge Resources Inc.

- Consolidated reporting in CAD. HQ Toronto. Gold producer.
- Entities: Aurora Ridge Mining Corp. (Keno Ridge Mine, Timmins, ON,
  gold, CAD); Aurora Ridge USA Inc. (Sagebrush Mine, Elko, Nevada,
  gold and silver, USD); Copperline Metals JV (British Columbia,
  development project; Aurora holds a 40% non-operated interest, Kestrel
  Resources is the operator with 60%).
- Signed-in user: Claire Dubois, VP Finance, Organization Administrator.
- Team: Robert Hale (Chief Financial Officer), Nadia Hassan (Controller),
  Peter Lindqvist (Mine Controller, Keno Ridge), Susan Park (AP Lead),
  Angela Ruiz (Treasurer, also billing contact), George Mensah (Director,
  Planning and Analysis).
- October close: closed in 9 days against a 10 day target. November
  close: 12 of 71 tasks complete.

### Canonical figures

- Cash: $58.6M CAD equivalent across 7 bank accounts.
- October revenue $41.5M. YTD revenue $389.4M against a $352.6M budget
  (+10.4%, price driven). Gross margin 44.6%. EBITDA YTD $172.8M, margin
  44.4%.
- Production YTD 71,380 oz of gold. Realized price US$4,072 per oz. All-in
  sustaining cost US$1,588 per oz against a US$1,540 budget.
- DSO 14 days (refinery settlement terms), DPO 41 days. AP due this week
  $3.46M. AR over 60 days $196K (one refinery assay dispute).
- Project facility for Copperline $150.0M, drawn $63.4M. Revolving credit
  facility $75.0M, undrawn. Covenant: total debt to EBITDA 0.4x against a
  2.5x maximum.
- Capex YTD $97.2M: sustaining $38.6M, growth $58.6M (Copperline $51.2M
  of the growth total).
- Asset retirement obligation (reclamation) provision $88.7M.
- Hedging: 18,000 oz sold forward for Q1 2027 at US$3,940 per oz under a
  board approved program.
- Royalties: Keno Ridge carries a 2.0% net smelter return royalty held by
  Cobalt Royalties Inc. Sagebrush carries a 3.0% net smelter return
  royalty plus the Nevada Net Proceeds of Minerals tax at 5%.

### Flagship item (the intercompany mismatch of this world)

Copperline JV operator statement mismatch of $253,500. Kestrel Resources'
October statement shows Aurora Ridge's 40% share of joint venture costs
at $4,218,000; Aurora accrued $3,964,500. Alfie traced the gap: the camp
and catering line was billed at 100% of cost on one invoice instead of
Aurora's 40% share, overstating the share by $186,000, and an October
diesel accrual of $67,500 at the project is missing. Alfie prepared
JE-2026-0874 to correct the accrual and drafted a query letter to Kestrel.
It needs Controller review and CFO approval (above the $10,000 post-close
threshold).

### Module notes

- Accounting: JE-2026-0874 flagship (full workspace), plus JE-2026-0876
  mobile fleet depreciation $1,240,000, JE-2026-0878 asset retirement
  obligation accretion $412,000, JE-2026-0880 stockpile survey adjustment
  $286,000, JE-2026-0882 payroll accrual $892,000.
- Payables: flagship BILL-5108, Summit Drilling Ltd., $386,200, billed
  4,120 metres drilled against 3,940 metres verified by survey (quantity
  variance, $17,900 held); above $50,000 so it needs VP Finance approval.
  Alfie held a duplicate explosives bill from Dyno Nobel style vendor
  "Northern Explosives Ltd." Approval thresholds mirror Meridian.
- Receivables: customers are refiners and buyers. Flagship Cascade
  Refining Corp., $2,840,000 open (gold shipment settlements), one lot of
  $196,000 over 60 days under an assay dispute. Alfie recommends a
  shipment hold for Desert Sage Trading ($412,000 open against a $250,000
  limit).
- Close: November checklist in the same five groups, site close status
  (Keno Ridge, Sagebrush, Corporate, Copperline JV), the open post-close
  adjustment JE-2026-0874.
- Reconciliations: 29 accounts, 95.1% auto-matched. Exceptions led by a
  stockpile inventory difference of $94,600 awaiting the November survey
  and a lagging fuel card feed at Sagebrush.
- Treasury: 7 bank accounts, 13 week cash forecast with a low point of
  $44.2M in week 10 (Copperline cash call plus debt service), project
  facility drawdown schedule, hedge book summary, USD exposure.
- Planning: budget versus actual YTD (price driven beat, cost pressure at
  Sagebrush), forecast review FR-2026-008 prepared by George Mensah
  raising full year production guidance from 84,000 to 86,500 oz (a 3.0%
  change against his 2.0% authority, at approval stage), FY2027 budget
  revenue $428.0M, downside scenario (gold US$3,400 per oz, diesel +15%,
  USD/CAD 1.43).
- Reports: KPI set is Revenue, Gross margin, EBITDA, Operating cash flow,
  All-in sustaining cost, Production ounces, DSO, Close time. Library:
  November board pack, lender compliance package, site financial
  statements, Q3 technical report cost schedules, audit PBC list.
- Data sources: SAP S/4HANA (primary GL, Connected), RBC Royal Bank feed
  (Connected), Wells Fargo feed (Connected), ADP payroll (Needs
  attention, sync stale 4 days), Sage 300 at Sagebrush (legacy,
  Authentication expired), spreadsheet uploads (site cost reports).
- Migration: Sagebrush moving from Sage 300 to SAP S/4HANA, cutover
  March 8, 2027. Onboarding: Copperline JV reporting onboarding, go-live
  January 2027.
- Billing: platform fee $3,500 per month, seats $12,864 per month,
  American Express ending 3005, billing contact Angela Ruiz.

## Industry modules (built after the core worlds)

- Manufacturing adds Costing (/costing) and Inventory (/inventory) to the
  Work nav group. Costing: standard cost table by product family, the
  variance bridge (price, usage, labour, overhead), the Series 400
  flagship analysis, the draft January standard revision. Inventory:
  balances by plant and category against the canonical $31.6M, turns,
  slow moving and obsolescence list with a proposed reserve.
- Mining adds Capital Projects (/projects) and Royalties (/royalties).
  Capital Projects: Copperline build ($128.0M approved budget, $51.2M
  spent YTD, forecast at completion $131.5M), Keno Ridge tailings raise
  ($18.4M budget), Sagebrush underground development ($22.6M budget),
  budget versus actual versus forecast at completion, the JV statement
  tie-in. Royalties: the Keno Ridge 2.0% NSR and Sagebrush 3.0% NSR
  calculations on October production, amounts accrued and paid, the
  Nevada Net Proceeds tax accrual.
- In workspaces where a module does not apply, its data file exports the
  same names with empty collections and the route renders a short
  pack-not-included panel. The nav only links industry modules in the
  workspace that owns them.

## Construction workspace: Ridgeline Construction Group Inc.

- Consolidated reporting in CAD. HQ Mississauga, Ontario. General
  contracting: institutional, industrial and municipal work.
- Entities: Ridgeline Builders Inc. (Ontario, general contracting, CAD);
  Ridgeline Atlantic Ltd. (Halifax, NS, CAD); Ridgeline Constructors LLC
  (Denver, Colorado, USD).
- Signed-in user: Daniel Reyes, VP Finance, Organization Administrator.
- Team: Margaret Chen (Chief Financial Officer), Paul Girard (Controller),
  Alicia Ford (Senior Project Accountant), Ryan Novak (AP Manager),
  Jennifer Wu (Director, FP&A), Brian Sweeney (Treasurer, also billing
  contact).
- October close: closed in 8 days against a 9 day target. November close:
  18 of 64 tasks complete.
- Primary ERP: Sage 300 CRE. Project records in Procore. Post-close
  adjustments above $10,000 need Controller review and CFO approval, same
  as the other worlds.

### Canonical figures

- Cash: $14.2M CAD equivalent across 6 bank accounts.
- October revenue $11.8M. YTD revenue $118.6M against a $112.4M budget
  (+5.5%). Gross margin 11.8% against a 12.6% budget. EBITDA YTD $6.9M,
  margin 5.8%.
- Backlog $212.0M. Active contract value $186.4M: original contracts
  $178.0M plus approved change orders $8.4M.
- Retainage receivable $6.8M. Retainage payable $4.1M.
- DSO 52 days, DPO 45 days. AP due this week $2.14M. AR over 60 days
  $912K, all of it Harbourview Developments.
- Revolver $20.0M, drawn $4.5M. Term loan $6.0M. Surety bonding facility
  $150.0M aggregate, $92.0M committed. Covenant: debt service coverage
  1.28x against a 1.15x minimum.
- Active jobs: JOB-101 Lakeshore General Hospital Expansion $48.0M;
  JOB-122 Riverbend Water Treatment Plant $34.6M; JOB-131 Harbourview
  Residences Tower B $29.8M; JOB-114 Northgate Logistics Centre $26.5M;
  JOB-087 Elm Park Secondary School $18.2M; other active jobs $29.3M.
  The five named jobs plus other jobs sum to the $186.4M active total.

### Flagship item (the intercompany mismatch of this world)

- JOB-114 Northgate Logistics Centre: change order CO-114-07 (additional
  racking foundations and a mezzanine) priced at $512,000. The work was
  performed in October, costs of $438,000 were incurred, and the full
  $512,000 was recognized in October WIP revenue. The owner, Northgate
  Industrial Developments, has not approved the change order: their
  lender's approval is pending and part of the scope is disputed.
- Alfie's position, per company policy: revenue on an unapproved change
  order is constrained to costs incurred until approval is probable.
  Alfie prepared JE-2026-0719 reversing the $74,000 margin ($512,000 less
  $438,000), plus a draft letter to the owner and a note that the
  November progress draw excludes the change order.
- Supporting WIP facts: JOB-101 is over-billed by $1,240,000 (billings
  ahead of earned revenue on the schedule of values); JOB-087 is
  under-billed by $386,000 (earned ahead of billings; the November draw
  was submitted late, on November 14).
- Other pinned entries: JE-2026-0721 $186,500 (equipment depreciation
  allocation), JE-2026-0723 $342,000 (subcontractor accrual, Apex
  Mechanical October work not yet billed), JE-2026-0725 $58,400 (prepaid
  insurance amortization), JE-2026-0727 $217,300 (audit and bonding fee
  accrual).

### Module notes

- Accounting: register mirrors the other worlds' shape; the flagship
  workspace tells the CO-114-07 story with WIP evidence documents.
- Close: 64 tasks, 18 complete; job cost and WIP tasks grouped by job.
- Reconciliations: 23 accounts, 95.2% auto-matched. Flagship exception:
  equipment clearing account, $38,600 of internal equipment charges
  posted to jobs without matching cost entries. Lagging feed: Procore
  daily log sync (Needs attention).
- Payables: flagship BILL-7204, Apex Mechanical Inc. progress draw #8,
  $438,600 billed for the period against $406,800 site-verified, $31,800
  held pending verification; 10% retainage withheld on subcontractor
  draws. Held duplicate BILL-7211, Summit Crane Rentals $23,750,
  duplicates BILL-7196. Approval thresholds mirror the other worlds:
  AP Manager to $10,000, Controller to $50,000, VP Finance above.
- Receivables: customers are owners and developers. Flagship Northgate
  Industrial Developments, open $1,286,000: progress draw #9 $874,000
  current plus $412,000 retainage held to substantial completion.
  Harbourview Developments: $912,000, all over 60 days, construction
  financing lapsed, draws paused, lien preservation deadline December
  12, 2026 under the Ontario Construction Act. Other owners: Lakeshore
  Health Authority, City of Riverbend, Elm Park District School Board.
- Treasury: 6 accounts summing to $14.2M; 13 week forecast low point
  $9.8M in week 7; revolver and surety facility in the exposure view.
- Planning: FR-2026-014 by Jennifer Wu raises the FY2026 revenue
  forecast from $136.8M to $139.6M (+2.0% against her 1.5% authority).
  FY2027 budget revenue $148.0M. Downside scenario: labour escalation
  +6%, the hospital phase 2 start slips one quarter, USD/CAD 1.43.
  Backlog $212.0M at a weighted margin of 12.1%.
- Reports: report IDs RPT-401 to RPT-411, including a WIP Schedule
  Review and a Job Cost and Margin Report.
- Library and Admin: data sources Sage 300 CRE (primary), RBC, Bank of
  America, Procore (Needs attention), ADP. Migration: Ridgeline
  Atlantic moves from QuickBooks (connection expired) to Sage 300 CRE,
  cutover January 19, 2027, trial load job cost difference $3,940;
  Atlantic onboarding go-live February 2027. Billing: platform fee
  $3,100 per month, seats $12,208 per month including a WIP & Contracts
  line at $289 for 8 seats, Visa ending 8841, billing contact Brian
  Sweeney. Industry agent: WIP Review Agent.

## Construction industry modules (built with the world)

- WIP Schedule (/wip), construction only. Anchors: original contracts
  $178.0M, approved change orders $8.4M, revised contract value $186.4M;
  costs incurred to date $98.7M; earned revenue to date $112.3M;
  billings to date $115.9M; net over-billed position $3.6M; retainage
  receivable $6.8M. Per-job rows for the five named jobs plus other
  jobs, carrying the JOB-101 over-billing, the JOB-087 under-billing
  and the JOB-114 CO-114-07 flag tied to JE-2026-0719.
- Contracts & Change Orders (/contracts), construction only. Anchors:
  approved change orders $8.4M across 23 orders; pending change orders
  $1.9M across 7, including CO-114-07 at $512,000 (priced, awaiting
  owner approval); potential claims $640,000; the Harbourview lien
  preservation deadline, December 12, 2026. Per-job change order
  registers.
- The other three worlds export wip-data and contracts-data stubs with
  moduleAvailable: false, and construction exports the same stubs for
  costing, inventory, projects and royalties.

## Municipal workspace: City of Hallowfield, Ontario

Government pack, first configuration (Canadian municipal), authorized
2026-12-07. Demo brief: alfie-municipal-demo-brief-2026-12-07.md in the
Alfie Enterprise Finance goal files. Hard rules: never claim to detect
corruption or wrongdoing, surface exception patterns with evidence and
let humans decide; Canadian data residency, English and French, PSAB
reporting are stated configuration lines; Hallowfield and everyone in it
are fictional and the workspace labels its data as sample data.

- Fictional Ontario municipality, population about 118,000. CAD, PSAB
  standards, calendar fiscal year: sample today mid November 2026 is
  budget season, October closed, November open, draft 2027 budget before
  council, year-end close ahead.
- Funds in place of entities: General Fund (tax supported), Water and
  Wastewater (rate supported), Capital Projects. Departments roll up
  within funds: Public Works, Fire Services, Parks, Recreation and
  Culture, Planning and Development, Corporate Services, Library Board.
- Signed-in user: Donna Leclerc, Director of Finance and Treasurer
  (registry role label: Treasurer), Organization Administrator. The
  treasurer is the overseer persona: sees across departments.
- Team: Michael Osei (Chief Administrative Officer), Karen Doyle
  (Deputy Treasurer, also billing contact), Steven Park (Manager,
  Procurement), Aisha Rahman (Manager, Accounting), Tom Bergeron
  (Budget Manager), Lisa Fournier (Manager, Revenue), Greg Halloran
  (Director, Public Works), Nadia Chen (Internal Audit, read-only).
- October close: closed in 6 days against a 7 day target. November
  close: 11 of 47 tasks complete. Post-close adjustments above $10,000
  need Deputy Treasurer review and Treasurer approval.
- Primary system named generically in sample data: City ERP. Tax and
  utility billing on a legacy system (Needs attention). Bank feeds,
  payroll system.

### Canonical figures

- Operating budget 2026 $214.6M. Capital budget 2026 $58.3M.
- Revenue mix: property tax levy $142.8M, user fees and charges $38.4M,
  provincial transfers $21.6M including the Ontario Municipal
  Partnership Fund, investment income and other $11.8M. Sums to $214.6M.
- Reserves and reserve funds $46.2M. Debenture debt $88.5M, debt
  servicing within the provincial annual repayment limit.
- Year to date to October 31: operating spending $171.9M against a
  $176.4M year-to-date budget. Off-plan lines: Fire Services overtime
  118% of annual budget ($1.9M forecast against $1.6M budget, two
  vacancies covered by overtime), winter maintenance materials 109%
  after an early cold snap.
- Cash and investments $61.4M across 5 accounts. AP due this week
  $1.86M. Tax arrears over 90 days $2.4M. Utility arrears $612K.
- Draft 2027 budget: operating $221.9M, proposed tax levy increase
  3.4%, before council in December.

### Flagship item (the intercompany mismatch of this world)

- Public Works road resurfacing: three contracts to Grand River Asphalt
  Inc. at $98,400, $97,900 and $99,200, each just under the $100,000
  competitive tender threshold in the procurement bylaw, same 2026
  resurfacing program, awarded within five weeks. Combined $295,500
  that the bylaw intends as one tendered contract. Alfie surfaces the
  pattern with awards, dates, amounts and the bylaw threshold side by
  side and prepares a briefing note for the Treasurer and the Manager
  of Procurement. Exception pattern with evidence, never an accusation:
  splitting can be legitimate, Alfie asks the question, humans answer.
- Supporting item: duplicate payment of $41,250 to Northfield Winter
  Services Inc., invoice WS-2291 paid by EFT on October 14 and again by
  cheque on October 21 during the billing system cutover. Alfie
  prepared JE-2026-3318 recording the recovery receivable and a draft
  recovery letter. This is the accounting flagship entry.
- Other pinned entries: JE-2026-3320 $186,400 (debenture interest
  accrual), JE-2026-3322 $92,700 (transfer to the roads reserve fund),
  JE-2026-3324 $58,300 (prepaid insurance amortization), JE-2026-3326
  $124,900 (winter materials accrual).

### Module notes

- Accounting: register in the established shape, JE-2026-3318 flagship
  workspace with payment evidence for both the EFT and the cheque.
- Close: exactly 47 tasks, 11 complete, five standard groups, fund and
  department status, year-end preparation tasks in November.
- Reconciliations: 19 accounts, 96.1% auto-matched. Flagship exception:
  duplicate payment clearing $41,250 tied to JE-2026-3318. Lagging
  feed: legacy tax billing sync (Needs attention).
- Payables: flagship BILL-8104, Grand River Asphalt Inc. progress
  billing $99,200 on the third resurfacing contract, flagged by Alfie
  for the split-award pattern and held pending procurement review.
  Held duplicate BILL-8111 duplicates BILL-8096. Approval policy is the
  procurement bylaw: department head to $25,000, Director to $100,000
  with competitive quotes, tender above $100,000, council award above
  $500,000.
- Receivables: property tax and utility accounts in place of customers.
  Flagship account Hallowfield Crossing Retail Inc., $286,000 tax
  arrears, tax sale process note (arrears certificate after two years
  under Ontario rules). Tax arrears over 90 days total $2.4M; utility
  arrears $612K.
- Treasury: 5 accounts summing to $61.4M, 13 week forecast low point
  $48.6M in week 9 ahead of the February tax instalment, debenture
  schedule, reserve continuity, debt servicing against the annual
  repayment limit.
- Planning: budget versus actual by department, forecast to year-end
  $212.8M, forecast review FR-2026-019 by Tom Bergeron, draft 2027
  budget $221.9M with levy increase scenarios. Downside scenario:
  lower assessment growth, a provincial transfer reduction, a severe
  winter.
- Reports: RPT-501 to RPT-511, including the quarterly council
  financial report and Ontario Financial Information Return style
  schedules.
- Library and Admin: data sources City ERP (primary), legacy tax and
  utility billing (Needs attention), bank feeds, payroll. Migration:
  legacy tax billing to the City ERP, cutover March 2027. Onboarding:
  a neighbouring township sharing finance services, go-live April 2027.
  Billing: platform fee $2,900 per month, seats $10,860 per month
  including a Procurement & Budget Execution line at $265 for 8 seats,
  Visa ending 5520, billing contact Karen Doyle. Industry agent:
  Procurement Monitor Agent.

## Municipal industry modules (built with the world)

- Procurement (/procurement), municipal only. Anchors: contract awards
  year to date, sole-source awards, the split-award pattern flag (three
  Grand River Asphalt awards, $295,500 combined, $100,000 bylaw
  threshold), vendor concentration, expiring contracts. The flagship
  pattern lives here and links the briefing note.
- Budget Execution (/budget-execution), municipal only. Anchors:
  operating budget $214.6M, year-to-date actual $171.9M against
  $176.4M year-to-date budget, forecast to year-end $212.8M, Fire
  overtime 118% and winter materials 109% off-plan lines, draft 2027
  budget $221.9M with the 3.4% levy proposal. Department and fund rows
  must sum to the totals.
- The other four worlds export procurement-data and budget-data stubs
  with moduleAvailable: false, and municipal exports the same stubs
  for costing, inventory, projects, royalties, wip and contracts.
