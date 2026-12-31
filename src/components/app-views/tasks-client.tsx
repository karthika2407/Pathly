"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Clock,
  FolderPlus,
  Layers,
  Loader2,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { getCategoryBySlug } from "@/data/categories";
import { PRACTICAL_TASKS } from "@/data/platform";
import { getToolBySlug } from "@/data/tools";
import { XP_REWARDS } from "@/lib/analytics";
import {
  awardXpOnce,
  createPortfolioEntry,
  loadManagedTasks,
  loadTaskSubmissions,
  saveTaskSubmission,
} from "@/lib/storage/phase4-client";
import { cn } from "@/lib/cn";
import type { CategorySlug, SkillLevel } from "@/types/pathly";
import type { ManagedTaskRecord, TaskSubmissionRecord } from "@/types/phase4";
import { usePathlyStore } from "@/components/providers/pathly-store-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface TaskViewItem {
  id: string;
  title: string;
  category: CategorySlug | string;
  level: SkillLevel;
  estimatedTime: string;
  summary: string;
  artifactProduced: string;
  toolSlugs: string[];
  steps: string[];
  source: "core" | "managed";
}

export function TasksClient() {
  const router = useRouter();
  const { authUser, syncMode } = usePathlyStore();

  const [managedTasks, setManagedTasks] = useState<ManagedTaskRecord[]>([]);
  const [submissions, setSubmissions] = useState<TaskSubmissionRecord[]>([]);
  const [activeId, setActiveId] = useState<string>(PRACTICAL_TASKS[0].id);

  const [submissionText, setSubmissionText] = useState("");
  const [artifactUrl, setArtifactUrl] = useState("");
  const [evaluating, setEvaluating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [statusBanner, setStatusBanner] = useState<string | null>(null);
  const [creatingPortfolio, setCreatingPortfolio] = useState(false);

  useEffect(() => {
    let active = true;
    loadTaskSubmissions(authUser?.id).then((rows) => {
      if (active) setSubmissions(rows);
    });
    loadManagedTasks().then((rows) => {
      if (active) setManagedTasks(rows.filter((r) => r.isPublished));
    });
    return () => {
      active = false;
    };
  }, [authUser?.id]);

  const allTasks = useMemo<TaskViewItem[]>(() => {
    const core: TaskViewItem[] = PRACTICAL_TASKS.map((t) => ({
      id: t.id,
      title: t.title,
      category: t.category,
      level: t.level,
      estimatedTime: t.estimatedTime,
      summary: t.summary,
      artifactProduced: t.artifactProduced,
      toolSlugs: t.toolSlugs,
      steps: t.steps,
      source: "core",
    }));

    const extra: TaskViewItem[] = managedTasks.map((t) => ({
      id: t.slug,
      title: t.title,
      category: t.category,
      level: t.level,
      estimatedTime: t.estimatedTime,
      summary: t.summary,
      artifactProduced: t.artifactProduced,
      toolSlugs: [],
      steps: t.steps,
      source: "managed",
    }));

    return [...core, ...extra];
  }, [managedTasks]);

  const activeTask =
    allTasks.find((task) => task.id === activeId) ?? allTasks[0];
  const activeCategory = getCategoryBySlug(activeTask.category);

  const taskSubmissions = useMemo(
    () => submissions.filter((s) => s.taskId === activeTask.id),
    [submissions, activeTask.id],
  );
  const latestSubmission = taskSubmissions[0] ?? null;
  const bestPassedSubmission =
    taskSubmissions
      .filter((s) => s.passed)
      .sort((a, b) => b.score - a.score)[0] ?? null;

  async function handleEvaluateSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setStatusBanner(null);

    if (submissionText.trim().length < 20) {
      setError("Write at least 20 characters summarizing your completed work and process.");
      return;
    }

    setEvaluating(true);
    try {
      const response = await fetch("/api/tasks/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          taskId: activeTask.id,
          taskTitle: activeTask.title,
          summary: activeTask.summary,
          artifactProduced: activeTask.artifactProduced,
          steps: activeTask.steps,
          submissionText: submissionText.trim(),
          artifactUrl: artifactUrl.trim() || undefined,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        score?: number;
        passed?: boolean;
        feedback?: string;
        strengths?: string[];
        improvements?: string[];
        error?: string;
      };

      if (!response.ok || typeof payload.score !== "number") {
        setError(payload.error ?? "Could not evaluate your submission right now.");
        return;
      }

      const passed = Boolean(payload.passed);
      let awardedXp = 0;

      // Award XP strictly once per task using unique (user_id, event_key) constraint
      if (passed) {
        const xpResult = await awardXpOnce(authUser?.id, {
          eventKey: `task:${activeTask.id}`,
          eventType: "task",
          title: `Passed task: ${activeTask.title}`,
          xpAmount: XP_REWARDS.taskPass,
        });
        awardedXp = xpResult.xpAmount;
      }

      const saved = await saveTaskSubmission(authUser?.id, {
        taskId: activeTask.id,
        taskTitle: activeTask.title,
        category: activeTask.category,
        submissionText: submissionText.trim(),
        artifactUrl: artifactUrl.trim() || null,
        score: payload.score,
        feedback: payload.feedback ?? "",
        strengths: payload.strengths ?? [],
        improvements: payload.improvements ?? [],
        passed,
        awardedXp,
      });

      if (saved.error) {
        setError(`Evaluated (${payload.score}/100), but failed to save: ${saved.error}`);
      } else if (saved.record) {
        setSubmissions((prev) => [saved.record!, ...prev]);
        setSubmissionText("");
        setArtifactUrl("");
        if (passed && awardedXp > 0) {
          setStatusBanner(`Passed with ${payload.score}/100! +${awardedXp} XP awarded.`);
        } else if (passed) {
          setStatusBanner(
            `Passed with ${payload.score}/100! XP for this task was already claimed earlier (no duplicate XP awarded).`,
          );
        } else {
          setStatusBanner(
            `Evaluated (${payload.score}/100). Review the suggestions below and resubmit to earn +${XP_REWARDS.taskPass} XP.`,
          );
        }
      }
    } catch {
      setError("Network error while calling /api/tasks/evaluate.");
    } finally {
      setEvaluating(false);
    }
  }

  async function handleAddToPortfolio(sub: TaskSubmissionRecord) {
    setCreatingPortfolio(true);
    setError(null);
    const toolNames = activeTask.toolSlugs
      .map((slug) => getToolBySlug(slug)?.name)
      .filter((name): name is string => Boolean(name));

    const result = await createPortfolioEntry(authUser?.id, {
      taskId: sub.taskId,
      submissionId: sub.id,
      title: sub.taskTitle,
      summary: sub.submissionText.slice(0, 480),
      category: sub.category,
      artifactUrl: sub.artifactUrl,
      toolsUsed: toolNames,
      score: sub.score,
      isPublic: false,
    });

    setCreatingPortfolio(false);
    if (result.error || !result.record) {
      setError(result.error ?? "Failed to create portfolio entry.");
      return;
    }
    router.push("/portfolio");
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Task List */}
      <div className="space-y-3 lg:col-span-5">
        {allTasks.map((task) => {
          const selected = task.id === activeTask.id;
          const cat = getCategoryBySlug(task.category);
          const taskSubs = submissions.filter((s) => s.taskId === task.id);
          const passed = taskSubs.some((s) => s.passed);
          const best = taskSubs.reduce((m, s) => Math.max(m, s.score), 0);

          return (
            <button
              key={task.id}
              type="button"
              onClick={() => {
                setActiveId(task.id);
                setError(null);
                setStatusBanner(null);
              }}
              className={cn(
                "w-full rounded-2xl border p-4 text-left transition-all cursor-pointer",
                selected
                  ? "border-[#8B5CF6]/45 bg-[#8B5CF6]/12"
                  : "border-white/[0.08] bg-white/[0.025] hover:border-white/20 hover:bg-white/[0.045]",
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-display text-[15px] font-semibold text-[#F4F5F8]">
                  {task.title}
                </h2>
                <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-[#8E96B2]">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  {task.estimatedTime}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A3AAC2]">
                {task.summary}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                {cat ? <Badge tone={cat.accent}>{cat.name}</Badge> : null}
                <Badge tone="neutral">{task.level}</Badge>
                {passed ? (
                  <Badge tone="cyan">
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                    Passed · {best}/100
                  </Badge>
                ) : taskSubs.length > 0 ? (
                  <Badge tone="pink">Attempted · {best}/100</Badge>
                ) : null}
                {task.source === "managed" ? <Badge tone="violet">New</Badge> : null}
              </div>
            </button>
          );
        })}
      </div>

      {/* Inspector + Submission + Evaluation */}
      <div className="lg:col-span-7 space-y-6">
        <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/[0.08] pb-5">
            <div className="space-y-2">
              <div className="flex flex-wrap gap-2">
                {activeCategory ? (
                  <Badge tone={activeCategory.accent}>{activeCategory.name}</Badge>
                ) : null}
                <Badge tone="neutral">{activeTask.level}</Badge>
                <Badge tone="violet">+{XP_REWARDS.taskPass} XP (once)</Badge>
              </div>
              <h2 className="font-display text-2xl font-bold text-[#F4F5F8]">
                {activeTask.title}
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-[#C8CEE2]">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {activeTask.estimatedTime}
            </span>
          </div>

          <p className="text-sm leading-relaxed text-[#A3AAC2]">
            {activeTask.summary}
          </p>

          <div className="rounded-2xl border border-white/[0.08] bg-[#0B0D18]/80 p-4">
            <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-sky-300">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              Target Portfolio Artifact
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#F4F5F8]">
              {activeTask.artifactProduced}
            </p>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-wider text-[#7D85A1]">
              Execution checklist
            </h3>
            <ol className="mt-3 space-y-2">
              {activeTask.steps.map((stepText, idx) => (
                <li
                  key={stepText}
                  className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 text-sm text-[#D6DBE9]"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 font-mono text-xs text-violet-200">
                    {idx + 1}
                  </span>
                  <span>{stepText}</span>
                </li>
              ))}
            </ol>
          </div>

          {activeTask.toolSlugs.length > 0 ? (
            <div className="flex flex-wrap items-center gap-2 border-t border-white/[0.08] pt-4">
              <span className="text-xs text-[#7D85A1]">Recommended tools:</span>
              {activeTask.toolSlugs.map((slug) => {
                const tool = getToolBySlug(slug);
                if (!tool) return null;
                return (
                  <Link
                    key={slug}
                    href={`/explore/${tool.slug}`}
                    className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-[#E2E6F2] hover:border-[#38BDF8]/40 hover:text-white"
                  >
                    {tool.name}
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                );
              })}
            </div>
          ) : null}
        </div>

        {/* Submission Form */}
        <form
          onSubmit={handleEvaluateSubmit}
          className="glass-panel rounded-3xl p-6 sm:p-7 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-lg font-bold text-[#F4F5F8]">
                Submit for Gemini Evaluation
              </h3>
              <p className="text-xs text-[#8E96B2]">
                {syncMode === "supabase"
                  ? "Submissions & deduplicated XP sync to your Supabase account."
                  : "Saved locally while signed out. Sign in to sync with Supabase."}
              </p>
            </div>
            <Badge tone="cyan">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Pass ≥ 60
            </Badge>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="task-submission-text"
              className="block text-xs font-medium text-[#C8CEE2]"
            >
              Describe your completed work, process, and key findings
            </label>
            <textarea
              id="task-submission-text"
              rows={5}
              required
              minLength={20}
              value={submissionText}
              onChange={(event) => setSubmissionText(event.target.value)}
              placeholder="Summarize what you built, which tools and prompts you used, how you verified accuracy, and what your final deliverable shows..."
              className="w-full rounded-xl border border-white/12 bg-[#08090F]/80 p-3.5 text-sm text-[#F4F5F8] placeholder:text-[#7D85A1] focus:border-[#38BDF8]/60 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="task-artifact-url"
              className="block text-xs font-medium text-[#C8CEE2]"
            >
              Artifact link (optional — GitHub, Google Doc, Figma, Loom, etc.)
            </label>
            <input
              id="task-artifact-url"
              type="url"
              value={artifactUrl}
              onChange={(event) => setArtifactUrl(event.target.value)}
              placeholder="https://..."
              className="h-11 w-full rounded-xl border border-white/12 bg-[#08090F]/80 px-3.5 text-sm text-[#F4F5F8] placeholder:text-[#7D85A1] focus:border-[#38BDF8]/60 focus:outline-none"
            />
          </div>

          {error ? (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-pink-400/35 bg-pink-500/12 px-4 py-3 text-xs text-pink-100"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          ) : null}

          {statusBanner ? (
            <div
              role="status"
              className="flex items-start gap-2 rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/12 px-4 py-3 text-xs text-sky-100"
            >
              <Award className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{statusBanner}</span>
            </div>
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="text-[11px] text-[#7D85A1]">
              Evaluated server-side via Gemini Flash (API key stays private).
            </span>
            <Button type="submit" variant="primary" size="md" disabled={evaluating}>
              {evaluating ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Evaluating…
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  Submit &amp; Evaluate
                </>
              )}
            </Button>
          </div>
        </form>

        {/* Latest Evaluation Card */}
        {latestSubmission ? (
          <div className="glass-panel rounded-3xl p-6 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#7D85A1]">
                  Latest Evaluation
                </p>
                <h3 className="mt-0.5 font-display text-lg font-bold text-[#F4F5F8]">
                  Score: {latestSubmission.score} / 100
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone={latestSubmission.passed ? "cyan" : "pink"}>
                  {latestSubmission.passed ? "Passed" : "Needs Revision"}
                </Badge>
                {latestSubmission.awardedXp > 0 ? (
                  <Badge tone="violet">+{latestSubmission.awardedXp} XP</Badge>
                ) : null}
              </div>
            </div>

            <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.08]">
              <div
                className={cn(
                  "h-full rounded-full transition-all duration-300",
                  latestSubmission.passed
                    ? "bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8]"
                    : "bg-gradient-to-r from-[#EC4899] to-amber-400",
                )}
                style={{ width: `${latestSubmission.score}%` }}
              />
            </div>

            <p className="text-sm leading-relaxed text-[#E2E6F2]">
              {latestSubmission.feedback}
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[#38BDF8]/20 bg-[#38BDF8]/[0.05] p-4 space-y-2">
                <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-sky-300">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Strengths
                </p>
                <ul className="space-y-1.5 text-xs text-[#CFD5E6] list-disc pl-4">
                  {latestSubmission.strengths.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[#EC4899]/20 bg-[#EC4899]/[0.05] p-4 space-y-2">
                <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-pink-300">
                  <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                  Improvement Suggestions
                </p>
                <ul className="space-y-1.5 text-xs text-[#CFD5E6] list-disc pl-4">
                  {latestSubmission.improvements.map((imp) => (
                    <li key={imp}>{imp}</li>
                  ))}
                </ul>
              </div>
            </div>

            {bestPassedSubmission ? (
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                <p className="text-xs text-[#8E96B2]">
                  Turn your passed task into a shareable portfolio entry (private by default).
                </p>
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={creatingPortfolio}
                  onClick={() => void handleAddToPortfolio(bestPassedSubmission)}
                >
                  <FolderPlus className="h-4 w-4" aria-hidden="true" />
                  {creatingPortfolio ? "Adding…" : "Add to Portfolio"}
                </Button>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
