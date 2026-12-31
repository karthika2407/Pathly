"use client";

import {
  AlertCircle,
  Lock,
  Plus,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { useEffect, useState } from "react";
import { TOOL_CATEGORIES, getCategoryBySlug } from "@/data/categories";
import { AI_TOOLS } from "@/data/tools";
import {
  checkIsAdmin,
  deleteManagedTask,
  deleteManagedTool,
  loadManagedTasks,
  loadManagedTools,
  upsertManagedTask,
  upsertManagedTool,
} from "@/lib/storage/phase4-client";
import { cn } from "@/lib/cn";
import type { PricingModel, SkillLevel } from "@/types/pathly";
import type { ManagedTaskRecord, ManagedToolRecord } from "@/types/phase4";
import { usePathlyStore } from "@/components/providers/pathly-store-provider";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";

export function AdminClient() {
  const { authUser, hydrated } = usePathlyStore();

  const [isAdmin, setIsAdmin] = useState(false);
  const [checkedUserId, setCheckedUserId] = useState<string | null>(null);
  const [tab, setTab] = useState<"tools" | "tasks">("tools");

  const [managedTools, setManagedTools] = useState<ManagedToolRecord[]>([]);
  const [managedTasks, setManagedTasks] = useState<ManagedTaskRecord[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Tool form
  const [toolName, setToolName] = useState("");
  const [toolSlug, setToolSlug] = useState("");
  const [toolProvider, setToolProvider] = useState("");
  const [toolTagline, setToolTagline] = useState("");
  const [toolCategory, setToolCategory] = useState("coding");
  const [toolPricing, setToolPricing] = useState<PricingModel>("Freemium");
  const [toolLevel, setToolLevel] = useState<SkillLevel>("Beginner");
  const [toolUrl, setToolUrl] = useState("");

  // Task form
  const [taskTitle, setTaskTitle] = useState("");
  const [taskSlug, setTaskSlug] = useState("");
  const [taskCategory, setTaskCategory] = useState("research");
  const [taskLevel, setTaskLevel] = useState<SkillLevel>("Beginner");
  const [taskTime, setTaskTime] = useState("45 min");
  const [taskSummary, setTaskSummary] = useState("");
  const [taskArtifact, setTaskArtifact] = useState("");
  const [taskStepsText, setTaskStepsText] = useState("");

  useEffect(() => {
    let active = true;
    const uid = authUser?.id;
    if (!hydrated || !uid) return;

    checkIsAdmin(uid).then(async (allowed) => {
      if (!active) return;
      if (allowed) {
        const [tools, tasks] = await Promise.all([
          loadManagedTools(),
          loadManagedTasks(),
        ]);
        if (!active) return;
        setManagedTools(tools);
        setManagedTasks(tasks);
      }
      setIsAdmin(allowed);
      setCheckedUserId(uid);
    });

    return () => {
      active = false;
    };
  }, [authUser?.id, hydrated]);

  const checking = !hydrated || (Boolean(authUser?.id) && checkedUserId !== authUser?.id);
  const verifiedAdmin = Boolean(authUser?.id) && checkedUserId === authUser?.id && isAdmin;

  async function refreshContent() {
    const [tools, tasks] = await Promise.all([
      loadManagedTools(),
      loadManagedTasks(),
    ]);
    setManagedTools(tools);
    setManagedTasks(tasks);
  }

  async function handleSaveTool(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setMessage(null);
    const slug = (toolSlug.trim() || toolName.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-"));
    const res = await upsertManagedTool({
      slug,
      name: toolName.trim(),
      provider: toolProvider.trim(),
      tagline: toolTagline.trim(),
      category: toolCategory,
      pricingModel: toolPricing,
      level: toolLevel,
      officialUrl: toolUrl.trim(),
      isPublished: true,
    });
    if (!res.ok) {
      setError(res.error ?? "Failed to save tool.");
      return;
    }
    setToolName("");
    setToolSlug("");
    setToolProvider("");
    setToolTagline("");
    setToolUrl("");
    setMessage("Tool saved to Supabase managed_tools.");
    await refreshContent();
  }

  async function handleToggleToolPublish(tool: ManagedToolRecord) {
    setError(null);
    const res = await upsertManagedTool({
      ...tool,
      isPublished: !tool.isPublished,
    });
    if (!res.ok) {
      setError(res.error ?? "Update failed.");
      return;
    }
    await refreshContent();
  }

  async function handleDeleteTool(id: string) {
    setError(null);
    const res = await deleteManagedTool(id);
    if (!res.ok) {
      setError(res.error ?? "Delete failed.");
      return;
    }
    await refreshContent();
  }

  async function handleSaveTask(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setMessage(null);
    const slug = (taskSlug.trim() || taskTitle.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-"));
    const steps = taskStepsText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    const res = await upsertManagedTask({
      slug,
      title: taskTitle.trim(),
      category: taskCategory,
      level: taskLevel,
      estimatedTime: taskTime.trim(),
      summary: taskSummary.trim(),
      artifactProduced: taskArtifact.trim(),
      steps,
      isPublished: true,
    });
    if (!res.ok) {
      setError(res.error ?? "Failed to save task.");
      return;
    }
    setTaskTitle("");
    setTaskSlug("");
    setTaskSummary("");
    setTaskArtifact("");
    setTaskStepsText("");
    setMessage("Task saved to Supabase managed_tasks (now visible on /tasks).");
    await refreshContent();
  }

  async function handleToggleTaskPublish(task: ManagedTaskRecord) {
    setError(null);
    const res = await upsertManagedTask({
      ...task,
      isPublished: !task.isPublished,
    });
    if (!res.ok) {
      setError(res.error ?? "Update failed.");
      return;
    }
    await refreshContent();
  }

  async function handleDeleteTask(id: string) {
    setError(null);
    const res = await deleteManagedTask(id);
    if (!res.ok) {
      setError(res.error ?? "Delete failed.");
      return;
    }
    await refreshContent();
  }

  if (checking) {
    return (
      <div className="glass-panel rounded-2xl p-8 text-sm text-[#A3AAC2]">
        Verifying admin access…
      </div>
    );
  }

  if (!authUser) {
    return (
      <div className="glass-panel mx-auto max-w-xl rounded-3xl p-8 text-center space-y-4">
        <Lock className="mx-auto h-6 w-6 text-[#8E96B2]" aria-hidden="true" />
        <h2 className="font-display text-xl font-bold text-[#F4F5F8]">
          Sign in required
        </h2>
        <p className="text-sm text-[#A3AAC2]">
          Admin CRUD operations are protected by Supabase Row-Level Security and require an authorized admin account.
        </p>
        <ButtonLink href="/login" variant="primary" size="md">
          Sign in
        </ButtonLink>
      </div>
    );
  }

  if (!verifiedAdmin) {
    return (
      <div className="glass-panel mx-auto max-w-xl rounded-3xl p-8 space-y-4">
        <div className="flex items-center gap-2.5 text-pink-200">
          <Lock className="h-5 w-5" aria-hidden="true" />
          <h2 className="font-display text-xl font-bold text-[#F4F5F8]">
            Admin access required
          </h2>
        </div>
        <p className="text-sm leading-relaxed text-[#A3AAC2]">
          Signed in as <span className="font-medium text-white">{authUser.email}</span>, which is not listed in{" "}
          <code className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-xs text-sky-200">
            public.admin_users
          </code>
          . Writes to <code className="font-mono text-xs">managed_tools</code> and{" "}
          <code className="font-mono text-xs">managed_tasks</code> are blocked by RLS.
        </p>
        <div className="rounded-xl border border-white/[0.08] bg-[#08090F]/85 p-4 text-xs text-[#C8CEE2] space-y-1.5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#7D85A1]">
            Grant yourself access in Supabase SQL Editor:
          </p>
          <pre className="overflow-x-auto font-mono text-[11px] text-sky-200">
{`insert into public.admin_users (user_id)
values ('${authUser.id}')
on conflict (user_id) do nothing;`}
          </pre>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTab("tools")}
            className={cn(
              "rounded-xl border px-4 py-2 text-sm font-medium transition-colors cursor-pointer",
              tab === "tools"
                ? "border-[#8B5CF6]/50 bg-[#8B5CF6]/20 text-white"
                : "border-white/10 bg-white/[0.03] text-[#A3AAC2] hover:text-white",
            )}
          >
            AI Tools ({managedTools.length} managed · {AI_TOOLS.length} built-in)
          </button>
          <button
            type="button"
            onClick={() => setTab("tasks")}
            className={cn(
              "rounded-xl border px-4 py-2 text-sm font-medium transition-colors cursor-pointer",
              tab === "tasks"
                ? "border-[#38BDF8]/50 bg-[#38BDF8]/18 text-white"
                : "border-white/10 bg-white/[0.03] text-[#A3AAC2] hover:text-white",
            )}
          >
            Learning Tasks ({managedTasks.length})
          </button>
        </div>

        <Badge tone="cyan">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          Admin Verified (RLS)
        </Badge>
      </div>

      {error ? (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl border border-pink-400/35 bg-pink-500/12 px-4 py-3 text-xs text-pink-100"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      ) : null}

      {message ? (
        <div
          role="status"
          className="rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/12 px-4 py-3 text-xs text-sky-100"
        >
          {message}
        </div>
      ) : null}

      {tab === "tools" ? (
        <div className="space-y-6">
          <form onSubmit={handleSaveTool} className="glass-panel rounded-2xl p-6 space-y-4">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-[#F4F5F8]">
              <Plus className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
              Add AI Tool (Supabase)
            </h2>
            <div className="grid gap-3 sm:grid-cols-3">
              <input
                required
                value={toolName}
                onChange={(e) => setToolName(e.target.value)}
                placeholder="Tool name"
                className="h-10 rounded-lg border border-white/12 bg-[#08090F]/80 px-3 text-xs text-white"
              />
              <input
                required
                value={toolProvider}
                onChange={(e) => setToolProvider(e.target.value)}
                placeholder="Provider"
                className="h-10 rounded-lg border border-white/12 bg-[#08090F]/80 px-3 text-xs text-white"
              />
              <input
                value={toolSlug}
                onChange={(e) => setToolSlug(e.target.value)}
                placeholder="Slug (optional)"
                className="h-10 rounded-lg border border-white/12 bg-[#08090F]/80 px-3 text-xs text-white"
              />
            </div>
            <input
              required
              value={toolTagline}
              onChange={(e) => setToolTagline(e.target.value)}
              placeholder="Concise description / tagline"
              className="h-10 w-full rounded-lg border border-white/12 bg-[#08090F]/80 px-3 text-xs text-white"
            />
            <div className="grid gap-3 sm:grid-cols-4">
              <select
                value={toolCategory}
                onChange={(e) => setToolCategory(e.target.value)}
                className="h-10 rounded-lg border border-white/12 bg-[#08090F]/80 px-3 text-xs text-white"
              >
                {TOOL_CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>{c.name}</option>
                ))}
              </select>
              <select
                value={toolPricing}
                onChange={(e) => setToolPricing(e.target.value as PricingModel)}
                className="h-10 rounded-lg border border-white/12 bg-[#08090F]/80 px-3 text-xs text-white"
              >
                <option value="Free">Free</option>
                <option value="Freemium">Freemium</option>
                <option value="Paid">Paid</option>
              </select>
              <select
                value={toolLevel}
                onChange={(e) => setToolLevel(e.target.value as SkillLevel)}
                className="h-10 rounded-lg border border-white/12 bg-[#08090F]/80 px-3 text-xs text-white"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
              <input
                required
                type="url"
                value={toolUrl}
                onChange={(e) => setToolUrl(e.target.value)}
                placeholder="https://official-site.com"
                className="h-10 rounded-lg border border-white/12 bg-[#08090F]/80 px-3 text-xs text-white"
              />
            </div>
            <Button type="submit" variant="primary" size="sm">
              Save Tool
            </Button>
          </form>

          <div className="glass-panel overflow-hidden rounded-2xl">
            <div className="border-b border-white/[0.08] p-5">
              <h3 className="font-display text-sm font-bold text-[#F4F5F8]">
                Managed Tools ({managedTools.length})
              </h3>
            </div>
            {managedTools.length === 0 ? (
              <p className="p-6 text-xs text-[#8E96B2]">
                No custom tools added in Supabase yet.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] text-left text-xs">
                  <thead className="border-b border-white/[0.07] bg-white/[0.02] font-mono uppercase text-[#7D85A1]">
                    <tr>
                      <th className="px-5 py-3">Tool</th>
                      <th className="px-5 py-3">Category</th>
                      <th className="px-5 py-3">Access</th>
                      <th className="px-5 py-3">Status</th>
                      <th className="px-5 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06]">
                    {managedTools.map((tool) => {
                      const cat = getCategoryBySlug(tool.category);
                      return (
                        <tr key={tool.id}>
                          <td className="px-5 py-3 font-medium text-white">
                            {tool.name}
                            <span className="block text-[11px] text-[#7D85A1]">
                              {tool.provider}
                            </span>
                          </td>
                          <td className="px-5 py-3 text-[#CFD5E6]">
                            {cat?.name ?? tool.category}
                          </td>
                          <td className="px-5 py-3 text-[#CFD5E6]">{tool.pricingModel}</td>
                          <td className="px-5 py-3">
                            <button
                              type="button"
                              onClick={() => void handleToggleToolPublish(tool)}
                              className="cursor-pointer"
                            >
                              <Badge tone={tool.isPublished ? "cyan" : "neutral"}>
                                {tool.isPublished ? "Published" : "Draft"}
                              </Badge>
                            </button>
                          </td>
                          <td className="px-5 py-3 text-right">
                            <button
                              type="button"
                              onClick={() => void handleDeleteTool(tool.id)}
                              aria-label={`Delete ${tool.name}`}
                              className="text-[#7D85A1] hover:text-pink-300 cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4 inline" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <form onSubmit={handleSaveTask} className="glass-panel rounded-2xl p-6 space-y-4">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-[#F4F5F8]">
              <Plus className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
              Add Practical Learning Task (Supabase)
            </h2>
            <div className="grid gap-3 sm:grid-cols-3">
              <input
                required
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                placeholder="Task title"
                className="h-10 rounded-lg border border-white/12 bg-[#08090F]/80 px-3 text-xs text-white"
              />
              <input
                value={taskSlug}
                onChange={(e) => setTaskSlug(e.target.value)}
                placeholder="Slug (optional)"
                className="h-10 rounded-lg border border-white/12 bg-[#08090F]/80 px-3 text-xs text-white"
              />
              <input
                value={taskTime}
                onChange={(e) => setTaskTime(e.target.value)}
                placeholder="45 min"
                className="h-10 rounded-lg border border-white/12 bg-[#08090F]/80 px-3 text-xs text-white"
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <select
                value={taskCategory}
                onChange={(e) => setTaskCategory(e.target.value)}
                className="h-10 rounded-lg border border-white/12 bg-[#08090F]/80 px-3 text-xs text-white"
              >
                {TOOL_CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>{c.name}</option>
                ))}
              </select>
              <select
                value={taskLevel}
                onChange={(e) => setTaskLevel(e.target.value as SkillLevel)}
                className="h-10 rounded-lg border border-white/12 bg-[#08090F]/80 px-3 text-xs text-white"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
            <input
              required
              value={taskSummary}
              onChange={(e) => setTaskSummary(e.target.value)}
              placeholder="Brief summary"
              className="h-10 w-full rounded-lg border border-white/12 bg-[#08090F]/80 px-3 text-xs text-white"
            />
            <input
              required
              value={taskArtifact}
              onChange={(e) => setTaskArtifact(e.target.value)}
              placeholder="Target artifact produced"
              className="h-10 w-full rounded-lg border border-white/12 bg-[#08090F]/80 px-3 text-xs text-white"
            />
            <textarea
              rows={3}
              value={taskStepsText}
              onChange={(e) => setTaskStepsText(e.target.value)}
              placeholder="One checklist step per line..."
              className="w-full rounded-lg border border-white/12 bg-[#08090F]/80 p-3 text-xs text-white"
            />
            <Button type="submit" variant="primary" size="sm">
              Save Task
            </Button>
          </form>

          <div className="glass-panel overflow-hidden rounded-2xl">
            <div className="border-b border-white/[0.08] p-5">
              <h3 className="font-display text-sm font-bold text-[#F4F5F8]">
                Managed Tasks ({managedTasks.length})
              </h3>
            </div>
            {managedTasks.length === 0 ? (
              <p className="p-6 text-xs text-[#8E96B2]">
                No custom tasks added yet. Published tasks appear automatically inside /tasks.
              </p>
            ) : (
              <div className="divide-y divide-white/[0.06]">
                {managedTasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 text-xs"
                  >
                    <div>
                      <p className="font-medium text-white">{task.title}</p>
                      <p className="text-[#7D85A1]">
                        {task.category} · {task.level} · {task.estimatedTime}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => void handleToggleTaskPublish(task)}
                        className="cursor-pointer"
                      >
                        <Badge tone={task.isPublished ? "cyan" : "neutral"}>
                          {task.isPublished ? "Published" : "Draft"}
                        </Badge>
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDeleteTask(task.id)}
                        aria-label={`Delete ${task.title}`}
                        className="text-[#7D85A1] hover:text-pink-300 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
