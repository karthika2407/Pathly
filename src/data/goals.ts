import type { CareerGoalId, CareerGoalOption } from "@/types/pathly";

export const CAREER_GOALS: CareerGoalOption[] = [
  {
    id: "software-development",
    label: "Software Development",
    shortLabel: "Software Dev",
    description:
      "Build full-stack web apps, debug codebases faster, automate workflows, and document projects like a working engineer.",
    accent: "cyan",
    primaryCategories: ["coding", "automation", "research"],
  },
  {
    id: "data-analysis",
    label: "Data Analysis",
    shortLabel: "Data",
    description:
      "Clean raw datasets, run reproducible exploratory analysis, visualize insights honestly, and brief stakeholders clearly.",
    accent: "cyan",
    primaryCategories: ["data-analysis", "coding", "presentations"],
  },
  {
    id: "design",
    label: "Design",
    shortLabel: "Design",
    description:
      "Explore UI systems, wireframe interactive prototypes, craft cohesive visuals, and narrate portfolio case studies.",
    accent: "pink",
    primaryCategories: ["design", "presentations", "media"],
  },
  {
    id: "research",
    label: "Research",
    shortLabel: "Research",
    description:
      "Synthesize academic literature with verified citations, spot methodological gaps, and write sharper briefs.",
    accent: "violet",
    primaryCategories: ["research", "writing", "data-analysis"],
  },
  {
    id: "marketing",
    label: "Marketing",
    shortLabel: "Marketing",
    description:
      "Structure campaign narratives, repurpose multimedia demos, automate outreach ops, and analyze performance data.",
    accent: "pink",
    primaryCategories: ["writing", "media", "design"],
  },
  {
    id: "business",
    label: "Business",
    shortLabel: "Business",
    description:
      "Prepare crisp executive decks, streamline recurring operations, research markets, and communicate recommendations.",
    accent: "violet",
    primaryCategories: ["presentations", "automation", "data-analysis"],
  },
  {
    id: "general-productivity",
    label: "General Productivity",
    shortLabel: "Productivity",
    description:
      "Organize coursework, synthesize readings, tighten everyday writing, and automate repetitive student admin.",
    accent: "violet",
    primaryCategories: ["writing", "research", "automation"],
  },
];

export const DAILY_TIME_OPTIONS = [
  { minutes: 15, label: "15 min / day", hint: "Light daily habit" },
  { minutes: 30, label: "30 min / day", hint: "Balanced student pace" },
  { minutes: 45, label: "45 min / day", hint: "Steady project momentum" },
  { minutes: 60, label: "60 min / day", hint: "Focused skill sprint" },
  { minutes: 90, label: "90 min / day", hint: "Intensive capstone mode" },
] as const;

export function getCareerGoalById(id: CareerGoalId): CareerGoalOption | undefined {
  return CAREER_GOALS.find((goal) => goal.id === id);
}
