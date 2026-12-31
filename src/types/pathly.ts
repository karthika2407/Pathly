export type AccentTone = "violet" | "cyan" | "pink";

export type CategorySlug =
  | "coding"
  | "presentations"
  | "design"
  | "research"
  | "automation"
  | "writing"
  | "data-analysis"
  | "media";

export interface ToolCategory {
  slug: CategorySlug;
  name: string;
  shortLabel: string;
  description: string;
  accent: AccentTone;
  iconName:
    | "Code2"
    | "Presentation"
    | "Palette"
    | "Microscope"
    | "Workflow"
    | "PenTool"
    | "BarChart3"
    | "Clapperboard";
  studentTasks: string[];
}

export type SkillLevel = "Beginner" | "Intermediate" | "Advanced";

export type PricingModel = "Free" | "Freemium" | "Paid";

export type CareerGoalId =
  | "software-development"
  | "data-analysis"
  | "design"
  | "research"
  | "marketing"
  | "business"
  | "general-productivity";

export interface CareerGoalOption {
  id: CareerGoalId;
  label: string;
  shortLabel: string;
  description: string;
  accent: AccentTone;
  primaryCategories: CategorySlug[];
}

export interface AITool {
  id: string;
  slug: string;
  name: string;
  provider: string;
  tagline: string;
  description: string;
  category: CategorySlug;
  secondaryCategories: CategorySlug[];
  pricingModel: PricingModel;
  pricingNote: string;
  level: SkillLevel;
  accent: AccentTone;
  featured: boolean;
  officialUrl: string;
  verificationNote: string;
  studentUseCases: string[];
  learningObjectives: string[];
  practicalTasks: string[];
  recommendedWorkflow: string[];
  starterPrompt: string;
  learningTip: string;
  tags: string[];
}

export interface StudentProfile {
  name?: string;
  careerGoal: CareerGoalId;
  skillLevel: SkillLevel;
  interests: CategorySlug[];
  dailyMinutes: number;
  updatedAt: string;
}

export interface GeneratedMilestone {
  id: string;
  order: number;
  stageLabel: string;
  title: string;
  focusCategory: CategorySlug;
  summary: string;
  estimatedHours: number;
  estimatedDays: number;
  prerequisites: string[];
  learningObjectives: string[];
  recommendedToolSlugs: string[];
  practicalExercise: {
    title: string;
    instructions: string;
    deliverable: string;
  };
  accent: AccentTone;
}

export interface GeneratedRoadmap {
  id: string;
  title: string;
  careerGoal: CareerGoalId;
  skillLevel: SkillLevel;
  dailyMinutes: number;
  interests: CategorySlug[];
  totalHours: number;
  estimatedWeeks: number;
  variant: number;
  generatedAt: string;
  summary: string;
  milestones: GeneratedMilestone[];
}

export interface PathlyState {
  profile: StudentProfile | null;
  bookmarkedToolSlugs: string[];
  compareToolSlugs: string[];
  roadmap: GeneratedRoadmap | null;
  completedMilestoneIds: string[];
}

export interface RoadmapStep {
  id: string;
  phase: string;
  title: string;
  durationLabel: string;
  focus: string;
  recommendedToolSlugs: string[];
  deliverable: string;
  status: "preview" | "upcoming";
}

export interface CareerRoadmap {
  id: string;
  slug: string;
  title: string;
  audience: string;
  accent: AccentTone;
  summary: string;
  outcomes: string[];
  steps: RoadmapStep[];
}

export interface PracticalTaskPreview {
  id: string;
  title: string;
  category: CategorySlug;
  level: SkillLevel;
  estimatedTime: string;
  summary: string;
  artifactProduced: string;
  toolSlugs: string[];
  phaseNote: string;
  steps: string[];
}

export interface PhaseMilestone {
  phase: "Phase 1" | "Phase 2" | "Phase 3" | "Phase 4";
  title: string;
  status: "Active" | "Planned";
  summary: string;
}

export interface NavItem {
  label: string;
  href: string;
  badge?: string;
}
