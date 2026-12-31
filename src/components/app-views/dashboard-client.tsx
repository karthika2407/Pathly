"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  BookmarkX,
  CheckCircle2,
  Circle,
  Clock,
  Compass,
  GitCompareArrows,
  Map,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { getCategoryBySlug } from "@/data/categories";
import { getCareerGoalById } from "@/data/goals";
import { AI_TOOLS, getRecommendedToolsForProfile, getToolBySlug } from "@/data/tools";
import { cn, getAccentClasses } from "@/lib/cn";
import { usePathlyStore } from "@/components/providers/pathly-store-provider";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { CategoryIcon } from "@/components/ui/category-icon";
import { DashboardAnalyticsPanel } from "@/components/app-views/dashboard-analytics-panel";

export function DashboardClient() {
  const {
    hydrated,
    authUser,
    syncMode,
    profile,
    roadmap,
    bookmarkedToolSlugs,
    compareToolSlugs,
    completedMilestoneIds,
    isMilestoneCompleted,
    toggleMilestoneCompletion,
    toggleBookmark,
    regenerateRoadmap,
  } = usePathlyStore();

  if (!hydrated) {
    return (
      <div className="glass-panel rounded-2xl p-10 text-sm text-[#A3AAC2]">
        Loading your local workspace…
      </div>
    );
  }

  const goalOption = profile ? getCareerGoalById(profile.careerGoal) : undefined;
  const savedTools = bookmarkedToolSlugs
    .map((slug) => getToolBySlug(slug))
    .filter((tool): tool is NonNullable<typeof tool> => Boolean(tool));

  const recommendedTools = profile
    ? getRecommendedToolsForProfile(
        goalOption?.primaryCategories ?? [],
        profile.interests,
        profile.skillLevel,
        6,
      )
    : AI_TOOLS.filter((tool) => tool.featured).slice(0, 6);

  const milestones = roadmap?.milestones ?? [];
  const completedCount = milestones.filter((m) =>
    completedMilestoneIds.includes(m.id),
  ).length;
  const totalCount = milestones.length;
  const progressPercent =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const nextLesson =
    milestones.find((m) => !completedMilestoneIds.includes(m.id)) ?? null;

  return (
    <div className="space-y-8">
      {/* Greeting / Status Summary Cards */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="glass-card rounded-2xl p-5 space-y-1.5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#7D85A1]">
            Learning Progress
          </p>
          <p className="font-display text-2xl font-bold text-[#F4F5F8]">
            {roadmap ? `${progressPercent}%` : "Not started"}
          </p>
          <p className="text-xs text-[#8E96B2]">
            {roadmap
              ? `${completedCount} of ${totalCount} milestones done`
              : "Complete onboarding to begin"}
          </p>
        </div>

        <div className="glass-card rounded-2xl p-5 space-y-1.5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#7D85A1]">
            Active Track
          </p>
          <p className="truncate font-display text-xl font-bold text-[#F4F5F8]">
            {goalOption?.shortLabel ?? "Unassigned"}
          </p>
          <p className="text-xs text-[#8E96B2]">
            {profile
              ? `${profile.skillLevel} · ${profile.dailyMinutes} min/day`
              : "Pick a goal in onboarding"}
          </p>
        </div>

        <div className="glass-card rounded-2xl p-5 space-y-1.5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#7D85A1]">
            Saved Tools
          </p>
          <p className="font-display text-2xl font-bold text-[#F4F5F8]">
            {savedTools.length}
          </p>
          <Link
            href="/explore?saved=1"
            className="inline-flex items-center gap-1 text-xs text-sky-300 hover:text-sky-200"
          >
            View bookmarked
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </Link>
        </div>

        <div className="glass-card rounded-2xl p-5 space-y-1.5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#7D85A1]">
            Comparison Tray
          </p>
          <p className="font-display text-2xl font-bold text-[#F4F5F8]">
            {compareToolSlugs.length} / 4
          </p>
          <Link
            href={compareToolSlugs.length >= 2 ? "/explore?compare=1" : "/explore"}
            className="inline-flex items-center gap-1 text-xs text-sky-300 hover:text-sky-200"
          >
            <GitCompareArrows className="h-3 w-3" aria-hidden="true" />
            {compareToolSlugs.length >= 2 ? "Open comparison" : "Pick tools"}
          </Link>
        </div>
      </section>

      {/* Main Split: Next Lesson + Personalised Roadmap */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Next Recommended Lesson / Onboarding Callout */}
        <section className="glass-panel rounded-3xl p-6 sm:p-7 lg:col-span-5 flex flex-col justify-between space-y-6">
          {!roadmap ? (
            <div className="space-y-4">
              <Badge tone="violet">Get Personalised</Badge>
              <h2 className="font-display text-2xl font-bold text-[#F4F5F8]">
                Build your personal AI roadmap
              </h2>
              <p className="text-sm leading-relaxed text-[#A3AAC2]">
                Tell us your career goal, skill level, interests, and daily study
                pace. We&apos;ll generate a milestone plan saved locally in your browser.
              </p>
              <ButtonLink href="/onboarding" variant="primary" size="md">
                Start Onboarding
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          ) : nextLesson ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <Badge tone="cyan">Next Recommended Lesson</Badge>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#8E96B2]">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  {nextLesson.estimatedHours} hrs
                </span>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-violet-300">
                  {nextLesson.stageLabel}
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-[#F4F5F8]">
                  {nextLesson.title}
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-[#A3AAC2]">
                {nextLesson.summary}
              </p>
              <div className="rounded-xl border border-white/[0.08] bg-[#0B0D18]/85 p-3.5 text-xs space-y-1">
                <p className="font-mono text-[10px] uppercase tracking-wider text-pink-300">
                  Practical Exercise
                </p>
                <p className="font-semibold text-[#F4F5F8]">
                  {nextLesson.practicalExercise.title}
                </p>
                <p className="text-[#A3AAC2]">
                  {nextLesson.practicalExercise.deliverable}
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => toggleMilestoneCompletion(nextLesson.id)}
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  Mark Complete
                </Button>
                <ButtonLink
                  href={`/tutor?milestone=${encodeURIComponent(nextLesson.id)}`}
                  variant="secondary"
                  size="sm"
                >
                  Ask Tutor
                </ButtonLink>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <Badge tone="cyan">All Milestones Complete</Badge>
              <h2 className="font-display text-2xl font-bold text-[#F4F5F8]">
                Nice work finishing this path!
              </h2>
              <p className="text-sm leading-relaxed text-[#A3AAC2]">
                Ready to level up? Step up to the next difficulty tier or explore a
                fresh career goal roadmap.
              </p>
              <div className="flex flex-wrap gap-2.5">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => regenerateRoadmap()}
                >
                  <RefreshCw className="h-4 w-4" aria-hidden="true" />
                  Regenerate Path
                </Button>
                <ButtonLink href="/onboarding" variant="secondary" size="sm">
                  Update Goal
                </ButtonLink>
              </div>
            </div>
          )}

          <p className="border-t border-white/[0.07] pt-4 text-[11px] text-[#7D85A1]">
            {syncMode === "supabase" && authUser
              ? `Synced to ${authUser.email} via Supabase with Row-Level Security.`
              : "Stored locally in this browser. Sign in to save progress to your Supabase account."}
          </p>
        </section>

        {/* Interactive Roadmap Snapshot */}
        <section className="glass-panel rounded-3xl p-6 sm:p-7 lg:col-span-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-[#F4F5F8]">
                {roadmap ? roadmap.title : "Roadmap Overview"}
              </h2>
              <p className="text-xs text-[#8E96B2]">
                {roadmap
                  ? `${roadmap.skillLevel} · ~${roadmap.totalHours} hrs (~${roadmap.estimatedWeeks} wks at ${roadmap.dailyMinutes}m/day)`
                  : "Generate a roadmap to track milestones interactively here."}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {roadmap ? (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => regenerateRoadmap()}
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  Regenerate
                </Button>
              ) : null}
              <ButtonLink href="/roadmap" variant="secondary" size="sm">
                <Map className="h-3.5 w-3.5" aria-hidden="true" />
                View all
              </ButtonLink>
            </div>
          </div>

          {roadmap ? (
            <>
              <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.08]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] via-[#38BDF8] to-[#EC4899] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <ul className="space-y-2.5">
                {milestones.map((m) => {
                  const done = isMilestoneCompleted(m.id);
                  return (
                    <li
                      key={m.id}
                      className={cn(
                        "flex items-center justify-between gap-3 rounded-xl border px-4 py-3 transition-colors",
                        done
                          ? "border-[#38BDF8]/30 bg-[#38BDF8]/[0.06]"
                          : "border-white/[0.07] bg-white/[0.025]",
                      )}
                    >
                      <button
                        type="button"
                        onClick={() => toggleMilestoneCompletion(m.id)}
                        className="flex min-w-0 flex-1 items-center gap-3 text-left cursor-pointer"
                      >
                        {done ? (
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#38BDF8]" />
                        ) : (
                          <Circle className="h-5 w-5 shrink-0 text-[#7D85A1]" />
                        )}
                        <div className="min-w-0">
                          <p
                            className={cn(
                              "truncate text-sm font-medium",
                              done
                                ? "text-[#B6E7FE] line-through decoration-sky-400/50"
                                : "text-[#F4F5F8]",
                            )}
                          >
                            {m.title}
                          </p>
                          <p className="font-mono text-[10px] text-[#7D85A1]">
                            {m.stageLabel} · {m.estimatedHours} hrs
                          </p>
                        </div>
                      </button>

                      <Link
                        href="/roadmap"
                        className="shrink-0 text-xs font-medium text-[#A3AAC2] hover:text-white"
                      >
                        Open
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </>
          ) : (
            <div className="rounded-2xl border border-dashed border-white/[0.14] bg-white/[0.02] p-10 text-center space-y-3">
              <Sparkles
                className="mx-auto h-6 w-6 text-violet-300"
                aria-hidden="true"
              />
              <p className="font-display text-base font-semibold text-[#F4F5F8]">
                No saved roadmap yet
              </p>
              <p className="mx-auto max-w-sm text-xs text-[#A3AAC2]">
                Complete the 4-step onboarding form to unlock personalised milestones and
                interactive completion tracking.
              </p>
              <ButtonLink href="/onboarding" variant="primary" size="sm">
                Complete Onboarding
              </ButtonLink>
            </div>
          )}
        </section>
      </div>

      {/* Real Learning Analytics (XP, streaks, badges, activity) */}
      <DashboardAnalyticsPanel />

      {/* Saved Tools */}
      <section className="glass-panel rounded-3xl p-6 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-[#F4F5F8]">
              Saved Tools
            </h2>
            <p className="text-xs text-[#8E96B2]">
              Tools you bookmarked while exploring the 32-tool catalogue.
            </p>
          </div>
          <ButtonLink href="/explore" variant="secondary" size="sm">
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            Browse Directory
          </ButtonLink>
        </div>

        {savedTools.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/[0.14] bg-white/[0.02] p-8 text-center">
            <Bookmark
              className="mx-auto h-5 w-5 text-[#7D85A1]"
              aria-hidden="true"
            />
            <p className="mt-2 text-sm font-medium text-[#F4F5F8]">
              No bookmarked tools yet
            </p>
            <p className="mt-1 text-xs text-[#8E96B2]">
              Click the bookmark icon on any tool in Explore to pin it here.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {savedTools.map((tool) => {
              const cat = getCategoryBySlug(tool.category);
              const tone = getAccentClasses(tool.accent);
              return (
                <div
                  key={tool.slug}
                  className="glass-card flex flex-col justify-between rounded-2xl p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${tone.border} ${tone.bgSoft} ${tone.text}`}
                      >
                        {cat ? <CategoryIcon name={cat.iconName} className="h-4 w-4" /> : null}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-display text-sm font-bold text-[#F4F5F8]">
                          {tool.name}
                        </p>
                        <p className="truncate text-[11px] text-[#7D85A1]">
                          {tool.pricingModel} · {tool.level}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleBookmark(tool.slug)}
                      aria-label={`Remove ${tool.name} from saved`}
                      className="text-[#7D85A1] hover:text-pink-300 cursor-pointer"
                    >
                      <BookmarkX className="h-4 w-4" />
                    </button>
                  </div>
                  <Link
                    href={`/explore/${tool.slug}`}
                    className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-sky-300 hover:text-sky-200"
                  >
                    Open tool guide
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Recommended Tools */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-bold text-[#F4F5F8]">
              {profile
                ? `Recommended for ${goalOption?.label ?? "your track"}`
                : "Popular Starting Tools"}
            </h2>
            <p className="text-xs text-[#8E96B2]">
              Matched deterministically against your career goal, interests, and skill level.
            </p>
          </div>
          <Link
            href="/explore"
            className="inline-flex items-center gap-1 text-xs font-medium text-sky-300 hover:text-sky-200"
          >
            Explore all {AI_TOOLS.length} tools
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {recommendedTools.map((tool) => {
            const cat = getCategoryBySlug(tool.category);
            const tone = getAccentClasses(tool.accent);
            return (
              <Link
                key={tool.slug}
                href={`/explore/${tool.slug}`}
                className="glass-card group rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${tone.border} ${tone.bgSoft} ${tone.text}`}
                    >
                      {cat ? <CategoryIcon name={cat.iconName} className="h-5 w-5" /> : null}
                    </span>
                    <Badge tone="neutral">{tool.pricingModel}</Badge>
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#F4F5F8] group-hover:text-sky-300 transition-colors">
                      {tool.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#A3AAC2]">
                      {tool.tagline}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#C8CEE2] group-hover:text-white">
                  View workflow & tasks
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
