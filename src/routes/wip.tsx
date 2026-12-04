import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Info } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { AlfieChip, PageHeader, SectionLabel } from "@/components/alfie-ui";
import { Button } from "@/components/ui/button";
import {
  alfieWipNotes,
  moduleAvailable,
  wipJobs,
  wipSummary,
  wipTieIn,
} from "@/lib/wip-data";
import { WORKSPACES, activeWorkspace } from "@/lib/workspace";

export const Route = createFileRoute("/wip")({
  head: () => ({
    meta: [
      { title: "WIP Schedule | Alfie Enterprise Finance" },
      {
        name: "description",
        content:
          "Work in progress schedule for the Construction workspace: contract value, costs, earned revenue and billing position by job, with the CO-114-07 revenue constraint.",
      },
      { property: "og:title", content: "WIP Schedule | Alfie Enterprise Finance" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: WipPage,
});

const card = "rounded-2xl border border-border bg-card";

const money0 = (n: number) => `$${n.toLocaleString("en-US")}`;

function Badge({ status }: { status: string }) {
  const tone =
    status === "Correction prepared" || status === "Draws paused"
      ? "bg-status-paused text-status-paused-foreground"
      : "bg-secondary text-muted-foreground";
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-0.5 text-[13px] font-medium ${tone}`}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

function PackNotIncluded() {
  const pack = WORKSPACES.find((w) => w.id === "construction") ?? WORKSPACES[0]!;
  return (
    <section className={`${card} mt-6 p-5`}>
      <h3 className="text-sm font-semibold">
        WIP Schedule is part of the {pack.industry} industry pack
      </h3>
      <p className="mt-2 max-w-2xl text-[13px] leading-5 text-muted-foreground">
        This module is included in the {pack.industry} pack, shown in the {pack.company} workspace,
        and is not included in the {activeWorkspace.company} workspace. Industry modules are
        configured per client at onboarding; the core finance modules in this workspace are
        unchanged.
      </p>
      <p className="mt-2 max-w-2xl text-[13px] leading-5 text-muted-foreground">
        Use the workspace switcher at the top of the sidebar to open the {pack.companyShort}{" "}
        workspace and see WIP Schedule with its sample data.
      </p>
    </section>
  );
}

function WipPage() {
  const navigate = useNavigate();
  const open = (q: string) => navigate({ to: "/planning/analysis", search: { q } });

  const totals = wipJobs.reduce(
    (acc, j) => ({
      originalContract: acc.originalContract + j.originalContract,
      approvedChangeOrders: acc.approvedChangeOrders + j.approvedChangeOrders,
      contractValue: acc.contractValue + j.contractValue,
      costsIncurred: acc.costsIncurred + j.costsIncurred,
      earnedRevenue: acc.earnedRevenue + j.earnedRevenue,
      billingsToDate: acc.billingsToDate + j.billingsToDate,
      retainageHeld: acc.retainageHeld + j.retainageHeld,
    }),
    {
      originalContract: 0,
      approvedChangeOrders: 0,
      contractValue: 0,
      costsIncurred: 0,
      earnedRevenue: 0,
      billingsToDate: 0,
      retainageHeld: 0,
    },
  );

  return (
    <AppShell>
      <div className="mx-auto max-w-7xl px-5 pb-12 pt-8 lg:px-10">
        <PageHeader
          title="WIP Schedule"
          description={
            moduleAvailable
              ? "Work in progress for Ridgeline Construction Group, contract value against costs, earned revenue and billings by job, at October 31, 2026."
              : "Work in progress schedule. This module belongs to an industry pack."
          }
        />
        {!moduleAvailable ? (
          <PackNotIncluded />
        ) : (
          <>
            <p className="mt-4 flex items-center gap-1.5 text-[13px] text-muted-foreground">
              <Info className="size-3 shrink-0" />
              Illustrative sample data, not verified financial records until connected to your systems.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border lg:grid-cols-4">
              {[
                ["Revised contract value", wipSummary.revisedContractValue],
                ["Earned revenue to date", wipSummary.earnedRevenue],
                ["Billings to date", wipSummary.billingsToDate],
                ["Net over-billed position", wipSummary.netOverBilled],
              ].map(([label, value]) => (
                <div key={label} className="bg-card p-4">
                  <p className="text-[13px] font-medium text-muted-foreground">{label}</p>
                  <p className="mt-1.5 text-xl font-semibold">{value}</p>
                </div>
              ))}
            </div>
            <p className="mt-2 text-[13px] text-muted-foreground">{wipSummary.note}</p>

            <section className={`${card} mt-4 p-4`}>
              <div className="flex items-center gap-2">
                <AlfieChip />
                <h3 className="text-sm font-semibold">What Alfie found this month</h3>
              </div>
              <ul className="mt-2.5 space-y-2">
                {alfieWipNotes.map((n) => (
                  <li key={n} className="max-w-3xl text-[13px] leading-5 text-muted-foreground">
                    {n}
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    open("Why is revenue on the unapproved change order CO-114-07 constrained to costs incurred?")
                  }
                >
                  Explain the CO-114-07 constraint
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <Link to="/contracts">Change orders in Contracts</Link>
                </Button>
              </div>
            </section>

            <section className={`${card} mt-6 overflow-hidden`}>
              <div className="p-4 pb-3">
                <h3 className="text-sm font-semibold">Schedule of work in progress, by job</h3>
                <p className="mt-1 text-[13px] text-muted-foreground">
                  Original contracts of {wipSummary.originalContracts} plus approved change orders
                  of {wipSummary.approvedChangeOrders} give the revised contract value. Costs
                  incurred to date are {wipSummary.costsIncurred} and retainage receivable is{" "}
                  {wipSummary.retainageReceivable}.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1100px] text-sm">
                  <thead>
                    <tr className="border-t border-border text-left text-[13px] text-muted-foreground">
                      {[
                        "Job",
                        "Revised contract",
                        "Costs incurred",
                        "Est. total cost",
                        "Complete",
                        "Earned revenue",
                        "Billings",
                        "Over / (under) billed",
                        "Retainage",
                      ].map((h) => (
                        <th key={h} className="px-4 py-2 font-medium">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {wipJobs.map((j) => {
                      const position = j.billingsToDate - j.earnedRevenue;
                      return (
                        <tr key={j.id} className="border-t border-border hover:bg-secondary/50">
                          <td className="px-4 py-2.5">
                            <span className="font-medium">{j.name}</span>
                            <span className="block text-[13px] text-muted-foreground">
                              {j.id} · {j.owner}
                            </span>
                          </td>
                          <td className="px-4 py-2.5">{money0(j.contractValue)}</td>
                          <td className="px-4 py-2.5">{money0(j.costsIncurred)}</td>
                          <td className="px-4 py-2.5">{money0(j.estimatedTotalCost)}</td>
                          <td className="px-4 py-2.5">
                            <span className="flex items-center gap-2">
                              <span className="h-1.5 w-16 rounded-full bg-secondary">
                                <span
                                  className="block h-1.5 rounded-full bg-primary"
                                  style={{ width: `${j.pctComplete}%` }}
                                />
                              </span>
                              {j.pctComplete}%
                            </span>
                          </td>
                          <td className="px-4 py-2.5">{money0(j.earnedRevenue)}</td>
                          <td className="px-4 py-2.5">{money0(j.billingsToDate)}</td>
                          <td className={`px-4 py-2.5 ${j.flag ? "font-medium" : ""}`}>
                            {position < 0
                              ? `(${money0(Math.abs(position))})`
                              : money0(position)}
                          </td>
                          <td className="px-4 py-2.5">{money0(j.retainageHeld)}</td>
                        </tr>
                      );
                    })}
                    <tr className="border-t border-border bg-secondary/40">
                      <td className="px-4 py-2.5 font-semibold">Total, all active jobs</td>
                      <td className="px-4 py-2.5 font-semibold">{money0(totals.contractValue)}</td>
                      <td className="px-4 py-2.5 font-semibold">{money0(totals.costsIncurred)}</td>
                      <td className="px-4 py-2.5" />
                      <td className="px-4 py-2.5" />
                      <td className="px-4 py-2.5 font-semibold">{money0(totals.earnedRevenue)}</td>
                      <td className="px-4 py-2.5 font-semibold">{money0(totals.billingsToDate)}</td>
                      <td className="px-4 py-2.5 font-semibold">
                        {money0(totals.billingsToDate - totals.earnedRevenue)}
                      </td>
                      <td className="px-4 py-2.5 font-semibold">{money0(totals.retainageHeld)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mt-6">
              <SectionLabel>Job notes</SectionLabel>
              <div className="mt-3 grid gap-3 lg:grid-cols-2">
                {wipJobs.map((j) => (
                  <article key={j.id} className={`${card} p-4`}>
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-sm font-semibold">{j.name}</h4>
                      <Badge status={j.status} />
                      {j.flag ? (
                        <span className="inline-flex items-center whitespace-nowrap rounded-full bg-secondary px-2 py-0.5 text-[13px] font-medium text-muted-foreground">
                          {j.flag}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 text-[13px] text-muted-foreground">
                      {j.id} · {j.owner} · {j.entity}
                    </p>
                    <p className="mt-2 text-[13px] leading-5 text-muted-foreground">{j.note}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="mt-6">
              <SectionLabel>Flagship item</SectionLabel>
              <article className={`${card} mt-3 p-4`}>
                <div className="flex flex-wrap items-center gap-2">
                  <AlfieChip />
                  <h3 className="text-sm font-semibold">
                    CO-114-07, revenue recognized ahead of approval, ties to {wipTieIn.entryId}
                  </h3>
                  <Badge status={wipTieIn.status} />
                </div>
                <div className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-3">
                  {[
                    ["Revenue recognized on CO-114-07", wipTieIn.recognizedRevenue],
                    ["Costs incurred on the work", wipTieIn.costsIncurred],
                    ["Margin reversed by the entry", wipTieIn.marginReversed],
                  ].map(([label, value]) => (
                    <div key={label} className="bg-card p-4">
                      <p className="text-[13px] font-medium text-muted-foreground">{label}</p>
                      <p className="mt-1.5 text-xl font-semibold">{value}</p>
                    </div>
                  ))}
                </div>
                <ul className="mt-3 list-disc space-y-2 pl-5">
                  {wipTieIn.points.map((p) => (
                    <li key={p} className="max-w-3xl text-[13px] leading-5 text-muted-foreground">
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button size="sm" asChild>
                    <Link to="/accounting/$entryId" params={{ entryId: wipTieIn.entryId }}>
                      Open {wipTieIn.entryId}
                    </Link>
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <Link to="/contracts">Open the change order register</Link>
                  </Button>
                </div>
              </article>
            </section>
          </>
        )}
      </div>
    </AppShell>
  );
}
