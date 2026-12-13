// Workspace registry for the Alfie Enterprise Finance app.
//
// One app, several industry workspaces. The active workspace is stored in
// the browser (localStorage key below) and read once at module load; every
// data shim in src/lib selects its dataset from src/lib/worlds/<id>/.
// Switching workspace stores the choice and reloads at the app root so all
// module data re-resolves. In the real product a client only ever has one
// workspace, configured at onboarding; the switcher is a demo tool.

export type WorkspaceId = "enterprise" | "manufacturing" | "mining" | "mining2" | "construction" | "municipal";

export interface WorkspaceInfo {
  id: WorkspaceId;
  company: string;
  companyShort: string;
  label: string;
  industry: string;
  userName: string;
  userFirstName: string;
  userInitials: string;
  userRole: string;
}

export const WORKSPACES: readonly WorkspaceInfo[] = [
  {
    id: "enterprise",
    company: "Meridian Group Inc.",
    companyShort: "Meridian Group",
    label: "Finance workspace",
    industry: "Enterprise Finance",
    userName: "Elena Brooks",
    userFirstName: "Elena",
    userInitials: "EB",
    userRole: "VP Finance",
  },
  {
    id: "manufacturing",
    company: "Northline Manufacturing Group Inc.",
    companyShort: "Northline Group",
    label: "Manufacturing workspace",
    industry: "Manufacturing",
    userName: "Sarah Mitchell",
    userFirstName: "Sarah",
    userInitials: "SM",
    userRole: "VP Finance",
  },
  {
    id: "mining",
    company: "Aurora Ridge Resources Inc.",
    companyShort: "Aurora Ridge",
    label: "Mining workspace",
    industry: "Mining",
    userName: "Claire Dubois",
    userFirstName: "Claire",
    userInitials: "CD",
    userRole: "VP Finance",
  },
  {
    // Layout comparison build: same Aurora Ridge data as Mining,
    // new collection-page layout. Exists so both builds can be
    // compared side by side in the workspace dropdown.
    id: "mining2",
    company: "Aurora Ridge Resources Inc.",
    companyShort: "Aurora Ridge",
    label: "Mining 2 workspace",
    industry: "Mining 2",
    userName: "Claire Dubois",
    userFirstName: "Claire",
    userInitials: "CD",
    userRole: "VP Finance",
  },
  {
    id: "construction",
    company: "Ridgeline Construction Group Inc.",
    companyShort: "Ridgeline Group",
    label: "Construction workspace",
    industry: "Construction",
    userName: "Daniel Reyes",
    userFirstName: "Daniel",
    userInitials: "DR",
    userRole: "VP Finance",
  },
  {
    id: "municipal",
    company: "City of Hallowfield",
    companyShort: "Hallowfield",
    label: "Municipal workspace",
    industry: "Municipal Government",
    userName: "Donna Leclerc",
    userFirstName: "Donna",
    userInitials: "DL",
    userRole: "Treasurer",
  },
];

const STORAGE_KEY = "alfie.workspace.v1";

export function getActiveWorkspaceId(): WorkspaceId {
  if (typeof window === "undefined") return "enterprise";
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === "manufacturing" || raw === "mining" || raw === "mining2" || raw === "construction" || raw === "municipal" || raw === "enterprise") return raw;
  } catch {
    // storage is a convenience; fall through to the default workspace
  }
  return "enterprise";
}

export const activeWorkspaceId: WorkspaceId = getActiveWorkspaceId();

/* Dataset selection: Mining 2 reads the Mining dataset. */
export const dataWorkspaceId: Exclude<WorkspaceId, "mining2"> =
  activeWorkspaceId === "mining2" ? "mining" : activeWorkspaceId;

export const activeWorkspace: WorkspaceInfo =
  WORKSPACES.find((w) => w.id === activeWorkspaceId) ?? WORKSPACES[0]!;

export function setActiveWorkspace(id: WorkspaceId): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, id);
  } catch {
    // see above
  }
  window.location.assign(import.meta.env.BASE_URL || "/");
}
