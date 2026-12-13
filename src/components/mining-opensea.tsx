import { Link } from "@tanstack/react-router";
import {
  Anchor,
  BadgeCheck,
  BarChart3,
  Bell,
  BookOpen,
  ChevronDown,
  ChevronsLeft,
  CircleDollarSign,
  ClipboardCheck,
  Compass,
  FileBarChart,
  Gem,
  Globe,
  Grid2x2,
  Info,
  Landmark,
  LayoutGrid,
  List,
  Mountain,
  Pickaxe,
  Receipt,
  Rows3,
  Search,
  Settings,
  SlidersHorizontal,
  Sparkle,
  Star,
  TrendingUp,
  Wallet,
  X,
  type LucideIcon,
} from "lucide-react";
import { useMemo, useState } from "react";

/* Mining workspace test: the OpenSea collection layout copied to
   the letter, same chrome, same positioning, same text scale.
   Side icon rail, top search bar, collection header with stats,
   tabs, filter column, item grid, bottom action bar and status
   footer. Content is Aurora Ridge mining data. Test scope is the
   mining home only; other workspaces keep the current shell. */

const BG = "#0b0e13";
const PANEL = "#151a22";
const PANEL2 = "#1a2029";
const BORDER = "#21262f";
const TEXT = "#e6e8eb";
const MUTED = "#8b949e";
const BLUE = "#2081e2";
const GREEN = "#34c77b";

interface Item {
  id: string;
  name: string;
  rank: string;
  amount: number;
  price: string;
  last: string;
  tile: string;
  icon: LucideIcon;
  site: string;
  type: string;
  status: "Needs you" | "In progress" | "Owned by you";
  source: string;
  to: string;
}

const ITEMS: Item[] = [
  { id: "1", name: "JE-2026-0874 · JV statement difference", rank: "#3,398", amount: 253500, price: "$253.5K", last: "Copperline JV · CFO approval", tile: "#c5cbe8", icon: BookOpen, site: "Copperline JV", type: "Accounting", status: "Needs you", source: "SAP S/4HANA", to: "/accounting" },
  { id: "2", name: "BILL-5108 · Summit Drilling", rank: "#5,984", amount: 386200, price: "$386.2K", last: "Holdback $17,900 · quantity variance", tile: "#b9c8e8", icon: Receipt, site: "Keno Ridge", type: "Payables", status: "Needs you", source: "SAP S/4HANA", to: "/payables" },
  { id: "3", name: "Copperline expansion · forecast at completion", rank: "#4,433", amount: 131500000, price: "$131.5M", last: "Budget $128.0M · 40% JV share", tile: "#e23b3b", icon: Pickaxe, site: "Copperline JV", type: "Capital Projects", status: "In progress", source: "Operator statements", to: "/projects" },
  { id: "4", name: "FR-2026-008 · Production guidance", rank: "#4,229", amount: 86500, price: "86,500 oz", last: "Guidance raised from 84,000 oz", tile: "#a8d8d8", icon: TrendingUp, site: "All sites", type: "Planning", status: "Needs you", source: "Site actuals", to: "/planning/reviews" },
  { id: "5", name: "November close · site subledgers", rank: "#2,104", amount: 94600, price: "12 of 71", last: "Stockpile difference $94,600", tile: "#f2a65a", icon: ClipboardCheck, site: "Keno Ridge", type: "Close", status: "Needs you", source: "SAP S/4HANA", to: "/close" },
  { id: "6", name: "Royalty accrual · October production", rank: "#6,812", amount: 1240000, price: "$1.24M", last: "Provincial royalty · filed", tile: "#a8d8d8", icon: Landmark, site: "Sagebrush", type: "Royalties", status: "Owned by you", source: "Site actuals", to: "/royalties" },
  { id: "7", name: "Duplicate explosives bill · held", rank: "#1,077", amount: 48200, price: "$48.2K", last: "Northern Explosives Ltd. · held by Alfie", tile: "#f7d154", icon: Sparkle, site: "Sagebrush", type: "Payables", status: "Needs you", source: "SAP S/4HANA", to: "/payables" },
  { id: "8", name: "Refinery assay dispute · AR over 60", rank: "#7,540", amount: 196000, price: "$196K", last: "One dispute · assay pending", tile: "#cfe3e8", icon: CircleDollarSign, site: "All sites", type: "Receivables", status: "Needs you", source: "SAP S/4HANA", to: "/receivables" },
  { id: "9", name: "AISC per ounce · October analysis", rank: "#3,002", amount: 0, price: "Complete", last: "Planning · 26 minutes ago", tile: "#d9c7e7", icon: FileBarChart, site: "All sites", type: "Planning", status: "Owned by you", source: "Site actuals", to: "/planning" },
  { id: "10", name: "Bank and control accounts · reconciled", rank: "#5,311", amount: 0, price: "20 of 29", last: "Treasury · 1 hour ago", tile: "#b7e3c0", icon: Wallet, site: "All sites", type: "Treasury", status: "Needs you", source: "Bank feeds", to: "/reconciliations" },
  { id: "11", name: "Site actuals · 5 anomalies flagged", rank: "#4,906", amount: 0, price: "5 flagged", last: "Accounting · 3 hours ago", tile: "#f4c6c6", icon: BarChart3, site: "Keno Ridge", type: "Accounting", status: "Needs you", source: "Site actuals", to: "/accounting" },
  { id: "12", name: "13 week cash forecast", rank: "#2,688", amount: 58600000, price: "$58.6M", last: "7 accounts · CAD equivalent", tile: "#c5cbe8", icon: TrendingUp, site: "All sites", type: "Treasury", status: "Owned by you", source: "Bank feeds", to: "/planning" },
];

