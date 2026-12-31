import type { Metadata } from "next";
import { WorkspaceShell } from "@/components/layout/workspace-shell";
import { AdminClient } from "@/components/app-views/admin-client";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description:
    "RLS-protected Pathly admin dashboard for managing AI tools and practical learning tasks.",
};

export default function AdminPage() {
  return (
    <WorkspaceShell
      title="Admin Dashboard"
      subtitle="RLS-protected content management for AI tools and practical learning tasks"
      phaseBadge="Admin RLS"
      phaseTone="cyan"
    >
      <AdminClient />
    </WorkspaceShell>
  );
}
