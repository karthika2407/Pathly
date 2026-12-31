import type {
  NavItem,
  PhaseMilestone,
  PracticalTaskPreview,
} from "@/types/pathly";

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "Explore", href: "/explore" },
  { label: "Roadmap", href: "/roadmap" },
  { label: "Tutor", href: "/tutor" },
  { label: "Tasks", href: "/tasks" },
  { label: "Portfolio", href: "/portfolio" },
];

export const WORKSPACE_NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Explore Tools", href: "/explore" },
  { label: "Roadmap", href: "/roadmap" },
  { label: "AI Tutor", href: "/tutor", badge: "Preview" },
  { label: "Tasks", href: "/tasks", badge: "Preview" },
  { label: "Portfolio", href: "/portfolio", badge: "Preview" },
  { label: "Onboarding", href: "/onboarding" },
  { label: "Admin", href: "/admin", badge: "Phase 4" },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Discover the right AI tool",
    description:
      "Search by the task in front of you—debugging, citing sources, structuring slides, or analyzing data—instead of scrolling through bloated directories.",
    accent: "violet" as const,
  },
  {
    step: "02",
    title: "Follow your career roadmap",
    description:
      "Sequence tools into a realistic weekly progression aligned to software engineering, design, or research and data goals.",
    accent: "cyan" as const,
  },
  {
    step: "03",
    title: "Practice with guided feedback",
    description:
      "Work alongside an AI tutor designed to ask probing questions, review your reasoning, and turn tutorials into practical assignments.",
    accent: "pink" as const,
  },
  {
    step: "04",
    title: "Publish a credible portfolio",
    description:
      "Package each completed artifact—briefs, notebooks, prototypes, and demo videos—into a structured showcase ready for internships and mentors.",
    accent: "violet" as const,
  },
];

export const TUTOR_PREVIEW_EXCHANGE = [
  {
    role: "student" as const,
    label: "You",
    message:
      "I have a 12-page climate policy PDF and need to prepare a 5-minute seminar summary without losing accuracy.",
  },
  {
    role: "tutor" as const,
    label: "Pathly Tutor (UI Preview)",
    message:
      "Start with source grounding before slide polish. Upload the PDF to NotebookLM, ask for a 3-point claim-and-evidence table with page citations, and flag any assumption the paper leaves untested. Once you verify those citations, I can help you stress-test your slide outline.",
    chips: ["Source Grounding", "Verify Citations", "3-Slide Structure"],
  },
];

