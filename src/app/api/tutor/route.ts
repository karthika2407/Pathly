import { NextResponse } from "next/server";
import { callGemini } from "@/lib/gemini";

interface TutorChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface TutorMilestoneContext {
  careerGoal?: string;
  skillLevel?: string;
  stageLabel?: string;
  title?: string;
  summary?: string;
  focusCategory?: string;
  prerequisites?: string[];
  learningObjectives?: string[];
  recommendedTools?: string[];
  practicalExercise?: {
    title?: string;
    instructions?: string;
    deliverable?: string;
  };
  isCompleted?: boolean;
}

interface TutorRequestBody {
  messages?: unknown;
  milestoneContext?: TutorMilestoneContext | null;
}

const MAX_MESSAGES = 20;
const MAX_MESSAGE_LENGTH = 4000;

function sanitizeMessages(raw: unknown): TutorChatMessage[] | null {
  if (!Array.isArray(raw) || raw.length === 0) return null;
  if (raw.length > MAX_MESSAGES) return null;

  const cleaned: TutorChatMessage[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") return null;
    const role = (item as { role?: unknown }).role;
    const content = (item as { content?: unknown }).content;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") {
      return null;
    }
    const trimmed = content.trim();
    if (!trimmed || trimmed.length > MAX_MESSAGE_LENGTH) return null;
    cleaned.push({ role, content: trimmed });
  }

  if (cleaned[cleaned.length - 1]?.role !== "user") return null;
  return cleaned;
}

function buildSystemPrompt(context?: TutorMilestoneContext | null): string {
  const base = [
    "You are Pathly Tutor, a clear, encouraging AI learning coach for students.",
    "Guide understanding with practical explanations, concrete next steps, and occasional check-in questions.",
    "Keep answers concise, well-structured, and easy to scan (use short paragraphs or bullets).",
    "Never invent pricing, live URLs, or unverified claims. Remind students to verify external claims against primary sources.",
    "Do not simply hand over copy-paste homework solutions when a guided hint or step-by-step framework teaches better.",
  ];

  if (!context?.title) {
    base.push(
      "The learner has not selected a specific roadmap milestone yet. Help them clarify their goal and suggest practical next steps.",
    );
    return base.join("\n");
  }

  const lines = [
    ...base,
    "",
    "CURRENT LEARNER ROADMAP STEP:",
    context.careerGoal ? `- Career goal: ${context.careerGoal}` : "",
    context.skillLevel ? `- Skill level: ${context.skillLevel}` : "",
    context.stageLabel ? `- Stage: ${context.stageLabel}` : "",
    `- Title: ${context.title}`,
    context.summary ? `- Summary: ${context.summary}` : "",
    context.focusCategory ? `- Category: ${context.focusCategory}` : "",
    context.isCompleted !== undefined
      ? `- Status: ${context.isCompleted ? "Marked complete" : "In progress"}`
      : "",
    context.prerequisites?.length
      ? `- Prerequisites: ${context.prerequisites.join("; ")}`
      : "",
    context.learningObjectives?.length
      ? `- Learning objectives: ${context.learningObjectives.join("; ")}`
      : "",
    context.recommendedTools?.length
      ? `- Recommended AI tools: ${context.recommendedTools.join(", ")}`
      : "",
    context.practicalExercise?.title
      ? `- Practical exercise: ${context.practicalExercise.title} — ${context.practicalExercise.instructions ?? ""} (Deliverable: ${context.practicalExercise.deliverable ?? "N/A"})`
      : "",
    "",
    "Anchor your explanation and follow-up answers directly to this roadmap step and practical exercise.",
  ];

  return lines.filter(Boolean).join("\n");
}

export async function POST(request: Request) {
  let body: TutorRequestBody;
  try {
    body = (await request.json()) as TutorRequestBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  const messages = sanitizeMessages(body.messages);
  if (!messages) {
    return NextResponse.json(
      { error: "Provide 1–20 valid chat messages ending with a user message." },
      { status: 400 },
    );
  }

  const result = await callGemini({
    systemPrompt: buildSystemPrompt(body.milestoneContext),
    contents: messages.map((msg) => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content }],
    })),
    maxOutputTokens: 900,
    timeoutMs: 25000,
  });

  if (!result.ok) {
    return NextResponse.json(
      { error: result.error, code: result.code },
      { status: result.status },
    );
  }

  return NextResponse.json({
    reply: result.text,
    model: result.model,
  });
}
