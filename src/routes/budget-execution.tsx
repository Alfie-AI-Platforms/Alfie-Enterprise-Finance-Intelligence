import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Info } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { AlfieChip, PageHeader, SectionLabel } from "@/components/alfie-ui";
import { Button } from "@/components/ui/button";
import {
  alfieBudgetNotes,
  budgetSummary,
  departmentRows,
  draftBudget,
  fundRows,
  moduleAvailable,
  offPlanLines,
  revenueMix,
} from "@/lib/budget-data";
import { WORKSPACES, activeWorkspace } from "@/lib/workspace";

export const Route = createFileRoute("/budget-execution")({
  head: () => ({
    meta: [
      { title: "Budget Execution | Alfie Enterprise Finance" },
      {
        name: "description",
        content:
          "Budget execution for the Municipal workspace: department and fund budget against actual with forecast to year-end, off-plan lines, and the draft budget before council.",
      },
      { property: "og:title", content: "Budget Execution | Alfie Enterprise Finance" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: BudgetExecutionPage,
});

const card = "rounded-2xl border border-border bg-card";

const moneyM = (n: number) => `$${n.toFixed(1)}M`;

function Badge({ status }: { status: string }) {
  const tone =
    status === "Over plan"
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
  const pack = WORKSPACES.find((w) => w.id === "municipal") ?? WORKSPACES[0]!;
  return (
    <section className={`${card} mt-6 p-5`}>
      <h3 className="text-sm font-semibold">
        Budget Execution is part of the {pack.industry} industry pack
      </h3>
      <p className="mt-2 max-w-2xl text-[13px] leading-5 text-muted-foreground">
        This module is included in the {pack.industry} pack, shown in the {pack.company} workspace,
        and is not included in the {activeWorkspace.company} workspace. Industry modules are
        configured per client at onboarding; the core finance modules in this workspace are
        unchanged.
      </p>
      <p className="mt-2 max-w-2xl text-[13px] leading-5 text-muted-foreground">
        Use the workspace switcher at the top of the sidebar to open the {pack.companyShort}{" "}
        workspace and see Budget Execution with its sample data.
      </p>
    </section>
  );
}

function BudgetExecutionPage() {
  const navigate = useNavigate();
  const open = (q: string) => navigate({ to: "/planning/analysis", search: { q } });

  const totals = departmentRows.reduce(
    (acc, r) => ({
      annualBudget: acc.annualBudget + r.annualBudget,
      ytdBudget: acc.ytdBudget + r.ytdBudget,
      ytdActual: acc.ytdActual + r.ytdActual,
      forecast: acc.forecast + r.forecast,
    }),
    { annualBudget: 0, ytdBudget: 0, ytdActual: 0, forecast: 0 },
  );

  return (
    <AppShell>
      <div className="mx-auto max-w-7xl px-5 pb-12 pt-8 lg:px-10">
        <PageHeader
          title="Budget Execution"
          description={
            moduleAvailable
              ? "Budget against actual for the City of Hallowfield by department and fund, with forecast to year-end and the draft 2027 budget, at October 31, 2026."
              : "Budget execution. This module belongs to an industry pack."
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
                ["Operating budget 2026", budgetSummary.operatingBudget],
                ["Year-to-date actual", budgetSummary.ytdActual],
                ["Forecast to year-end", budgetSummary.forecastYearEnd],
                ["Draft 2027 budget", budgetSummary.draftNextYear],
              ].map(([label, value]) => (
                <div key={label} className="bg-card p-4">
                  <p className="text-[13px] font-medium text-muted-foreground">{label}</p>
                  <p className="mt-1.5 text-xl font-semibold">{value}</p>
                </div>
              ))}
            </div>
            <p className="mt-2 text-[13px] text-muted-foreground">
              {budgetSummary.note} The capital budget of {budgetSummary.capitalBudget} is reported
              separately from operations.
            </p>

            <section className={`${card} mt-4 p-4`}>
              <div className="flex items-center gap-2">
                <AlfieChip />
                <h3 className="text-sm font-semibold">What Alfie found this month</h3>
              </div>
              <ul className="mt-2.5 space-y-2">
                {alfieBudgetNotes.map((n) => (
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
                    open("Which budget lines are off plan this year, what is driving them, and what happens by year-end?")
                  }
                >
                  Explain the off-plan lines
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <Link to="/procurement">Procurement monitoring</Link>
                </Button>
              </div>
            </section>

            <section className={`${card} mt-6 overflow-hidden`}>
              <div className="p-4 pb-3">
                <h3 className="text-sm font-semibold">Execution by department</h3>
                <p className="mt-1 text-[13px] text-muted-foreground">
                  Year-to-date actual of {budgetSummary.ytdActual} against a year-to-date budget of{" "}
                  {budgetSummary.ytdBudget}. Amounts in millions.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1000px] text-sm">
                  <thead>
                    <tr className="border-t border-border text-left text-[13px] text-muted-foreground">
                      {[
                        "Department",
                        "Annual budget",
                        "YTD budget",
                        "YTD actual",
                        "Forecast year-end",
                        "Forecast vs budget",
                        "Status",
                      ].map((h) => (
                        <th key={h} className="px-4 py-2 font-medium">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {departmentRows.map((r) => {
                      const variance = r.forecast - r.annualBudget;
                      return (
                        <tr key={r.name} className="border-t border-border hover:bg-secondary/50">
                          <td className="px-4 py-2.5">
                            <span className="font-medium">{r.name}</span>
                            <span className="block text-[13px] text-muted-foreground">{r.fund}</span>
                            {r.flag ? (
                              <span className="mt-1 inline-flex items-center whitespace-nowrap rounded-full bg-secondary px-2 py-0.5 text-[13px] font-medium text-muted-foreground">
                                {r.flag}
                              </span>
                            ) : null}
                          </td>
                          <td className="px-4 py-2.5">{moneyM(r.annualBudget)}</td>
                          <td className="px-4 py-2.5">{moneyM(r.ytdBudget)}</td>
                          <td className="px-4 py-2.5">{moneyM(r.ytdActual)}</td>
                          <td className="px-4 py-2.5">{moneyM(r.forecast)}</td>
                          <td className={`px-4 py-2.5 ${r.flag ? "font-medium" : ""}`}>
                            {variance < 0
                              ? `(${moneyM(Math.abs(variance))})`
                              : variance > 0
                                ? moneyM(variance)
                                : "$0.0M"}
                          </td>
                          <td className="px-4 py-2.5">
                            <Badge status={r.status} />
                          </td>
                        </tr>
                      );
                    })}
                    <tr className="border-t border-border bg-secondary/40">
                      <td className="px-4 py-2.5 font-semibold">Total, operating budget</td>
                      <td className="px-4 py-2.5 font-semibold">{moneyM(totals.annualBudget)}</td>
                      <td className="px-4 py-2.5 font-semibold">{moneyM(totals.ytdBudget)}</td>
                      <td className="px-4 py-2.5 font-semibold">{moneyM(totals.ytdActual)}</td>
                      <td className="px-4 py-2.5 font-semibold">{moneyM(totals.forecast)}</td>
                      <td className="px-4 py-2.5 font-semibold">
                        ({moneyM(totals.annualBudget - totals.forecast)})
                      </td>
                      <td className="px-4 py-2.5" />
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mt-6">
              <SectionLabel>Department notes</SectionLabel>
              <div className="mt-3 grid gap-3 lg:grid-cols-2">
                {departmentRows.map((r) => (
                  <article key={r.name} className={`${card} p-4`}>
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-sm font-semibold">{r.name}</h4>
                      <Badge status={r.status} />
                      {r.flag ? (
                        <span className="inline-flex items-center whitespace-nowrap rounded-full bg-secondary px-2 py-0.5 text-[13px] font-medium text-muted-foreground">
                          {r.flag}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 text-[13px] text-muted-foreground">
                      {r.fund} · forecast {moneyM(r.forecast)} against a {moneyM(r.annualBudget)}{" "}
                      budget
                    </p>
                    <p className="mt-2 text-[13px] leading-5 text-muted-foreground">{r.note}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className={`${card} mt-6 overflow-hidden`}>
              <div className="p-4 pb-3">
                <h3 className="text-sm font-semibold">Execution by fund</h3>
                <p className="mt-1 text-[13px] text-muted-foreground">
                  Operating funds only. The capital budget of {budgetSummary.capitalBudget} is
                  reported separately, and rate-supported surpluses stay in their reserve funds.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[900px] text-sm">
                  <thead>
                    <tr className="border-t border-border text-left text-[13px] text-muted-foreground">
                      {["Fund", "Annual budget", "YTD budget", "YTD actual", "Forecast year-end", "Note"].map(
                        (h) => (
                          <th key={h} className="px-4 py-2 font-medium">
                            {h}
                          </th>
                        ),
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {fundRows.map((r) => (
                      <tr key={r.name} className="border-t border-border hover:bg-secondary/50">
                        <td className="px-4 py-2.5">
                          <span className="font-medium">{r.name}</span>
                          <span className="block text-[13px] text-muted-foreground">{r.fund}</span>
                        </td>
                        <td className="px-4 py-2.5">{moneyM(r.annualBudget)}</td>
                        <td className="px-4 py-2.5">{moneyM(r.ytdBudget)}</td>
                        <td className="px-4 py-2.5">{moneyM(r.ytdActual)}</td>
                        <td className="px-4 py-2.5">{moneyM(r.forecast)}</td>
                        <td className="max-w-sm px-4 py-2.5 text-[13px] leading-5 text-muted-foreground">
                          {r.note}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mt-6">
              <SectionLabel>Off-plan lines</SectionLabel>
              <div className="mt-3 grid gap-3 lg:grid-cols-2">
                {offPlanLines.map((l) => (
                  <article key={l.line} className={`${card} p-4`}>
                    <div className="flex flex-wrap items-center gap-2">
                      <AlfieChip />
                      <h4 className="text-sm font-semibold">{l.line}</h4>
                      <span className="inline-flex items-center whitespace-nowrap rounded-full bg-secondary px-2 py-0.5 text-[13px] font-medium text-muted-foreground">
                        {l.pctOfBudget} of annual budget
                      </span>
                    </div>
                    <p className="mt-1 text-[13px] text-muted-foreground">
                      {l.department} · forecast {l.forecast} against a {l.annualBudget} budget
                    </p>
                    <p className="mt-2 text-[13px] leading-5 text-muted-foreground">{l.driver}</p>
                    <p className="mt-2 text-[13px] leading-5 text-muted-foreground">{l.response}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="mt-6">
              <SectionLabel>Draft 2027 budget</SectionLabel>
              <article className={`${card} mt-3 p-4`}>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-semibold">
                    Draft operating budget {draftBudget.operating}, levy increase{" "}
                    {draftBudget.levyIncrease}
                  </h3>
                  <span className="inline-flex items-center whitespace-nowrap rounded-full bg-secondary px-2 py-0.5 text-[13px] font-medium text-muted-foreground">
                    {draftBudget.status}
                  </span>
                </div>
                <ul className="mt-3 list-disc space-y-2 pl-5">
                  {draftBudget.points.map((p) => (
                    <li key={p} className="max-w-3xl text-[13px] leading-5 text-muted-foreground">
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[700px] text-sm">
                    <thead>
                      <tr className="border-t border-border text-left text-[13px] text-muted-foreground">
                        {["2026 revenue source", "Amount", "Note"].map((h) => (
                          <th key={h} className="px-4 py-2 font-medium">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {revenueMix.map((r) => (
                        <tr key={r.source} className="border-t border-border hover:bg-secondary/50">
                          <td className="px-4 py-2.5 font-medium">{r.source}</td>
                          <td className="px-4 py-2.5">{moneyM(r.amount)}</td>
                          <td className="max-w-md px-4 py-2.5 text-[13px] leading-5 text-muted-foreground">
                            {r.note}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </article>
            </section>
          </>
        )}
      </div>
    </AppShell>
  );
}