const RAIL: { icon: LucideIcon; label: string; active?: boolean }[] = [
  { icon: Compass, label: "Explore", active: true },
  { icon: LayoutGrid, label: "Workspaces" },
  { icon: Gem, label: "Projects" },
  { icon: BarChart3, label: "Planning" },
  { icon: Anchor, label: "Treasury" },
  { icon: Wallet, label: "Payables" },
  { icon: Settings, label: "Settings" },
];

const TABS: { label: string; to: string; active?: boolean }[] = [
  { label: "Explore", to: "/" },
  { label: "Items", to: "/", active: true },
  { label: "Accounting", to: "/accounting" },
  { label: "Payables", to: "/payables" },
  { label: "Close", to: "/close" },
  { label: "Projects", to: "/projects" },
  { label: "Royalties", to: "/royalties" },
  { label: "About", to: "/reports" },
];

const STATS: { label: string; value: string; tone?: string }[] = [
  { label: "Cash Position", value: "$58.6M" },
  { label: "1D Cash %", value: "+0.4%", tone: GREEN },
  { label: "Top Approval", value: "$386.2K" },
  { label: "AP Due", value: "$3.46M" },
  { label: "AR Over 60", value: "$196K" },
  { label: "Open Items (Unique)", value: "74 (59.5%)" },
];

function FilterSection({ title, children, open = true }: { title: string; children?: React.ReactNode; open?: boolean }) {
  const [isOpen, setIsOpen] = useState(open);
  return (
    <div className="border-b py-3" style={{ borderColor: BORDER }}>
      <button type="button" onClick={() => setIsOpen(!isOpen)} className="flex w-full items-center justify-between text-[13px] font-semibold" style={{ color: TEXT }}>
        {title}
        <ChevronDown className={`size-4 transition-transform ${isOpen ? "rotate-180" : ""}`} style={{ color: MUTED }} />
      </button>
      {isOpen && children ? <div className="mt-3">{children}</div> : null}
    </div>
  );
}

