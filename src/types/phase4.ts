import type { CategorySlug, PricingModel, SkillLevel } from "@/types/pathly";

export interface TaskEvaluationResult {
  score: number;
  passed: boolean;
  feedback: string;
  strengths: string[];
  improvements: string[];
  model: string;
}

export interface TaskSubmissionRecord {
  id: string;
  taskId: string;
  taskTitle: string;
  category: CategorySlug | string;
  submissionText: string;
  artifactUrl: string | null;
  score: number;
  feedback: string;
  strengths: string[];
  improvements: string[];
  passed: boolean;
  awardedXp: number;
  createdAt: string;
}

export interface XpEventRecord {
  id: string;
  eventKey: string;
  eventType: "milestone" | "task" | "portfolio";
  title: string;
  xpAmount: number;
  createdAt: string;
}

export interface PortfolioEntryRecord {
  id: string;
  taskId: string | null;
  submissionId: string | null;
  title: string;
  summary: string;
  category: CategorySlug | string;
  artifactUrl: string | null;
  toolsUsed: string[];
  score: number | null;
  isPublic: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ManagedToolRecord {
  id: string;
  slug: string;
  name: string;
  provider: string;
  tagline: string;
  category: CategorySlug | string;
  pricingModel: PricingModel;
  level: SkillLevel;
  officialUrl: string;
  isPublished: boolean;
  updatedAt: string;
}

export interface ManagedTaskRecord {
  id: string;
  slug: string;
  title: string;
  category: CategorySlug | string;
  level: SkillLevel;
  estimatedTime: string;
  summary: string;
  artifactProduced: string;
  steps: string[];
  isPublished: boolean;
  updatedAt: string;
}

export interface BadgeStatus {
  id: string;
  name: string;
  description: string;
  unlocked: boolean;
  accent: "violet" | "cyan" | "pink";
}

export interface LearnerAnalytics {
  totalXp: number;
  level: number;
  xpIntoLevel: number;
  xpForNextLevel: number;
  currentStreak: number;
  longestStreak: number;
  completedMilestonesCount: number;
  submissionsCount: number;
  passedTasksCount: number;
  averageScore: number | null;
  portfolioCount: number;
  publicPortfolioCount: number;
  badges: BadgeStatus[];
  recentActivity: XpEventRecord[];
}
