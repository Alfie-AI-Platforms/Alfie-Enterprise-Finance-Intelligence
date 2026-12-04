import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Info } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { AlfieChip, PageHeader, SectionLabel } from "@/components/alfie-ui";
import { Button } from "@/components/ui/button";
import {
  alfieContractNotes,
  contractClaims,
  contractRegisters,
  contractsFlagship,
  contractsSummary,
  lienNotice,
  moduleAvailable,
} from "@/lib/contracts-data";
import { WORKSPACES, activeWorkspace } from "@/lib/workspace";

export const Route = createFileRoute("/contracts")({
  head: () => ({
    meta: [
      { title: "Contracts | Alfie Enterprise Finance" },
      {
        name: "description",
        content:
          "Contracts and change orders for the Construction workspace: approved and pending change order registers by job, potential claims and the Harbourview lien deadline.",
      },
      { property: "og:title", content: "Contracts | Alfie Enterprise Finance" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: ContractsPage,
});

const card = "rounded-2xl border border-border bg-card";

const money0 = (n: number) => `$${n.toLocaleString("en-US")}`;

function Badge({ status }: { status: string }) {
  const tone =
    status === "Correction prepared" ||
    status === "Priced, awaiting owner approval" ||
    status === "Pending approval"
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
        Contracts is part of the {pack.industry} industry pack
      </h3>
      <p className="mt-2 max-w-2xl text-[13px] leading-5 text-muted-foreground">
        This module is included in the {pack.industry} pack, shown in the {pack.company} workspace,
        and is not included in the {activeWorkspace.company} workspace. Industry modules are
        configured per client at onboarding; the core finance modules in this workspace are
        unchanged.
      </p>
      <p className="mt-2 max-w-2xl text-[13px] leading-5 text-muted-foreground">
        Use the workspace switcher at the top of the sidebar to open the {pack.companyShort}{" "}
        workspace and see Contracts with its sample data.
      </p>
    </section>
  );
}

function ContractsPage() {
  const navigate = useNavigate();
  const open = (q: string) => navigate({ to: "/planning/analysis", search: { q } });

  return (
    <AppShell>
      <div className="mx-auto max-w-7xl px-5 pb-12 pt-8 lg:px-10">
        <PageHeader
          title="Contracts"
          description={
            moduleAvailable
              ? "Change order registers by job for Ridgeline Construction Group, with pending approvals, potential claims and the Harbourview lien deadline."
              : "Contracts and change orders. This module belongs to an industry pack."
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
                [
                  "Approved change orders",
                  `${contractsSummary.approvedValue} · ${contractsSummary.approvedCount} orders`,
                ],
                [
                  "Pending change orders",
                  `${contractsSummary.pendingValue} · ${contractsSummary.pendingCount} orders`,
                ],
                ["Potential claims", contractsSummary.potentialClaims],
                ["Harbourview lien deadline", contractsSummary.lienDeadline],
              ].map(([label, value]) => (
                <div key={label} className="bg-card p-4">
                  <p className="text-[13px] font-medium text-muted-foreground">{label}</p>
                  <p className="mt-1.5 text-xl font-semibold">{value}</p>
                </div>
              ))}
            </div>
            <p className="mt-2 text-[13px] text-muted-foreground">{contractsSummary.note}</p>

            <section className={`${card} mt-4 p-4`}>
              <div className="flex items-center gap-2">
                <AlfieChip />
                <h3 className="text-sm font-semibold">What Alfie found this month</h3>
              </div>
              <ul className="mt-2.5 space-y-2">
                {alfieContractNotes.map((n) => (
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
                    open("Which pending change orders have work performed against them, and how is each one recognized?")
                  }
                >
                  Review pending change orders
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <Link to="/wip">See the effect on the WIP schedule</Link>
                </Button>
              </div>
            </section>

            <section className="mt-6">
              <SectionLabel>Flagship item</SectionLabel>
              <article className={`${card} mt-3 p-4`}>
                <div className="flex flex-wrap items-center gap-2">
                  <AlfieChip />
                  <h3 className="text-sm font-semibold">{contractsFlagship.title}</h3>
                  <Badge status={contractsFlagship.status} />
                </div>
                <p className="mt-3 max-w-3xl text-[13px] leading-5 text-muted-foreground">
                  {contractsFlagship.intro}
                </p>
                <ul className="mt-2.5 list-disc space-y-2 pl-5">
                  {contractsFlagship.points.map((p) => (
                    <li key={p} className="max-w-3xl text-[13px] leading-5 text-muted-foreground">
                      {p}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-[13px] text-muted-foreground">
                  Sources: {contractsFlagship.sources.join(" · ")}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button size="sm" asChild>
                    <Link to="/accounting/$entryId" params={{ entryId: contractsFlagship.entryId }}>
                      Open {contractsFlagship.entryId}
                    </Link>
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <Link to="/wip">Open the WIP schedule</Link>
                  </Button>
                </div>
              </article>
            </section>

            <section className="mt-6">
              <SectionLabel>Change order registers, by job</SectionLabel>
              <div className="mt-3 space-y-4">
                {contractRegisters.map((reg) => {
                  const approved = reg.orders
                    .filter((o) => o.status === "Approved")
                    .reduce((s, o) => s + o.amount, 0);
                  const pending = reg.orders
                    .filter((o) => o.status !== "Approved")
                    .reduce((s, o) => s + o.amount, 0);
                  return (
                    <section key={reg.jobId} className={`${card} overflow-hidden`}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 p-4 pb-3">
                        <div>
                          <h3 className="text-sm font-semibold">{reg.jobName}</h3>
                          <p className="mt-1 text-[13px] text-muted-foreground">
                            {reg.jobId} · {reg.owner} · Revised contract {money0(reg.contractValue)}
                          </p>
                        </div>
                        <p className="text-[13px] text-muted-foreground">
                          Approved {money0(approved)}
                          {pending ? ` · Pending ${money0(pending)}` : ""}
                        </p>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[800px] text-sm">
                          <thead>
                            <tr className="border-t border-border text-left text-[13px] text-muted-foreground">
                              {["Change order", "Description", "Amount", "Status"].map((h) => (
                                <th key={h} className="px-4 py-2 font-medium">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {reg.orders.map((o) => (
                              <tr key={o.id} className="border-t border-border hover:bg-secondary/50">
                                <td className="px-4 py-2.5 font-medium">{o.id}</td>
                                <td className="px-4 py-2.5">
                                  {o.description}
                                  {o.note ? (
                                    <span className="block max-w-xl text-[13px] leading-5 text-muted-foreground">
                                      {o.note}
                                    </span>
                                  ) : null}
                                </td>
                                <td className="px-4 py-2.5">{money0(o.amount)}</td>
                                <td className="px-4 py-2.5">
                                  <Badge status={o.status} />
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </section>
                  );
                })}
              </div>
            </section>

            <section className="mt-6">
              <SectionLabel>Potential claims, not recognized</SectionLabel>
              <div className="mt-3 grid gap-3 lg:grid-cols-2">
                {contractClaims.map((c) => (
                  <article key={c.id} className={`${card} p-4`}>
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-sm font-semibold">
                        {c.id} · {money0(c.amount)}
                      </h4>
                      <Badge status={c.status} />
                    </div>
                    <p className="mt-1 text-[13px] text-muted-foreground">
                      {c.jobId} · {c.jobName}
                    </p>
                    <p className="mt-2 text-[13px] leading-5 text-muted-foreground">
                      {c.description}. {c.note}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            <section className="mt-6">
              <SectionLabel>Lien deadline</SectionLabel>
              <article className={`${card} mt-3 p-4`}>
                <div className="flex flex-wrap items-center gap-2">
                  <AlfieChip />
                  <h3 className="text-sm font-semibold">
                    {lienNotice.jobName}, lien preservation by {lienNotice.deadline}
                  </h3>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-3">
                  {[
                    ["Amount in arrears", lienNotice.amount],
                    ["Preservation deadline", lienNotice.deadline],
                    ["Governing statute", lienNotice.act],
                  ].map(([label, value]) => (
                    <div key={label} className="bg-card p-4">
                      <p className="text-[13px] font-medium text-muted-foreground">{label}</p>
                      <p className="mt-1.5 text-xl font-semibold">{value}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-3 max-w-3xl text-[13px] leading-5 text-muted-foreground">
                  {lienNotice.note}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button variant="outline" size="sm" asChild>
                    <Link to="/receivables">Open the Harbourview balance in Receivables</Link>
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
