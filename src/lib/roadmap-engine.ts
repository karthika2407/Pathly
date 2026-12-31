import { getCategoryBySlug } from "@/data/categories";
import { getCareerGoalById } from "@/data/goals";
import { AI_TOOLS } from "@/data/tools";
import type {
  AccentTone,
  CareerGoalId,
  CategorySlug,
  GeneratedMilestone,
  GeneratedRoadmap,
  SkillLevel,
  StudentProfile,
} from "@/types/pathly";

interface MilestoneBlueprint {
  key: string;
  title: string;
  focusCategory: CategorySlug;
  baseHours: Record<SkillLevel, number>;
  summaryByLevel: Record<SkillLevel, string>;
  prerequisites: Record<SkillLevel, string[]>;
  objectives: string[];
  exerciseTitle: string;
  exerciseInstructions: string;
  deliverable: string;
  accent: AccentTone;
}

const GOAL_BLUEPRINTS: Record<CareerGoalId, MilestoneBlueprint[]> = {
  "software-development": [
    {
      key: "ctx-coding",
      title: "Context-Driven AI Coding",
      focusCategory: "coding",
      baseHours: { Beginner: 4, Intermediate: 3, Advanced: 2.5 },
      summaryByLevel: {
        Beginner: "Learn to explain codebases, read diffs safely, and debug coursework faster.",
        Intermediate: "Structure repository prompts and refactor multi-file TypeScript/Python modules cleanly.",
        Advanced: "Establish AI code-review checklists, architectural boundaries, and regression test loops.",
      },
      prerequisites: {
        Beginner: ["Basic HTML/CSS or introductory programming"],
        Intermediate: ["Comfortable with Git branches and React or Python"],
        Advanced: ["Production project structure and automated test tooling"],
      },
      objectives: [
        "Scope prompts to relevant files and constraints",
        "Inspect every generated diff before committing",
        "Verify changes with type checks, lint, and tests",
      ],
      exerciseTitle: "Refactor a Starter Module",
      exerciseInstructions:
        "Pick one messy function or UI component, request a data-flow walkthrough first, then refactor with strict typing and two edge-case checks.",
      deliverable: "Clean Git diff + concise PR rationale",
      accent: "cyan",
    },
    {
      key: "tech-research",
      title: "Grounded Technical Research & Specs",
      focusCategory: "research",
      baseHours: { Beginner: 3, Intermediate: 2.5, Advanced: 2.5 },
      summaryByLevel: {
        Beginner: "Turn unfamiliar official documentation into plain-English implementation checklists.",
        Intermediate: "Compare libraries and APIs using cited primary documentation.",
        Advanced: "Draft crisp engineering RFCs and tradeoff evaluations backed by sources.",
      },
      prerequisites: {
        Beginner: ["Completed Milestone 1 or basic coding familiarity"],
        Intermediate: ["Basic REST/API familiarity"],
        Advanced: ["Experience reading system docs and architecture diagrams"],
      },
      objectives: [
        "Verify technical summaries against official docs",
        "Identify framework limits and hidden tradeoffs early",
        "Document clear acceptance criteria before coding",
      ],
      exerciseTitle: "1-Page Architecture Brief",
      exerciseInstructions:
        "Upload or reference two official library docs and produce a concise comparison memo recommending one stack choice with cited tradeoffs.",
      deliverable: "Cited Markdown architecture memo",
      accent: "violet",
    },
    {
      key: "ui-proto",
      title: "Rapid Interface Prototyping",
      focusCategory: "design",
      baseHours: { Beginner: 3, Intermediate: 3, Advanced: 2.5 },
      summaryByLevel: {
        Beginner: "Generate clean responsive UI sections and inspect semantic HTML carefully.",
        Intermediate: "Translate wireframes into tokenized, accessible component systems.",
        Advanced: "Audit state matrices, responsive edge cases, and WCAG contrast programmatically.",
      },
      prerequisites: {
        Beginner: ["Basic CSS or Tailwind awareness"],
        Intermediate: ["Component-based UI framework experience"],
        Advanced: ["Design token and accessibility familiarity"],
      },
      objectives: [
        "Audit generated markup for accessibility and keyboard focus",
        "Align components with consistent spacing and contrast tokens",
        "Cover empty, loading, and error states intentionally",
      ],
      exerciseTitle: "Ship a Multi-State UI Feature",
      exerciseInstructions:
        "Build one responsive feature screen featuring clean empty, populated, and error states verified on both mobile and desktop widths.",
      deliverable: "Responsive accessible component showcase",
      accent: "pink",
    },
    {
      key: "auto-pipeline",
      title: "Workflow & API Automation",
      focusCategory: "automation",
      baseHours: { Beginner: 3.5, Intermediate: 4, Advanced: 4.5 },
      summaryByLevel: {
        Beginner: "Connect a simple trigger, transform, and output flow with sample payloads.",
        Intermediate: "Build an inspectable JSON pipeline with filters and error handling.",
        Advanced: "Design resilient webhook automations with idempotency and structured logging.",
      },
      prerequisites: {
        Beginner: ["Basic familiarity with JSON and web forms"],
        Intermediate: ["Comfortable reading HTTP responses and webhooks"],
        Advanced: ["API auth and error-handling experience"],
      },
      objectives: [
        "Map trigger → transform → validate → output clearly",
        "Handle missing fields and failed requests gracefully",
        "Document inputs and recovery steps for teammates",
      ],
      exerciseTitle: "Build a Study Digest Pipeline",
      exerciseInstructions:
        "Create a 4-node workflow that pulls new developer or research updates, filters by topic, summarizes them, and outputs a clean table.",
      deliverable: "Exported workflow blueprint + sample output",
      accent: "violet",
    },
    {
      key: "demo-ship",
      title: "Technical Demo & Portfolio Packaging",
      focusCategory: "media",
      baseHours: { Beginner: 2.5, Intermediate: 2.5, Advanced: 2.5 },
      summaryByLevel: {
        Beginner: "Record a short, clear walkthrough explaining what you built and why.",
        Intermediate: "Pair a captioned 90-second demo with an honest engineering README.",
        Advanced: "Publish a recruiter-ready case study highlighting metrics, tradeoffs, and architecture.",
      },
      prerequisites: {
        Beginner: ["Working prototype or completed project module"],
        Intermediate: ["Deployed or runnable repository"],
        Advanced: ["Documented technical architecture and outcomes"],
      },
      objectives: [
        "Explain technical decisions plainly in under 90 seconds",
        "Verify accuracy of technical terms in video captions",
        "Pair demos with clean setup instructions and screenshots",
      ],
      exerciseTitle: "Record a 90-Second Demo",
      exerciseInstructions:
        "Script problem (10s), live walkthrough (60s), and key lessons (20s), trim pauses via transcript editing, and verify captions.",
      deliverable: "Captioned 1080p walkthrough + polished README",
      accent: "cyan",
    },
  ],
  "data-analysis": [
    {
      key: "data-audit",
      title: "Dataset Auditing & Quality Checks",
      focusCategory: "data-analysis",
      baseHours: { Beginner: 3.5, Intermediate: 3, Advanced: 2.5 },
      summaryByLevel: {
        Beginner: "Inspect CSV column types, missing rows, and outliers before making charts.",
        Intermediate: "Document systematic cleaning pipelines and bias checks in notebooks.",
        Advanced: "Automate reproducible data-validation assertions prior to modeling.",
      },
      prerequisites: {
        Beginner: ["Basic spreadsheet familiarity"],
        Intermediate: ["Introductory Python or pandas knowledge"],
        Advanced: ["SQL and statistical modeling foundations"],
      },
      objectives: [
        "Detect missingness, duplicates, and inconsistent units early",
        "Inspect AI-generated formulas or Python logic line by line",
        "State sample limits and bias risks plainly",
      ],
      exerciseTitle: "Raw CSV Audit Report",
      exerciseInstructions:
        "Upload a public dataset, summarize row counts, missingness, and three caveats you must fix before interpreting trends.",
      deliverable: "Annotated data-audit summary",
      accent: "cyan",
    },
    {
      key: "repro-notebooks",
      title: "Reproducible Analysis Notebooks",
      focusCategory: "coding",
      baseHours: { Beginner: 4, Intermediate: 3.5, Advanced: 3 },
      summaryByLevel: {
        Beginner: "Structure clean step-by-step browser notebooks with readable markdown notes.",
        Intermediate: "Combine pandas transforms and statistical checks with seeded reproducibility.",
        Advanced: "Chain SQL transformations and Python visuals into maintainable stakeholder briefs.",
      },
      prerequisites: {
        Beginner: ["Completed Dataset Auditing milestone"],
        Intermediate: ["Basic Python scripting"],
        Advanced: ["Intermediate SQL joins and aggregation"],
      },
      objectives: [
        "Separate cleaning, exploration, and summary cells cleanly",
        "Run notebooks top-to-bottom cleanly before sharing",
        "Document why each transform or metric was selected",
      ],
      exerciseTitle: "6-Cell Exploratory Notebook",
      exerciseInstructions:
        "Create a reproducible notebook exploring two hypotheses on a real dataset, including short markdown takeaways between code cells.",
      deliverable: "Shareable annotated notebook link",
      accent: "violet",
    },
    {
      key: "viz-story",
      title: "Honest Visualization & Dashboards",
      focusCategory: "presentations",
      baseHours: { Beginner: 3, Intermediate: 3, Advanced: 2.5 },
      summaryByLevel: {
        Beginner: "Pick readable chart types with clear titles, units, and baselines.",
        Intermediate: "Build concise 1-page interactive KPI dashboards with clean hierarchy.",
        Advanced: "Craft executive decision decks balancing uncertainty with crisp takeaways.",
      },
      prerequisites: {
        Beginner: ["Clean dataset from previous milestone"],
        Intermediate: ["Basic charting library or BI exposure"],
        Advanced: ["Dashboard layout and stakeholder framing experience"],
      },
      objectives: [
        "Label axes, units, dates, and sample sizes clearly",
        "Write action titles summarizing each visual takeaway",
        "Remove cluttered decorative elements and 3D gimmicks",
      ],
      exerciseTitle: "Stakeholder Chart Pair",
      exerciseInstructions:
        "Produce two clear visuals answering one key question and draft a 3-slide visual summary with explicit caveats.",
      deliverable: "2 labeled charts + 3-slide briefing",
      accent: "pink",
    },
    {
      key: "source-check",
      title: "Contextual Research & Benchmarks",
      focusCategory: "research",
      baseHours: { Beginner: 2.5, Intermediate: 2.5, Advanced: 2.5 },
      summaryByLevel: {
        Beginner: "Find credible baseline reports and public benchmarks to ground findings.",
        Intermediate: "Compare methodology across published datasets and external reports.",
        Advanced: "Synthesize competing domain hypotheses with full citation trails.",
      },
      prerequisites: {
        Beginner: ["None beyond basic web literacy"],
        Intermediate: ["Completed one exploratory dataset analysis"],
        Advanced: ["Experience evaluating empirical study design"],
      },
      objectives: [
        "Separate primary institutional sources from commentary",
        "Compare your findings against credible external context",
        "Maintain verifiable citation links in final memos",
      ],
      exerciseTitle: "Context & Benchmark Brief",
      exerciseInstructions:
        "Locate three credible external references matching your dataset domain and record how your findings align or diverge.",
      deliverable: "Cited 1-page benchmark note",
      accent: "violet",
    },
    {
      key: "exec-memo",
      title: "Executive Decision Memo",
      focusCategory: "writing",
      baseHours: { Beginner: 2.5, Intermediate: 2.5, Advanced: 2 },
      summaryByLevel: {
        Beginner: "Summarize key findings and caveats in clear, jargon-free English.",
        Intermediate: "Draft structured recommendation memos tailored to busy stakeholders.",
        Advanced: "Lead with risk-adjusted decisions, sensitivity caveats, and measurable next steps.",
      },
      prerequisites: {
        Beginner: ["Completed charts and benchmark note"],
        Intermediate: ["Clear understanding of dataset limitations"],
        Advanced: ["Prior experience writing stakeholder briefs"],
      },
      objectives: [
        "Lead with the recommendation before methodology",
        "Distinguish correlation from causation explicitly",
        "Keep prose tight, specific, and scannable",
      ],
      exerciseTitle: "Write a 1-Page Insight Memo",
      exerciseInstructions:
        "Draft your core takeaway in your own words, use AI strictly for annotated clarity critique, and finalize a crisp decision brief.",
      deliverable: "Portfolio-ready analytical memo",
      accent: "cyan",
    },
  ],
  design: [
    {
      key: "ux-synth",
      title: "Discovery & Research Synthesis",
      focusCategory: "research",
      baseHours: { Beginner: 3, Intermediate: 2.5, Advanced: 2.5 },
      summaryByLevel: {
        Beginner: "Organize user notes into clear problem statements grounded in observations.",
        Intermediate: "Synthesize multi-source interviews into prioritized opportunity maps.",
        Advanced: "Challenge design assumptions with structured counter-evidence checks.",
      },
      prerequisites: {
        Beginner: ["Interest in human-centered design"],
        Intermediate: ["Basic user interview or survey familiarity"],
        Advanced: ["Experience framing product discovery projects"],
      },
      objectives: [
        "Link every insight back to direct user quotes or observations",
        "Separate real friction from speculative feature wishes",
        "Frame concise, testable problem statements",
      ],
      exerciseTitle: "Synthesized Problem Brief",
      exerciseInstructions:
        "Combine 3 reading/interview notes into a structured table listing user pain points, evidence quotes, and one sharp design opportunity.",
      deliverable: "Cited UX insight map",
      accent: "violet",
    },
    {
      key: "ui-systems",
      title: "Interface Systems & Layout Grids",
      focusCategory: "design",
      baseHours: { Beginner: 4, Intermediate: 3.5, Advanced: 3.5 },
      summaryByLevel: {
        Beginner: "Learn spacing scales, typography contrast, and clean low-fidelity wireframes.",
        Intermediate: "Build reusable component libraries with semantic variables and UI states.",
        Advanced: "Architect responsive multi-theme systems ready for seamless engineering handoff.",
      },
      prerequisites: {
        Beginner: ["No prior design software required"],
        Intermediate: ["Basic Figma framing and Auto Layout skills"],
        Advanced: ["Experience shipping tokenized UI components"],
      },
      objectives: [
        "Maintain consistent spacing and typographic hierarchy",
        "Design empty, populated, loading, and error states",
        "Validate contrast and tap targets across breakpoints",
      ],
      exerciseTitle: "Multi-State Component Kit",
      exerciseInstructions:
        "Design a reusable card or dashboard section covering empty, active, and error states across mobile and desktop widths.",
      deliverable: "Interactive wireframe & component sheet",
      accent: "pink",
    },
    {
      key: "visual-dir",
      title: "Cohesive Visual Direction & Assets",
      focusCategory: "media",
      baseHours: { Beginner: 3, Intermediate: 3, Advanced: 2.5 },
      summaryByLevel: {
        Beginner: "Create clean thumbnails, brand kits, and restrained moodboards.",
        Intermediate: "Iterate systematically on lighting, framing, and consistent visual tone.",
        Advanced: "Pair generative concept reels with deliberate editorial art direction.",
      },
      prerequisites: {
        Beginner: ["Basic color and balance intuition"],
        Intermediate: ["Completed wireframe system"],
        Advanced: ["Strong grasp of composition and art direction"],
      },
      objectives: [
        "Keep palettes disciplined (2–3 intentional accents)",
        "Use descriptive photography/lighting terms in prompts",
        "Disclose AI-assisted creative assets transparently",
      ],
      exerciseTitle: "3-Frame Case-Study Visual Kit",
      exerciseInstructions:
        "Produce a cohesive 16:9 cover image and two supporting visual frames keeping typography and margins unified.",
      deliverable: "Exported cover + visual moodboard",
      accent: "pink",
    },
    {
      key: "design-deck",
      title: "Design Rationale & Pitch Decks",
      focusCategory: "presentations",
      baseHours: { Beginner: 2.5, Intermediate: 2.5, Advanced: 2.5 },
      summaryByLevel: {
        Beginner: "Turn rough screenshots into an uncluttered 6-slide project story.",
        Intermediate: "Present tradeoffs, iterations, and usability lessons clearly.",
        Advanced: "Frame design decisions around measurable product outcomes for reviewers.",
      },
      prerequisites: {
        Beginner: ["Core screen designs ready"],
        Intermediate: ["At least one design iteration documented"],
        Advanced: ["Usability test observations available"],
      },
      objectives: [
        "Tell the story of *why* decisions changed, not just final pixels",
        "Keep slide copy concise and scannable",
        "Highlight accessibility and responsive verification",
      ],
      exerciseTitle: "6-Slide Critique Deck",
      exerciseInstructions:
        "Convert your project brief into a clean deck showing problem, early wireframe, key decision, final UI, and honest lesson learned.",
      deliverable: "Editable 6-slide UX presentation",
      accent: "violet",
    },
    {
      key: "case-walkthrough",
      title: "Portfolio Case Study & Motion Demo",
      focusCategory: "writing",
      baseHours: { Beginner: 3, Intermediate: 3, Advanced: 2.5 },
      summaryByLevel: {
        Beginner: "Write crisp case-study copy paired with a short walkthrough.",
        Intermediate: "Refine voice with structured AI critique and add accessible captions.",
        Advanced: "Publish a tightly paced portfolio narrative demonstrating craft and judgment.",
      },
      prerequisites: {
        Beginner: ["Finished project visuals and rationale deck"],
        Intermediate: ["Prototype ready for screen capture"],
        Advanced: ["Live responsive web prototype"],
      },
      objectives: [
        "State your specific role and constraints upfront",
        "Trim filler prose for effortless hiring-manager skimming",
        "Pair written rationale with a crisp captioned walkthrough",
      ],
      exerciseTitle: "Publish Your Case Study Narrative",
      exerciseInstructions:
        "Draft your case study personally, ask for structural critique (no rewriting), and record a 60–90s captioned walkthrough.",
      deliverable: "Case study draft + captioned demo",
      accent: "cyan",
    },
  ],
  research: [
    {
      key: "query-scoping",
      title: "Precision Querying & Source Scoping",
      focusCategory: "research",
      baseHours: { Beginner: 3, Intermediate: 2.5, Advanced: 2 },
      summaryByLevel: {
        Beginner: "Ask neutral, constrained questions and inspect cited primary links.",
        Intermediate: "Build structured bibliographies distinguishing empirical vs commentary sources.",
        Advanced: "Systematically screen peer-reviewed corpora with explicit inclusion rules.",
      },
      prerequisites: {
        Beginner: ["Topic or course question in mind"],
        Intermediate: ["Basic academic citation familiarity"],
        Advanced: ["Literature review methodology experience"],
      },
      objectives: [
        "Avoid leading questions that trigger confirmation bias",
        "Verify every cited link directly against the original source",
        "Document search dates and inclusion criteria",
      ],
      exerciseTitle: "5-Source Scoping Bibliography",
      exerciseInstructions:
        "Collect five reputable primary sources on one question, inspect each link manually, and record one core claim per source.",
      deliverable: "Verified scoping bibliography",
      accent: "cyan",
    },
    {
      key: "pdf-synthesis",
      title: "Grounded Literature Matrix",
      focusCategory: "research",
      baseHours: { Beginner: 3.5, Intermediate: 3, Advanced: 3 },
      summaryByLevel: {
        Beginner: "Upload course PDFs to synthesize arguments with inline page citations.",
        Intermediate: "Extract methods, sample sizes, and limitations into comparison tables.",
        Advanced: "Identify methodological contradictions and genuine open research gaps.",
      },
      prerequisites: {
        Beginner: ["At least 3 PDF readings gathered"],
        Intermediate: ["Basic familiarity with research designs"],
        Advanced: ["Experience critiquing empirical methods"],
      },
      objectives: [
        "Audit extracted table cells against source PDFs",
        "Highlight mixed or inconclusive findings honestly",
        "Separate author claims from verified evidence",
      ],
      exerciseTitle: "3-Paper Synthesis Matrix",
      exerciseInstructions:
        "Upload three primary readings and build a comparison matrix covering method, key finding, limitation, and exact citation.",
      deliverable: "Cited comparison matrix",
      accent: "violet",
    },
    {
      key: "evidence-data",
      title: "Quantitative Evidence Verification",
      focusCategory: "data-analysis",
      baseHours: { Beginner: 3, Intermediate: 3.5, Advanced: 3.5 },
      summaryByLevel: {
        Beginner: "Double-check summary tables and basic chart baselines.",
        Intermediate: "Run reproducible checks on open datasets accompanying papers.",
        Advanced: "Replicate visual claims and stress-test statistical assumptions.",
      },
      prerequisites: {
        Beginner: ["Basic comfort reading tables and graphs"],
        Intermediate: ["Introductory spreadsheet or Python skills"],
        Advanced: ["Statistical inference coursework"],
      },
      objectives: [
        "Inspect units, denominators, and sample sizes carefully",
        "Recognize misleading axis scaling immediately",
        "Summarize caveats clearly in plain prose",
      ],
      exerciseTitle: "Verify One Quantitative Claim",
      exerciseInstructions:
        "Pick one tabular dataset or appendix table, inspect anomalies, and generate one clearly labeled verification chart.",
      deliverable: "Annotated chart + verification note",
      accent: "cyan",
    },
    {
      key: "draft-critique",
      title: "Argument Stress-Testing & Editing",
      focusCategory: "writing",
      baseHours: { Beginner: 3, Intermediate: 2.5, Advanced: 2.5 },
      summaryByLevel: {
        Beginner: "Use AI to outline logical flow and tighten overly dense paragraphs.",
        Intermediate: "Request steel-manned counterarguments to strengthen your thesis.",
        Advanced: "Polish publication-grade precision while retaining original academic voice.",
      },
      prerequisites: {
        Beginner: ["Draft outline from your synthesis matrix"],
        Intermediate: ["Rough section draft written in your voice"],
        Advanced: ["Full research manuscript or capstone draft"],
      },
      objectives: [
        "Use critique prompts rather than blind copy-paste generation",
        "Address strong counterarguments transparently",
        "Verify citation accuracy manually before submission",
      ],
      exerciseTitle: "Counterargument Review Pass",
      exerciseInstructions:
        "Submit your draft thesis and request three concrete counterarguments plus two clarity edits—then revise in your own words.",
      deliverable: "Tightened research draft + edit log",
      accent: "pink",
    },
    {
      key: "seminar-brief",
      title: "Visual Seminar Summary & Diagrams",
      focusCategory: "presentations",
      baseHours: { Beginner: 2.5, Intermediate: 2.5, Advanced: 2 },
      summaryByLevel: {
        Beginner: "Convert dense readings into crisp visual diagrams and 5-minute slides.",
        Intermediate: "Design uncluttered seminar decks anchored on verifiable evidence.",
        Advanced: "Present complex syntheses cleanly to interdisciplinary audiences.",
      },
      prerequisites: {
        Beginner: ["Completed literature brief"],
        Intermediate: ["Verified charts and citations"],
        Advanced: ["Full capstone synthesis"],
      },
      objectives: [
        "Visualize frameworks clearly instead of pasting paragraphs",
        "Cite original authors accurately on relevant slides",
        "Keep spoken notes conversational and paced",
      ],
      exerciseTitle: "5-Minute Seminar Briefing",
      exerciseInstructions:
        "Turn your research brief into one clean conceptual diagram and a 6-slide briefing deck with source footnotes.",
      deliverable: "Diagram + 6-slide seminar deck",
      accent: "violet",
    },
  ],
  marketing: [
    {
      key: "mkt-research",
      title: "Audience & Market Discovery",
      focusCategory: "research",
      baseHours: { Beginner: 3, Intermediate: 2.5, Advanced: 2 },
      summaryByLevel: {
        Beginner: "Map real customer questions and competitor positioning using cited web research.",
        Intermediate: "Synthesize positioning gaps and messaging patterns across 5 real competitors.",
        Advanced: "Build evidence-backed ICP hypotheses separating facts from assumptions.",
      },
      prerequisites: {
        Beginner: ["Product or campaign concept chosen"],
        Intermediate: ["Basic marketing funnel familiarity"],
        Advanced: ["Prior campaign or audience research experience"],
      },
      objectives: [
        "Ground personas in observable evidence, not clichés",
        "Cite external market or trend claims accurately",
        "Summarize clear differentiation angles",
      ],
      exerciseTitle: "Positioning Comparison Sheet",
      exerciseInstructions:
        "Research three real products in your chosen space and compare headline promise, target audience, and proof style.",
      deliverable: "Cited competitor & audience matrix",
      accent: "cyan",
    },
    {
      key: "mkt-copy",
      title: "Voice Guidelines & Campaign Copy",
      focusCategory: "writing",
      baseHours: { Beginner: 3, Intermediate: 3, Advanced: 2.5 },
      summaryByLevel: {
        Beginner: "Draft clear value propositions free from hype and filler adjectives.",
        Intermediate: "Build reusable brand-voice rules to adapt messaging across channels.",
        Advanced: "Test structured messaging hypotheses with clear conversion criteria.",
      },
      prerequisites: {
        Beginner: ["Audience summary completed"],
        Intermediate: ["Target channel mix defined"],
        Advanced: ["A/B testing or conversion copy background"],
      },
      objectives: [
        "Lead with concrete student/user outcomes instead of buzzwords",
        "Keep voice consistent across web, email, and social",
        "Critique drafts ruthlessly for credibility",
      ],
      exerciseTitle: "Mini Brand-Voice & Copy Kit",
      exerciseInstructions:
        "Write a concise tone guide plus two alternative landing headlines and a 3-sentence launch email.",
      deliverable: "Brand-voice brief + multi-channel copy",
      accent: "pink",
    },
    {
      key: "mkt-visual",
      title: "Campaign Visuals & Asset Kits",
      focusCategory: "design",
      baseHours: { Beginner: 3, Intermediate: 3, Advanced: 2.5 },
      summaryByLevel: {
        Beginner: "Design clean, readable graphics using a constrained palette and grid.",
        Intermediate: "Build reusable social/campaign templates maintaining crisp brand consistency.",
        Advanced: "Pair visual concepting with accessible typography and layout systems.",
      },
      prerequisites: {
        Beginner: ["Headline and value prop finalized"],
        Intermediate: ["Basic Canva or Figma familiarity"],
        Advanced: ["Brand system experience"],
      },
      objectives: [
        "Ensure strong mobile contrast and scannable sizing",
        "Reuse disciplined templates instead of reinventing layouts",
        "Export crisp channel-appropriate aspect ratios",
      ],
      exerciseTitle: "3-Asset Launch Visual Set",
      exerciseInstructions:
        "Create one 16:9 hero banner and two vertical teaser cards sharing identical typography and palette tokens.",
      deliverable: "Exported campaign visual pack",
      accent: "pink",
    },
    {
      key: "mkt-media",
      title: "Short-Form Video & Captioned Demos",
      focusCategory: "media",
      baseHours: { Beginner: 3, Intermediate: 3, Advanced: 3 },
      summaryByLevel: {
        Beginner: "Edit crisp 30-second teasers with clean cuts and high-contrast captions.",
        Intermediate: "Combine narration, screen capture, and tight pacing hooks.",
        Advanced: "Design repeatable content-repurposing workflows across formats.",
      },
      prerequisites: {
        Beginner: ["Campaign message clearly written"],
        Intermediate: ["Visual assets prepared"],
        Advanced: ["Basic video pacing and audio editing skills"],
      },
      objectives: [
        "Open with visual clarity inside the first 3 seconds",
        "Verify accuracy and readability of captions on phones",
        "Disclose synthetic narration or concept media openly",
      ],
      exerciseTitle: "30-Second Vertical Teaser",
      exerciseInstructions:
        "Script and edit one concise vertical promo highlighting one concrete user problem and live solution moment.",
      deliverable: "Captioned 30s vertical reel",
      accent: "violet",
    },
    {
      key: "mkt-data",
      title: "Campaign Measurement & Reporting",
      focusCategory: "data-analysis",
      baseHours: { Beginner: 2.5, Intermediate: 3, Advanced: 3 },
      summaryByLevel: {
        Beginner: "Organize basic campaign metrics cleanly and spot simple trends.",
        Intermediate: "Audit CSV exports and visualize funnel drop-offs clearly.",
        Advanced: "Frame honest experiment readouts with sample-size caveats.",
      },
      prerequisites: {
        Beginner: ["Basic spreadsheet reading"],
        Intermediate: ["Comfort working with CSV exports"],
        Advanced: ["Experimentation and funnel analysis basics"],
      },
      objectives: [
        "Define meaningful success metrics before launch",
        "Present performance trends without cherry-picking ranges",
        "Recommend one concrete next experiment",
      ],
      exerciseTitle: "Campaign Readout Slide Pair",
      exerciseInstructions:
        "Inspect a sample campaign CSV, build two clean comparison charts, and write a 1-paragraph learning summary.",
      deliverable: "2-slide campaign insight report",
      accent: "cyan",
    },
  ],
  business: [
    {
      key: "biz-research",
      title: "Market & Competitive Briefs",
      focusCategory: "research",
      baseHours: { Beginner: 3, Intermediate: 2.5, Advanced: 2.5 },
      summaryByLevel: {
        Beginner: "Research industries accurately using primary reports and cited summaries.",
        Intermediate: "Compare business models and risks across verified sources.",
        Advanced: "Synthesize strategic memos grounded in primary filings and benchmarks.",
      },
      prerequisites: {
        Beginner: ["Target industry or case chosen"],
        Intermediate: ["Basic business strategy familiarity"],
        Advanced: ["Case competition or financial literacy"],
      },
      objectives: [
        "Verify market figures against primary sources",
        "Separate reliable evidence from promotional estimates",
        "Frame clear strategic risks alongside opportunities",
      ],
      exerciseTitle: "Cited Market Snapshot",
      exerciseInstructions:
        "Compile a 1-page overview comparing three competitors, pricing models, and one stated operational risk—with links.",
      deliverable: "1-page market snapshot brief",
      accent: "cyan",
    },
    {
      key: "biz-data",
      title: "KPI Modeling & Spreadsheet Insights",
      focusCategory: "data-analysis",
      baseHours: { Beginner: 3.5, Intermediate: 3.5, Advanced: 3 },
      summaryByLevel: {
        Beginner: "Clean business CSVs and verify summary totals before plotting.",
        Intermediate: "Build interactive budget or growth dashboards answering real questions.",
        Advanced: "Communicate scenario sensitivities and assumptions clearly.",
      },
      prerequisites: {
        Beginner: ["Basic spreadsheet familiarity"],
        Intermediate: ["Intermediate Excel/Sheets or BI basics"],
        Advanced: ["Financial/operational modeling experience"],
      },
      objectives: [
        "Audit every formula and unit before presenting",
        "Connect charts directly to concrete business decisions",
        "Document assumptions and caveats explicitly",
      ],
      exerciseTitle: "1-Page KPI Dashboard",
      exerciseInstructions:
        "Build a clean budget vs actual or attendance dashboard answering three clear stakeholder questions.",
      deliverable: "Annotated KPI report + assumptions note",
      accent: "cyan",
    },
    {
      key: "biz-deck",
      title: "Executive Presentations & Diagrams",
      focusCategory: "presentations",
      baseHours: { Beginner: 3, Intermediate: 3, Advanced: 2.5 },
      summaryByLevel: {
        Beginner: "Turn structured outlines into clean, uncluttered slides.",
        Intermediate: "Craft consulting-style action titles and clear process visuals.",
        Advanced: "Distill complex multi-part strategies into concise executive stories.",
      },
      prerequisites: {
        Beginner: ["Market brief and KPI notes ready"],
        Intermediate: ["Familiarity with slide story arcs"],
        Advanced: ["Prior case-competition or pitch experience"],
      },
      objectives: [
        "Lead with the recommendation on slide one",
        "Use action titles summarizing each slide takeaway",
        "Replace dense bullet walls with clear diagrams",
      ],
      exerciseTitle: "6-Slide Executive Deck",
      exerciseInstructions:
        "Create a crisp strategy deck presenting recommendation, evidence, risk, and 90-day next steps.",
      deliverable: "6-slide editable strategy deck",
      accent: "violet",
    },
    {
      key: "biz-ops",
      title: "Operations Workflow Automation",
      focusCategory: "automation",
      baseHours: { Beginner: 3, Intermediate: 3.5, Advanced: 4 },
      summaryByLevel: {
        Beginner: "Automate simple form-to-tracker student or club admin safely.",
        Intermediate: "Design branching approval or triage flows with clear documentation.",
        Advanced: "Evaluate automation ROI, maintenance burden, and failure recovery.",
      },
      prerequisites: {
        Beginner: ["Basic spreadsheet/form familiarity"],
        Intermediate: ["Clear operational process documented"],
        Advanced: ["Experience coordinating multi-app ops"],
      },
      objectives: [
        "Simplify a manual process before automating it",
        "Test edge cases using mock entries first",
        "Document ownership and fallback paths",
      ],
      exerciseTitle: "Blueprint a Team Ops Workflow",
      exerciseInstructions:
        "Map a repetitive coordination workflow (form → sheet → summary) and document test checks for invalid inputs.",
      deliverable: "Automation blueprint + runbook",
      accent: "violet",
    },
    {
      key: "biz-memo",
      title: "Crisp Stakeholder Memos",
      focusCategory: "writing",
      baseHours: { Beginner: 2.5, Intermediate: 2, Advanced: 2 },
      summaryByLevel: {
        Beginner: "Write direct, readable emails and 1-page project summaries.",
        Intermediate: "Tighten strategic memos for executive clarity and tone.",
        Advanced: "Eliminate ambiguity around owners, tradeoffs, and timelines.",
      },
      prerequisites: {
        Beginner: ["Clear recommendation established"],
        Intermediate: ["Supporting KPIs and risks compiled"],
        Advanced: ["Multi-stakeholder writing experience"],
      },
      objectives: [
        "Put the decision requested in the opening paragraph",
        "Remove hedging fluff and passive phrasing",
        "Verify numbers and dates precisely",
      ],
      exerciseTitle: "1-Page Recommendation Memo",
      exerciseInstructions:
        "Draft a memo proposing one practical initiative, use AI for clarity critique only, and polish to under 400 words.",
      deliverable: "Executive-ready decision memo",
      accent: "pink",
    },
  ],
  "general-productivity": [
    {
      key: "prod-notes",
      title: "Connected Course & Knowledge Hub",
      focusCategory: "automation",
      baseHours: { Beginner: 2.5, Intermediate: 2.5, Advanced: 2 },
      summaryByLevel: {
        Beginner: "Organize syllabus deadlines, readings, and lecture notes in one calm hub.",
        Intermediate: "Use clean relational tables to link tasks, notes, and revision status.",
        Advanced: "Automate weekly digests and lightweight capture workflows cleanly.",
      },
      prerequisites: {
        Beginner: ["None—great first starting point"],
        Intermediate: ["Basic familiarity with note/task tools"],
        Advanced: ["Existing personal note archive"],
      },
      objectives: [
        "Keep database properties minimal so the system sticks",
        "Summarize notes shortly after lectures while context is fresh",
        "Run a quick 10-minute weekly reset",
      ],
      exerciseTitle: "Build a Reusable Study Hub",
      exerciseInstructions:
        "Set up a simple semester workspace linking readings, upcoming deadlines, and action checklists with at most 4 properties.",
      deliverable: "Structured course/study hub",
      accent: "violet",
    },
    {
      key: "prod-study",
      title: "Source-Grounded Active Revision",
      focusCategory: "research",
      baseHours: { Beginner: 3, Intermediate: 2.5, Advanced: 2.5 },
      summaryByLevel: {
        Beginner: "Upload lecture slides and PDFs to build cited summaries and revision quizzes.",
        Intermediate: "Compare multiple readings and test understanding with self-quizzing.",
        Advanced: "Build reusable synthesis matrices for long-form papers and exams.",
      },
      prerequisites: {
        Beginner: ["One course module of PDFs or notes"],
        Intermediate: ["Multiple readings for a single exam/paper"],
        Advanced: ["Capstone or thesis topic defined"],
      },
      objectives: [
        "Verify summaries against original inline citations",
        "Favor active recall prompts over passive re-reading",
        "Identify weak concepts needing manual review",
      ],
      exerciseTitle: "Active-Recall Study Guide",
      exerciseInstructions:
        "Upload two lecture decks, generate a cited concept matrix plus 5 short-answer practice questions, and check your answers.",
      deliverable: "Verified module study guide",
      accent: "cyan",
    },
    {
      key: "prod-writing",
      title: "Clear Everyday Writing & Outreach",
      focusCategory: "writing",
      baseHours: { Beginner: 2.5, Intermediate: 2, Advanced: 2 },
      summaryByLevel: {
        Beginner: "Polish emails, essay outlines, and applications without losing your voice.",
        Intermediate: "Use critique-first prompts to sharpen structure and eliminate wordiness.",
        Advanced: "Develop personal prompt templates for recurring writing workflows.",
      },
      prerequisites: {
        Beginner: ["A real draft email or essay outline"],
        Intermediate: ["Awareness of recurring writing habits"],
        Advanced: ["High-volume writing or team comms"],
      },
      objectives: [
        "Keep outreach specific, concise, and authentic",
        "Review grammar suggestions critically",
        "Maintain factual accuracy across edits",
      ],
      exerciseTitle: "Outreach & Outline Polish",
      exerciseInstructions:
        "Tighten one internship email or essay outline using annotated critique and record two writing habits to watch.",
      deliverable: "Polished draft + revision checklist",
      accent: "pink",
    },
    {
      key: "prod-slides",
      title: "Fast Presentations & Visual Explainers",
      focusCategory: "presentations",
      baseHours: { Beginner: 2.5, Intermediate: 2.5, Advanced: 2 },
      summaryByLevel: {
        Beginner: "Turn clean outlines into presentable slides and simple diagrams quickly.",
        Intermediate: "Streamline team project decks with unified visual balance.",
        Advanced: "Build repeatable presentation templates for labs, clubs, or pitches.",
      },
      prerequisites: {
        Beginner: ["Short bullet outline from class"],
        Intermediate: ["Completed project summary"],
        Advanced: ["Regular presenting workflow"],
      },
      objectives: [
        "Keep each slide focused on one clear idea",
        "Cut excess generated text by roughly 40%",
        "Use diagrams where processes are clearer than bullets",
      ],
      exerciseTitle: "5-Slide Seminar Summary",
      exerciseInstructions:
        "Convert a 1-page reading note into one process diagram and a tight 5-slide deck ready to speak aloud.",
      deliverable: "Editable 5-slide deck + diagram",
      accent: "violet",
    },
    {
      key: "prod-auto",
      title: "Low-Friction Admin Automation",
      focusCategory: "automation",
      baseHours: { Beginner: 2.5, Intermediate: 3, Advanced: 3.5 },
      summaryByLevel: {
        Beginner: "Save time by designing one safe two-step reminder or form workflow.",
        Intermediate: "Connect calendars, sheets, and summaries to trim weekly busywork.",
        Advanced: "Maintain documented personal automation pipelines with error alerts.",
      },
      prerequisites: {
        Beginner: ["One recurring weekly task identified"],
        Intermediate: ["Basic app-integration awareness"],
        Advanced: ["Comfort mapping JSON/webhook steps"],
      },
      objectives: [
        "Automate predictable busywork rather than unstable tasks",
        "Test flows with sample inputs first",
        "Review connected accounts and permissions carefully",
      ],
      exerciseTitle: "Design Your First 2-Step Flow",
      exerciseInstructions:
        "Document one trigger-and-action workflow that saves recurring study admin time and verify failure handling.",
      deliverable: "Tested workflow checklist",
      accent: "cyan",
    },
  ],
};