export function MiningOpenSea() {
  const [status, setStatus] = useState<"All" | Item["status"]>("Needs you");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("low");
  const [min, setMin] = useState("1");
  const [max, setMax] = useState("100");
  const [applied, setApplied] = useState<[number, number]>([0, Number.MAX_SAFE_INTEGER]);
  const [sources, setSources] = useState<Record<string, boolean>>({ "SAP S/4HANA": true, "Site actuals": true, "Operator statements": true, "Bank feeds": true });

  const visible = useMemo(() => {
    const list = ITEMS.filter(
      (i) =>
        (status === "All" || i.status === status) &&
        sources[i.source] &&
        i.amount >= applied[0] &&
        i.amount <= applied[1] &&
        (i.name + i.site + i.type).toLowerCase().includes(query.trim().toLowerCase()),
    );
    return [...list].sort((a, b) => (sort === "low" ? a.amount - b.amount : b.amount - a.amount));
  }, [status, sources, applied, query, sort]);

  const sourceCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    ITEMS.forEach((i) => { counts[i.source] = (counts[i.source] ?? 0) + 1; });
    return counts;
  }, []);

  return (
    <div className="flex h-screen w-full overflow-hidden text-[13px]" style={{ backgroundColor: BG, color: TEXT, fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif" }}>
      {/* Side icon rail */}
      <aside className="flex w-11 shrink-0 flex-col items-center border-r py-2.5" style={{ borderColor: BORDER, backgroundColor: BG }}>
        <div className="flex size-7 items-center justify-center rounded-full" style={{ backgroundColor: BLUE }}>
          <Mountain className="size-4 text-white" />
        </div>
        <nav className="mt-5 flex flex-col items-center gap-1">
          {RAIL.map((item) => (
            <button key={item.label} type="button" title={item.label} className="flex size-8 items-center justify-center rounded-lg transition-colors hover:bg-white/[0.06]" style={{ color: item.active ? TEXT : MUTED, backgroundColor: item.active ? PANEL2 : "transparent" }}>
              <item.icon className="size-[18px]" strokeWidth={1.8} />
            </button>
          ))}
        </nav>
        <div className="mt-auto flex flex-col items-center gap-2">
          <button type="button" title="Notifications" className="flex size-8 items-center justify-center rounded-lg hover:bg-white/[0.06]" style={{ color: MUTED }}>
            <Bell className="size-[18px]" strokeWidth={1.8} />
          </button>
          <div className="flex size-7 items-center justify-center rounded-full text-[10px] font-semibold text-white" style={{ backgroundColor: "#7c5cd6" }}>CD</div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar, search bar in the same position */}
        <header className="flex h-11 shrink-0 items-center gap-4 border-b px-3" style={{ borderColor: BORDER }}>
          <label className="flex h-[30px] w-[36%] min-w-[220px] items-center gap-2 rounded-lg px-3" style={{ backgroundColor: PANEL, border: `1px solid ${BORDER}` }}>
            <Search className="size-3.5 shrink-0" style={{ color: MUTED }} />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search Alfie" className="w-full bg-transparent text-[13px] outline-none placeholder:text-[#8b949e]" />
            <kbd className="rounded px-1 text-[11px]" style={{ backgroundColor: PANEL2, color: MUTED }}>/</kbd>
          </label>
          <div className="ml-auto flex items-center gap-5">
            <span className="text-[13px] font-medium">$58.6M</span>
            <button type="button" className="flex items-center gap-2">
              <span className="flex size-6 items-center justify-center rounded-full text-[9px] font-semibold text-white" style={{ backgroundColor: "#7c5cd6" }}>CD</span>
              <span className="text-[13px] font-medium">claire.dubois</span>
              <ChevronDown className="size-3.5" style={{ color: MUTED }} />
            </button>
          </div>
        </header>

        {/* Collection header */}
        <section className="shrink-0 px-4 pt-3.5">
          <div className="flex flex-wrap items-start gap-6">
            <div className="min-w-[320px]">
              <div className="flex items-center gap-2.5">
                <div className="flex size-9 items-center justify-center rounded-lg" style={{ backgroundColor: "#e8e4d8" }}>
                  <Mountain className="size-5" style={{ color: "#5b4a2f" }} />
                </div>
                <h1 className="text-[17px] font-semibold leading-none">Aurora Ridge Resources</h1>
                <BadgeCheck className="size-4" style={{ color: BLUE }} />
                <Star className="size-4" style={{ color: "#f5c518" }} fill="#f5c518" />
                <span className="ml-2 flex items-center gap-3" style={{ color: MUTED }}>
                  <Info className="size-4" />
                  <BookOpen className="size-4" />
                  <Grid2x2 className="size-4" />
                  <Globe className="size-4" />
                  <X className="size-4" />
                  <span className="text-[13px]">···</span>
                </span>
              </div>
              <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] font-medium uppercase tracking-wide" style={{ color: MUTED }}>
                <span>By <span style={{ color: TEXT }}>AuroraRidge</span></span>
                <span className="rounded px-1.5 py-0.5" style={{ backgroundColor: PANEL2 }}>SAP S/4HANA</span>
                <span>◆ 3 Sites</span>
                <span>Nov 2026</span>
                <span className="rounded px-1.5 py-0.5" style={{ backgroundColor: PANEL2 }}>Mining</span>
                <span className="rounded px-1.5 py-0.5" style={{ backgroundColor: PANEL2 }}>JV 40%</span>
              </p>
            </div>
            <div className="ml-auto flex items-start gap-7">
              {STATS.map((stat) => (
                <div key={stat.label} className="text-right">
                  <p className="text-[9px] font-medium uppercase tracking-wide" style={{ color: MUTED }}>{stat.label}</p>
                  <p className="mt-1 text-[13px] font-semibold" style={{ color: stat.tone ?? TEXT }}>{stat.value}</p>
                </div>
              ))}
              <button type="button" className="mt-1" style={{ color: MUTED }} title="Expand">
                <Rows3 className="size-4 rotate-45" />
              </button>
            </div>
          </div>

          <nav className="mt-3.5 flex items-center gap-5 border-b" style={{ borderColor: BORDER }}>
            {TABS.map((tab) => (
              <Link key={tab.label} to={tab.to} className="relative pb-2 text-[13px] font-medium" style={{ color: tab.active ? TEXT : MUTED }}>
                {tab.label}
                {tab.active ? <span className="absolute inset-x-0 -bottom-px h-0.5" style={{ backgroundColor: TEXT }} /> : null}
              </Link>
            ))}
          </nav>
        </section>

        {/* Body: filters + grid */}
        <div className="flex min-h-0 flex-1">
          <aside className="w-[250px] shrink-0 overflow-y-auto border-r px-4 py-3" style={{ borderColor: BORDER }}>
            <FilterSection title="Status">
              <div className="flex flex-wrap gap-1.5">
                {(["All", "Needs you", "Owned by you"] as const).map((s) => (
                  <button key={s} type="button" onClick={() => setStatus(s)} className="rounded-md px-2.5 py-1 text-[12px] font-medium" style={{ backgroundColor: status === s ? PANEL2 : "transparent", color: status === s ? TEXT : MUTED, border: `1px solid ${status === s ? BORDER : "transparent"}` }}>
                    {s === "Needs you" ? "Listed" : s}
                  </button>
                ))}
              </div>
            </FilterSection>
            <FilterSection title="Priority" open={false} />
            <FilterSection title="Amount">
              <select className="h-8 w-full rounded-md px-2 text-[12px] outline-none" style={{ backgroundColor: PANEL, border: `1px solid ${BORDER}`, color: TEXT }} aria-label="Currency">
                <option>CAD</option>
                <option>USD</option>
              </select>
              <div className="mt-2 flex items-center gap-2">
                <input value={min} onChange={(e) => setMin(e.target.value)} className="h-8 w-full rounded-md px-2 text-[12px] outline-none" style={{ backgroundColor: PANEL, border: `1px solid ${BORDER}` }} aria-label="Minimum amount in thousands" />
                <span style={{ color: MUTED }}>to</span>
                <input value={max} onChange={(e) => setMax(e.target.value)} className="h-8 w-full rounded-md px-2 text-[12px] outline-none" style={{ backgroundColor: PANEL, border: `1px solid ${BORDER}` }} aria-label="Maximum amount in thousands" />
              </div>
              <button type="button" onClick={() => setApplied([(Number(min) || 0) * 1000, (Number(max) || 0) * 1000])} className="mt-2 h-8 w-full rounded-md text-[12px] font-medium" style={{ backgroundColor: PANEL2, color: TEXT }}>
                Apply
              </button>
            </FilterSection>
            <FilterSection title="Sources">
              <div className="space-y-2">
                {Object.keys(sources).map((source) => (
                  <label key={source} className="flex cursor-pointer items-center gap-2 text-[12px]" style={{ color: MUTED }}>
                    <input type="checkbox" checked={sources[source]} onChange={(e) => setSources({ ...sources, [source]: e.target.checked })} className="size-3.5 accent-[#2081e2]" />
                    <span className="flex-1" style={{ color: TEXT }}>{source}</span>
                    <span>{sourceCounts[source] ?? 0}</span>
                  </label>
                ))}
              </div>
            </FilterSection>
            <FilterSection title="Traits">
              <div className="space-y-2.5 text-[12px]" style={{ color: MUTED }}>
                {[["Site", 3], ["Module", 8], ["Status", 3], ["Type", 9]].map(([label, count]) => (
                  <button key={label} type="button" className="flex w-full items-center justify-between">
                    <span>{label}</span>
                    <span className="flex items-center gap-1">{count} <ChevronDown className="size-3.5" /></span>
                  </button>
                ))}
              </div>
            </FilterSection>
          </aside>

          <main className="min-w-0 flex-1 overflow-y-auto px-4 py-3">
            <div className="flex items-center gap-2.5">
              <button type="button" className="flex size-8 items-center justify-center rounded-md" style={{ border: `1px solid ${BORDER}`, color: MUTED }} title="Collapse filters">
                <ChevronsLeft className="size-4" />
              </button>
              <label className="flex h-8 min-w-[180px] flex-1 items-center gap-2 rounded-md px-3" style={{ backgroundColor: PANEL, border: `1px solid ${BORDER}` }}>
                <Search className="size-3.5 shrink-0" style={{ color: MUTED }} />
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by item or trait" className="w-full bg-transparent text-[12px] outline-none placeholder:text-[#8b949e]" />
              </label>
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="h-8 rounded-md px-2 text-[12px] outline-none" style={{ backgroundColor: PANEL, border: `1px solid ${BORDER}`, color: TEXT }} aria-label="Sort items">
                <option value="low">Price low to high</option>
                <option value="high">Price high to low</option>
              </select>
              <span className="flex items-center gap-1" style={{ color: MUTED }}>
                <button type="button" className="flex size-8 items-center justify-center rounded-md" style={{ backgroundColor: PANEL2, color: TEXT }} title="Grid view"><LayoutGrid className="size-4" /></button>
                <button type="button" className="flex size-8 items-center justify-center rounded-md hover:bg-white/[0.06]" title="List view"><List className="size-4" /></button>
              </span>
              <button type="button" className="flex size-8 items-center justify-center rounded-md hover:bg-white/[0.06]" style={{ color: MUTED }} title="Settings">
                <SlidersHorizontal className="size-4" />
              </button>
              <button type="button" className="flex h-8 items-center gap-1.5 rounded-md px-3 text-[12px] font-medium" style={{ border: `1px solid ${BORDER}`, color: TEXT }}>
                <TrendingUp className="size-3.5" /> Insights
              </button>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
              {status !== "All" ? (
                <button type="button" onClick={() => setStatus("All")} className="flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[12px] font-medium" style={{ backgroundColor: PANEL2 }}>
                  Listed <X className="size-3" style={{ color: MUTED }} />
                </button>
              ) : null}
              <span className="flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[12px] font-medium" style={{ backgroundColor: PANEL2 }}>
                Amount: {min} - {max}K CAD
                <button type="button" onClick={() => setApplied([0, Number.MAX_SAFE_INTEGER])} aria-label="Clear amount filter"><X className="size-3" style={{ color: MUTED }} /></button>
              </span>
              <span className="flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[12px] font-medium" style={{ backgroundColor: PANEL2 }}>
                <span className="size-2 rounded-full" style={{ backgroundColor: BLUE }} /> Alfie
                <X className="size-3" style={{ color: MUTED }} />
              </span>
              <button type="button" onClick={() => { setStatus("All"); setQuery(""); setApplied([0, Number.MAX_SAFE_INTEGER]); }} className="px-2 py-1 text-[12px] font-medium" style={{ color: MUTED }}>
                Clear
              </button>
            </div>

            <p className="mt-3 flex items-center gap-2 text-[11px] font-medium uppercase tracking-wide" style={{ color: MUTED }}>
              <input type="checkbox" className="size-3.5 accent-[#2081e2]" aria-label="Select all items" />
              {visible.length} Items
            </p>

            <div className="mt-2.5 grid grid-cols-2 gap-3.5 pb-4 xl:grid-cols-4">
              {visible.map((item) => (
                <Link key={item.id} to={item.to} className="overflow-hidden rounded-[10px] transition-transform hover:-translate-y-0.5" style={{ backgroundColor: PANEL, border: `1px solid ${BORDER}` }}>
                  <div className="flex aspect-[1.15] items-end justify-center" style={{ backgroundColor: item.tile }}>
                    <item.icon className="mb-[10%] size-32" style={{ color: "rgba(20,24,32,0.82)" }} strokeWidth={1.1} />
                  </div>
                  <div className="p-2.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="truncate text-[12px] font-semibold">{item.name}</p>
                      <p className="shrink-0 text-[11px]" style={{ color: MUTED }}>◆ {item.rank}</p>
                    </div>
                    <p className="mt-1.5 text-[12px] font-semibold">{item.price}</p>
                    <p className="mt-0.5 truncate text-[11px]" style={{ color: MUTED }}>{item.last}</p>
                  </div>
                </Link>
              ))}
              {visible.length === 0 ? (
                <p className="col-span-full py-16 text-center text-[13px]" style={{ color: MUTED }}>No items match these filters. Clear them to see the full queue.</p>
              ) : null}
            </div>
          </main>
        </div>

        {/* Bottom action bar */}
        <div className="flex h-11 shrink-0 items-center gap-2.5 border-t px-3" style={{ borderColor: BORDER }}>
          <div className="flex overflow-hidden rounded-md" style={{ border: `1px solid ${BORDER}` }}>
            <button type="button" className="px-4 py-1.5 text-[12px] font-medium" style={{ backgroundColor: PANEL2 }}>Approve</button>
            <button type="button" className="px-4 py-1.5 text-[12px] font-medium" style={{ color: MUTED }}>Hold</button>
          </div>
          <Link to="/chats" className="rounded-md px-4 py-1.5 text-[12px] font-medium" style={{ border: `1px solid ${BORDER}` }}>
            Ask Alfie about selection
          </Link>
          <Link to="/payables" className="rounded-md px-4 py-1.5 text-[12px] font-semibold text-white" style={{ backgroundColor: BLUE }}>
            Approve top item
          </Link>
        </div>

        {/* Status footer */}
        <footer className="flex h-7 shrink-0 items-center gap-5 border-t px-3 text-[11px]" style={{ borderColor: BORDER, color: MUTED }}>
          <span className="flex items-center gap-1.5"><span className="size-1.5 rounded-full" style={{ backgroundColor: GREEN }} /> Live</span>
          <span>⚡ Syncing SAP</span>
          <span>Networks</span>
          <span>Terms of Service</span>
          <span>Privacy Policy</span>
          <span className="ml-auto flex items-center gap-4">
            <span>◆ Au $3,115.73</span>
            <span>⛽ 0.76 sync</span>
            <span>Collector</span>
            <span>Pro</span>
            <span>Crypto</span>
            <span>USD</span>
          </span>
        </footer>
      </div>
    </div>
  );
}
