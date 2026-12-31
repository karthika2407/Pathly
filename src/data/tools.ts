import type { AITool, CategorySlug } from "@/types/pathly";

/**
 * Curated catalogue of 32 real AI tools (4 primary tools per category across all 8 categories).
 * Pricing models reflect general availability patterns (Free / Freemium / Paid) without inventing
 * exact subscription amounts; users should verify current plans and capabilities on each official site.
 */
export const CATALOGUE_VERIFICATION_NOTE =
  "Pricing tiers and feature availability change frequently. Pathly lists general access models only—always verify current pricing, student discounts, and limits on the official website.";

const DEFAULT_VERIFY =
  "Verify current pricing, usage limits, and feature availability on the official website before subscribing.";

export const AI_TOOLS: AITool[] = [
  // ================= CODING (4) =================
  {
    id: "tool-cursor",
    slug: "cursor",
    name: "Cursor",
    provider: "Anysphere",
    tagline: "AI-native code editor built for project-wide reasoning and fast iteration.",
    description:
      "A code editor familiar to VS Code users that indexes project files so students can ask architectural questions, refactor multi-file features, and learn unfamiliar patterns directly inside their repository.",
    category: "coding",
    secondaryCategories: ["automation"],
    pricingModel: "Freemium",
    pricingNote: "Free entry option available; paid plans expand usage limits. Verify on official site.",
    level: "Beginner",
    accent: "cyan",
    featured: true,
    officialUrl: "https://cursor.com",
    verificationNote: DEFAULT_VERIFY,
    studentUseCases: [
      "Trace bugs across React, TypeScript, and Python coursework files",
      "Generate unit test skeletons and inspect edge cases",
      "Request plain-English walkthroughs of starter repositories",
    ],
    learningObjectives: [
      "Scope prompts to relevant files instead of dumping unrelated context",
      "Inspect and understand generated diffs before accepting edits",
      "Combine AI code suggestions with automated type checking and linting",
    ],
    practicalTasks: [
      "Refactor a messy coursework component into reusable typed functions",
      "Ask for two manual edge-case tests and execute them locally",
    ],
    recommendedWorkflow: [
      "Open the project folder containing your README and starter code",
      "Ask for a data-flow explanation before requesting code changes",
      "Review every diff carefully and run checks after each change",
    ],
    starterPrompt:
      "Explain the data flow in this folder before suggesting edits. Identify two edge cases I should verify manually.",
    learningTip:
      "Read every diff like a peer reviewer—ask a follow-up question whenever a pattern is unfamiliar.",
    tags: ["IDE", "Refactoring", "Debugging", "Full-Stack"],
  },
  {
    id: "tool-github-copilot",
    slug: "github-copilot",
    name: "GitHub Copilot",
    provider: "GitHub",
    tagline: "Integrated coding assistant across editors, terminals, and pull requests.",
    description:
      "Embeds contextual code completions, chat explanations, and pull-request workflows directly inside GitHub and common editors—widely used in university engineering labs and open-source teams.",
    category: "coding",
    secondaryCategories: ["automation"],
    pricingModel: "Freemium",
    pricingNote: "Check official site and GitHub Education for current free/student eligibility.",
    level: "Beginner",
    accent: "cyan",
    featured: false,
    officialUrl: "https://github.com/features/copilot",
    verificationNote: DEFAULT_VERIFY,
    studentUseCases: [
      "Accelerate boilerplate setup in web and API assignments",
      "Summarize pull requests and explain compiler warnings",
      "Draft git and command-line operations with explanations",
    ],
    learningObjectives: [
      "Write clear function signatures and comments that express intent",
      "Catch subtle logic bugs during pull-request review",
      "Maintain repository conventions with consistent naming",
    ],
    practicalTasks: [
      "Review a sample pull request diff for missing error states",
      "Generate docstrings and tests for a utility module",
    ],
    recommendedWorkflow: [
      "State expected inputs, outputs, and constraints before accepting code",
      "Accept small, verifiable blocks instead of giant snippets",
      "Run linting, type checks, and tests after each commit",
    ],
    starterPrompt:
      "Review this diff for potential null-reference issues, accessibility gaps, and unclear variable names.",
    learningTip:
      "Students can check the official GitHub Education portal to confirm current verified eligibility.",
    tags: ["GitHub", "Autocomplete", "PR Review", "CLI"],
  },
  {
    id: "tool-v0",
    slug: "v0",
    name: "v0",
    provider: "Vercel",
    tagline: "Generate and iterate on responsive React and Tailwind UI components from prompts.",
    description:
      "Focused on frontend interface prototyping, helping students explore component layouts, responsive grids, and accessible markup before bringing refined code into their Next.js repository.",
    category: "coding",
    secondaryCategories: ["design"],
    pricingModel: "Freemium",
    pricingNote: "Offers free starting usage with paid tiers for higher limits. Verify on official site.",
    level: "Beginner",
    accent: "cyan",
    featured: false,
    officialUrl: "https://v0.dev",
    verificationNote: DEFAULT_VERIFY,
    studentUseCases: [
      "Prototype dashboard layouts and pricing sections rapidly",
      "Explore responsive mobile-to-desktop grid variations",
      "Translate wireframe descriptions into clean Tailwind markup",
    ],
    learningObjectives: [
      "Audit generated UI code for semantic HTML and keyboard accessibility",
      "Adapt generated layouts to match your own design tokens",
      "Separate visual structure from real application state cleanly",
    ],
    practicalTasks: [
      "Generate a responsive card layout and refactor it to use your design tokens",
      "Verify focus states and contrast across mobile and desktop widths",
    ],
    recommendedWorkflow: [
      "Describe layout structure, hierarchy, and viewport constraints clearly",
      "Inspect semantic tags (`main`, `nav`, `button`) before copying code",
      "Replace hardcoded demo strings with typed application props",
    ],
    starterPrompt:
      "Create a minimalist dark-mode dashboard summary card with clear visual hierarchy, high contrast, and accessible button labels.",
    learningTip:
      "Treat generated UI as a rough draft—your typography spacing and state handling make it production quality.",
    tags: ["UI Code", "React", "Tailwind", "Prototyping"],
  },
  {
    id: "tool-replit",
    slug: "replit",
    name: "Replit",
    provider: "Replit",
    tagline: "Browser-based coding workspace with integrated AI assistance and instant previews.",
    description:
      "Lets students write, run, collaborate on, and preview full-stack prototypes directly in the browser without complex local environment setup.",
    category: "coding",
    secondaryCategories: ["automation"],
    pricingModel: "Freemium",
    pricingNote: "Free starter access available; paid tiers expand hosting and AI limits. Verify online.",
    level: "Beginner",
    accent: "cyan",
    featured: false,
    officialUrl: "https://replit.com",
    verificationNote: DEFAULT_VERIFY,
    studentUseCases: [
      "Spin up quick Python or JavaScript experiments from any laptop",
      "Collaborate live during hackathons and study sessions",
      "Preview simple web prototypes without manual tooling setup",
    ],
    learningObjectives: [
      "Debug runtime errors systematically using console logs",
      "Manage environment variables safely outside source code",
      "Transition working prototypes cleanly into structured Git repos",
    ],
    practicalTasks: [
      "Build and share a minimal interactive quiz or calculator prototype",
      "Document setup steps and dependencies in a clear README",
    ],
    recommendedWorkflow: [
      "Start from a minimal language template to keep files understandable",
      "Test core behavior early before adding styling or extra features",
      "Export finished code to GitHub for portfolio tracking",
    ],
    starterPrompt:
      "Help me structure a small Python CLI app that reads a CSV file and prints summary statistics with clear error handling.",
    learningTip:
      "Zero-setup environments are great for rapid learning, then practice local Git workflows for team readiness.",
    tags: ["Cloud IDE", "Hackathons", "Python", "Collaboration"],
  },

  // ================= PRESENTATIONS (4) =================
  {
    id: "tool-gamma",
    slug: "gamma",
    name: "Gamma",
    provider: "Gamma Tech",
    tagline: "Turn rough outlines and notes into structured, editable presentation decks.",
    description:
      "Helps students skip formatting bottlenecks by converting structured outlines, essays, or project briefs into cohesive slide layouts ready for manual editing, narrative tightening, and export.",
    category: "presentations",
    secondaryCategories: ["design", "writing"],
    pricingModel: "Freemium",
    pricingNote: "Free tier available with paid options for extra features/exports. Verify online.",
    level: "Beginner",
    accent: "violet",
    featured: true,
    officialUrl: "https://gamma.app",
    verificationNote: DEFAULT_VERIFY,
    studentUseCases: [
      "Draft capstone pitch decks directly from a structured project brief",
      "Convert seminar reading notes into clean discussion slides",
      "Test alternative story arcs rapidly before final polish",
    ],
    learningObjectives: [
      "Structure decks around one clear claim per slide",
      "Edit generated copy aggressively for scannability",
      "Ground slides with real charts, screenshots, and citations",
    ],
    practicalTasks: [
      "Convert a 6-bullet project outline into an 8-slide narrative deck",
      "Cut redundant text by 40% while keeping speaker notes informative",
    ],
    recommendedWorkflow: [
      "Write your own slide-by-slide thesis outline first",
      "Generate an initial visual rhythm with minimal text per card",
      "Replace generic imagery with your own charts and project screenshots",
    ],
    starterPrompt:
      "Turn this 6-point capstone outline into an 8-slide deck. Keep one core takeaway per slide with concise speaker notes.",
    learningTip:
      "Let layout tools handle alignment, then trim excess words so your audience focuses on your voice.",
    tags: ["Slide Decks", "Storyboarding", "Capstone", "Layout"],
  },
  {
    id: "tool-tome",
    slug: "tome",
    name: "Tome",
    provider: "Tome",
    tagline: "AI-assisted storytelling and visual presentation workspace for pitching ideas.",
    description:
      "Designed for concise narrative presentations and visual product walkthroughs, combining structured layouts with rapid outline-to-presentation drafting.",
    category: "presentations",
    secondaryCategories: ["writing"],
    pricingModel: "Freemium",
    pricingNote: "Check official site for current plan availability and export options.",
    level: "Beginner",
    accent: "violet",
    featured: false,
    officialUrl: "https://tome.app",
    verificationNote: DEFAULT_VERIFY,
    studentUseCases: [
      "Frame startup or product-concept pitches for student competitions",
      "Build interactive one-pager narratives for group projects",
      "Draft problem-solution-outcome storytelling sequences",
    ],
    learningObjectives: [
      "Sequence slides logically from problem tension to concrete evidence",
      "Keep visual hierarchy consistent across narrative cards",
      "Adapt pitch density for 2-minute vs 10-minute audiences",
    ],
    practicalTasks: [
      "Draft a concise problem-solution-impact pitch narrative",
      "Review slide transitions aloud to trim weak filler points",
    ],
    recommendedWorkflow: [
      "Define your single core recommendation before drafting",
      "Outline 5–7 narrative beats rather than dense report sections",
      "Verify every figure and external claim manually",
    ],
    starterPrompt:
      "Outline a 6-beat pitch narrative for a campus sustainability app targeting non-technical judges.",
    learningTip:
      "Strong presentations answer 'why does this matter now?' in the first two frames.",
    tags: ["Pitching", "Storytelling", "Concepts", "Decks"],
  },
  {
    id: "tool-beautiful-ai",
    slug: "beautiful-ai",
    name: "Beautiful.ai",
    provider: "Beautiful.ai",
    tagline: "Smart slide templates that automatically adapt spacing and visual balance.",
    description:
      "Uses layout-aware templates that realign elements as content changes, helping business and analytics students produce clean, disciplined slide decks faster.",
    category: "presentations",
    secondaryCategories: ["design"],
    pricingModel: "Paid",
    pricingNote: "Primarily paid subscription; check official site for trials or education plans.",
    level: "Intermediate",
    accent: "violet",
    featured: false,
    officialUrl: "https://www.beautiful.ai",
    verificationNote: DEFAULT_VERIFY,
    studentUseCases: [
      "Create consistent case-competition and consulting-style slide decks",
      "Format comparison tables, timelines, and KPI callouts cleanly",
      "Keep team decks visually unified under tight deadlines",
    ],
    learningObjectives: [
      "Apply grid alignment and whitespace to improve slide clarity",
      "Choose chart and diagram layouts that match the data story",
      "Write action titles summarizing the takeaway on each slide",
    ],
    practicalTasks: [
      "Redesign a text-heavy report slide into a scannable comparison visual",
      "Rewrite passive slide titles into crisp takeaway statements",
    ],
    recommendedWorkflow: [
      "Lock a constrained color palette and typography theme upfront",
      "Map one chart or comparison framework to each key claim",
      "Practice speaking to visuals without reading bullets verbatim",
    ],
    starterPrompt:
      "Suggest action titles and the best slide layout type for presenting survey results across three student groups.",
    learningTip:
      "Verify whether your university offers free presentation licenses or education access before paying.",
    tags: ["Templates", "Case Competitions", "Charts", "Formatting"],
  },
  {
    id: "tool-napkin-ai",
    slug: "napkin-ai",
    name: "Napkin AI",
    provider: "Napkin",
    tagline: "Turn plain-text notes and concepts into clean editable diagrams and visuals.",
    description:
      "Converts written explanations into simple flowcharts, concept maps, and clean vector-style visuals suited for lectures, essays, and slide decks.",
    category: "presentations",
    secondaryCategories: ["design", "writing"],
    pricingModel: "Freemium",
    pricingNote: "Free access available with paid tiers for expanded exports. Verify online.",
    level: "Beginner",
    accent: "violet",
    featured: false,
    officialUrl: "https://www.napkin.ai",
    verificationNote: DEFAULT_VERIFY,
    studentUseCases: [
      "Visualize complex processes from study notes quickly",
      "Create clean workflow graphics for technical READMEs and decks",
      "Replace bullet-heavy slides with scannable diagrams",
    ],
    learningObjectives: [
      "Distill paragraphs into clear node-and-arrow relationships",
      "Select diagram structures (cycle, hierarchy, flow) intentionally",
      "Keep diagram labels concise and legible on mobile and slides",
    ],
    practicalTasks: [
      "Convert a 3-paragraph explanation into one clear process visual",
      "Match diagram colors to your slide deck palette for cohesion",
    ],
    recommendedWorkflow: [
      "Write accurate, concise prose describing the real sequence first",
      "Generate visual options and pick the simplest accurate structure",
      "Export cleanly and verify labels for factual accuracy",
    ],
    starterPrompt:
      "Simplify this explanation of a four-step research workflow into short labels suitable for a visual diagram.",
    learningTip:
      "A clear 4-box diagram beats a crowded 12-icon infographic every time.",
    tags: ["Diagrams", "Flowcharts", "Visual Notes", "Explainers"],
  },

  // ================= DESIGN (4) =================
  {
    id: "tool-figma-ai",
    slug: "figma-ai",
    name: "Figma",
    provider: "Figma",
    tagline: "Collaborative interface design workspace enhanced with AI layout assistance.",
    description:
      "Industry-standard canvas for wireframing, prototyping, and design systems, supported by assistive features for early exploration, realistic placeholder content, and developer handoff.",
    category: "design",
    secondaryCategories: ["presentations"],
    pricingModel: "Freemium",
    pricingNote: "Free starter tier; verified education plans may apply. Confirm on official site.",
    level: "Intermediate",
    accent: "pink",
    featured: true,
    officialUrl: "https://www.figma.com",
    verificationNote: DEFAULT_VERIFY,
    studentUseCases: [
      "Wireframe interactive prototypes for UX portfolio case studies",
      "Build reusable component sets with consistent spacing tokens",
      "Collaborate live with developers on screen specs and states",
    ],
    learningObjectives: [
      "Apply Auto Layout, spacing scales, and color variables consistently",
      "Design empty, loading, populated, and error states for core flows",
      "Test contrast ratios and tap targets before finalizing screens",
    ],
    practicalTasks: [
      "Design a mobile-and-desktop card component with three interactive states",
      "Document spacing and typography choices for developer handoff",
    ],
    recommendedWorkflow: [
      "Lock low-fidelity grayscale flows before picking colors",
      "Use semantic variables for surfaces, text, and accent roles",
      "Run quick peer usability checks before final polish",
    ],
    starterPrompt:
      "Outline three layout states (empty, populated, error) for a student dashboard card with clear visual hierarchy.",
    learningTip:
      "Check Figma's official education portal to verify current student plan eligibility.",
    tags: ["UI/UX", "Prototyping", "Design Systems", "Collaboration"],
  },
  {
    id: "tool-canva",
    slug: "canva",
    name: "Canva",
    provider: "Canva",
    tagline: "Fast visual design studio for posters, cover graphics, and deck polish.",
    description:
      "Browser-based design toolkit combining layouts, brand kits, and assistive image/layout tools to help students produce clean visual assets without heavy desktop software.",
    category: "design",
    secondaryCategories: ["presentations", "media"],
    pricingModel: "Freemium",
    pricingNote: "Free tier available; paid tiers unlock extra assets and features. Verify online.",
    level: "Beginner",
    accent: "pink",
    featured: false,
    officialUrl: "https://www.canva.com",
    verificationNote: DEFAULT_VERIFY,
    studentUseCases: [
      "Create minimal project cover images for portfolio showcases",
      "Design student club posters, flyers, and hackathon one-pagers",
      "Format consistent social visuals for campus campaigns",
    ],
    learningObjectives: [
      "Limit palettes to 2–3 disciplined tones and 2 font families",
      "Use margins and alignment grids instead of crowding edges",
      "Export assets at crisp resolutions suited for web and print",
    ],
    practicalTasks: [
      "Create a reusable 16:9 portfolio thumbnail template for three projects",
      "Check readability at small mobile preview sizes",
    ],
    recommendedWorkflow: [
      "Lock a simple typography pairing and palette before browsing layouts",
      "Delete unnecessary decorative icons to preserve whitespace",
      "Export high-resolution PNG or PDF files with descriptive names",
    ],
    starterPrompt:
      "Suggest a balanced visual hierarchy and spacing grid for a minimalist 16:9 project case-study cover image.",
    learningTip:
      "Removing half of the decorative flourishes instantly makes student graphics look more senior.",
    tags: ["Graphics", "Brand Kits", "Posters", "Templates"],
  },
  {
    id: "tool-adobe-firefly",
    slug: "adobe-firefly",
    name: "Adobe Firefly",
    provider: "Adobe",
    tagline: "Generative image and creative exploration suite integrated with Creative Cloud.",
    description:
      "Helps design and media students explore lighting directions, texture variations, mockups, and compositional edits inside a creative workflow.",
    category: "design",
    secondaryCategories: ["media"],
    pricingModel: "Freemium",
    pricingNote: "Free tier/credits vary by plan; check official Adobe site for current terms.",
    level: "Intermediate",
    accent: "pink",
    featured: false,
    officialUrl: "https://firefly.adobe.com",
    verificationNote: DEFAULT_VERIFY,
    studentUseCases: [
      "Explore moodboard directions and color lighting studies",
      "Extend backgrounds and iterate on rough creative mockups",
      "Test visual themes before executing final compositions",
    ],
    learningObjectives: [
      "Write structured visual prompts specifying framing, lighting, and tone",
      "Maintain ethical attribution and transparency for generated imagery",
      "Refine generated concepts with manual typography and layout craft",
    ],
    practicalTasks: [
      "Create a 3-image moodboard exploring one cohesive art direction",
      "Document prompt parameters that preserved visual consistency",
    ],
    recommendedWorkflow: [
      "Start with explicit references for mood, subject, and negative space",
      "Iterate systematically by changing one style parameter at a time",
      "Disclose AI-assisted imagery clearly in project case studies",
    ],
    starterPrompt:
      "Describe framing, lighting temperature, and minimal background composition for an abstract editorial cover illustration.",
    learningTip:
      "Strong creative prompts borrow vocabulary from photography and art direction rather than vague adjectives.",
    tags: ["Visual Concepting", "Moodboards", "Mockups", "Creative Cloud"],
  },
  {
    id: "tool-framer",
    slug: "framer",
    name: "Framer",
    provider: "Framer",
    tagline: "Interactive website design and publishing canvas with layout assistance.",
    description:
      "Bridges visual design and live responsive web pages, allowing design students to prototype motion, breakpoints, and portfolio sites directly on the web.",
    category: "design",
    secondaryCategories: ["coding"],
    pricingModel: "Freemium",
    pricingNote: "Free plan available for learning/drafting; paid plans cover custom domains. Verify online.",
    level: "Intermediate",
    accent: "pink",
    featured: false,
    officialUrl: "https://www.framer.com",
    verificationNote: DEFAULT_VERIFY,
    studentUseCases: [
      "Publish interactive visual portfolios and design experiments",
      "Prototype responsive breakpoints and scroll interactions visually",
      "Test layout polish across desktop, tablet, and phone viewports",
    ],
    learningObjectives: [
      "Translate design spacing rules accurately across breakpoints",
      "Use subtle motion with reduced-motion sensitivity",
      "Structure clear navigation and case-study reading flow",
    ],
    practicalTasks: [
      "Draft a responsive one-page portfolio hero and project index",
      "Audit contrast and mobile overflow across breakpoints",
    ],
    recommendedWorkflow: [
      "Establish type scale and spacing tokens first",
      "Build desktop, tablet, and phone layouts systematically",
      "Review loading speed and accessibility before sharing publicly",
    ],
    starterPrompt:
      "Outline a clean 4-section portfolio landing page structure for a student product designer with minimal copy.",
    learningTip:
      "Keep motion subtle and purposeful—recruiters value readability and structure over flashy loops.",
    tags: ["Web Design", "Motion", "Portfolios", "Responsive"],
  },

  // ================= RESEARCH (4) =================
  {
    id: "tool-notebooklm",
    slug: "notebooklm",
    name: "NotebookLM",
    provider: "Google",
    tagline: "Source-grounded research notebook that synthesizes your uploaded readings.",
    description:
      "Upload PDFs, lecture slides, papers, and web sources into a private notebook to generate cited summaries, study guides, FAQs, and conversational audio overviews grounded in your own material.",
    category: "research",
    secondaryCategories: ["writing", "media"],
    pricingModel: "Free",
    pricingNote: "Free access available; check official site for any expanded/paid tiers.",
    level: "Beginner",
    accent: "cyan",
    featured: true,
    officialUrl: "https://notebooklm.google",
    verificationNote: DEFAULT_VERIFY,
    studentUseCases: [
      "Compare claims across multiple course PDFs with inline citations",
      "Generate active-recall study guides from lecture decks",
      "Listen to audio recaps of dense readings while commuting",
    ],
    learningObjectives: [
      "Verify AI summaries directly against inline source citations",
      "Synthesize competing viewpoints rather than summarizing one source",
      "Organize separate notebooks per research question or module",
    ],
    practicalTasks: [
      "Upload 3 course readings and produce a cited comparison matrix",
      "Flag one methodological limitation from each source",
    ],
    recommendedWorkflow: [
      "Create one focused notebook per course module or essay",
      "Upload vetted primary papers and syllabus notes only",
      "Click every inline citation before quoting any claim",
    ],
    starterPrompt:
      "Build a synthesis matrix comparing the methodology, primary finding, and stated limitation of each uploaded source.",
    learningTip:
      "Inline citations are your superpower—treat them as checkpoints rather than optional links.",
    tags: ["Citations", "PDF Synthesis", "Study Guides", "Audio Overview"],
  },
  {
    id: "tool-perplexity",
    slug: "perplexity",
    name: "Perplexity",
    provider: "Perplexity AI",
    tagline: "Conversational answer engine designed for cited web discovery.",
    description:
      "Combines live web retrieval with structured summaries so students can scope new domains quickly, surface primary documentation links, and trace summaries back to original pages.",
    category: "research",
    secondaryCategories: ["writing"],
    pricingModel: "Freemium",
    pricingNote: "Free searches available; paid plans expand advanced models/limits. Verify online.",
    level: "Beginner",
    accent: "cyan",
    featured: true,
    officialUrl: "https://www.perplexity.ai",
    verificationNote: DEFAULT_VERIFY,
    studentUseCases: [
      "Find primary datasets, official docs, and overview papers quickly",
      "Compare technical standards with direct reference links",
      "Build an initial scoping bibliography before deeper reading",
    ],
    learningObjectives: [
      "Formulate constrained research queries with clear domain criteria",
      "Distinguish primary peer-reviewed or official sources from blogs",
      "Cross-check synthesized answers by opening cited pages",
    ],
    practicalTasks: [
      "Scope 5 primary sources for a research brief and inspect each link",
      "Summarize disagreements across two reputable sources",
    ],
    recommendedWorkflow: [
      "Add time-frame and source-quality constraints to your query",
      "Open at least two cited primary sources directly",
      "Save verified references into your bibliography manager",
    ],
    starterPrompt:
      "Identify official documentation and peer-reviewed overviews on evaluating retrieval accuracy. Cite every source.",
    learningTip:
      "Use it as a discovery compass, never as the final source cited in academic writing.",
    tags: ["Web Search", "Citations", "Discovery", "Scoping"],
  },
  {
    id: "tool-elicit",
    slug: "elicit",
    name: "Elicit",
    provider: "Ought / Elicit",
    tagline: "Research assistant built for structured literature reviews across academic papers.",
    description:
      "Helps students search academic papers, extract structured columns such as methods, sample size, and key outcomes, and organize literature screening systematically.",
    category: "research",
    secondaryCategories: ["data-analysis"],
    pricingModel: "Freemium",
    pricingNote: "Offers free starting usage; paid plans expand screening capacity. Verify online.",
    level: "Intermediate",
    accent: "cyan",
    featured: false,
    officialUrl: "https://elicit.com",
    verificationNote: DEFAULT_VERIFY,
    studentUseCases: [
      "Screen candidate papers for capstone literature reviews",
      "Extract study populations and findings into tabular matrices",
      "Spot under-explored variables or gaps across related papers",
    ],
    learningObjectives: [
      "Design clear inclusion/exclusion criteria for academic papers",
      "Audit extracted table cells against original abstracts and PDFs",
      "Organize evidence chronologically and methodologically",
    ],
    practicalTasks: [
      "Screen 8 papers on one focused question and shortlist the top 3",
      "Manually verify extracted outcomes against each abstract",
    ],
    recommendedWorkflow: [
      "Phrase your prompt as a crisp, answerable research question",
      "Filter by study design and publication recency where relevant",
      "Download full PDFs to verify key conclusions directly",
    ],
    starterPrompt:
      "Compare empirical studies examining spaced repetition effectiveness in university STEM courses.",
    learningTip:
      "Automated extraction saves hours of scanning, yet reading the methodology section yourself remains essential.",
    tags: ["Academic Papers", "Literature Review", "Screening", "Tables"],
  },
  {
    id: "tool-consensus",
    slug: "consensus",
    name: "Consensus",
    provider: "Consensus",
    tagline: "Evidence-focused search engine surfacing findings from peer-reviewed studies.",
    description:
      "Queries published scientific literature directly so students in health, science, psychology, and policy can inspect what empirical evidence supports or challenges a claim.",
    category: "research",
    secondaryCategories: ["writing"],
    pricingModel: "Freemium",
    pricingNote: "Free access available; paid tiers expand synthesis features. Verify online.",
    level: "Beginner",
    accent: "cyan",
    featured: false,
    officialUrl: "https://consensus.app",
    verificationNote: DEFAULT_VERIFY,
    studentUseCases: [
      "Check whether peer-reviewed research supports a hypothesis",
      "Gather empirical citations for essays, debates, and lab intros",
      "Inspect nuance across mixed or inconclusive scientific studies",
    ],
    learningObjectives: [
      "Phrase unbiased yes/no or comparative research questions",
      "Evaluate study quality rather than counting headlines",
      "Represent mixed findings honestly in written arguments",
    ],
    practicalTasks: [
      "Test one common study-habit claim against peer-reviewed literature",
      "Record one supporting and one qualifying finding with citations",
    ],
    recommendedWorkflow: [
      "Ask neutral questions to avoid confirmation bias",
      "Check study design and publication date in each result",
      "Cite the original paper DOI or journal, not the search summary",
    ],
    starterPrompt:
      "Does handwriting notes improve conceptual recall compared to typing in university lectures?",
    learningTip:
      "Neutral phrasing yields more honest evidence than leading questions.",
    tags: ["Peer-Reviewed", "Evidence", "Science", "Citations"],
  },

  // ================= AUTOMATION (4) =================
  {
    id: "tool-n8n",
    slug: "n8n",
    name: "n8n",
    provider: "n8n GmbH",
    tagline: "Visual workflow automation platform with flexible API and AI agent nodes.",
    description:
      "A node-based builder enabling learners to wire triggers, HTTP requests, spreadsheets, RSS feeds, and language models into inspectable, repeatable automation pipelines.",
    category: "automation",
    secondaryCategories: ["coding", "data-analysis"],
    pricingModel: "Freemium",
    pricingNote: "Self-hostable source-available options and paid cloud plans exist. Verify online.",
    level: "Intermediate",
    accent: "violet",
    featured: true,
    officialUrl: "https://n8n.io",
    verificationNote: DEFAULT_VERIFY,
    studentUseCases: [
      "Summarize weekly RSS feeds or research updates into notes",
      "Connect forms to structured task boards or spreadsheets",
      "Prototype inspectable multi-step AI agent workflows",
    ],
    learningObjectives: [
      "Map trigger → transform → validate → output cleanly",
      "Inspect JSON payloads passed between workflow nodes",
      "Add simple fallback and error handling paths",
    ],
    practicalTasks: [
      "Design a 4-node RSS-to-digest workflow using mock data first",
      "Document failure modes and duplicate-prevention logic",
    ],
    recommendedWorkflow: [
      "Sketch inputs and expected outputs on paper first",
      "Test with sample payloads before connecting live accounts",
      "Log errors clearly so workflows remain maintainable",
    ],
    starterPrompt:
      "Design a 4-node workflow that fetches new RSS entries, filters by keyword, summarizes items, and logs results to a table.",
    learningTip:
      "Inspecting JSON payloads between nodes is one of the clearest ways to master APIs.",
    tags: ["Workflows", "APIs", "Self-Hostable", "Agents"],
  },
  {
    id: "tool-zapier",
    slug: "zapier",
    name: "Zapier",
    provider: "Zapier",
    tagline: "No-code automation connector linking thousands of everyday web apps.",
    description:
      "Helps non-technical and business students automate routine handoffs across calendars, forms, docs, email, and spreadsheets with guided steps and AI actions.",
    category: "automation",
    secondaryCategories: ["presentations"],
    pricingModel: "Freemium",
    pricingNote: "Free entry plan available; paid tiers cover higher task volume/multi-step flows. Verify online.",
    level: "Beginner",
    accent: "violet",
    featured: false,
    officialUrl: "https://zapier.com",
    verificationNote: DEFAULT_VERIFY,
    studentUseCases: [
      "Sync form submissions from clubs or surveys into trackers",
      "Automate deadline reminders across calendars and chat tools",
      "Prototype lightweight operations workflows quickly",
    ],
    learningObjectives: [
      "Identify repetitive high-friction admin worth automating",
      "Configure field mapping and filtering conditions accurately",
      "Monitor task runs and prevent accidental notification loops",
    ],
    practicalTasks: [
      "Build a simple form-to-spreadsheet automation blueprint",
      "Write a short test checklist covering empty or malformed inputs",
    ],
    recommendedWorkflow: [
      "Start with a reliable 2-step trigger and action pair",
      "Test with dummy entries before turning automations live",
      "Document every connected app and owner clearly",
    ],
    starterPrompt:
      "Suggest three low-risk two-step automations that reduce weekly student project coordination overhead.",
    learningTip:
      "Automate stable, boring workflows first—never automate a broken process.",
    tags: ["No-Code", "Integrations", "Operations", "Productivity"],
  },
  {
    id: "tool-make",
    slug: "make",
    name: "Make",
    provider: "Make (Celonis)",
    tagline: "Visual scenario builder for branching logic and multi-app automations.",
    description:
      "Provides a visual canvas for building multi-branch scenarios with routers, filters, iterators, and HTTP modules—ideal for bridging no-code ease and deeper logic.",
    category: "automation",
    secondaryCategories: ["data-analysis"],
    pricingModel: "Freemium",
    pricingNote: "Free plan available with paid tiers for expanded operations. Verify online.",
    level: "Intermediate",
    accent: "violet",
    featured: false,
    officialUrl: "https://www.make.com",
    verificationNote: DEFAULT_VERIFY,
    studentUseCases: [
      "Route student project inquiries dynamically by category",
      "Aggregate weekly updates from multiple feeds into one summary",
      "Practice branching, filtering, and data-mapping patterns visually",
    ],
    learningObjectives: [
      "Use routers and filters to handle conditional paths cleanly",
      "Debug scenario bundles step by step using run history",
      "Estimate operation counts before running scheduled loops",
    ],
    practicalTasks: [
      "Sketch a branching scenario with one success and one fallback path",
      "Inspect bundle outputs to ensure clean field formatting",
    ],
    recommendedWorkflow: [
      "Define explicit filter rules so irrelevant events stop early",
      "Run scenarios manually on sample records before scheduling",
      "Name every module clearly so teammates can read the graph",
    ],
    starterPrompt:
      "Help me map a branching automation that routes incoming event feedback into positive, bug-report, or question paths.",
    learningTip:
      "Clear module naming turns a confusing graph into an impressive portfolio artifact.",
    tags: ["Scenarios", "Routers", "No-Code", "Logic"],
  },
  {
    id: "tool-notion-ai",
    slug: "notion-ai",
    name: "Notion",
    provider: "Notion",
    tagline: "Connected study workspace combining docs, databases, and contextual AI assistance.",
    description:
      "Unifies lecture notes, reading lists, task boards, and project wikis with optional AI summarization, Q&A over workspace pages, and action-item extraction.",
    category: "automation",
    secondaryCategories: ["writing", "research"],
    pricingModel: "Freemium",
    pricingNote: "Free personal workspace available; AI features may require paid add-ons/plans. Verify online.",
    level: "Beginner",
    accent: "violet",
    featured: false,
    officialUrl: "https://www.notion.so",
    verificationNote: DEFAULT_VERIFY,
    studentUseCases: [
      "Turn messy meeting or club notes into clear action tables",
      "Maintain a searchable semester knowledge base and task tracker",
      "Summarize long project specs into quick onboarding checklists",
    ],
    learningObjectives: [
      "Design clean relational databases instead of nested messy pages",
      "Keep notes concise so AI retrieval stays accurate",
      "Track deadlines, deliverables, and reflection logs consistently",
    ],
    practicalTasks: [
      "Structure a reusable course hub with notes, readings, and task statuses",
      "Extract action items from a sample team meeting note",
    ],
    recommendedWorkflow: [
      "Create consistent page properties (course, status, due date)",
      "Summarize notes immediately after class while context is fresh",
      "Review open tasks weekly instead of accumulating stale lists",
    ],
    starterPrompt:
      "Extract concrete action items, suggested owners, and open questions from these raw student team meeting notes.",
    learningTip:
      "Simple systems survive midterms—prefer 4 useful database properties over 18 decorative ones.",
    tags: ["Knowledge Base", "Notes", "Databases", "Planning"],
  },

  // ================= WRITING (4) =================
  {
    id: "tool-claude",
    slug: "claude",
    name: "Claude",
    provider: "Anthropic",
    tagline: "Long-context reasoning assistant suited for structured writing and critique.",
    description:
      "Strong at careful reading, iterative drafting critique, rubric alignment, and technical documentation—especially when supplied with clear audience context and constraints.",
    category: "writing",
    secondaryCategories: ["coding", "research"],
    pricingModel: "Freemium",
    pricingNote: "Free tier available with paid options for higher limits. Verify online.",
    level: "Beginner",
    accent: "pink",
    featured: true,
    officialUrl: "https://claude.ai",
    verificationNote: DEFAULT_VERIFY,
    studentUseCases: [
      "Stress-test thesis arguments for counterpoints and clarity gaps",
      "Polish technical READMEs and portfolio case study narratives",
      "Organize rough brainstorm bullets into logical outlines",
    ],
    learningObjectives: [
      "Request structured critique instead of blind text replacement",
      "Preserve authentic personal voice across editing passes",
      "Verify factual claims and numbers independently",
    ],
    practicalTasks: [
      "Submit a draft case study and request annotated clarity feedback only",
      "Address the top three structural weaknesses in your own words",
    ],
    recommendedWorkflow: [
      "Draft your core perspective first so the argument is yours",
      "Ask for targeted feedback on structure, tone, or missing evidence",
      "Revise manually and read the final version aloud",
    ],
    starterPrompt:
      "Critique this project case study for clarity, passive voice, and missing outcomes. Give annotated feedback without rewriting it.",
    learningTip:
      "Asking for critique instead of copy-paste rewrites makes you a dramatically stronger writer.",
    tags: ["Editing", "Long Context", "Case Studies", "Reasoning"],
  },
  {
    id: "tool-chatgpt",
    slug: "chatgpt",
    name: "ChatGPT",
    provider: "OpenAI",
    tagline: "Versatile conversational assistant for outlining, tutoring, and drafting workflows.",
    description:
      "Supports multi-turn brainstorming, structured outlining, tone adjustments, concept tutoring, and iterative document refinement across almost every academic discipline.",
    category: "writing",
    secondaryCategories: ["coding", "research"],
    pricingModel: "Freemium",
    pricingNote: "Free access available; paid tiers expand usage and models. Verify online.",
    level: "Beginner",
    accent: "pink",
    featured: false,
    officialUrl: "https://chatgpt.com",
    verificationNote: DEFAULT_VERIFY,
    studentUseCases: [
      "Practice interview explanations and Socratic Q&A before exams",
      "Convert rough bullet notes into clear professional emails",
      "Compare alternate framing angles for marketing or essays",
    ],
    learningObjectives: [
      "Provide explicit audience, format, and constraint instructions",
      "Iterate with targeted follow-ups rather than single vague prompts",
      "Fact-check outputs carefully before submitting or publishing",
    ],
    practicalTasks: [
      "Run a 5-question mock internship interview for your target role",
      "Refine one outreach email to be concise and specific",
    ],
    recommendedWorkflow: [
      "Specify role, context, audience, and desired output structure",
      "Ask the model to challenge weak assumptions in your draft",
      "Cross-check any factual claims with authoritative sources",
    ],
    starterPrompt:
      "Act as a hiring mentor reviewing my project pitch. Ask me three tough follow-up questions one at a time.",
    learningTip:
      "Use it to spar with your ideas, not to skip thinking through them.",
    tags: ["Brainstorming", "Outlining", "Tutoring", "General"],
  },
  {
    id: "tool-grammarly",
    slug: "grammarly",
    name: "Grammarly",
    provider: "Grammarly",
    tagline: "Real-time clarity, grammar, and tone editor across browser and document apps.",
    description:
      "Helps students tighten prose, fix subtle mechanical errors, eliminate wordiness, and maintain appropriate tone in essays, lab reports, and internship applications.",
    category: "writing",
    secondaryCategories: ["presentations"],
    pricingModel: "Freemium",
    pricingNote: "Free grammar/clarity checks available; paid plans expand advanced rewrites. Verify online.",
    level: "Beginner",
    accent: "pink",
    featured: false,
    officialUrl: "https://www.grammarly.com",
    verificationNote: DEFAULT_VERIFY,
    studentUseCases: [
      "Proofread cover letters, applications, and academic drafts",
      "Trim bloated sentences for higher clarity and readability",
      "Maintain consistent professional tone across team documents",
    ],
    learningObjectives: [
      "Recognize recurring personal writing habits over time",
      "Evaluate suggestions selectively to keep natural rhythm",
      "Adjust tone intentionally for academic vs email audiences",
    ],
    practicalTasks: [
      "Edit a 300-word project summary while rejecting overly robotic suggestions",
      "Note two grammar or conciseness patterns to improve manually",
    ],
    recommendedWorkflow: [
      "Finish drafting ideas before turning to mechanical edits",
      "Accept clarity fixes that preserve exact technical meaning",
      "Do one final read-aloud check for voice and accuracy",
    ],
    starterPrompt:
      "Review this cover letter opening for directness, clarity, and confident tone without sounding exaggerated.",
    learningTip:
      "Notice *why* a suggestion pops up so you internalize the rule instead of clicking blindly.",
    tags: ["Proofreading", "Tone", "Clarity", "Applications"],
  },
  {
    id: "tool-jasper",
    slug: "jasper",
    name: "Jasper",
    provider: "Jasper",
    tagline: "Structured marketing copy and brand-voice content platform for campaigns.",
    description:
      "Geared toward marketing teams and campaigns, helping organize messaging angles, audience positioning, and consistent voice guidelines across channels.",
    category: "writing",
    secondaryCategories: ["design"],
    pricingModel: "Paid",
    pricingNote: "Paid product with trial availability varying over time. Verify on official site.",
    level: "Intermediate",
    accent: "pink",
    featured: false,
    officialUrl: "https://www.jasper.ai",
    verificationNote: DEFAULT_VERIFY,
    studentUseCases: [
      "Study how brand-voice briefs standardize multi-channel messaging",
      "Draft structured campaign concepts for marketing coursework",
      "Compare positioning variants for different student personas",
    ],
    learningObjectives: [
      "Write crisp audience personas and tone-of-voice constraints",
      "Adapt a single core message across email, landing page, and social formats",
      "Critique promotional copy for hype and vagueness",
    ],
    practicalTasks: [
      "Draft a mini brand-voice guide for a fictional student product",
      "Create two messaging angles and hypothesize which resonates better",
    ],
    recommendedWorkflow: [
      "Define audience pain point and value proposition upfront",
      "Constrain copy with clear examples of what to avoid",
      "Edit outputs to stay concrete, honest, and specific",
    ],
    starterPrompt:
      "Compare two concise headline directions for a student study-planner launch focused on clarity rather than hype.",
    learningTip:
      "Marketing students can practice the same brand-voice structuring workflow inside free tools before paying.",
    tags: ["Marketing", "Brand Voice", "Copywriting", "Campaigns"],
  },

  // ================= DATA ANALYSIS (4) =================
  {
    id: "tool-julius-ai",
    slug: "julius-ai",
    name: "Julius AI",
    provider: "Julius",
    tagline: "Conversational workspace for exploring spreadsheets, CSVs, and charts.",
    description:
      "Lets learners upload structured tabular data, run exploratory analysis using generated Python code, and generate clear visualizations while inspecting the underlying logic.",
    category: "data-analysis",
    secondaryCategories: ["research", "presentations"],
    pricingModel: "Freemium",
    pricingNote: "Offers limited free exploration with paid plans for heavier use. Verify online.",
    level: "Beginner",
    accent: "cyan",
    featured: false,
    officialUrl: "https://julius.ai",
    verificationNote: DEFAULT_VERIFY,
    studentUseCases: [
      "Audit survey CSVs for missing values, duplicates, and outliers",
      "Create reproducible exploratory charts for coursework reports",
      "Verify assumptions prior to statistical testing",
    ],
    learningObjectives: [
      "Inspect raw column types and missingness before plotting",
      "Read generated Python snippets to verify calculations",
      "Label axes, units, and sample sizes clearly on every chart",
    ],
    practicalTasks: [
      "Upload a public dataset and summarize three data-quality caveats",
      "Generate two clean charts supporting a concise takeaway memo",
    ],
    recommendedWorkflow: [
      "Audit data quality before asking for insights or forecasts",
      "Inspect the underlying code or formula behind every metric",
      "Export clear charts with honest baselines and captions",
    ],
    starterPrompt:
      "Audit this CSV for missing values, duplicate IDs, and outliers. Suggest three exploratory charts that illuminate the main trend.",
    learningTip:
      "Never present a generated chart without confirming units and sample size from the raw table.",
    tags: ["CSV", "Python", "Statistics", "Visualization"],
  },
  {
    id: "tool-colab",
    slug: "colab",
    name: "Google Colab",
    provider: "Google",
    tagline: "Browser-based Python notebooks for data science, ML labs, and experiments.",
    description:
      "Zero-setup Jupyter notebook environment great for collaborating on pandas data cleaning, exploratory statistics, and introductory machine learning with built-in coding help.",
    category: "data-analysis",
    secondaryCategories: ["coding", "research"],
    pricingModel: "Freemium",
    pricingNote: "Free browser notebook access available; paid tiers expand compute limits. Verify online.",
    level: "Intermediate",
    accent: "cyan",
    featured: false,
    officialUrl: "https://colab.research.google.com",
    verificationNote: DEFAULT_VERIFY,
    studentUseCases: [
      "Run reproducible data-exploration labs right in the browser",
      "Practice pandas, matplotlib, and scikit-learn fundamentals",
      "Share clean, annotated notebook links inside a portfolio",
    ],
    learningObjectives: [
      "Document hypotheses and caveats in Markdown cells between code",
      "Seed randomness and note library versions for reproducibility",
      "Separate data loading, cleaning, analysis, and summary clearly",
    ],
    practicalTasks: [
      "Build a 6-cell exploratory analysis notebook on a public dataset",
      "Write a short non-technical summary cell interpreting two visuals",
    ],
    recommendedWorkflow: [
      "State the question before executing the first pandas cell",
      "Validate transformations by checking shapes and sample rows",
      "Restart and run all cells top-to-bottom before sharing",
    ],
    starterPrompt:
      "Outline a clean 6-cell exploratory data analysis template using pandas and seaborn with brief markdown explanations.",
    learningTip:
      "A clear, reproducible notebook with honest caveats stands out more than chasing inflated accuracy scores.",
    tags: ["Notebooks", "Python", "Machine Learning", "Reproducible"],
  },
  {
    id: "tool-hex",
    slug: "hex",
    name: "Hex",
    provider: "Hex Technologies",
    tagline: "Collaborative SQL, Python, and AI analytics workspace for data storytelling.",
    description:
      "Blends SQL cells, Python analysis, and shareable interactive data apps, helping intermediate students present technical work cleanly to non-technical stakeholders.",
    category: "data-analysis",
    secondaryCategories: ["presentations", "coding"],
    pricingModel: "Freemium",
    pricingNote: "Offers free/community access and paid team tiers. Check official site for current terms.",
    level: "Advanced",
    accent: "cyan",
    featured: false,
    officialUrl: "https://hex.tech",
    verificationNote: DEFAULT_VERIFY,
    studentUseCases: [
      "Combine SQL queries and Python charts in one readable narrative",
      "Turn analytics homework into interactive portfolio briefs",
      "Practice stakeholder-ready data communication layouts",
    ],
    learningObjectives: [
      "Chain SQL transformations cleanly with Python visualization",
      "Design clear narrative dashboards without visual clutter",
      "Communicate uncertainty and data freshness transparently",
    ],
    practicalTasks: [
      "Structure a metric brief combining query logic and two summary charts",
      "Hide raw helper code from the final stakeholder view",
    ],
    recommendedWorkflow: [
      "Validate SQL joins and row counts before aggregating",
      "Keep final dashboards focused on 3–4 core questions",
      "Add clear definitions for every computed metric",
    ],
    starterPrompt:
      "Outline the sections of a concise SQL + Python stakeholder brief evaluating student event attendance trends.",
    learningTip:
      "The best analysts translate complex queries into one clear decision a team can act on.",
    tags: ["SQL", "Python", "Data Apps", "Analytics"],
  },
  {
    id: "tool-power-bi",
    slug: "power-bi",
    name: "Power BI",
    provider: "Microsoft",
    tagline: "Business intelligence suite with Copilot-assisted reporting and dashboards.",
    description:
      "Widely adopted analytics platform enabling business and data students to model tables, create interactive reports, and practice executive-style dashboard storytelling.",
    category: "data-analysis",
    secondaryCategories: ["presentations"],
    pricingModel: "Freemium",
    pricingNote: "Desktop authoring options exist alongside paid/AI features. Verify on official site.",
    level: "Intermediate",
    accent: "cyan",
    featured: false,
    officialUrl: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
    verificationNote: DEFAULT_VERIFY,
    studentUseCases: [
      "Build interactive KPI dashboards for business case projects",
      "Model relationships across multi-sheet CSV datasets",
      "Practice executive filtering and drill-down storytelling",
    ],
    learningObjectives: [
      "Clean and normalize tables before designing visuals",
      "Choose clear chart types instead of cluttered pie/3D visuals",
      "Summarize dashboard takeaways in plain business English",
    ],
    practicalTasks: [
      "Design a focused 1-page dashboard answering three stakeholder questions",
      "Write a short caption explaining metric definitions and caveats",
    ],
    recommendedWorkflow: [
      "Map table relationships and types cleanly first",
      "Limit each report page to one coherent analytical theme",
      "Test filter interactions across visuals before presenting",
    ],
    starterPrompt:
      "Suggest a clean 4-visual dashboard layout for tracking campus club budget vs actual spend by category.",
    learningTip:
      "Check whether your university Microsoft account already includes access before purchasing anything.",
    tags: ["BI", "Dashboards", "KPIs", "Business"],
  },

  // ================= MEDIA (4) =================
  {
    id: "tool-descript",
    slug: "descript",
    name: "Descript",
    provider: "Descript",
    tagline: "Edit demo videos and audio explainers by editing the text transcript.",
    description:
      "Brings document-style editing to screen recordings, pitch videos, and podcasts—making it straightforward to trim filler pauses, clean audio, and add accurate captions.",
    category: "media",
    secondaryCategories: ["presentations", "writing"],
    pricingModel: "Freemium",
    pricingNote: "Free starter access available; paid tiers expand export/editing limits. Verify online.",
    level: "Beginner",
    accent: "pink",
    featured: false,
    officialUrl: "https://www.descript.com",
    verificationNote: DEFAULT_VERIFY,
    studentUseCases: [
      "Cut crisp 90-second product walkthroughs for portfolio pages",
      "Add clean, accurate captions for accessible video demos",
      "Edit student club interviews, talks, and audio podcasts",
    ],
    learningObjectives: [
      "Structure short demos around problem, live workflow, and outcome",
      "Edit pacing ruthlessly via transcript trimming",
      "Verify technical terminology inside auto-generated captions",
    ],
    practicalTasks: [
      "Record a 60–90s project demo and trim pauses via transcript",
      "Proofread every technical word inside the generated caption track",
    ],
    recommendedWorkflow: [
      "Record your real app flow with concise spoken commentary",
      "Remove tangents and dead air directly in the text editor",
      "Export clean 1080p video with legible captions",
    ],
    starterPrompt:
      "Draft a tight 60-second demo script structured as: problem (10s), live workflow (35s), and outcome (15s).",
    learningTip:
      "A clear, captioned 90-second demo lets recruiters understand your project immediately.",
    tags: ["Video Editing", "Transcripts", "Captions", "Demos"],
  },
  {
    id: "tool-elevenlabs",
    slug: "elevenlabs",
    name: "ElevenLabs",
    provider: "ElevenLabs",
    tagline: "Natural-sounding speech synthesis for narrations, prototypes, and accessibility.",
    description:
      "Enables media, design, and software students to prototype voice interfaces, generate clean narration tracks, and explore multilingual audio accessibility responsibly.",
    category: "media",
    secondaryCategories: ["design"],
    pricingModel: "Freemium",
    pricingNote: "Free starter credits available; paid tiers expand quotas/features. Verify online.",
    level: "Intermediate",
    accent: "pink",
    featured: false,
    officialUrl: "https://elevenlabs.io",
    verificationNote: DEFAULT_VERIFY,
    studentUseCases: [
      "Add clean narration to educational explainers and project prototypes",
      "Test voice-UX flows inside student app demos",
      "Explore audio accessibility options for multimedia coursework",
    ],
    learningObjectives: [
      "Write conversational scripts punctuated for natural pacing",
      "Apply strict consent and disclosure norms for synthetic voices",
      "Balance voice levels cleanly against background music or screen audio",
    ],
    practicalTasks: [
      "Script and narrate a 45-second explainer for a portfolio project",
      "Add a clear disclosure note describing synthetic narration use",
    ],
    recommendedWorkflow: [
      "Write short spoken sentences with explicit pauses",
      "Preview pacing and pronunciation on technical terms",
      "Never clone voices without explicit recorded permission",
    ],
    starterPrompt:
      "Rewrite this technical paragraph into a natural 30-second spoken narration script with clear pacing breaks.",
    learningTip:
      "Always disclose synthetic voiceovers transparently and respect voice consent strictly.",
    tags: ["Audio", "Voiceover", "Narration", "Accessibility"],
  },
  {
    id: "tool-runway",
    slug: "runway",
    name: "Runway",
    provider: "Runway",
    tagline: "Creative video generation and visual editing studio for motion storytelling.",
    description:
      "Provides generative video, masking, background removal, and visual experimentation tools used for creative media projects, concept reels, and visual prototypes.",
    category: "media",
    secondaryCategories: ["design"],
    pricingModel: "Freemium",
    pricingNote: "Offers starter credits/free access with paid plans for higher limits. Verify online.",
    level: "Intermediate",
    accent: "pink",
    featured: false,
    officialUrl: "https://runwayml.com",
    verificationNote: DEFAULT_VERIFY,
    studentUseCases: [
      "Prototype visual mood clips and short concept reels",
      "Remove or clean backgrounds quickly during demo edits",
      "Test cinematic framing and motion pacing for creative coursework",
    ],
    learningObjectives: [
      "Describe camera motion, framing, and lighting explicitly",
      "Pair short motion clips coherently inside a deliberate story edit",
      "Document creative direction choices and tool attribution",
    ],
    practicalTasks: [
      "Storyboard a 15-second 3-shot visual concept before generating clips",
      "Reflect on pacing and visual consistency across transitions",
    ],
    recommendedWorkflow: [
      "Plan shot duration and composition on paper first",
      "Keep motion direction subtle and consistent across cuts",
      "Label AI-generated concept footage clearly in portfolios",
    ],
    starterPrompt:
      "Write a concise 3-shot visual storyboard specifying framing, lighting, and gentle camera motion for a 15s concept reel.",
    learningTip:
      "Thoughtful storyboarding separates compelling visual work from random novelty clips.",
    tags: ["Video", "Motion", "Storyboarding", "Editing"],
  },
  {
    id: "tool-capcut",
    slug: "capcut",
    name: "CapCut",
    provider: "ByteDance",
    tagline: "Accessible short-form video editor with auto-captions and timeline templates.",
    description:
      "Popular cross-device editor offering fast trimming, clean captions, audio sync, and aspect-ratio reframing for marketing coursework and student project reels.",
    category: "media",
    secondaryCategories: ["presentations"],
    pricingModel: "Freemium",
    pricingNote: "Core editing available free; Pro features require payment. Verify current terms online.",
    level: "Beginner",
    accent: "pink",
    featured: false,
    officialUrl: "https://www.capcut.com",
    verificationNote: DEFAULT_VERIFY,
    studentUseCases: [
      "Edit crisp short-form social reels for marketing assignments",
      "Add legible subtitles and pacing cuts to campus project updates",
      "Reframe landscape demos cleanly into vertical preview clips",
    ],
    learningObjectives: [
      "Hook viewers visually within the first 3 seconds",
      "Use legible caption sizing and high contrast on dark backgrounds",
      "Keep transitions restrained and rhythm aligned to content",
    ],
    practicalTasks: [
      "Cut a clean 30-second vertical teaser highlighting one project feature",
      "Review caption contrast and safe margins on a mobile screen",
    ],
    recommendedWorkflow: [
      "Trim the strongest visual moment to open the clip",
      "Generate captions and manually fix names and acronyms",
      "Export cleanly without distracting gimmicky transitions",
    ],
    starterPrompt:
      "Outline a punchy 30-second vertical video structure showcasing a student app from hook to call to action.",
    learningTip:
      "Clean cuts and clear captions outperform heavy transitions every single time.",
    tags: ["Short-Form", "Captions", "Marketing", "Reels"],
  },
];