function pickToolsForMilestone(
  focusCategory: CategorySlug,
  interests: CategorySlug[],
  level: SkillLevel,
  variant: number,
  count = 2,
): string[] {
  const candidates = AI_TOOLS.filter(
    (tool) =>
      tool.category === focusCategory ||
      tool.secondaryCategories.includes(focusCategory),
  );

  const scored = candidates
    .map((tool, index) => {
      let score = 0;
      if (tool.category === focusCategory) score += 6;
      if (interests.includes(tool.category)) score += 3;
      if (tool.level === level) score += 2;
      if (tool.pricingModel === "Free") score += 1;
      // Rotate deterministic tie-breaking on regeneration
      const rotateBoost = ((index + variant) % Math.max(candidates.length, 1)) * 0.25;
      return { tool, score: score + rotateBoost };
    })
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, count).map((entry) => entry.tool.slug);
}

/**
 * Deterministic recommendation engine generating a tailored roadmap from student onboarding inputs.
 * Regenerating increments `variant` to rotate focus ordering & recommended alternative tools deterministically.
 */
export function generatePersonalizedRoadmap(
  profile: StudentProfile,
  variant = 0,
  generatedAt = "",
): GeneratedRoadmap {
  const goal = getCareerGoalById(profile.careerGoal);
  const baseBlueprints = GOAL_BLUEPRINTS[profile.careerGoal];

  // Prioritize milestones matching explicitly selected interests (while keeping foundation first)
  const sortedBlueprints = [...baseBlueprints].sort((a, b) => {
    const aFirst = a === baseBlueprints[0] ? 1 : 0;
    const bFirst = b === baseBlueprints[0] ? 1 : 0;
    if (aFirst !== bFirst) return bFirst - aFirst;

    const aInterest = profile.interests.includes(a.focusCategory) ? 1 : 0;
    const bInterest = profile.interests.includes(b.focusCategory) ? 1 : 0;
    if (aInterest !== bInterest && variant % 2 === 1) {
      return bInterest - aInterest;
    }
    return 0;
  });

  const dailyHours = Math.max(profile.dailyMinutes, 15) / 60;

  const milestones: GeneratedMilestone[] = sortedBlueprints.map((bp, idx) => {
    const estimatedHours = bp.baseHours[profile.skillLevel];
    const estimatedDays = Math.max(1, Math.ceil(estimatedHours / dailyHours));
    return {
      id: `${profile.careerGoal}-${profile.skillLevel.toLowerCase()}-${bp.key}`,
      order: idx + 1,
      stageLabel: `Milestone ${String(idx + 1).padStart(2, "0")}`,
      title: bp.title,
      focusCategory: bp.focusCategory,
      summary: bp.summaryByLevel[profile.skillLevel],
      estimatedHours,
      estimatedDays,
      prerequisites: bp.prerequisites[profile.skillLevel],
      learningObjectives: bp.objectives,
      recommendedToolSlugs: pickToolsForMilestone(
        bp.focusCategory,
        profile.interests,
        profile.skillLevel,
        variant,
        2,
      ),
      practicalExercise: {
        title: bp.exerciseTitle,
        instructions: bp.exerciseInstructions,
        deliverable: bp.deliverable,
      },
      accent: bp.accent,
    };
  });

  const totalHours = Number(
    milestones.reduce((sum, m) => sum + m.estimatedHours, 0).toFixed(1),
  );
  const totalDays = milestones.reduce((sum, m) => sum + m.estimatedDays, 0);
  const estimatedWeeks = Math.max(1, Math.ceil(totalDays / 7));

  const interestNames = profile.interests
    .slice(0, 3)
    .map((slug) => getCategoryBySlug(slug)?.name ?? slug)
    .join(", ");

  const focusLabel = variant % 2 === 1 ? "Interest-Prioritised" : "Core Progression";

  return {
    id: `roadmap-${profile.careerGoal}-${profile.skillLevel.toLowerCase()}-v${variant}`,
    title: `${goal?.label ?? "Personalised"} AI Path`,
    careerGoal: profile.careerGoal,
    skillLevel: profile.skillLevel,
    dailyMinutes: profile.dailyMinutes,
    interests: profile.interests,
    totalHours,
    estimatedWeeks,
    variant,
    generatedAt,
    summary: `${profile.skillLevel} ${focusLabel.toLowerCase()} sequence paced at ${profile.dailyMinutes} min/day${interestNames ? `, emphasizing ${interestNames}` : ""}.`,
    milestones,
  };
}
