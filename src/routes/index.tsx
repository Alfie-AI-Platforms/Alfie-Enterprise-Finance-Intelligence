import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { MiningHome } from "@/components/mining-home";
import { WorkHome } from "@/components/work-home";
import { activeWorkspaceId } from "@/lib/workspace";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Alfie Enterprise Finance AI | Finance Workspace" },
      {
        name: "description",
        content:
          "Your AI-native workspace for accounting, close, payables, receivables, treasury and planning.",
      },
      { property: "og:title", content: "Alfie Enterprise Finance AI" },
      {
        property: "og:description",
        content: "Understand, analyze, and act across your finance operations with Alfie.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <AppShell>{activeWorkspaceId === "mining" ? <MiningHome /> : <WorkHome />}</AppShell>
  );
}
