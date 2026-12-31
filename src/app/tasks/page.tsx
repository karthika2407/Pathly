import type { Metadata } from "next";
import { WorkspaceShell } from "@/components/layout/workspace-shell";
import { TasksClient } from "@/components/app-views/tasks-client";

export const metadata: Metadata = {
  title: "Practical Tasks",
  description:
    "Complete practical AI tasks, receive Gemini-powered rubric scores and suggestions, earn XP, and turn work into portfolio entries.",
};

export default function TasksPage() {
  return (
    <WorkspaceShell
      title="Practical Tasks"
      subtitle="Submit completed work for Gemini evaluation, XP rewards, and portfolio conversion"
      phaseBadge="Gemini Evaluation"
      phaseTone="pink"
    >
      <TasksClient />
    </WorkspaceShell>
  );
}
