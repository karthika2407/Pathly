import type { CategorySlug, ToolCategory } from "@/types/pathly";

export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    slug: "coding",
    name: "Coding",
    shortLabel: "Build",
    description:
      "Generate, refactor, debug, and understand codebases faster across coursework and side projects.",
    accent: "cyan",
    iconName: "Code2",
    studentTasks: ["Debug assignments", "Scaffold web apps", "Explain algorithms"],
  },
  {
    slug: "presentations",
    name: "Presentations",
    shortLabel: "Pitch",
    description:
      "Turn outlines, lecture notes, and research papers into clear, visually structured slide decks.",
    accent: "violet",
    iconName: "Presentation",
    studentTasks: ["Capstone decks", "Seminar summaries", "Visual storytelling"],
  },
  {
    slug: "design",
    name: "Design",
    shortLabel: "Craft",
    description:
      "Explore interface concepts, generate visual assets, and iterate on layouts without starting from blank.",
    accent: "pink",
    iconName: "Palette",
    studentTasks: ["UI wireframes", "Brand directions", "Poster & graphic kits"],
  },
  {
    slug: "research",
    name: "Research",
    shortLabel: "Investigate",
    description:
      "Synthesize academic literature, cross-check citations, and map complex topics with grounded sources.",
    accent: "cyan",
    iconName: "Microscope",
    studentTasks: ["Literature reviews", "Source verification", "Topic briefs"],
  },
  {
    slug: "automation",
    name: "Automation",
    shortLabel: "Orchestrate",
    description:
      "Connect everyday apps, eliminate repetitive study admin, and build repeatable AI-assisted workflows.",
    accent: "violet",
    iconName: "Workflow",
    studentTasks: ["Note pipelines", "Deadline trackers", "Study digests"],
  },
  {
    slug: "writing",
    name: "Writing",
    shortLabel: "Compose",
    description:
      "Clarify arguments, tighten drafts, structure lab reports, and polish professional outreach.",
    accent: "pink",
    iconName: "PenTool",
    studentTasks: ["Essay outlining", "Clarity editing", "Cover letters"],
  },
  {
    slug: "data-analysis",
    name: "Data Analysis",
    shortLabel: "Analyze",
    description:
      "Clean datasets, spot patterns, build exploratory charts, and explain statistical findings clearly.",
    accent: "cyan",
    iconName: "BarChart3",
    studentTasks: ["CSV exploration", "Chart generation", "Insight memos"],
  },
  {
    slug: "media",
    name: "Media",
    shortLabel: "Produce",
    description:
      "Create storyboards, audio explainers, captions, and demo videos to bring student projects to life.",
    accent: "pink",
    iconName: "Clapperboard",
    studentTasks: ["Project demos", "Voiceovers", "Study podcasts"],
  },
];

export function getCategoryBySlug(slug: string): ToolCategory | undefined {
  return TOOL_CATEGORIES.find((cat) => cat.slug === (slug as CategorySlug));
}
