import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Plus,
  CircleDollarSign,
  ClipboardCheck,
  FileBarChart,
  Landmark,
  Pickaxe,
  Receipt,
  Sparkle,
  TrendingUp,
  Wallet,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

/* Mining 2 home, work first: filter column and compact work
   cards open the page, Alfie on demand through the top search
   and the Ask Alfie action. No image tiles. Layout from the
   reference, content all Aurora Ridge work. Semantic tokens,
   day and night. */

interface WorkItem {
  id: string;
  name: string;
  detail: string;
  amount: number;
  amountLabel: string;
  tile: string;
  icon: LucideIcon;
  site: string;
  module: string;
  status: "Needs you" | "In progress" | "With you";
  source: string;
  to: string;
}

const ITEMS: WorkItem[] = [
  { id: "1", name: "JE-2026-0874 · JV statement difference", detail: "Copperline JV · CFO approval after your review", amount: 253500, amountLabel: "$253.5K", tile: "#c5cbe8", icon: BookOpen, site: "Copperline JV", module: "Accounting", status: "Needs you", source: "SAP S/4HANA", to: "/accounting" },
  { id: "2", name: "BILL-5108 · Summit Drilling", detail: "Holdback $17,900 · drilling quantity variance", amount: 386200, amountLabel: "$386.2K", tile: "#b9c8e8", icon: Receipt, site: "Keno Ridge", module: "Payables", status: "Needs you", source: "SAP S/4HANA", to: "/payables" },
  { id: "3", name: "Copperline expansion · forecast at completion", detail: "Budget $128.0M · 40% JV share", amount: 131500000, amountLabel: "$131.5M", tile: "#e8b4b4", icon: Pickaxe, site: "Copperline JV", module: "Capital Projects", status: "In progress", source: "Operator statements", to: "/projects" },
  { id: "4", name: "FR-2026-008 · Production guidance", detail: "Guidance raised from 84,000 oz", amount: 86500, amountLabel: "86,500 oz", tile: "#a8d8d8", icon: TrendingUp, site: "All sites", module: "Planning", status: "Needs you", source: "Site actuals", to: "/planning/reviews" },
  { id: "5", name: "November close · site subledgers", detail: "Stockpile difference $94,600 waits on survey", amount: 94600, amountLabel: "12 of 71 tasks", tile: "#f2c9a0", icon: ClipboardCheck, site: "Keno Ridge", module: "Close", status: "Needs you", source: "SAP S/4HANA", to: "/close" },
  { id: "6", name: "Royalty accrual · October production", detail: "Provincial royalty · filed", amount: 1240000, amountLabel: "$1.24M", tile: "#a8d8d8", icon: Landmark, site: "Sagebrush", module: "Royalties", status: "With you", source: "Site actuals", to: "/royalties" },
  { id: "7", name: "Duplicate explosives bill · held", detail: "Northern Explosives Ltd. · held by Alfie", amount: 48200, amountLabel: "$48.2K", tile: "#f7d154", icon: Sparkle, site: "Sagebrush", module: "Payables", status: "Needs you", source: "SAP S/4HANA", to: "/payables" },
  { id: "8", name: "Refinery assay dispute · AR over 60", detail: "One dispute · assay pending", amount: 196000, amountLabel: "$196K", tile: "#cfe3e8", icon: CircleDollarSign, site: "All sites", module: "Receivables", status: "Needs you", source: "SAP S/4HANA", to: "/receivables" },
  { id: "9", name: "AISC per ounce · October analysis", detail: "Planning · completed 26 minutes ago", amount: 0, amountLabel: "Complete", tile: "#d9c7e7", icon: FileBarChart, site: "All sites", module: "Planning", status: "With you", source: "Site actuals", to: "/planning" },
  { id: "10", name: "Bank and control accounts · reconciled", detail: "Treasury · 1 hour ago", amount: 0, amountLabel: "20 of 29", tile: "#b7e3c0", icon: Wallet, site: "All sites", module: "Reconciliations", status: "Needs you", source: "Bank feeds", to: "/reconciliations" },
  { id: "11", name: "Site actuals · 5 anomalies flagged", detail: "Accounting · 3 hours ago", amount: 0, amountLabel: "5 flagged", tile: "#f4c6c6", icon: Sparkle, site: "Keno Ridge", module: "Accounting", status: "Needs you", source: "Site actuals", to: "/accounting" },
  { id: "12", name: "13 week cash forecast", detail: "7 accounts · CAD equivalent", amount: 58600000, amountLabel: "$58.6M", tile: "#c5cbe8", icon: TrendingUp, site: "All sites", module: "Treasury", status: "With you", source: "Bank feeds", to: "/treasury" },
];

