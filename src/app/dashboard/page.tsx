import type { Metadata } from "next";
import { WorkspaceShell } from "@/components/layout/workspace-shell";
import { ButtonLink } from "@/components/ui/button";
import { DashboardClient } from "@/components/app-views/dashboard-client";

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "Track your personalised AI roadmap, next recommended lesson, saved tools, and learning progress.",
};

export default function DashboardPage() {
  return (
    <WorkspaceShell
      title="Student Dashboard"
      subtitle="Your personalised roadmap, saved tools, and active learning progress"
      phaseBadge="Account Sync"
      phaseTone="cyan"
      actions={
        <ButtonLink href="/onboarding" variant="primary" size="sm">
          Update Goal
        </ButtonLink>
      }
    >
      <DashboardClient />
    </WorkspaceShell>
  );
}