export const PRACTICAL_TASKS: PracticalTaskPreview[] = [
  {
    id: "task-lit-matrix",
    title: "Build a Cited Literature Matrix",
    category: "research",
    level: "Beginner",
    estimatedTime: "45 min",
    summary:
      "Synthesize three primary sources into a structured comparison table where every claim links directly to its origin.",
    artifactProduced: "Verified 3-source research brief (Markdown/PDF)",
    toolSlugs: ["notebooklm", "perplexity"],
    phaseNote: "Submission & rubric grading launch in Phase 3",
    steps: [
      "Collect three credible papers or official technical docs on one question.",
      "Extract method, primary finding, limitation, and exact citation.",
      "Highlight one open gap your capstone or essay could explore.",
    ],
  },
  {
    id: "task-pr-audit",
    title: "Refactor & Document a Starter Component",
    category: "coding",
    level: "Intermediate",
    estimatedTime: "60 min",
    summary:
      "Use an AI coding editor to diagnose accessibility and state issues in a sample component, keeping every change small and explained.",
    artifactProduced: "Clean PR diff with README rationale",
    toolSlugs: ["cursor", "github-copilot"],
    phaseNote: "GitHub repo verification arrives in Phase 3",
    steps: [
      "Ask for an architectural explanation before editing any line.",
      "Improve keyboard focus, semantic landmarks, and error states.",
      "Write a concise summary explaining why you accepted or rejected AI suggestions.",
    ],
  },
  {
    id: "task-pitch-deck",
    title: "Distill a Brief Into a 6-Slide Narrative",
    category: "presentations",
    level: "Beginner",
    estimatedTime: "40 min",
    summary:
      "Transform a dense project proposal into an uncluttered visual story designed to be spoken aloud in under three minutes.",
    artifactProduced: "6-slide editable deck + speaker notes",
    toolSlugs: ["gamma", "claude"],
    phaseNote: "Peer & tutor review rubrics arrive in Phase 3",
    steps: [
      "Write one-sentence takeaways for each slide before generating layouts.",
      "Trim generated slide copy until only key evidence and labels remain.",
      "Add clear source attributions and one concrete demo visual.",
    ],
  },
  {
    id: "task-csv-audit",
    title: "Audit a Raw Dataset & Tell the Story",
    category: "data-analysis",
    level: "Intermediate",
    estimatedTime: "75 min",
    summary:
      "Inspect a real CSV for missing values and bias, produce two honest visualizations, and draft a concise takeaway memo.",
    artifactProduced: "Annotated notebook + 2 charts",
    toolSlugs: ["julius-ai", "colab"],
    phaseNote: "Automated notebook checks arrive in Phase 3",
    steps: [
      "Document row count, missing fields, and outlier definitions.",
      "Generate two clear charts with labeled units and baseline comparisons.",
      "Summarize one conclusion and one caveat stakeholders should not overlook.",
    ],
  },
  {
    id: "task-rss-workflow",
    title: "Automate a Weekly Learning Digest",
    category: "automation",
    level: "Intermediate",
    estimatedTime: "60 min",
    summary:
      "Design a repeatable visual workflow that fetches primary articles in your field, filters by topic, and outputs a clean reading list.",
    artifactProduced: "Exportable workflow blueprint + sample output",
    toolSlugs: ["n8n", "perplexity"],
    phaseNote: "Interactive workflow gallery launches in Phase 3",
    steps: [
      "Define the trigger schedule and two reliable RSS/API sources.",
      "Add a filtering and summarization step with clear error handling.",
      "Document how you avoid duplicate or low-quality entries.",
    ],
  },
  {
    id: "task-demo-walkthrough",
    title: "Record a 90-Second Captioned Demo",
    category: "media",
    level: "Beginner",
    estimatedTime: "50 min",
    summary:
      "Produce a focused, accessible product walkthrough that lets mentors and hiring teams evaluate your project immediately.",
    artifactProduced: "1080p captioned walkthrough video",
    toolSlugs: ["descript", "canva"],
    phaseNote: "Portfolio video embedding launches in Phase 4",
    steps: [
      "Outline problem (10s), core interaction (60s), and outcome (20s).",
      "Trim pauses via transcript editing and verify technical captions.",
      "Design a clean minimal thumbnail aligned with your project palette.",
    ],
  },
];

export const PHASE_MILESTONES: PhaseMilestone[] = [
  {
    phase: "Phase 1",
    title: "Landing Experience & App Foundation",
    status: "Active",
    summary:
      "Design system, orbital hero visual, starter AI tool catalogue, navigation architecture, and route shells.",
  },
  {
    phase: "Phase 2",
    title: "Auth, Onboarding & Persistence",
    status: "Planned",
    summary:
      "Real accounts, saved onboarding preferences, tool bookmarks, and persistent student dashboard state.",
  },
  {
    phase: "Phase 3",
    title: "Live AI Tutor & Practical Tasks",
    status: "Planned",
    summary:
      "Context-aware AI tutor sessions, dynamic career roadmaps, task submissions, and guided feedback rubrics.",
  },
  {
    phase: "Phase 4",
    title: "Public Portfolios & Admin Studio",
    status: "Planned",
    summary:
      "Shareable student portfolio URLs, verified catalogue curation, role-based admin controls, and analytics.",
  },
];

export const PORTFOLIO_BLUEPRINT_ITEMS = [
  {
    slot: "Artifact 01",
    title: "Technical Design Memo",
    category: "Research & Writing",
    format: "Markdown · Cited",
    accent: "cyan" as const,
  },
  {
    slot: "Artifact 02",
    title: "Automated Digest Workflow",
    category: "Automation",
    format: "JSON Blueprint · Tested",
    accent: "violet" as const,
  },
  {
    slot: "Artifact 03",
    title: "Interactive Product Demo",
    category: "Design & Media",
    format: "90s Video · Captioned",
    accent: "pink" as const,
  },
];
