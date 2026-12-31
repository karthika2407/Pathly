"use client";

import { Award, Flame, History, Trophy, Zap } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { computeLearnerAnalytics } from "@/lib/analytics";
import {
  loadPortfolioEntries,
  loadTaskSubmissions,
  loadXpEvents,
} from "@/lib/storage/phase4-client";
import { cn, getAccentClasses } from "@/lib/cn";
import type {
  PortfolioEntryRecord,
  TaskSubmissionRecord,
  XpEventRecord,
} from "@/types/phase4";
import { usePathlyStore } from "@/components/providers/pathly-store-provider";
import { Badge } from "@/components/ui/badge";

export function DashboardAnalyticsPanel() {
  const { authUser, completedMilestoneIds } = usePathlyStore();
  const [submissions, setSubmissions] = useState<TaskSubmissionRecord[]>([]);
  const [xpEvents, setXpEvents] = useState<XpEventRecord[]>([]);
  const [portfolioEntries, setPortfolioEntries] = useState<PortfolioEntryRecord[]>([]);
  const [nowIso, setNowIso] = useState<string>("");

  useEffect(() => {
    let active = true;
    Promise.all([
      loadTaskSubmissions(authUser?.id),
      loadXpEvents(authUser?.id),
      loadPortfolioEntries(authUser?.id),
    ]).then(([subs, xp, port]) => {
      if (!active) return;
      setNowIso(new Date().toISOString());
      setSubmissions(subs);
      setXpEvents(xp);
      setPortfolioEntries(port);
    });
    return () => {
      active = false;
    };
  }, [authUser?.id, completedMilestoneIds.length]);

  const analytics = useMemo(
    () =>
      computeLearnerAnalytics({
        completedMilestoneIds,
        submissions,
        xpEvents,
        portfolioEntries,
        nowIso: nowIso || undefined,
      }),
    [completedMilestoneIds, submissions, xpEvents, portfolioEntries, nowIso],
  );

  const levelPct = Math.round(
    (analytics.xpIntoLevel / analytics.xpForNextLevel) * 100,
  );
  const unlockedBadges = analytics.badges.filter((b) => b.unlocked).length;

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-display text-lg font-bold text-[#F4F5F8]">
            Learning Analytics
          </h2>
          <p className="text-xs text-[#8E96B2]">
            Calculated strictly from your completed milestones, evaluated tasks, and portfolio entries.
          </p>
        </div>
        <Badge tone="violet">Level {analytics.level}</Badge>
      </div>

      {/* Real KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="glass-card rounded-2xl p-5 space-y-2">
          <div className="flex items-center justify-between text-xs text-[#8E96B2]">
            <span className="font-mono uppercase tracking-wider text-[10px]">Total XP</span>
            <Zap className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
          </div>
          <p className="font-display text-2xl font-bold text-[#F4F5F8]">
            {analytics.totalXp} XP
          </p>
          <div className="space-y-1">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] transition-all"
                style={{ width: `${levelPct}%` }}
              />
            </div>
            <p className="text-[11px] text-[#7D85A1]">
              {analytics.xpIntoLevel}/{analytics.xpForNextLevel} XP to Level {analytics.level + 1}
            </p>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-[#8E96B2]">
            <span className="font-mono uppercase tracking-wider text-[10px]">Streak</span>
            <Flame className="h-4 w-4 text-pink-300" aria-hidden="true" />
          </div>
          <p className="font-display text-2xl font-bold text-[#F4F5F8]">
            {analytics.currentStreak}d
          </p>
          <p className="text-xs text-[#8E96B2]">
            Longest: {analytics.longestStreak} day{analytics.longestStreak === 1 ? "" : "s"}
          </p>
        </div>

        <div className="glass-card rounded-2xl p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-[#8E96B2]">
            <span className="font-mono uppercase tracking-wider text-[10px]">Tasks Passed</span>
            <Trophy className="h-4 w-4 text-violet-300" aria-hidden="true" />
          </div>
          <p className="font-display text-2xl font-bold text-[#F4F5F8]">
            {analytics.passedTasksCount}
          </p>
          <p className="text-xs text-[#8E96B2]">
            {analytics.averageScore !== null
              ? `Avg score: ${analytics.averageScore}/100`
              : `${analytics.submissionsCount} submissions yet`}
          </p>
        </div>

        <div className="glass-card rounded-2xl p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-[#8E96B2]">
            <span className="font-mono uppercase tracking-wider text-[10px]">Badges</span>
            <Award className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
          </div>
          <p className="font-display text-2xl font-bold text-[#F4F5F8]">
            {unlockedBadges}/{analytics.badges.length}
          </p>
          <p className="text-xs text-[#8E96B2]">
            {analytics.publicPortfolioCount} public portfolio item{analytics.publicPortfolioCount === 1 ? "" : "s"}
          </p>
        </div>
      </div>

      {/* Badges & Activity History */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="glass-panel rounded-3xl p-6 lg:col-span-6 space-y-4">
          <h3 className="font-display text-base font-bold text-[#F4F5F8]">
            Achievements &amp; Badges
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {analytics.badges.map((badge) => {
              const tone = getAccentClasses(badge.accent);
              return (
                <div
                  key={badge.id}
                  className={cn(
                    "rounded-2xl border p-3.5 transition-colors",
                    badge.unlocked
                      ? `${tone.border} ${tone.bgSoft}`
                      : "border-white/[0.06] bg-white/[0.015] opacity-60",
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-display text-sm font-semibold text-[#F4F5F8]">
                      {badge.name}
                    </p>
                    <Award
                      className={cn(
                        "h-4 w-4 shrink-0",
                        badge.unlocked ? tone.text : "text-[#7D85A1]",
                      )}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#A3AAC2]">
                    {badge.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="glass-panel rounded-3xl p-6 lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 font-display text-base font-bold text-[#F4F5F8]">
              <History className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
              Activity History
            </h3>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#7D85A1]">
              Deduplicated XP
            </span>
          </div>

          {analytics.recentActivity.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/[0.12] bg-white/[0.02] p-8 text-center text-xs text-[#8E96B2]">
              No XP activity yet. Complete a roadmap milestone, pass a Gemini-evaluated task, or publish a portfolio entry to start earning XP.
            </div>
          ) : (
            <ul className="space-y-2 max-h-64 overflow-y-auto pr-1">
              {analytics.recentActivity.map((event) => (
                <li
                  key={event.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-white/[0.025] px-3.5 py-2.5 text-xs"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-[#F4F5F8]">
                      {event.title}
                    </p>
                    <p className="font-mono text-[10px] text-[#7D85A1]">
                      {event.createdAt.slice(0, 10)} · {event.eventType}
                    </p>
                  </div>
                  <Badge tone="cyan">+{event.xpAmount} XP</Badge>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
