"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowUpRight,
  Compass,
  Loader2,
  MessageSquareCode,
  RotateCcw,
  Send,
  Sparkles,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { getCategoryBySlug } from "@/data/categories";
import { getCareerGoalById } from "@/data/goals";
import { getToolBySlug } from "@/data/tools";
import { usePathlyStore } from "@/components/providers/pathly-store-provider";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const STARTER_PROMPTS = [
  "Explain this task simply and why it matters.",
  "Break the practical exercise into 3 small steps.",
  "Which recommended tool should I start with first?",
  "Quiz me briefly to check if I understand this step.",
];

export function TutorClient() {
  const searchParams = useSearchParams();
  const requestedMilestoneId = searchParams.get("milestone");

  const {
    hydrated,
    profile,
    roadmap,
    completedMilestoneIds,
    isMilestoneCompleted,
  } = usePathlyStore();

  const milestones = useMemo(() => roadmap?.milestones ?? [], [roadmap]);

  const defaultMilestoneId = useMemo(() => {
    if (
      requestedMilestoneId &&
      milestones.some((m) => m.id === requestedMilestoneId)
    ) {
      return requestedMilestoneId;
    }
    const nextIncomplete = milestones.find(
      (m) => !completedMilestoneIds.includes(m.id),
    );
    return nextIncomplete?.id ?? milestones[0]?.id ?? "";
  }, [requestedMilestoneId, milestones, completedMilestoneIds]);

  const [selectedMilestoneId, setSelectedMilestoneId] = useState<string>("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeModel, setActiveModel] = useState<string | null>(null);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  const effectiveMilestoneId =
    selectedMilestoneId && milestones.some((m) => m.id === selectedMilestoneId)
      ? selectedMilestoneId
      : defaultMilestoneId;

  const activeMilestone = useMemo(
    () => milestones.find((m) => m.id === effectiveMilestoneId) ?? null,
    [milestones, effectiveMilestoneId],
  );

  const goalLabel = profile
    ? (getCareerGoalById(profile.careerGoal)?.label ?? profile.careerGoal)
    : undefined;

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, sending]);

  function buildMilestoneContext() {
    if (!activeMilestone) return null;
    const toolNames = activeMilestone.recommendedToolSlugs
      .map((slug) => getToolBySlug(slug)?.name)
      .filter((name): name is string => Boolean(name));
    const categoryName =
      getCategoryBySlug(activeMilestone.focusCategory)?.name ??
      activeMilestone.focusCategory;

    return {
      careerGoal: goalLabel,
      skillLevel: profile?.skillLevel ?? roadmap?.skillLevel,
      stageLabel: activeMilestone.stageLabel,
      title: activeMilestone.title,
      summary: activeMilestone.summary,
      focusCategory: categoryName,
      prerequisites: activeMilestone.prerequisites,
      learningObjectives: activeMilestone.learningObjectives,
      recommendedTools: toolNames,
      practicalExercise: activeMilestone.practicalExercise,
      isCompleted: isMilestoneCompleted(activeMilestone.id),
    };
  }

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || sending) return;

    setError(null);
    const nextMessages: ChatMessage[] = [
      ...messages,
      { role: "user", content: trimmed },
    ];
    setMessages(nextMessages);
    setDraft("");
    setSending(true);

    try {
      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages,
          milestoneContext: buildMilestoneContext(),
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        reply?: string;
        model?: string;
        error?: string;
      };

      if (!response.ok || !payload.reply) {
        setError(payload.error ?? "Unable to reach the Gemini tutor right now.");
        // Keep user's message visible only if desired; revert so retry is clean
        setMessages(messages);
        setDraft(trimmed);
        return;
      }

      if (payload.model) setActiveModel(payload.model);
      setMessages([
        ...nextMessages,
        { role: "assistant", content: payload.reply },
      ]);
    } catch {
      setError("Network error while calling /api/tutor.");
      setMessages(messages);
      setDraft(trimmed);
    } finally {
      setSending(false);
    }
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    void sendMessage(draft);
  }

  function handleMilestoneSwitch(nextId: string) {
    setSelectedMilestoneId(nextId);
    setMessages([]);
    setError(null);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Current Roadmap Step Context Panel */}
      <aside className="space-y-4 lg:col-span-4">
        <div className="glass-panel rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono text-[11px] uppercase tracking-wider text-sky-300">
              Current Roadmap Step
            </p>
            {activeMilestone ? (
              <Badge tone={isMilestoneCompleted(activeMilestone.id) ? "cyan" : "violet"}>
                {isMilestoneCompleted(activeMilestone.id) ? "Completed" : "In Progress"}
              </Badge>
            ) : null}
          </div>

          {!hydrated ? (
            <p className="text-xs text-[#8E96B2]">Loading roadmap context…</p>
          ) : !roadmap || !activeMilestone ? (
            <div className="space-y-3 text-xs text-[#A3AAC2]">
              <p>
                No active roadmap saved yet. Complete onboarding to automatically give the tutor your current milestone and practical exercise.
              </p>
              <ButtonLink href="/onboarding" variant="primary" size="sm" className="w-full">
                <Compass className="h-4 w-4" aria-hidden="true" />
                Start Onboarding
              </ButtonLink>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="tutor-milestone-select"
                  className="block text-[11px] text-[#7D85A1]"
                >
                  Choose milestone context
                </label>
                <select
                  id="tutor-milestone-select"
                  value={activeMilestone.id}
                  onChange={(event) => handleMilestoneSwitch(event.target.value)}
                  className="h-10 w-full rounded-xl border border-white/12 bg-[#08090F]/80 px-3 text-xs text-[#F4F5F8] focus:border-[#38BDF8]/60 focus:outline-none"
                >
                  {milestones.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.stageLabel}: {m.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2 border-t border-white/[0.07] pt-3">
                <p className="font-display text-sm font-bold text-[#F4F5F8]">
                  {activeMilestone.title}
                </p>
                <p className="text-xs leading-relaxed text-[#A3AAC2]">
                  {activeMilestone.summary}
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.07] bg-[#0B0D18]/80 p-3 space-y-1.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-pink-300">
                  Exercise
                </p>
                <p className="text-xs font-semibold text-[#F4F5F8]">
                  {activeMilestone.practicalExercise.title}
                </p>
                <p className="text-[11px] leading-relaxed text-[#A3AAC2]">
                  {activeMilestone.practicalExercise.instructions}
                </p>
              </div>

              <div className="space-y-2">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#7D85A1]">
                  Recommended Tools
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {activeMilestone.recommendedToolSlugs.map((slug) => {
                    const tool = getToolBySlug(slug);
                    if (!tool) return null;
                    return (
                      <Link
                        key={slug}
                        href={`/explore/${tool.slug}`}
                        className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-[#E2E6F2] hover:border-[#38BDF8]/40"
                      >
                        {tool.name}
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Starter Prompts */}
        <div className="glass-panel rounded-2xl p-5 space-y-2.5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#7D85A1]">
            Quick questions
          </p>
          {STARTER_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              disabled={sending}
              onClick={() => void sendMessage(prompt)}
              className="w-full rounded-xl border border-white/[0.08] bg-white/[0.025] px-3.5 py-2.5 text-left text-xs text-[#CFD5E6] transition-colors hover:border-[#8B5CF6]/45 hover:bg-[#8B5CF6]/10 disabled:opacity-50 cursor-pointer"
            >
              {prompt}
            </button>
          ))}
        </div>
      </aside>

      {/* Live Claude Conversation Panel */}
      <div className="glass-panel flex min-h-[540px] flex-col rounded-3xl p-6 sm:p-7 lg:col-span-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/16 text-violet-200">
              <MessageSquareCode className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-base font-bold text-[#F4F5F8]">
                Gemini Study Tutor
              </h2>
              <p className="text-xs text-[#8E96B2]">
                {activeMilestone
                  ? `Focused on ${activeMilestone.stageLabel}: ${activeMilestone.title}`
                  : "Server-side /api/tutor route (key stays private)"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {activeModel ? (
              <Badge tone="cyan">{activeModel}</Badge>
            ) : (
              <Badge tone="violet">Gemini Flash</Badge>
            )}
            {messages.length > 0 ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setMessages([]);
                  setError(null);
                }}
                aria-label="Reset conversation"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </Button>
            ) : null}
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 space-y-4 overflow-y-auto py-6">
          {messages.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/[0.12] bg-white/[0.02] p-6 space-y-2 text-sm text-[#A3AAC2]">
              <p className="flex items-center gap-2 font-medium text-[#F4F5F8]">
                <Sparkles className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                Ask anything about your current roadmap step
              </p>
              <p className="text-xs leading-relaxed">
                Pathly sends your selected milestone, learning objectives, and practical exercise to Gemini through the server-side{" "}
                <code className="rounded bg-white/[0.07] px-1.5 py-0.5 font-mono text-[11px] text-sky-200">
                  /api/tutor
                </code>{" "}
                route. Your Gemini API key never reaches the browser.
              </p>
            </div>
          ) : (
            messages.map((msg, idx) => (
              <div
                key={`${msg.role}-${idx}`}
                className={
                  msg.role === "user"
                    ? "ml-auto max-w-[85%] rounded-2xl rounded-tr-sm border border-white/10 bg-white/[0.06] p-4"
                    : "mr-auto max-w-[92%] rounded-2xl rounded-tl-sm border border-[#38BDF8]/25 bg-gradient-to-br from-[#8B5CF6]/12 via-[#111424]/85 to-[#38BDF8]/10 p-4"
                }
              >
                <p
                  className={
                    msg.role === "user"
                      ? "font-mono text-[10px] uppercase tracking-wider text-[#9CA3BC]"
                      : "flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-sky-300"
                  }
                >
                  {msg.role === "assistant" ? (
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                  ) : null}
                  {msg.role === "user" ? "You" : "Pathly Tutor"}
                </p>
                <div className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-[#E2E6F2]">
                  {msg.content}
                </div>
              </div>
            ))
          )}

          {sending ? (
            <div className="mr-auto inline-flex items-center gap-2 rounded-2xl border border-[#38BDF8]/25 bg-[#38BDF8]/10 px-4 py-3 text-xs text-sky-200">
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              Thinking with your roadmap context…
            </div>
          ) : null}

          {error ? (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-amber-300/30 bg-amber-300/10 px-4 py-3 text-xs leading-relaxed text-amber-100"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          ) : null}

          <div ref={scrollEndRef} />
        </div>

        {/* Composer */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-2.5 border-t border-white/[0.08] pt-4 sm:flex-row"
        >
          <label htmlFor="tutor-draft" className="sr-only">
            Ask Pathly Tutor a question
          </label>
          <input
            id="tutor-draft"
            type="text"
            value={draft}
            disabled={sending}
            onChange={(event) => setDraft(event.target.value)}
            placeholder={
              activeMilestone
                ? `Ask about "${activeMilestone.title}"…`
                : "Ask a follow-up question about your AI learning path…"
            }
            className="h-11 flex-1 rounded-xl border border-white/12 bg-[#08090F]/80 px-4 text-sm text-[#F4F5F8] placeholder:text-[#7D85A1] focus:border-[#38BDF8]/60 focus:outline-none disabled:opacity-60"
          />
          <Button
            type="submit"
            variant="primary"
            size="md"
            disabled={sending || !draft.trim()}
          >
            {sending ? "Sending…" : "Send"}
            <Send className="h-4 w-4" aria-hidden="true" />
          </Button>
        </form>
      </div>
    </div>
  );
}
