import type {
  BadgeStatus,
  LearnerAnalytics,
  PortfolioEntryRecord,
  TaskSubmissionRecord,
  XpEventRecord,
} from "@/types/phase4";

export const XP_REWARDS = {
  milestone: 50,
  taskPass: 100,
  portfolioPublish: 40,
} as const;

const XP_PER_LEVEL = 200;

function toUtcDayKey(isoDate: string): string | null {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString().slice(0, 10);
}

function computeStreaks(dayKeys: Set<string>, nowIso?: string): {
  currentStreak: number;
  longestStreak: number;
} {
  if (dayKeys.size === 0) return { currentStreak: 0, longestStreak: 0 };

  const sorted = [...dayKeys].sort(); // ascending YYYY-MM-DD
  let longest = 1;
  let run = 1;

  for (let i = 1; i < sorted.length; i += 1) {
    const prev = Date.parse(`${sorted[i - 1]}T00:00:00Z`);
    const curr = Date.parse(`${sorted[i]}T00:00:00Z`);
    const diffDays = Math.round((curr - prev) / 86400000);
    if (diffDays === 1) {
      run += 1;
      if (run > longest) longest = run;
    } else if (diffDays > 1) {
      run = 1;
    }
  }

  // Current streak counts backward from today (or yesterday if not active today yet)
  let current = 0;
  if (nowIso) {
    const todayMs = Date.parse(`${nowIso.slice(0, 10)}T00:00:00Z`);
    const todayKey = new Date(todayMs).toISOString().slice(0, 10);
    const yesterdayKey = new Date(todayMs - 86400000).toISOString().slice(0, 10);
    const startMs = dayKeys.has(todayKey)
      ? todayMs
      : dayKeys.has(yesterdayKey)
        ? todayMs - 86400000
        : null;

    if (startMs !== null) {
      let cursor = startMs;
      while (dayKeys.has(new Date(cursor).toISOString().slice(0, 10))) {
        current += 1;
        cursor -= 86400000;
      }
    }
  }

  return { currentStreak: current, longestStreak: longest };
}

export function computeLearnerAnalytics(input: {
  completedMilestoneIds: string[];
  submissions: TaskSubmissionRecord[];
  xpEvents: XpEventRecord[];
  portfolioEntries: PortfolioEntryRecord[];
  nowIso?: string;
}): LearnerAnalytics {
  // Deduplicate defensively on eventKey in case local/cache ever merges duplicates
  const seenKeys = new Set<string>();
  const dedupedEvents = input.xpEvents.filter((event) => {
    if (seenKeys.has(event.eventKey)) return false;
    seenKeys.add(event.eventKey);
    return true;
  });

  const totalXp = dedupedEvents.reduce((sum, event) => sum + event.xpAmount, 0);
  const level = Math.floor(totalXp / XP_PER_LEVEL) + 1;
  const xpIntoLevel = totalXp % XP_PER_LEVEL;

  const activityDays = new Set<string>();
  for (const event of dedupedEvents) {
    const key = toUtcDayKey(event.createdAt);
    if (key) activityDays.add(key);
  }
  for (const sub of input.submissions) {
    const key = toUtcDayKey(sub.createdAt);
    if (key) activityDays.add(key);
  }

  const { currentStreak, longestStreak } = computeStreaks(activityDays, input.nowIso);

  const passedTaskIds = new Set(
    input.submissions.filter((sub) => sub.passed).map((sub) => sub.taskId),
  );
  const scored = input.submissions.filter((sub) => Number.isFinite(sub.score));
  const averageScore =
    scored.length > 0
      ? Math.round(scored.reduce((sum, sub) => sum + sub.score, 0) / scored.length)
      : null;
  const maxScore = scored.reduce((max, sub) => Math.max(max, sub.score), 0);

  const publicPortfolioCount = input.portfolioEntries.filter((e) => e.isPublic).length;

  const badges: BadgeStatus[] = [
    {
      id: "first-step",
      name: "First Step",
      description: "Complete your first roadmap milestone",
      unlocked: input.completedMilestoneIds.length >= 1,
      accent: "cyan",
    },
    {
      id: "path-builder",
      name: "Path Builder",
      description: "Complete 3 or more roadmap milestones",
      unlocked: input.completedMilestoneIds.length >= 3,
      accent: "violet",
    },
    {
      id: "task-finisher",
      name: "Task Finisher",
      description: "Pass a practical task evaluated by Gemini",
      unlocked: passedTaskIds.size >= 1,
      accent: "pink",
    },
    {
      id: "high-scorer",
      name: "Sharp Work (80+)",
      description: "Score 80 or higher on a practical task",
      unlocked: maxScore >= 80,
      accent: "cyan",
    },
    {
      id: "streak-starter",
      name: "Momentum (3d)",
      description: "Reach a 3-day learning streak",
      unlocked: longestStreak >= 3,
      accent: "violet",
    },
    {
      id: "portfolio-publisher",
      name: "Shipped Public",
      description: "Publish a public portfolio entry",
      unlocked: publicPortfolioCount >= 1,
      accent: "pink",
    },
  ];

  const recentActivity = [...dedupedEvents]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 12);

  return {
    totalXp,
    level,
    xpIntoLevel,
    xpForNextLevel: XP_PER_LEVEL,
    currentStreak,
    longestStreak,
    completedMilestonesCount: input.completedMilestoneIds.length,
    submissionsCount: input.submissions.length,
    passedTasksCount: passedTaskIds.size,
    averageScore,
    portfolioCount: input.portfolioEntries.length,
    publicPortfolioCount,
    badges,
    recentActivity,
  };
}
