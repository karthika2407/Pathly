import { NextResponse } from "next/server";
import { callGemini } from "@/lib/gemini";

interface EvaluateRequestBody {
  taskId?: unknown;
  taskTitle?: unknown;
  summary?: unknown;
  artifactProduced?: unknown;
  steps?: unknown;
  submissionText?: unknown;
  artifactUrl?: unknown;
}

function asTrimmedString(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

function clampScore(value: unknown): number {
  const num = Number(value);
  if (!Number.isFinite(num)) return 0;
  return Math.max(0, Math.min(100, Math.round(num)));
}

function asStringList(value: unknown, maxItems = 5): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === "string")
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, maxItems);
}

export async function POST(request: Request) {
  let body: EvaluateRequestBody;
  try {
    body = (await request.json()) as EvaluateRequestBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  const taskId = asTrimmedString(body.taskId, 120);
  const taskTitle = asTrimmedString(body.taskTitle, 200);
  const summary = asTrimmedString(body.summary, 600);
  const artifactProduced = asTrimmedString(body.artifactProduced, 240);
  const submissionText = asTrimmedString(body.submissionText, 6000);
  const artifactUrl = asTrimmedString(body.artifactUrl, 500);
  const steps = asStringList(body.steps, 8);

  if (!taskId || !taskTitle) {
    return NextResponse.json({ error: "Missing task details." }, { status: 400 });
  }

  if (submissionText.length < 20) {
    return NextResponse.json(
      { error: "Please write at least 20 characters describing your completed work or solution." },
      { status: 400 },
    );
  }

  if (artifactUrl) {
    try {
      const parsed = new URL(artifactUrl);
      if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
        return NextResponse.json(
          { error: "Artifact URL must start with https:// or http://." },
          { status: 400 },
        );
      }
    } catch {
      return NextResponse.json({ error: "Artifact URL is not valid." }, { status: 400 });
    }
  }

  const systemPrompt = [
    "You are a fair, constructive rubric evaluator for Pathly, an AI learning platform for students.",
    "Evaluate the student's practical task submission strictly against the task brief.",
    "Score honestly from 0 to 100:",
    "- 80–100: thorough, clear, well-reasoned, covers all brief steps.",
    "- 60–79: solid passing attempt with clear artifact/process, minor gaps.",
    "- 0–59: vague, incomplete, or misses the core deliverable.",
    "Return ONLY valid JSON matching this exact shape:",
    '{"score": 0, "feedback": "short 2-3 sentence summary", "strengths": ["..."], "improvements": ["..."]}',
    "Give 2–3 concrete strengths and 2–3 specific improvement suggestions. Never invent external facts.",
  ].join("\n");

  const userPrompt = [
    `TASK: ${taskTitle}`,
    summary ? `BRIEF: ${summary}` : "",
    artifactProduced ? `TARGET ARTIFACT: ${artifactProduced}` : "",
    steps.length ? `EXPECTED STEPS:\n${steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}` : "",
    artifactUrl ? `ARTIFACT URL PROVIDED: ${artifactUrl} (note: you cannot open external URLs, evaluate based on the student's written summary and note if URL verification is manual)` : "",
    "",
    "STUDENT SUBMISSION:",
    submissionText,
  ]
    .filter(Boolean)
    .join("\n");

  const result = await callGemini({
    systemPrompt,
    contents: [{ role: "user", parts: [{ text: userPrompt }] }],
    maxOutputTokens: 700,
    responseMimeType: "application/json",
    timeoutMs: 25000,
  });

  if (!result.ok) {
    return NextResponse.json(
      { error: result.error, code: result.code },
      { status: result.status },
    );
  }

  let parsed: {
    score?: unknown;
    feedback?: unknown;
    strengths?: unknown;
    improvements?: unknown;
  };
  try {
    const cleaned = result.text.replace(/^```json\s*/i, "").replace(/```\s*$/i, "").trim();
    parsed = JSON.parse(cleaned) as typeof parsed;
  } catch {
    return NextResponse.json(
      { error: "Evaluation returned unexpected JSON formatting. Please try again." },
      { status: 502 },
    );
  }

  const score = clampScore(parsed.score);
  const passed = score >= 60;
  const feedback =
    asTrimmedString(parsed.feedback, 800) ||
    (passed
      ? "Solid submission aligned with the practical brief."
      : "Good start—expand on the required steps and target artifact before resubmitting.");
  const strengths = asStringList(parsed.strengths, 4);
  const improvements = asStringList(parsed.improvements, 4);

  return NextResponse.json({
    score,
    passed,
    feedback,
    strengths,
    improvements,
    model: result.model,
    xpAwardEligible: passed ? 100 : 0,
  });
}
