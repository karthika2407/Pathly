import type { Metadata } from "next";
import { WorkspaceShell } from "@/components/layout/workspace-shell";
import { ButtonLink } from "@/components/ui/button";
import { PortfolioClient } from "@/components/app-views/portfolio-client";

export const metadata: Metadata = {
  title: "Portfolio Builder",
  description:
    "Convert completed tasks into shareable Pathly portfolio entries with public/private privacy controls.",
};

export default function PortfolioPage() {
  return (
    <WorkspaceShell
      title="Portfolio Builder"
      subtitle="Convert completed work into shareable entries with privacy controls"
      phaseBadge="Privacy Controls"
      phaseTone="violet"
      actions={
        <ButtonLink href="/tasks" variant="secondary" size="sm">
          Practical Tasks
        </ButtonLink>
      }
    >
      <PortfolioClient />
    </WorkspaceShell>
  );
}