function FilterSection({ title, children, open = true }: { title: string; children?: React.ReactNode; open?: boolean }) {
  const [isOpen, setIsOpen] = useState(open);
  return (
    <div className="border-b border-border py-3">
      <button type="button" onClick={() => setIsOpen(!isOpen)} className="flex w-full items-center justify-between text-sm font-semibold">
        {title}
        <ChevronDown className={`size-4 text-muted-foreground transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>
      {isOpen && children ? <div className="mt-3">{children}</div> : null}
    </div>
  );
}

const quickActions: readonly (readonly [string, string])[] = [
  ["Prepare a Journal Entry", "/accounting"],
  ["Review Bills for Approval", "/payables"],
  ["Run Close Checklist", "/close"],
  ["Generate Report", "/reports"],
  ["View Cash Forecast", "/treasury"],
];

export function MiningHome() {
  const [actionsOpen, setActionsOpen] = useState(true);
  const [filtersOpen, setFiltersOpen] = useState(true);
  useEffect(() => {
    try {
      setActionsOpen(window.localStorage.getItem("alfie.mining2.actions") !== "closed");
      setFiltersOpen(window.localStorage.getItem("alfie.mining2.filters") !== "closed");
    } catch {
      setActionsOpen(true);
    }
  }, []);
  const toggleFilters = () => {
    setFiltersOpen((current) => {
      window.localStorage.setItem("alfie.mining2.filters", current ? "closed" : "open");
      return !current;
    });
  };
  const toggleActions = () => {
    setActionsOpen((current) => {
      window.localStorage.setItem("alfie.mining2.actions", current ? "closed" : "open");
      return !current;
    });
  };
  const [status, setStatus] = useState<"All" | WorkItem["status"]>("Needs you");
  const [site, setSite] = useState("All sites");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("low");
  const [min, setMin] = useState("1");
  const [max, setMax] = useState("100");
  const [applied, setApplied] = useState<[number, number]>([0, Number.MAX_SAFE_INTEGER]);
  const [sources, setSources] = useState<Record<string, boolean>>({
    "SAP S/4HANA": true,
    "Site actuals": true,
    "Operator statements": true,
    "Bank feeds": true,
  });

  const sites = ["All sites", "Keno Ridge", "Sagebrush", "Copperline JV"];
  const visible = useMemo(() => {
    const list = ITEMS.filter(
      (i) =>
        (status === "All" || i.status === status) &&
        (site === "All sites" || i.site === site || i.site === "All sites") &&
        sources[i.source] &&
        i.amount >= applied[0] &&
        i.amount <= applied[1] &&
        (i.name + i.site + i.module).toLowerCase().includes(query.trim().toLowerCase()),
    );
    return [...list].sort((a, b) => (sort === "low" ? a.amount - b.amount : b.amount - a.amount));
  }, [status, site, sources, applied, query, sort]);

  const sourceCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    ITEMS.forEach((i) => {
      counts[i.source] = (counts[i.source] ?? 0) + 1;
    });
    return counts;
  }, []);

  const clearAll = () => {
    setStatus("All");
    setSite("All sites");
    setQuery("");
    setApplied([0, Number.MAX_SAFE_INTEGER]);
  };

  return (
    <div className="flex min-h-full">
      {/* Filter column */}
      {filtersOpen ? (
      <aside className="hidden w-[250px] shrink-0 border-r border-border px-4 py-3 lg:block">
        <div className="flex items-center justify-between pb-1">
          <p className="text-sm font-semibold">Filters</p>
          <button
            type="button"
            onClick={toggleFilters}
            title="Collapse filters"
            aria-label="Collapse filters"
            aria-expanded={filtersOpen}
            className="flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <ChevronLeft className="size-4" />
          </button>
        </div>
        <FilterSection title="Status">
          <div className="flex flex-wrap gap-1.5">
            {(["All", "Needs you", "With you"] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatus(s)}
                className={`rounded-md px-2.5 py-1 text-[13px] font-medium transition-colors ${status === s ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                {s}
              </button>
            ))}
          </div>
        </FilterSection>
        <FilterSection title="Site">
          <div className="space-y-1">
            {sites.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSite(s)}
                className={`flex w-full items-center justify-between rounded-md px-2 py-1.5 text-[13px] transition-colors hover:bg-secondary/60 ${site === s ? "bg-secondary font-medium text-foreground" : "text-muted-foreground"}`}
              >
                {s}
                <span>{s === "All sites" ? ITEMS.length : ITEMS.filter((i) => i.site === s).length}</span>
              </button>
            ))}
          </div>
        </FilterSection>
        <FilterSection title="Amount">
          <div className="flex items-center gap-2">
            <input value={min} onChange={(e) => setMin(e.target.value)} className="h-8 w-full rounded-md border border-border bg-secondary/50 px-2 text-[13px] outline-none" aria-label="Minimum amount in thousands" />
            <span className="text-muted-foreground">to</span>
            <input value={max} onChange={(e) => setMax(e.target.value)} className="h-8 w-full rounded-md border border-border bg-secondary/50 px-2 text-[13px] outline-none" aria-label="Maximum amount in thousands" />
          </div>
          <p className="mt-1.5 text-[12px] text-muted-foreground">Thousands of CAD</p>
          <button type="button" onClick={() => setApplied([(Number(min) || 0) * 1000, (Number(max) || 0) * 1000])} className="mt-2 h-8 w-full rounded-md bg-secondary text-[13px] font-medium hover:bg-secondary/70">
            Apply
          </button>
        </FilterSection>
        <FilterSection title="Sources">
          <div className="space-y-2">
            {Object.keys(sources).map((source) => (
              <label key={source} className="flex cursor-pointer items-center gap-2 text-[13px]">
                <input type="checkbox" checked={sources[source]} onChange={(e) => setSources({ ...sources, [source]: e.target.checked })} className="size-3.5 accent-current" />
                <span className="flex-1">{source}</span>
                <span className="text-muted-foreground">{sourceCounts[source] ?? 0}</span>
              </label>
            ))}
          </div>
        </FilterSection>
        <FilterSection title="Module">
          <div className="space-y-2 text-[13px] text-muted-foreground">
            {Array.from(new Set(ITEMS.map((i) => i.module))).map((module) => (
              <button key={module} type="button" onClick={() => setQuery(module)} className="flex w-full items-center justify-between hover:text-foreground">
                <span>{module}</span>
                <span>{ITEMS.filter((i) => i.module === module).length}</span>
              </button>
            ))}
          </div>
        </FilterSection>
      </aside>
      ) : (
        <div className="hidden shrink-0 border-r border-border px-1.5 py-3 lg:block">
          <button
            type="button"
            onClick={toggleFilters}
            title="Expand filters"
            aria-label="Expand filters"
            aria-expanded={filtersOpen}
            className="flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      )}

      {/* Work grid */}
      <section className="min-w-0 flex-1 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <p className="flex-1 text-sm font-semibold">Your queue</p>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="select-chevron h-8 rounded-md border border-border bg-secondary/50 pl-2 text-[13px] outline-none" aria-label="Sort work items">
            <option value="low">Amount low to high</option>
            <option value="high">Amount high to low</option>
          </select>
          <Link to="/planning" className="flex h-8 items-center gap-1.5 rounded-md border border-border px-3 text-[13px] font-medium hover:bg-secondary/60">
            <TrendingUp className="size-3.5" /> Insights
          </Link>
        </div>

        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          {status !== "All" ? (
            <button type="button" onClick={() => setStatus("All")} className="flex items-center gap-1.5 rounded-md bg-secondary px-2.5 py-1 text-[13px] font-medium">
              {status} <X className="size-3 text-muted-foreground" />
            </button>
          ) : null}
          {site !== "All sites" ? (
            <button type="button" onClick={() => setSite("All sites")} className="flex items-center gap-1.5 rounded-md bg-secondary px-2.5 py-1 text-[13px] font-medium">
              {site} <X className="size-3 text-muted-foreground" />
            </button>
          ) : null}
          <span className="flex items-center gap-1.5 rounded-md bg-secondary px-2.5 py-1 text-[13px] font-medium">
            Amount: {min} to {max}K CAD
            <button type="button" onClick={() => setApplied([0, Number.MAX_SAFE_INTEGER])} aria-label="Clear amount filter">
              <X className="size-3 text-muted-foreground" />
            </button>
          </span>
          {query ? (
            <button type="button" onClick={() => setQuery("")} className="flex items-center gap-1.5 rounded-md bg-secondary px-2.5 py-1 text-[13px] font-medium">
              {query} <X className="size-3 text-muted-foreground" />
            </button>
          ) : null}
          <button type="button" onClick={clearAll} className="px-2 py-1 text-[13px] font-medium text-muted-foreground hover:text-foreground">
            Clear
          </button>
        </div>

        <p className="mt-3 text-[12px] font-medium uppercase tracking-wide text-muted-foreground">
          {visible.length} work items
        </p>

        <div className="mt-2.5 grid grid-cols-2 gap-3.5 pb-4 xl:grid-cols-4">
          {visible.map((item) => (
            <Link key={item.id} to={item.to} className="flex flex-col rounded-[10px] border border-border bg-card p-3.5 transition-colors hover:bg-secondary/40">
              <div className="flex items-center gap-2">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-md" style={{ backgroundColor: item.tile }}>
                  <item.icon className="size-4" style={{ color: "rgba(20,24,32,0.82)" }} strokeWidth={1.7} />
                </span>
                <p className="min-w-0 flex-1 truncate text-[12px] font-medium uppercase tracking-wide text-muted-foreground">
                  {item.module} · {item.site}
                </p>
                <span className={`shrink-0 rounded-full px-2 py-0.5 text-[12px] font-medium ${item.status === "Needs you" ? "bg-status-paused text-status-paused-foreground" : "bg-secondary text-secondary-foreground"}`}>
                  {item.status}
                </span>
              </div>
              <p className="mt-3 line-clamp-2 min-h-10 text-sm font-semibold leading-5">{item.name}</p>
              <p className="mt-2 text-lg font-semibold leading-none">{item.amountLabel}</p>
              <p className="mt-2 line-clamp-2 text-[13px] leading-5 text-muted-foreground">{item.detail}</p>
            </Link>
          ))}
          {visible.length === 0 ? (
            <p className="col-span-full py-16 text-center text-sm text-muted-foreground">No work items match these filters. Clear them to see the full queue.</p>
          ) : null}
        </div>

        {/* Action bar */}
        <div className="sticky bottom-0 flex items-center gap-2.5 border-t border-border bg-background py-2.5">
          <div className="flex overflow-hidden rounded-md border border-border">
            <button type="button" className="bg-secondary px-4 py-1.5 text-[13px] font-medium">Approve</button>
            <button type="button" className="px-4 py-1.5 text-[13px] font-medium text-muted-foreground">Hold</button>
          </div>
          <Link to="/chats" className="rounded-md border border-border px-4 py-1.5 text-[13px] font-medium hover:bg-secondary/60">
            Ask Alfie about selection
          </Link>
          <Link to="/payables" className="rounded-md bg-primary px-4 py-1.5 text-[13px] font-semibold text-primary-foreground">
            Approve top item
          </Link>
        </div>
      </section>

      {/* Quick actions rail, collapsible */}
      {actionsOpen ? (
        <aside className="hidden w-[230px] shrink-0 border-l border-border px-4 py-3 xl:block" aria-label="Quick actions">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold">Quick actions</p>
            <button
              type="button"
              onClick={toggleActions}
              title="Collapse quick actions"
              aria-label="Collapse quick actions"
              aria-expanded={actionsOpen}
              className="flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
          <div className="mt-2 space-y-0.5">
            {quickActions.map(([label, to]) => (
              <Link
                key={label}
                to={to}
                className="flex items-center gap-2 rounded-md px-2 py-1.5 text-[13px] text-muted-foreground transition-colors hover:bg-secondary/60 hover:text-foreground"
              >
                <Plus className="size-3.5 shrink-0" />
                {label}
              </Link>
            ))}
          </div>
        </aside>
      ) : (
        <div className="hidden shrink-0 border-l border-border px-1.5 py-3 xl:block">
          <button
            type="button"
            onClick={toggleActions}
            title="Expand quick actions"
            aria-label="Expand quick actions"
            aria-expanded={actionsOpen}
            className="flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <ChevronLeft className="size-4" />
          </button>
        </div>
      )}
    </div>
  );
}
