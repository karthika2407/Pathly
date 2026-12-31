"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Circle,
  Clock,
  Layers,
  MessageSquareCode,
  RefreshCw,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { getCategoryBySlug } from "@/data/categories";
import { CAREER_GOALS, DAILY_TIME_OPTIONS } from "@/data/goals";
import { getToolBySlug } from "@/data/tools";
import { generatePersonalizedRoadmap } from "@/lib/roadmap-engine";
import { cn, getAccentClasses } from "@/lib/cn";
import type { CareerGoalId, SkillLevel } from "@/types/pathly";
import { usePathlyStore } from "@/components/providers/pathly-store-provider";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";

export function RoadmapClient() {
  const {
    hydrated,
    profile,
    roadmap,
    syncMode,
    syncStatus,
    syncError,
    completedMilestoneIds,
    isMilestoneCompleted,
    toggleMilestoneCompletion,
    regenerateRoadmap,
    saveOnboardingAndGenerate,
  } = usePathlyStore();

  const [previewGoal, setPreviewGoal] = useState<CareerGoalId>("software-development");
  const [previewLevel, setPreviewLevel] = useState<SkillLevel>("Beginner");
  const [previewMinutes, setPreviewMinutes] = useState<number>(30);
  const [regeneratedBanner, setRegeneratedBanner] = useState(false);

  const activeRoadmap =
    roadmap ??
    generatePersonalizedRoadmap(
      {
        careerGoal: previewGoal,
        skillLevel: previewLevel,
        interests:
          CAREER_GOALS.find((g) => g.id === previewGoal)?.primaryCategories ?? [
            "coding",
          ],
        dailyMinutes: previewMinutes,
        updatedAt: "",
      },
      0,
    );

  const totalCount = activeRoadmap.milestones.length;
  const completedCount = roadmap
    ? activeRoadmap.milestones.filter((m) =>
        completedMilestoneIds.includes(m.id),
      ).length
    : 0;
  const progressPercent =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  function handleRegenerate(nextGoal?: CareerGoalId, nextLevel?: SkillLevel, nextMinutes?: number) {
    if (!roadmap && !profile) {
      saveOnboardingAndGenerate({
        careerGoal: nextGoal ?? previewGoal,
        skillLevel: nextLevel ?? previewLevel,
        interests:
          CAREER_GOALS.find((g) => g.id === (nextGoal ?? previewGoal))
            ?.primaryCategories ?? ["coding"],
        dailyMinutes: nextMinutes ?? previewMinutes,
      });
    } else {
      regenerateRoadmap({
        ...(nextGoal ? { careerGoal: nextGoal } : {}),
        ...(nextLevel ? { skillLevel: nextLevel } : {}),
        ...(nextMinutes ? { dailyMinutes: nextMinutes } : {}),
      });
    }
    setRegeneratedBanner(true);
  }

  return (
    <div className="space-y-8">
      {/* Configuration & Regenerate Bar */}
      <div className="glass-panel rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/16 text-violet-200">
              <SlidersHorizontal className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-base font-bold text-[#F4F5F8]">
                {roadmap ? "Your Personalised Path" : "Preview or Personalise a Path"}
              </h2>
              <p className="text-xs text-[#8E96B2]">
                {roadmap
                  ? "Adjust track, difficulty, or daily pace anytime—or regenerate to rotate focus and recommended tools."
                  : "Complete onboarding to save your preferences, or switch controls below to generate a path immediately."}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => handleRegenerate()}
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Regenerate Roadmap
            </Button>
            <ButtonLink href="/onboarding" variant="primary" size="sm">
              {profile ? "Edit Onboarding" : "Start Onboarding"}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>

        <div className="grid gap-3 border-t border-white/[0.07] pt-4 sm:grid-cols-3">
          <div>
            <label
              htmlFor="rm-goal"
              className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-[#7D85A1]"
            >
              Career Goal
            </label>
            <select
              id="rm-goal"
              value={activeRoadmap.careerGoal}
              onChange={(event) => {
                const goal = event.target.value as CareerGoalId;
                setPreviewGoal(goal);
                if (roadmap) handleRegenerate(goal);
              }}
              className="h-10 w-full rounded-xl border border-white/12 bg-[#08090F]/80 px-3 text-sm text-[#F4F5F8] focus:border-[#38BDF8]/60 focus:outline-none"
            >
              {CAREER_GOALS.map((goal) => (
                <option key={goal.id} value={goal.id}>
                  {goal.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="rm-level"
              className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-[#7D85A1]"
            >
              Learning Path Level
            </label>
            <select
              id="rm-level"
              value={activeRoadmap.skillLevel}
              onChange={(event) => {
                const lvl = event.target.value as SkillLevel;
                setPreviewLevel(lvl);
                if (roadmap) handleRegenerate(undefined, lvl);
              }}
              className="h-10 w-full rounded-xl border border-white/12 bg-[#08090F]/80 px-3 text-sm text-[#F4F5F8] focus:border-[#38BDF8]/60 focus:outline-none"
            >
              <option value="Beginner">Beginner path</option>
              <option value="Intermediate">Intermediate path</option>
              <option value="Advanced">Advanced path</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="rm-pace"
              className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-[#7D85A1]"
            >
              Daily Study Time
            </label>
            <select
              id="rm-pace"
              value={activeRoadmap.dailyMinutes}
              onChange={(event) => {
                const mins = Number(event.target.value);
                setPreviewMinutes(mins);
                if (roadmap) handleRegenerate(undefined, undefined, mins);
              }}
              className="h-10 w-full rounded-xl border border-white/12 bg-[#08090F]/80 px-3 text-sm text-[#F4F5F8] focus:border-[#38BDF8]/60 focus:outline-none"
            >
              {DAILY_TIME_OPTIONS.map((opt) => (
                <option key={opt.minutes} value={opt.minutes}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {regeneratedBanner ? (
          <div
            role="status"
            className="flex items-center gap-2 rounded-xl border border-[#38BDF8]/25 bg-[#38BDF8]/10 px-4 py-2.5 text-xs text-sky-200"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              Roadmap updated and saved to your browser ({activeRoadmap.title} ·{" "}
              {activeRoadmap.skillLevel}).
            </span>
          </div>
        ) : null}
      </div>

      {/* Roadmap Summary & Progress */}
      <section className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="cyan">{activeRoadmap.skillLevel} Path</Badge>
              <Badge tone="violet">~{activeRoadmap.totalHours} hrs total</Badge>
              <Badge tone="neutral">~{activeRoadmap.estimatedWeeks} wk pace</Badge>
              {!roadmap && hydrated ? (
                <Badge tone="starter">Unsaved Preview</Badge>
              ) : null}
            </div>
            <h2 className="font-display text-2xl font-bold tracking-[-0.025em] text-[#F4F5F8] sm:text-3xl">
              {activeRoadmap.title}
            </h2>
            <p className="text-sm leading-relaxed text-[#A3AAC2]">
              {activeRoadmap.summary}
            </p>
          </div>

          <div className="min-w-[210px] rounded-2xl border border-white/[0.08] bg-[#0B0D18]/85 p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#8E96B2]">Completion</span>
              <span className="font-mono font-semibold text-[#F4F5F8]">
                {completedCount}/{totalCount} ({progressPercent}%)
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.08]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="text-[11px] text-[#7D85A1]">
              {syncError
                ? `Sync error: ${syncError}`
                : syncMode === "supabase"
                  ? syncStatus === "saving"
                    ? "Saving progress to your account…"
                    : "Synced to your Supabase account."
                  : roadmap
                    ? "Saved locally — sign in to sync across devices."
                    : "Check a milestone to save this path."}
            </p>
          </div>
        </div>

        {/* Milestones */}
        <ol className="space-y-4">
          {activeRoadmap.milestones.map((milestone) => {
            const done = isMilestoneCompleted(milestone.id);
            const category = getCategoryBySlug(milestone.focusCategory);
            const tone = getAccentClasses(milestone.accent);

            function handleCheck() {
              if (!roadmap) {
                saveOnboardingAndGenerate({
                  careerGoal: activeRoadmap.careerGoal,
                  skillLevel: activeRoadmap.skillLevel,
                  interests: activeRoadmap.interests,
                  dailyMinutes: activeRoadmap.dailyMinutes,
                });
              }
              toggleMilestoneCompletion(milestone.id);
            }

            return (
              <li
                key={milestone.id}
                className={cn(
                  "glass-card rounded-2xl p-5 sm:p-6 transition-all",
                  done && "border-[#38BDF8]/35 bg-[#38BDF8]/[0.04]",
                )}
              >
                <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                  <div className="flex items-start gap-4 flex-1 min-w-0">
                    <button
                      type="button"
                      onClick={handleCheck}
                      aria-pressed={done}
                      aria-label={
                        done
                          ? `Mark ${milestone.title} incomplete`
                          : `Mark ${milestone.title} complete`
                      }
                      className="mt-1 shrink-0 rounded-full text-[#38BDF8] transition-transform hover:scale-105 cursor-pointer"
                    >
                      {done ? (
                        <CheckCircle2 className="h-6 w-6 text-[#38BDF8]" />
                      ) : (
                        <Circle className="h-6 w-6 text-[#7D85A1] hover:text-white" />
                      )}
                    </button>

                    <div className="space-y-3 min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`font-mono text-[11px] font-semibold uppercase tracking-wider ${tone.text}`}
                        >
                          {milestone.stageLabel}
                        </span>
                        {category ? (
                          <Badge tone={category.accent}>{category.name}</Badge>
                        ) : null}
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#8E96B2]">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          {milestone.estimatedHours} hrs · ~{milestone.estimatedDays}d
                        </span>
                        {done ? <Badge tone="cyan">Completed</Badge> : null}
                      </div>

                      <h3
                        className={cn(
                          "font-display text-lg font-bold tracking-[-0.02em] text-[#F4F5F8]",
                          done && "text-sky-100",
                        )}
                      >
                        {milestone.title}
                      </h3>

                      <p className="text-sm leading-relaxed text-[#A3AAC2]">
                        {milestone.summary}
                      </p>

                      {/* Objectives & Prerequisites */}
                      <div className="grid gap-3 pt-1 sm:grid-cols-2">
                        <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-[#7D85A1]">
                            Learning objectives
                          </p>
                          <ul className="mt-2 space-y-1.5 text-xs text-[#CFD5E6] list-disc pl-4">
                            {milestone.learningObjectives.map((obj) => (
                              <li key={obj}>{obj}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-[#7D85A1]">
                            Prerequisites
                          </p>
                          <ul className="mt-2 space-y-1.5 text-xs text-[#CFD5E6] list-disc pl-4">
                            {milestone.prerequisites.map((pre) => (
                              <li key={pre}>{pre}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Practical Exercise Box */}
                  <div className="w-full shrink-0 rounded-2xl border border-white/[0.08] bg-[#0B0D18]/85 p-4 lg:w-80 space-y-2.5">
                    <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-pink-300">
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      Practical Exercise
                    </p>
                    <p className="font-display text-sm font-semibold text-[#F4F5F8]">
                      {milestone.practicalExercise.title}
                    </p>
                    <p className="text-xs leading-relaxed text-[#A3AAC2]">
                      {milestone.practicalExercise.instructions}
                    </p>
                    <p className="border-t border-white/[0.06] pt-2 text-[11px] text-[#8E96B2]">
                      <span className="text-[#C8CEE2]">Output:</span>{" "}
                      {milestone.practicalExercise.deliverable}
                    </p>
                  </div>
                </div>

                {/* Recommended Tools Row */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4 lg:pl-10">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs text-[#7D85A1]">Recommended tools:</span>
                    {milestone.recommendedToolSlugs.map((slug) => {
                      const tool = getToolBySlug(slug);
                      if (!tool) return null;
                      return (
                        <Link
                          key={slug}
                          href={`/explore/${tool.slug}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-[#E2E6F2] transition-colors hover:border-[#38BDF8]/45 hover:text-white"
                        >
                          {tool.name}
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </Link>
                      );
                    })}
                  </div>
                  <Link
                    href={`/tutor?milestone=${encodeURIComponent(milestone.id)}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#8B5CF6]/35 bg-[#8B5CF6]/14 px-3 py-1.5 text-xs font-medium text-violet-200 transition-colors hover:border-[#8B5CF6]/55 hover:bg-[#8B5CF6]/22"
                  >
                    <MessageSquareCode className="h-3.5 w-3.5" aria-hidden="true" />
                    Ask Tutor about this step
                  </Link>
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