export function getToolBySlug(slug: string): AITool | undefined {
  return AI_TOOLS.find((tool) => tool.slug === slug);
}

export function getFeaturedTools(): AITool[] {
  return AI_TOOLS.filter((tool) => tool.featured);
}

export function getToolsByCategory(category: CategorySlug): AITool[] {
  return AI_TOOLS.filter(
    (tool) =>
      tool.category === category || tool.secondaryCategories.includes(category),
  );
}

export function getRelatedTools(tool: AITool, limit = 3): AITool[] {
  return AI_TOOLS.filter(
    (candidate) =>
      candidate.slug !== tool.slug &&
      (candidate.category === tool.category ||
        candidate.secondaryCategories.some((c) => c === tool.category)),
  ).slice(0, limit);
}

export function getRecommendedToolsForProfile(
  primaryCategories: CategorySlug[],
  interests: CategorySlug[],
  level: AITool["level"],
  limit = 6,
): AITool[] {
  const scored = AI_TOOLS.map((tool) => {
    let score = 0;
    if (primaryCategories.includes(tool.category)) score += 5;
    if (interests.includes(tool.category)) score += 4;
    if (tool.secondaryCategories.some((c) => primaryCategories.includes(c))) score += 2;
    if (tool.secondaryCategories.some((c) => interests.includes(c))) score += 2;
    if (tool.level === level) score += 2;
    if (tool.featured) score += 1;
    return { tool, score };
  });

  return scored
    .sort((a, b) => b.score - a.score || a.tool.name.localeCompare(b.tool.name))
    .slice(0, limit)
    .map((entry) => entry.tool);
}
