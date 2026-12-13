import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ArrowLeftRight, Bell, BookOpen, Bot, Boxes, Building2, Calculator, ChevronDown, ChevronLeft, ChevronRight, ChevronUp, CircleDollarSign, ClipboardCheck, ClipboardList, Coins, CreditCard, FileBarChart, FolderOpen, HardHat, House, Landmark, Menu, MessageSquareText, Moon, Network, Receipt, Rocket, Scale, ScrollText, Settings, ShieldCheck, Sparkles, Sun, TrendingUp, User, Users, WandSparkles, X, Zap, LifeBuoy, LogOut, SlidersHorizontal, Mountain, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { notifications, type NotificationItem, type NotificationKind } from "@/lib/notifications-data";
import { searchEntries, type SearchEntry } from "@/lib/search-data";
import { WORKSPACES, activeWorkspace, setActiveWorkspace } from "@/lib/workspace";

type NavItem = readonly [string, "/" | "/agents" | "/accounting" | "/close" | "/reconciliations" | "/costing" | "/inventory" | "/projects" | "/royalties" | "/wip" | "/contracts" | "/procurement" | "/budget-execution" | "/payables" | "/receivables" | "/planning" | "/treasury" | "/chats" | "/documents" | "/data-sources" | "/automations" | "/users" | "/permissions" | "/billing" | "/settings" | "/reports" | "/migration" | "/onboarding", LucideIcon];
type NavGroup = { title: string; items: readonly NavItem[] };
const workItems: readonly NavItem[] = [
  ["Accounting", "/accounting", BookOpen],
  ["Close", "/close", ClipboardCheck],
  ["Reconciliations", "/reconciliations", Scale],
  ...(activeWorkspace.id === "manufacturing"
    ? ([["Costing", "/costing", Calculator], ["Inventory", "/inventory", Boxes]] as readonly NavItem[])
    : []),
  ...(activeWorkspace.id === "mining" || activeWorkspace.id === "mining2"
    ? ([["Capital Projects", "/projects", HardHat], ["Royalties", "/royalties", Coins]] as readonly NavItem[])
    : []),
  ...(activeWorkspace.id === "construction"
    ? ([["WIP Schedule", "/wip", ClipboardList], ["Contracts", "/contracts", ScrollText]] as readonly NavItem[])
    : []),
  ...(activeWorkspace.id === "municipal"
    ? ([["Procurement", "/procurement", Scale], ["Budget Execution", "/budget-execution", Landmark]] as readonly NavItem[])
    : []),
  ["Payables", "/payables", Receipt],
  ["Receivables", "/receivables", CircleDollarSign],
];
const groups: readonly NavGroup[] = [
  { title: "", items: [["Home", "/", House]] },
  { title: "Work", items: workItems },
  { title: "Intelligence", items: [["Planning & FP&A", "/planning", TrendingUp], ["Treasury", "/treasury", Landmark], ["Reports", "/reports", FileBarChart]] },
  { title: "Library", items: [["Chats", "/chats", MessageSquareText], ["Documents", "/documents", FolderOpen], ["Data Sources", "/data-sources", Network], ["Migration", "/migration", ArrowLeftRight], ["Automations", "/automations", Zap], ["Agents", "/agents", Bot]] },
  { title: "Administration", items: [["Onboarding", "/onboarding", Rocket], ["Users & Access", "/users", Users], ["Policies & Permissions", "/permissions", ShieldCheck], ["Billing", "/billing", CreditCard], ["Settings", "/settings", Settings]] },
];
const profileItems: readonly (readonly [string, LucideIcon, ("/profile" | "/preferences" | "/help")?])[] = [["Profile", User, "/profile"], ["Preferences", SlidersHorizontal, "/preferences"], ["Help", LifeBuoy, "/help"], ["Sign out", LogOut]];

const notificationIcons: Record<NotificationKind, LucideIcon> = {
  approval: ShieldCheck,
  automation: Zap,
  entry: BookOpen,
  system: Network,
  report: FileBarChart,
  billing: CreditCard,
};

export function AppShell({ children, rightPanel }: { children: ReactNode; rightPanel?: ReactNode }) {
  return activeWorkspace.id === "mining2"
    ? <MiningShell rightPanel={rightPanel}>{children}</MiningShell>
    : <StandardShell rightPanel={rightPanel}>{children}</StandardShell>;
}

