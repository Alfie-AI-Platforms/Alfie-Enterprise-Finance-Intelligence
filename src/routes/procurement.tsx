import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Info } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { AlfieChip, PageHeader, SectionLabel } from "@/components/alfie-ui";
import { Button } from "@/components/ui/button";
import {
  alfieProcurementNotes,
  contractAwards,
  expiringContracts,
  moduleAvailable,
  procurementFlagship,
  procurementSummary,
  vendorConcentration,
} from "@/lib/procurement-data";
import { WORKSPACES, activeWorkspace } from "@/lib/workspace";

export const Route = createFileRoute("/procurement")({
  head: () => ({
    meta: [
      { title: "Procurement | Alfie Enterprise Finance" },
      {
        name: "description",
        content:
          "Procurement monitoring for the Municipal workspace: contract awards against bylaw thresholds, sole-source awards, vendor concentration and expiring contracts, with exception patterns surfaced for review.",
      },
      { property: "og:title", content: "Procurement | Alfie Enterprise Finance" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: ProcurementPage,
});

const card = "rounded-2xl border border-border bg-card";

const money0 = (n: number) => `$${n.toLocaleString("en-US")}`;
const moneyM = (n: number) => `$${(n / 1000000).toFixed(1)}M`;

function Badge({ status }: { status: string }) {
  const tone =
    status === "Briefing note prepared" || status === "Payment held"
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
        Procurement is part of the {pack.industry} industry pack
      </h3>
      <p className="mt-2 max-w-2xl text-[13px] leading-5 text-muted-foreground">
        This module is included in the {pack.industry} pack, shown in the {pack.company} workspace,
        and is not included in the {activeWorkspace.company} workspace. Industry modules are
        configured per client at onboarding; the core finance modules in this workspace are
        unchanged.
      </p>
      <p className="mt-2 max-w-2xl text-[13px] leading-5 text-muted-foreground">
        Use the workspace switcher at the top of the sidebar to open the {pack.companyShort}{" "}
        workspace and see Procurement with its sample data.
      </p>
    </section>
  );
}

function ProcurementPage() {
  const navigate = useNavigate();
  const open = (q: string) => navigate({ to: "/planning/analysis", search: { q } });

  return (
    <AppShell>
      <div className="mx-auto max-w-7xl px-5 pb-12 pt-8 lg:px-10">
        <PageHeader
          title="Procurement"
          description={
            moduleAvailable
              ? "Contract awards for the City of Hallowfield against the procurement bylaw thresholds, with exception patterns surfaced for review, at October 31, 2026."
              : "Procurement monitoring. This module belongs to an industry pack."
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
                ["Awards year to date", procurementSummary.awardsYearToDate],
                ["Award count", procurementSummary.awardCount],
                ["Sole-source awards", procurementSummary.soleSourceAwards],
                ["Tender threshold", procurementSummary.tenderThreshold],
              ].map(([label, value]) => (
                <div key={label} className="bg-card p-4">
                  <p className="text-[13px] font-medium text-muted-foreground">{label}</p>
                  <p className="mt-1.5 text-xl font-semibold">{value}</p>
                </div>
              ))}
            </div>
            <p className="mt-2 text-[13px] text-muted-foreground">{procurementSummary.note}</p>

            <section className={`${card} mt-4 p-4`}>
              <div className="flex items-center gap-2">
                <AlfieChip />
                <h3 className="text-sm font-semibold">What Alfie found this month</h3>
              </div>
              <ul className="mt-2.5 space-y-2">
                {alfieProcurementNotes.map((n) => (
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
                    open("Walk me through the resurfacing award pattern and what the review needs to answer.")
                  }
                >
                  Explain the award pattern
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <Link to="/budget-execution">Budget execution</Link>
                </Button>
              </div>
            </section>

            <section className="mt-6">
              <SectionLabel>Flagship item</SectionLabel>
              <article className={`${card} mt-3 p-4`}>
                <div className="flex flex-wrap items-center gap-2">
                  <AlfieChip />
                  <h3 className="text-sm font-semibold">{procurementFlagship.title}</h3>
                  <Badge status={procurementFlagship.status} />
                </div>
                <div className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-3">
                  {[
                    ["Combined award value", procurementFlagship.combinedValue],
                    ["Bylaw tender threshold", procurementFlagship.threshold],
                    ["Pattern", procurementFlagship.awardCount],
                  ].map(([label, value]) => (
                    <div key={label} className="bg-card p-4">
                      <p className="text-[13px] font-medium text-muted-foreground">{label}</p>
                      <p className="mt-1.5 text-xl font-semibold">{value}</p>
                    </div>
                  ))}
                </div>
                <ul className="mt-3 list-disc space-y-2 pl-5">
                  {procurementFlagship.points.map((p) => (
                    <li key={p} className="max-w-3xl text-[13px] leading-5 text-muted-foreground">
                      {p}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 max-w-3xl text-[13px] leading-5 text-muted-foreground">
                  {procurementFlagship.briefingNote}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button size="sm" asChild>
                    <Link to="/payables/$billId" params={{ billId: "BILL-8104" }}>
                      Open the held billing, BILL-8104
                    </Link>
                  </Button>
                </div>
              </article>
            </section>

            <section className={`${card} mt-6 overflow-hidden`}>
              <div className="p-4 pb-3">
                <h3 className="text-sm font-semibold">Recent contract awards</h3>
                <p className="mt-1 text-[13px] text-muted-foreground">
                  Selected awards year to date, including the three resurfacing segments in the
                  pattern above. Expiring contracts over the next twelve months total{" "}
                  {procurementSummary.expiringContracts}.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1000px] text-sm">
                  <thead>
                    <tr className="border-t border-border text-left text-[13px] text-muted-foreground">
                      {["Contract", "Vendor", "Department", "Method", "Award date", "Value", "Status"].map(
                        (h) => (
                          <th key={h} className="px-4 py-2 font-medium">
                            {h}
                          </th>
                        ),
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {contractAwards.map((a) => (
                      <tr key={a.id} className="border-t border-border hover:bg-secondary/50">
                        <td className="px-4 py-2.5">
                          <span className="font-medium">{a.description}</span>
                          <span className="block text-[13px] text-muted-foreground">{a.id}</span>
                          {a.flag ? (
                            <span className="mt-1 inline-flex items-center whitespace-nowrap rounded-full bg-secondary px-2 py-0.5 text-[13px] font-medium text-muted-foreground">
                              {a.flag}
                            </span>
                          ) : null}
                        </td>
                        <td className="px-4 py-2.5">{a.vendor}</td>
                        <td className="px-4 py-2.5">{a.department}</td>
                        <td className="px-4 py-2.5">{a.method}</td>
                        <td className="whitespace-nowrap px-4 py-2.5">{a.date}</td>
                        <td className="px-4 py-2.5">{money0(a.value)}</td>
                        <td className="px-4 py-2.5">
                          <Badge status={a.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mt-6">
              <SectionLabel>Award notes</SectionLabel>
              <div className="mt-3 grid gap-3 lg:grid-cols-2">
                {contractAwards.map((a) => (
                  <article key={a.id} className={`${card} p-4`}>
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-sm font-semibold">{a.description}</h4>
                      <Badge status={a.status} />
                    </div>
                    <p className="mt-1 text-[13px] text-muted-foreground">
                      {a.id} · {a.vendor} · {money0(a.value)}
                    </p>
                    <p className="mt-2 text-[13px] leading-5 text-muted-foreground">{a.note}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className={`${card} mt-6 overflow-hidden`}>
              <div className="p-4 pb-3">
                <h3 className="text-sm font-semibold">Vendor concentration, top five</h3>
                <p className="mt-1 text-[13px] text-muted-foreground">
                  Award value year to date. Concentration on its own is not a concern; Alfie pairs
                  it with how the work was awarded.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[900px] text-sm">
                  <thead>
                    <tr className="border-t border-border text-left text-[13px] text-muted-foreground">
                      {["Vendor", "Category", "Awards", "Award value", "Share", "Note"].map((h) => (
                        <th key={h} className="px-4 py-2 font-medium">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {vendorConcentration.map((v) => (
                      <tr key={v.vendor} className="border-t border-border hover:bg-secondary/50">
                        <td className="px-4 py-2.5 font-medium">{v.vendor}</td>
                        <td className="px-4 py-2.5">{v.category}</td>
                        <td className="px-4 py-2.5">{v.awards}</td>
                        <td className="px-4 py-2.5">{moneyM(v.value)}</td>
                        <td className="px-4 py-2.5">{v.sharePct}%</td>
                        <td className="max-w-sm px-4 py-2.5 text-[13px] leading-5 text-muted-foreground">
                          {v.note}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mt-6">
              <SectionLabel>Expiring contracts</SectionLabel>
              <div className="mt-3 grid gap-3 lg:grid-cols-2">
                {expiringContracts.map((c) => (
                  <article key={c.name} className={`${card} p-4`}>
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-sm font-semibold">{c.name}</h4>
                      <span className="inline-flex items-center whitespace-nowrap rounded-full bg-secondary px-2 py-0.5 text-[13px] font-medium text-muted-foreground">
                        {c.renewal}
                      </span>
                    </div>
                    <p className="mt-1 text-[13px] text-muted-foreground">
                      {c.vendor} · {c.department} · expires {c.expiry} · {money0(c.annualValue)} a year
                    </p>
                    <p className="mt-2 text-[13px] leading-5 text-muted-foreground">{c.note}</p>
                  </article>
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </AppShell>
  );
}
