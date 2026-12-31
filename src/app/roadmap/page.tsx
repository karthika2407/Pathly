import type { Metadata } from "next";
import { WorkspaceShell } from "@/components/layout/workspace-shell";
import { RoadmapClient } from "@/components/app-views/roadmap-client";

export const metadata: Metadata = {
  title: "Personalised Roadmap",
  description:
    "Interactive AI learning roadmap with milestones, prerequisites, estimated hours, recommended tools, and completion tracking.",
};

export default function RoadmapPage() {
  return (
    <WorkspaceShell
      title="Personalised Roadmap"
      subtitle="Interactive milestones tailored to your career goal, level, and daily pace"
      phaseBadge="Account Sync"
      phaseTone="violet"
    >
      <RoadmapClient />
    </WorkspaceShell>
  );
}