function StandardShell({ children, rightPanel }: { children: ReactNode; rightPanel?: ReactNode }) {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [workspaceOpen, setWorkspaceOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [readIds, setReadIds] = useState<string[]>([]);
  const unreadCount = notifications.filter((n) => !readIds.includes(n.id)).length;

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("alfie.notifications.v1");
      if (raw) setReadIds(JSON.parse(raw) as string[]);
    } catch {
      // unread state is a convenience; ignore storage errors
    }
  }, []);

  const persistReadIds = (ids: string[]) => {
    setReadIds(ids);
    try {
      window.localStorage.setItem("alfie.notifications.v1", JSON.stringify(ids));
    } catch {
      // see above
    }
  };

  const markRead = (id: string) => {
    if (!readIds.includes(id)) persistReadIds([...readIds, id]);
  };
  const activeLabel = path.startsWith("/agents") ? "Agents" : path.startsWith("/accounting") ? "Accounting" : path.startsWith("/close") ? "Close" : path.startsWith("/reconciliations") ? "Reconciliations" : path.startsWith("/costing") ? "Costing" : path.startsWith("/inventory") ? "Inventory" : path.startsWith("/projects") ? "Capital Projects" : path.startsWith("/royalties") ? "Royalties" : path.startsWith("/wip") ? "WIP Schedule" : path.startsWith("/contracts") ? "Contracts" : path.startsWith("/procurement") ? "Procurement" : path.startsWith("/budget-execution") ? "Budget Execution" : path.startsWith("/payables") ? "Payables" : path.startsWith("/receivables") ? "Receivables" : path.startsWith("/planning") ? "Planning & FP&A" : path.startsWith("/treasury") ? "Treasury" : path.startsWith("/chats") ? "Chats" : path.startsWith("/documents") ? "Documents" : path.startsWith("/data-sources") ? "Data Sources" : path.startsWith("/automations") ? "Automations" : path.startsWith("/users") ? "Users & Access" : path.startsWith("/permissions") ? "Policies & Permissions" : path.startsWith("/migration") ? "Migration" : path.startsWith("/onboarding") ? "Onboarding" : path.startsWith("/profile") ? "Profile" : path.startsWith("/preferences") ? "Preferences" : path.startsWith("/help") ? "Help" : path.startsWith("/billing") ? "Billing" : path.startsWith("/settings") ? "Settings" : path.startsWith("/reports") ? "Reports" : "Home";

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("alfie-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldUseDark = storedTheme ? storedTheme === "dark" : prefersDark;
    document.documentElement.classList.toggle("dark", shouldUseDark);
    setDarkMode(shouldUseDark);
  }, []);

  const toggleTheme = () => {
    setDarkMode((current) => {
      const next = !current;
      document.documentElement.classList.toggle("dark", next);
      window.localStorage.setItem("alfie-theme", next ? "dark" : "light");
      return next;
    });
  };

  return <div className="mining2-type flex h-screen overflow-hidden bg-background text-foreground">
    {mobileOpen ? <div className="fixed inset-0 z-30 bg-overlay lg:hidden" onClick={() => setMobileOpen(false)} /> : null}
    <aside className={`fixed inset-y-0 left-0 z-40 flex flex-col border-r border-border bg-sidebar transition-[width,transform] duration-200 ease-out lg:relative lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"} ${collapsed ? "w-[72px]" : "w-[248px]"}`}>
      <div className={`flex h-16 shrink-0 items-center ${collapsed ? "justify-center" : "justify-between px-3"}`}>
        <div className={`relative min-w-0 ${collapsed ? "hidden" : ""}`}>
          <button type="button" onClick={() => setWorkspaceOpen((value) => !value)} className="flex min-w-0 items-center gap-2.5 rounded-md px-1 py-1 text-left hover:bg-secondary/60" aria-label="Switch workspace" aria-expanded={workspaceOpen}>
            <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-ink text-ink-foreground"><Building2 className="size-4" /></span>
            <span className="min-w-0"><span className="block truncate text-sm font-semibold">{activeWorkspace.companyShort}</span><span className="block text-[12px] text-muted-foreground">{activeWorkspace.label}</span></span>
            <ChevronDown className="size-3.5 shrink-0 text-muted-foreground" />
          </button>
          {workspaceOpen ? <>
            <button type="button" aria-hidden="true" tabIndex={-1} className="fixed inset-0 z-40 cursor-default" onClick={() => setWorkspaceOpen(false)} />
            <div className="absolute left-0 top-full z-50 mt-1 w-64 rounded-md border border-border bg-popover p-1 shadow-workspace">
              <p className="px-3 pb-1 pt-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Switch workspace</p>
              {WORKSPACES.map((workspace) => <button key={workspace.id} type="button" onClick={() => { setWorkspaceOpen(false); if (workspace.id !== activeWorkspace.id) setActiveWorkspace(workspace.id); }} className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-left hover:bg-secondary/60 ${workspace.id === activeWorkspace.id ? "bg-secondary" : ""}`}>
                <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-ink text-ink-foreground"><Building2 className="size-4" /></span>
                <span className="min-w-0 flex-1"><span className="block truncate text-xs font-semibold">{workspace.companyShort}</span><span className="block text-[12px] text-muted-foreground">{workspace.industry}</span></span>
                {workspace.id === activeWorkspace.id ? <span className="size-2 shrink-0 rounded-full bg-notification" /> : null}
              </button>)}
              <p className="px-3 pb-2 pt-1.5 text-[12px] leading-4 text-muted-foreground">Demo switcher. A client workspace is set at onboarding.</p>
            </div>
          </> : null}
        </div>
        <Button variant="ghost" size="icon" onClick={() => setCollapsed((value) => !value)} className="hidden lg:inline-flex" aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}>{collapsed ? <ChevronRight className="size-4" /> : <ChevronLeft className="size-4" />}</Button>
        <Button variant="ghost" size="icon" onClick={() => setMobileOpen(false)} className="lg:hidden" aria-label="Close navigation"><X className="size-4" /></Button>
      </div>
      <nav className="scrollbar-none flex-1 space-y-4 overflow-y-auto p-3">
        {groups.map((group) => <div key={group.title || "primary"} className="space-y-1">
          {group.title && !collapsed ? <p className="px-3 pb-1 pt-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">{group.title}</p> : null}
          {group.items.map(([label, to, Icon]) => <Button key={label} asChild variant="ghost" title={collapsed ? label : undefined} className={`w-full ${collapsed ? "px-0" : "justify-start px-3"} ${activeLabel === label ? "bg-secondary text-foreground" : ""}`}><Link to={to} onClick={() => setMobileOpen(false)}><Icon className="size-4" strokeWidth={1.7} />{!collapsed ? <span className="truncate">{label}</span> : null}</Link></Button>)}
        </div>)}
      </nav>
      <div className="relative p-3">
        <div className={`alfie-surface mb-2 rounded-md text-white ${collapsed ? "flex size-10 items-center justify-center p-0" : "p-3"}`} title="Alfie Pro">
          <div className="flex items-center gap-2 text-xs font-semibold"><WandSparkles className="size-4 text-brand-cyan" />{!collapsed ? "Alfie Pro" : null}</div>{!collapsed ? <p className="mt-1 text-[12px] text-white/70">Your AI copilot for finance</p> : null}
        </div>
        {profileOpen ? <div className={`absolute bottom-[66px] z-50 w-52 rounded-md border border-border bg-popover p-1 shadow-workspace ${collapsed ? "left-14" : "left-3"}`}>{profileItems.map(([label, Icon, to]) => to ? <Button key={label} asChild variant="ghost" className="w-full justify-start px-3 text-xs"><Link to={to} onClick={() => setProfileOpen(false)}><Icon className="size-4" />{label}</Link></Button> : <Button key={label} variant="ghost" className="w-full justify-start px-3 text-xs" onClick={() => setProfileOpen(false)}><Icon className="size-4" />{label}</Button>)}</div> : null}
        <Button variant="ghost" onClick={() => setProfileOpen((value) => !value)} className={`h-auto w-full ${collapsed ? "px-0" : "justify-start px-2 py-2"}`} aria-label="Open user menu">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-avatar text-xs font-semibold text-avatar-foreground">{activeWorkspace.userInitials}</div>
          {!collapsed ? <><span className="min-w-0 flex-1 text-left"><span className="block text-xs font-semibold text-foreground">{activeWorkspace.userName}</span><span className="block text-[12px] font-normal text-muted-foreground">{activeWorkspace.userRole}</span></span><ChevronDown className="size-3.5" /></> : null}
        </Button>
      </div>
    </aside>
    <div className="flex min-w-0 flex-1 flex-col">
      <header className="flex h-16 shrink-0 items-center gap-3 bg-background px-4 lg:px-6">
        <Button variant="ghost" size="icon" onClick={() => setMobileOpen(true)} className="lg:hidden" aria-label="Open navigation"><Menu className="size-5" /></Button>
        <div className="relative mx-auto w-full max-w-2xl"><SearchField /></div>
        <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"} title={darkMode ? "Light mode" : "Dark mode"}>{darkMode ? <Sun className="size-4" /> : <Moon className="size-4" />}</Button>
        <div className="relative">
          <Button variant="ghost" size="icon" aria-label="Notifications" className="relative" onClick={() => setNotificationsOpen((value) => !value)}>
            <Bell className="size-4" />
            {unreadCount > 0 ? <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-notification px-1 text-[12px] font-semibold text-white">{unreadCount}</span> : null}
          </Button>
          {notificationsOpen ? <>
            <button type="button" aria-hidden="true" tabIndex={-1} className="fixed inset-0 z-40 cursor-default" onClick={() => setNotificationsOpen(false)} />
            <div className="absolute right-0 top-12 z-50 w-[380px] max-w-[calc(100vw-2rem)] rounded-xl border border-border bg-popover p-2 shadow-workspace">
              <div className="flex items-center justify-between px-2 py-1.5">
                <p className="text-sm font-semibold">Notifications</p>
                <button type="button" className="text-[13px] font-medium text-primary hover:underline disabled:text-muted-foreground" disabled={unreadCount === 0} onClick={() => persistReadIds(notifications.map((n) => n.id))}>Mark all read</button>
              </div>
              <ul className="max-h-[55vh] divide-y divide-border/60 overflow-y-auto">
                {notifications.map((n) => <li key={n.id}><NotificationRow item={n} unread={!readIds.includes(n.id)} onSelect={() => { markRead(n.id); setNotificationsOpen(false); }} /></li>)}
              </ul>
              <div className="border-t border-border px-2 py-2">
                <Link to="/preferences" className="text-[13px] font-medium text-primary hover:underline" onClick={() => setNotificationsOpen(false)}>Notification preferences</Link>
              </div>
            </div>
          </> : null}
        </div>
      </header>
      <div className="flex min-h-0 flex-1"><main className="scrollbar-thin flex-1 overflow-y-auto">{children}</main>{rightPanel}</div>
    </div>
  </div>;
}

function NotificationRow({ item, unread, onSelect }: { item: NotificationItem; unread: boolean; onSelect: () => void }) {
  const Icon = notificationIcons[item.kind];
  const inner = <>
    <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-secondary"><Icon className="size-4" strokeWidth={1.7} /></span>
    <span className="min-w-0 flex-1">
      <span className={`block text-[13px] leading-5 ${unread ? "font-semibold" : "font-medium"}`}>{item.title}</span>
      <span className="mt-0.5 block text-[13px] leading-5 text-muted-foreground">{item.detail}</span>
      <span className="mt-0.5 block text-[12px] text-muted-foreground">{item.time}</span>
    </span>
    {unread ? <span className="mt-2 size-2 shrink-0 rounded-full bg-notification" /> : null}
  </>;
  const cls = "flex w-full items-start gap-3 px-2 py-2.5 text-left hover:bg-secondary/60";
  return item.link.to === "/accounting/$entryId"
    ? <Link to="/accounting/$entryId" params={item.link.params} className={cls} onClick={onSelect}>{inner}</Link>
    : <Link to={item.link.to} className={cls} onClick={onSelect}>{inner}</Link>;
}

function SearchResultRow({ entry, onSelect }: { entry: SearchEntry; onSelect: () => void }) {
  const inner = <>
    <span className="min-w-0 flex-1">
      <span className="block truncate text-sm font-medium">{entry.title}</span>
      <span className="block truncate text-[13px] text-muted-foreground">{entry.detail}</span>
    </span>
    <span className="shrink-0 rounded-full bg-secondary px-2 py-0.5 text-[12px] font-semibold text-muted-foreground">{entry.kind}</span>
  </>;
  const cls = "flex w-full items-center gap-3 px-3 py-2 text-left hover:bg-secondary/60";
  const link = entry.link;
  if (link.to === "/accounting/$entryId") return <Link to="/accounting/$entryId" params={link.params} className={cls} onClick={onSelect}>{inner}</Link>;
  if (link.to === "/payables/$billId") return <Link to="/payables/$billId" params={link.params} className={cls} onClick={onSelect}>{inner}</Link>;
  if (link.to === "/receivables/$customerId") return <Link to="/receivables/$customerId" params={link.params} className={cls} onClick={onSelect}>{inner}</Link>;
  return <Link to={link.to} className={cls} onClick={onSelect}>{inner}</Link>;
}

function SearchField() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const results = useMemo(() => searchEntries(query), [query]);
  const close = () => { setOpen(false); setQuery(""); };
  const showPanel = open && query.trim().length > 0;
  return <>
    <span aria-hidden="true" className="alfie-gradient absolute left-2.5 top-1/2 flex size-5 -translate-y-1/2 items-center justify-center rounded-md text-white"><Sparkles className="size-3" /></span>
    <input
      value={query}
      onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
      onFocus={() => setOpen(true)}
      onKeyDown={(e) => { if (e.key === "Escape") close(); }}
      className="h-10 w-full rounded-md border border-border bg-secondary/50 pl-10 pr-4 text-sm outline-none placeholder:text-muted-foreground focus:border-brand-teal focus:ring-2 focus:ring-brand-cyan/25"
      placeholder="Search entries, bills, customers, or ask Alfie…"
      aria-label="Global search"
    />
    {showPanel ? <>
      <button type="button" aria-hidden="true" tabIndex={-1} className="fixed inset-0 z-40 cursor-default" onClick={close} />
      <div className="absolute left-0 right-0 top-12 z-50 overflow-hidden rounded-xl border border-border bg-popover py-1.5 shadow-workspace">
        <Link to="/chats" className="flex w-full items-center gap-3 px-3 py-2 text-left hover:bg-secondary/60" onClick={close}>
          <span className="alfie-gradient flex size-6 shrink-0 items-center justify-center rounded-md text-white"><Sparkles className="size-3.5" /></span>
          <span className="min-w-0 flex-1 truncate text-sm">Ask Alfie: <span className="font-medium">“{query.trim()}”</span></span>
          <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-[12px] font-semibold text-primary">Alfie</span>
        </Link>
        {results.length > 0 ? <ul className="mt-1 border-t border-border/60 pt-1">
          {results.map((entry) => <li key={`${entry.kind}-${entry.title}`}><SearchResultRow entry={entry} onSelect={close} /></li>)}
        </ul> : <p className="border-t border-border/60 px-3 pb-1 pt-2.5 text-[13px] text-muted-foreground">No records match. Alfie can still take the question in a chat.</p>}
      </div>
    </> : null}
  </>;
}

/* Mining 2 shell: the collection-page layout applied to the
   mining workflow, layout only. Mining keeps the standard shell
   so both builds can be compared in the workspace dropdown. Slim icon rail, labelled side nav
   from Home to Settings, top search bar in the same position with
   the day and night toggle at the top right, a workspace header
   with mining stats, and sub-page tabs across the top where a
   module has sub-pages. Everything mining already had stays:
   every module, flow and dataset renders inside this shell.
   Semantic tokens throughout, so day and night both work. */

const miningStats: readonly (readonly [string, string])[] = [
  ["Cash Position", "$58.6M"],
  ["November Close", "12 of 71"],
  ["Top Approval", "$386.2K"],
  ["AP Due This Week", "$3.46M"],
  ["AR Over 60 Days", "$196K"],
  ["Open Items", "74"],
];

const subTabs: Record<string, readonly (readonly [string, string])[]> = {
  planning: [
    ["Overview", "/planning"],
    ["Planning Analysis", "/planning/analysis"],
    ["Scenario Modeling", "/planning/scenarios"],
    ["Forecast Reviews", "/planning/reviews"],
    ["Reports", "/planning/reports"],
  ],
  agents: [
    ["All Agents", "/agents"],
    ["New Agent", "/agents/new"],
  ],
  accounting: [["Journal Entries", "/accounting"]],
  payables: [["Bills", "/payables"]],
  receivables: [["Customers", "/receivables"]],
};

function MiningShell({ children, rightPanel }: { children: ReactNode; rightPanel?: ReactNode }) {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const [darkMode, setDarkMode] = useState(true);
  const [workspaceOpen, setWorkspaceOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(true);
  const [subNavOpen, setSubNavOpen] = useState(true);
  const [readIds, setReadIds] = useState<string[]>([]);
  const unreadCount = notifications.filter((n) => !readIds.includes(n.id)).length;

  useEffect(() => {
    try {
      setNavOpen(window.localStorage.getItem("alfie.mining2.nav") !== "closed");
      setSubNavOpen(window.localStorage.getItem("alfie.mining2.subnav") !== "closed");
      const raw = window.localStorage.getItem("alfie.notifications.v1");
      if (raw) setReadIds(JSON.parse(raw) as string[]);
    } catch {
      // unread state is a convenience; ignore storage errors
    }
    const storedTheme = window.localStorage.getItem("alfie-theme");
    const shouldUseDark = storedTheme ? storedTheme === "dark" : true;
    document.documentElement.classList.toggle("dark", shouldUseDark);
    setDarkMode(shouldUseDark);
  }, []);

  const toggleTheme = () => {
    setDarkMode((current) => {
      const next = !current;
      document.documentElement.classList.toggle("dark", next);
      window.localStorage.setItem("alfie-theme", next ? "dark" : "light");
      return next;
    });
  };

  const persistReadIds = (ids: string[]) => {
    setReadIds(ids);
    try {
      window.localStorage.setItem("alfie.notifications.v1", JSON.stringify(ids));
    } catch {
      // see above
    }
  };

  const toggleSubNav = () => {
    setSubNavOpen((current) => {
      window.localStorage.setItem("alfie.mining2.subnav", current ? "closed" : "open");
      return !current;
    });
  };

  const toggleNav = () => {
    setNavOpen((current) => {
      window.localStorage.setItem("alfie.mining2.nav", current ? "closed" : "open");
      return !current;
    });
  };

  const isActive = (to: string) => (to === "/" ? path === "/" : path === to || path.startsWith(`${to}/`));
  const section = path.split("/")[1] ?? "";
  const moduleLabel =
    groups.flatMap((g) => g.items).find(([, to]) => isActive(to) && to !== "/")?.[0] ??
    (path === "/" ? "Home" : section.replace(/-/g, " ").replace(/^\w/, (c) => c.toUpperCase()));
  const tabs = subTabs[section];
  const activeGroup = groups.find((g) => g.items.some(([, to]) => isActive(to)))?.title ?? "";

  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground">
      {/* Slim icon rail */}
      <aside className="flex w-11 shrink-0 flex-col items-center border-r border-border py-2.5">
        <Link to="/" className="alfie-gradient flex size-7 items-center justify-center rounded-full text-white" title="Alfie Home">
          <Mountain className="size-4" />
        </Link>
        <nav className="mt-5 flex flex-col items-center gap-1" aria-label="Workspace sections">
          {groups.map((group) => {
            const first = group.items[0]!;
            const Icon = first[2];
            const active = (group.title || "Home") === (activeGroup || "Home");
            return (
              <Link
                key={group.title || "home"}
                to={first[1]}
                title={group.title || "Home"}
                className={`flex size-8 items-center justify-center rounded-lg transition-colors hover:bg-secondary ${active ? "bg-secondary text-foreground" : "text-muted-foreground"}`}
              >
                <Icon className="size-[18px]" strokeWidth={1.8} />
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={toggleNav}
            title={navOpen ? "Close navigation" : "Expand navigation"}
            aria-label={navOpen ? "Close navigation" : "Expand navigation"}
            aria-expanded={navOpen}
            className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            {navOpen ? <ChevronLeft className="size-[18px]" /> : <ChevronRight className="size-[18px]" />}
          </button>
          <Link to="/settings" title="Settings" className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
            <Settings className="size-[18px]" strokeWidth={1.8} />
          </Link>
          <div className="flex size-7 items-center justify-center rounded-full bg-avatar text-[10px] font-semibold text-avatar-foreground">{activeWorkspace.userInitials}</div>
        </div>
      </aside>

      {/* Side nav, Home to Settings */}
      <aside className={`hidden shrink-0 flex-col overflow-hidden border-r border-border bg-sidebar transition-[width] duration-200 ease-out md:flex ${navOpen ? "w-[232px]" : "w-0 border-r-0"}`}>
        <div className="relative px-3 pt-3">
          <button type="button" onClick={() => setWorkspaceOpen((v) => !v)} className="flex w-full items-center gap-2.5 rounded-md px-1 py-1 text-left hover:bg-secondary/60" aria-label="Switch workspace" aria-expanded={workspaceOpen}>
            <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-ink text-ink-foreground"><Building2 className="size-4" /></span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold">{activeWorkspace.companyShort}</span>
              <span className="block text-[12px] text-muted-foreground">{activeWorkspace.label}</span>
            </span>
            <ChevronDown className="size-3.5 shrink-0 text-muted-foreground" />
          </button>
          {workspaceOpen ? (
            <>
              <button type="button" aria-hidden="true" tabIndex={-1} className="fixed inset-0 z-40 cursor-default" onClick={() => setWorkspaceOpen(false)} />
              <div className="absolute left-3 right-3 top-full z-50 mt-1 rounded-md border border-border bg-popover p-1 shadow-workspace">
                <p className="px-3 pb-1 pt-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Switch workspace</p>
                {WORKSPACES.map((workspace) => (
                  <button key={workspace.id} type="button" onClick={() => { setWorkspaceOpen(false); if (workspace.id !== activeWorkspace.id) setActiveWorkspace(workspace.id); }} className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-left hover:bg-secondary/60 ${workspace.id === activeWorkspace.id ? "bg-secondary" : ""}`}>
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-ink text-ink-foreground"><Building2 className="size-4" /></span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-xs font-semibold">{workspace.companyShort}</span>
                      <span className="block text-[12px] text-muted-foreground">{workspace.industry}</span>
                    </span>
                    {workspace.id === activeWorkspace.id ? <span className="size-2 shrink-0 rounded-full bg-notification" /> : null}
                  </button>
                ))}
                <p className="px-3 pb-2 pt-1.5 text-[12px] leading-4 text-muted-foreground">Demo switcher. A client workspace is set at onboarding.</p>
              </div>
            </>
          ) : null}
        </div>
        <nav className="scrollbar-none flex-1 space-y-4 overflow-y-auto p-3" aria-label="Mining modules">
          {groups.map((group) => (
            <div key={group.title || "primary"} className="space-y-0.5">
              {group.title ? <p className="px-3 pb-1 pt-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">{group.title}</p> : null}
              {group.items.map(([label, to, Icon]) => (
                <Link
                  key={label}
                  to={to}
                  className={`flex items-center gap-2.5 rounded-md px-3 py-1.5 text-sm transition-colors hover:bg-secondary/60 ${isActive(to) ? "bg-secondary font-medium text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                >
                  <Icon className="size-4 shrink-0" strokeWidth={1.7} />
                  <span className="truncate">{label}</span>
                </Link>
              ))}
            </div>
          ))}
        </nav>
        <div className="relative p-3">
          <div className="alfie-surface mb-2 rounded-md p-3 text-white" title="Alfie Pro">
            <div className="flex items-center gap-2 text-xs font-semibold"><WandSparkles className="size-4 text-brand-cyan" />Alfie Pro</div>
            <p className="mt-1 text-[12px] text-white/70">Your AI copilot for finance</p>
          </div>
          {profileOpen ? (
            <div className="absolute bottom-[66px] left-3 z-50 w-52 rounded-md border border-border bg-popover p-1 shadow-workspace">
              {profileItems.map(([label, Icon, to]) =>
                to ? (
                  <Button key={label} asChild variant="ghost" className="w-full justify-start px-3 text-xs">
                    <Link to={to} onClick={() => setProfileOpen(false)}><Icon className="size-4" />{label}</Link>
                  </Button>
                ) : (
                  <Button key={label} variant="ghost" className="w-full justify-start px-3 text-xs" onClick={() => setProfileOpen(false)}>
                    <Icon className="size-4" />{label}
                  </Button>
                ),
              )}
            </div>
          ) : null}
          <button type="button" onClick={() => setProfileOpen((v) => !v)} className="flex w-full items-center gap-2.5 rounded-md px-2 py-2 text-left hover:bg-secondary/60" aria-label="Open user menu">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-avatar text-xs font-semibold text-avatar-foreground">{activeWorkspace.userInitials}</span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-xs font-semibold">{activeWorkspace.userName}</span>
              <span className="block text-[12px] text-muted-foreground">{activeWorkspace.userRole}</span>
            </span>
            <ChevronDown className="size-3.5 text-muted-foreground" />
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar: search left in the same position, day/night top right */}
        <header className="flex h-11 shrink-0 items-center gap-4 border-b border-border px-3">
          <div className="relative w-[36%] min-w-[220px]">
            <SearchField />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <span className="mr-2 hidden text-sm font-medium lg:block">$58.6M</span>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={darkMode ? "Switch to day mode" : "Switch to night mode"}
              title={darkMode ? "Day mode" : "Night mode"}
              className="flex h-8 items-center gap-1.5 rounded-full border border-border px-2.5 text-[12px] font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <Sun className={`size-3.5 ${darkMode ? "opacity-40" : ""}`} />
              <span className="relative h-4 w-7 rounded-full bg-secondary">
                <span className={`absolute top-0.5 size-3 rounded-full bg-foreground transition-all ${darkMode ? "left-3.5" : "left-0.5"}`} />
              </span>
              <Moon className={`size-3.5 ${darkMode ? "" : "opacity-40"}`} />
            </button>
            <div className="relative">
              <Button variant="ghost" size="icon" aria-label="Notifications" className="relative" onClick={() => setNotificationsOpen((v) => !v)}>
                <Bell className="size-4" />
                {unreadCount > 0 ? <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-notification px-1 text-[12px] font-semibold text-white">{unreadCount}</span> : null}
              </Button>
              {notificationsOpen ? (
                <>
                  <button type="button" aria-hidden="true" tabIndex={-1} className="fixed inset-0 z-40 cursor-default" onClick={() => setNotificationsOpen(false)} />
                  <div className="absolute right-0 top-11 z-50 w-[380px] max-w-[calc(100vw-2rem)] rounded-xl border border-border bg-popover p-2 shadow-workspace">
                    <div className="flex items-center justify-between px-2 py-1.5">
                      <p className="text-sm font-semibold">Notifications</p>
                      <button type="button" className="text-[13px] font-medium text-primary hover:underline disabled:text-muted-foreground" disabled={unreadCount === 0} onClick={() => persistReadIds(notifications.map((n) => n.id))}>Mark all read</button>
                    </div>
                    <ul className="max-h-[55vh] divide-y divide-border/60 overflow-y-auto">
                      {notifications.map((n) => (
                        <li key={n.id}>
                          <NotificationRow item={n} unread={!readIds.includes(n.id)} onSelect={() => { persistReadIds([...readIds, n.id]); setNotificationsOpen(false); }} />
                        </li>
                      ))}
                    </ul>
                    <div className="border-t border-border px-2 py-2">
                      <Link to="/preferences" className="text-[13px] font-medium text-primary hover:underline" onClick={() => setNotificationsOpen(false)}>Notification preferences</Link>
                    </div>
                  </div>
                </>
              ) : null}
            </div>
            <button type="button" onClick={() => setProfileOpen((v) => !v)} className="flex items-center gap-2">
              <span className="flex size-6 items-center justify-center rounded-full bg-avatar text-[10px] font-semibold text-avatar-foreground">{activeWorkspace.userInitials}</span>
              <span className="hidden text-sm font-medium lg:block">{activeWorkspace.userName}</span>
              <ChevronDown className="size-3.5 text-muted-foreground" />
            </button>
          </div>
        </header>

        {/* Workspace header with mining stats */}
        <section className="shrink-0 px-4 pt-3.5">
          <div className="flex flex-wrap items-start gap-6">
            <div className="min-w-[300px]">
              <div className="flex items-center gap-2.5">
                <span className="flex size-9 items-center justify-center rounded-lg bg-ink text-ink-foreground">
                  <Mountain className="size-5" />
                </span>
                <h1 className="text-[17px] font-semibold leading-none">{moduleLabel}</h1>
              </div>
              <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] font-medium uppercase tracking-wide text-muted-foreground">
                <span className="rounded bg-secondary px-1.5 py-0.5">SAP S/4HANA</span>
                <span>3 Sites</span>
                <span>Nov 2026</span>
                <span className="rounded bg-secondary px-1.5 py-0.5">Copperline JV 40%</span>
              </p>
            </div>
            <div className="ml-auto hidden items-start gap-7 xl:flex">
              {miningStats.map(([label, value]) => (
                <div key={label} className="text-right">
                  <p className="text-[12px] font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
                  <p className="mt-1 text-sm font-semibold">{value}</p>
                </div>
              ))}
            </div>
          </div>
          {tabs ? (
            subNavOpen ? (
              <nav className="mt-3.5 flex items-center gap-5 overflow-x-auto border-b border-border" aria-label="Sub-pages">
                {tabs.map(([label, to]) => {
                  const active = to === `/${section}` ? path === to : path.startsWith(to);
                  return (
                    <Link key={to} to={to} className={`relative whitespace-nowrap pb-2 text-sm font-medium ${active ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                      {label}
                      {active ? <span className="absolute inset-x-0 -bottom-px h-0.5 bg-foreground" /> : null}
                    </Link>
                  );
                })}
                <button
                  type="button"
                  onClick={toggleSubNav}
                  title="Collapse sub-navigation"
                  aria-label="Collapse sub-navigation"
                  aria-expanded={subNavOpen}
                  className="ml-auto flex size-7 shrink-0 items-center justify-center rounded-md pb-1 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  <ChevronUp className="size-4" />
                </button>
              </nav>
            ) : (
              <div className="mt-2 flex items-center border-b border-border pb-1.5">
                <button
                  type="button"
                  onClick={toggleSubNav}
                  title="Expand sub-navigation"
                  aria-label="Expand sub-navigation"
                  aria-expanded={subNavOpen}
                  className="flex items-center gap-1.5 rounded-md px-2 py-1 text-[13px] font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  <ChevronDown className="size-4" />
                  {tabs.find(([, to]) => (to === `/${section}` ? path === to : path.startsWith(to)))?.[0] ?? "Sub-pages"}
                </button>
              </div>
            )
          ) : (
            <div className="mt-3.5 border-b border-border" />
          )}
        </section>

        <div className="flex min-h-0 flex-1">
          <main className="scrollbar-thin min-w-0 flex-1 overflow-y-auto">{children}</main>
          {rightPanel}
        </div>

        {/* Status footer */}
        <footer className="flex h-7 shrink-0 items-center gap-5 border-t border-border px-3 text-[12px] text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-emerald-500" /> Live
          </span>
          <span>Syncing SAP S/4HANA</span>
          <span className="hidden sm:block">Keno Ridge · Sagebrush · Copperline JV</span>
          <span className="ml-auto flex items-center gap-4">
            <span>Gold $3,115.73</span>
            <span className="hidden md:block">Sample data</span>
            <span>CAD</span>
          </span>
        </footer>
      </div>
    </div>
  );
}
