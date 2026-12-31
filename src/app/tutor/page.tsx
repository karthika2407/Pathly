import type { Metadata } from "next";
import { Suspense } from "react";
import { WorkspaceShell } from "@/components/layout/workspace-shell";
import { TutorClient } from "@/components/app-views/tutor-client";

export const metadata: Metadata = {
  title: "AI Study Tutor",
  description:
    "Ask Gemini about your current Pathly roadmap step, practical exercise, and follow-up questions.",
};

export default function TutorPage() {
  return (
    <WorkspaceShell
      title="AI Study Tutor"
      subtitle="Context-aware coaching powered server-side by Gemini"
      phaseBadge="Gemini Flash"
      phaseTone="violet"
    >
      <Suspense
        fallback={
          <div className="glass-panel rounded-2xl p-8 text-sm text-[#A3AAC2]">
            Loading tutor workspace…
          </div>
        }
      >
        <TutorClient />
      </Suspense>
    </WorkspaceShell>
  );
}
