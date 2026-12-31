"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { TOOL_CATEGORIES } from "@/data/categories";
import { CAREER_GOALS, DAILY_TIME_OPTIONS, getCareerGoalById } from "@/data/goals";
import { cn, getAccentClasses } from "@/lib/cn";
import type { CareerGoalId, CategorySlug, SkillLevel } from "@/types/pathly";
import { usePathlyStore } from "@/components/providers/pathly-store-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CategoryIcon } from "@/components/ui/category-icon";

const LEVELS: Array<{ id: SkillLevel; title: string; description: string }> = [
  {
    id: "Beginner",
    title: "Beginner",
    description: "I want clear fundamentals, safe habits, and guided first exercises.",
  },
  {
    id: "Intermediate",
    title: "Intermediate",
    description: "I use AI tools occasionally and want deeper project workflows.",
  },
  {
    id: "Advanced",
    title: "Advanced",
    description: "I want rigorous evaluation, automation, and portfolio polish.",
  },
];

const STEP_LABELS = [
  "Career goal",
  "Skill level",
  "Interests",
  "Daily time",
];

export function OnboardingClient() {
  const router = useRouter();
  const { profile, authUser, syncMode, saveOnboardingAndGenerate } = usePathlyStore();

  const [step, setStep] = useState(1);
  const [name, setName] = useState(profile?.name ?? "");
  const [careerGoal, setCareerGoal] = useState<CareerGoalId | "">(
    profile?.careerGoal ?? "",
  );
  const [skillLevel, setSkillLevel] = useState<SkillLevel | "">(
    profile?.skillLevel ?? "",
  );
  const [interests, setInterests] = useState<CategorySlug[]>(
    profile?.interests ?? [],
  );
  const [dailyMinutes, setDailyMinutes] = useState<number>(
    profile?.dailyMinutes ?? 30,
  );
  const [error, setError] = useState<string | null>(null);

  function toggleInterest(slug: CategorySlug) {
    setError(null);
    setInterests((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug],
    );
  }

  function validateStep(currentStep: number): boolean {
    if (currentStep === 1 && !careerGoal) {
      setError("Please select a career goal to continue.");
      return false;
    }
    if (currentStep === 2 && !skillLevel) {
      setError("Please select your current skill level.");
      return false;
    }
    if (currentStep === 3 && interests.length === 0) {
      setError("Select at least one area of interest to tailor your roadmap.");
      return false;
    }
    if (currentStep === 4 && (!dailyMinutes || dailyMinutes < 15)) {
      setError("Choose a daily learning pace between 15 and 90 minutes.");
      return false;
    }
    setError(null);
    return true;
  }

  function handleNext() {
    if (!validateStep(step)) return;
    setStep((prev) => Math.min(4, prev + 1));
  }

  function handleJumpToStep(target: number) {
    if (target < step) {
      setError(null);
      setStep(target);
      return;
    }
    // Validate intermediate steps before skipping forward
    for (let s = 1; s < target; s += 1) {
      if (!validateStep(s)) return;
    }
    setError(null);
    setStep(target);
  }

  function handleGenerate() {
    if (!validateStep(1)) {
      setStep(1);
      return;
    }
    if (!validateStep(2)) {
      setStep(2);
      return;
    }
    if (!validateStep(3)) {
      setStep(3);
      return;
    }
    if (!validateStep(4)) {
      setStep(4);
      return;
    }

    saveOnboardingAndGenerate({
      name: name.trim() || undefined,
      careerGoal: careerGoal as CareerGoalId,
      skillLevel: skillLevel as SkillLevel,
      interests,
      dailyMinutes,
    });

    router.push("/dashboard");
  }

  const chosenGoal = careerGoal ? getCareerGoalById(careerGoal) : undefined;
  const progressPercent = (step / 4) * 100;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Progress Bar & Stepper */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs text-[#8E96B2]">
          <span className="font-mono uppercase tracking-wider text-sky-300">
            Step {step} of 4 · {STEP_LABELS[step - 1]}
          </span>
          <span className="font-mono">{Math.round(progressPercent)}%</span>
        </div>
        <div
          className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]"
          role="progressbar"
          aria-valuenow={step}
          aria-valuemin={1}
          aria-valuemax={4}
          aria-label="Onboarding progress"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] via-[#38BDF8] to-[#EC4899] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <div className="grid grid-cols-4 gap-2 pt-1">
          {STEP_LABELS.map((label, idx) => {
            const num = idx + 1;
            const active = num === step;
            const done = num < step;
            return (
              <button
                key={label}
                type="button"
                onClick={() => handleJumpToStep(num)}
                className={cn(
                  "rounded-lg border px-2 py-1.5 text-center text-[11px] font-medium transition-colors cursor-pointer",
                  active
                    ? "border-[#8B5CF6]/50 bg-[#8B5CF6]/18 text-white"
                    : done
                      ? "border-[#38BDF8]/30 bg-[#38BDF8]/10 text-sky-200"
                      : "border-white/[0.06] bg-white/[0.02] text-[#7D85A1] hover:text-white",
                )}
              >
                {num}. {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Step Card */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8">
        {step === 1 ? (
          <div className="space-y-6">
            <div className="space-y-2">
              <Badge tone="violet">Step 1 of 4</Badge>
              <h2 className="font-display text-2xl font-bold tracking-[-0.025em] text-[#F4F5F8]">
                What&apos;s your primary career goal?
              </h2>
              <p className="text-sm text-[#A3AAC2]">
                Choose one focus so Pathly can tailor your milestones, exercises, and tool stack.
              </p>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="student-name"
                className="block text-xs font-medium text-[#C8CEE2]"
              >
                Your first name (optional)
              </label>
              <input
                id="student-name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="e.g. Maya"
                maxLength={50}
                className="h-11 w-full rounded-xl border border-white/12 bg-[#08090F]/80 px-3.5 text-sm text-[#F4F5F8] placeholder:text-[#7D85A1] focus:border-[#38BDF8]/60 focus:outline-none sm:max-w-xs"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {CAREER_GOALS.map((goal) => {
                const selected = careerGoal === goal.id;
                const tone = getAccentClasses(goal.accent);
                return (
                  <button
                    key={goal.id}
                    type="button"
                    onClick={() => {
                      setCareerGoal(goal.id);
                      setError(null);
                      // Pre-seed relevant interests if none picked yet
                      if (interests.length === 0) {
                        setInterests([...goal.primaryCategories]);
                      }
                    }}
                    aria-pressed={selected}
                    className={cn(
                      "flex flex-col justify-between rounded-2xl border p-4 text-left transition-all cursor-pointer",
                      selected
                        ? `${tone.border} ${tone.bgSoft} shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]`
                        : "border-white/[0.08] bg-white/[0.02] hover:border-white/22",
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-display text-base font-semibold text-[#F4F5F8]">
                        {goal.label}
                      </p>
                      <CheckCircle2
                        className={cn(
                          "mt-0.5 h-4 w-4 shrink-0 transition-opacity",
                          selected ? `${tone.text} opacity-100` : "opacity-20 text-white",
                        )}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#A3AAC2]">
                      {goal.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="space-y-6">
            <div className="space-y-2">
              <Badge tone="cyan">Step 2 of 4</Badge>
              <h2 className="font-display text-2xl font-bold tracking-[-0.025em] text-[#F4F5F8]">
                Select your current AI skill level
              </h2>
              <p className="text-sm text-[#A3AAC2]">
                This tunes milestone depth, prerequisites, and estimated study hours.
              </p>
            </div>

            <div className="grid gap-3.5">
              {LEVELS.map((item) => {
                const selected = skillLevel === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSkillLevel(item.id);
                      setError(null);
                    }}
                    aria-pressed={selected}
                    className={cn(
                      "flex items-center justify-between gap-4 rounded-2xl border p-5 text-left transition-all cursor-pointer",
                      selected
                        ? "border-[#38BDF8]/45 bg-[#38BDF8]/12"
                        : "border-white/[0.08] bg-white/[0.02] hover:border-white/22",
                    )}
                  >
                    <div>
                      <p className="font-display text-base font-semibold text-[#F4F5F8]">
                        {item.title}
                      </p>
                      <p className="mt-1 text-sm text-[#A3AAC2]">
                        {item.description}
                      </p>
                    </div>
                    <CheckCircle2
                      className={cn(
                        "h-5 w-5 shrink-0",
                        selected ? "text-[#38BDF8]" : "text-white/20",
                      )}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="space-y-6">
            <div className="space-y-2">
              <Badge tone="pink">Step 3 of 4</Badge>
              <h2 className="font-display text-2xl font-bold tracking-[-0.025em] text-[#F4F5F8]">
                Which AI task areas interest you most?
              </h2>
              <p className="text-sm text-[#A3AAC2]">
                Select at least one category. We prioritize matching tools in your roadmap and dashboard.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {TOOL_CATEGORIES.map((category) => {
                const active = interests.includes(category.slug);
                const tone = getAccentClasses(category.accent);
                return (
                  <button
                    key={category.slug}
                    type="button"
                    onClick={() => toggleInterest(category.slug)}
                    aria-pressed={active}
                    className={cn(
                      "flex items-center gap-3 rounded-xl border p-3.5 text-left transition-colors cursor-pointer",
                      active
                        ? `${tone.border} ${tone.bgSoft}`
                        : "border-white/[0.08] bg-white/[0.02] hover:border-white/22",
                    )}
                  >
                    <span
                      className={cn(
                        "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#0B0D17]",
                        active ? tone.text : "text-[#8E96B2]",
                      )}
                    >
                      <CategoryIcon name={category.iconName} className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#F4F5F8]">
                        {category.name}
                      </p>
                      <p className="truncate text-xs text-[#8E96B2]">
                        {category.shortLabel}
                      </p>
                    </div>
                    <CheckCircle2
                      className={cn(
                        "h-4 w-4 shrink-0",
                        active ? tone.text : "text-white/15",
                      )}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}

        {step === 4 ? (
          <div className="space-y-6">
            <div className="space-y-2">
              <Badge tone="violet">Step 4 of 4</Badge>
              <h2 className="font-display text-2xl font-bold tracking-[-0.025em] text-[#F4F5F8]">
                How much time can you learn each day?
              </h2>
              <p className="text-sm text-[#A3AAC2]">
                Your roadmap calculates realistic milestone timelines around this daily commitment.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {DAILY_TIME_OPTIONS.map((option) => {
                const selected = dailyMinutes === option.minutes;
                return (
                  <button
                    key={option.minutes}
                    type="button"
                    onClick={() => {
                      setDailyMinutes(option.minutes);
                      setError(null);
                    }}
                    aria-pressed={selected}
                    className={cn(
                      "rounded-2xl border p-4 text-left transition-all cursor-pointer",
                      selected
                        ? "border-[#8B5CF6]/50 bg-[#8B5CF6]/18"
                        : "border-white/[0.08] bg-white/[0.02] hover:border-white/22",
                    )}
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#F4F5F8]">
                      <Clock
                        className={cn(
                          "h-4 w-4",
                          selected ? "text-violet-300" : "text-[#7D85A1]",
                        )}
                        aria-hidden="true"
                      />
                      {option.label}
                    </div>
                    <p className="mt-1 text-xs text-[#8E96B2]">{option.hint}</p>
                  </button>
                );
              })}
            </div>

            {/* Summary Review */}
            <div className="rounded-2xl border border-white/[0.1] bg-[#0B0D18]/90 p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-medium text-sky-300">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ready to build your roadmap</span>
              </div>
              <dl className="grid gap-3 text-sm sm:grid-cols-3">
                <div>
                  <dt className="text-xs text-[#7D85A1]">Career goal</dt>
                  <dd className="mt-0.5 font-medium text-[#F4F5F8]">
                    {chosenGoal?.label ?? "Not selected"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#7D85A1]">Skill level</dt>
                  <dd className="mt-0.5 font-medium text-[#F4F5F8]">
                    {skillLevel || "Not selected"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#7D85A1]">Focus & pace</dt>
                  <dd className="mt-0.5 font-medium text-[#F4F5F8]">
                    {interests.length} interests · {dailyMinutes}m/day
                  </dd>
                </div>
              </dl>
              <p className="text-[11px] text-[#7D85A1]">
                {syncMode === "supabase" && authUser
                  ? `Saves directly to your Supabase account (${authUser.email}).`
                  : "Saves locally now — sign in anytime to sync this roadmap to your Supabase account."}
              </p>
            </div>
          </div>
        ) : null}

        {error ? (
          <div
            role="alert"
            className="mt-6 flex items-center gap-2 rounded-xl border border-pink-400/35 bg-pink-500/12 px-4 py-3 text-xs font-medium text-pink-100"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        ) : null}

        {/* Actions */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-6">
          {step > 1 ? (
            <Button
              variant="secondary"
              size="md"
              onClick={() => {
                setError(null);
                setStep((s) => s - 1);
              }}
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back
            </Button>
          ) : (
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm text-[#A3AAC2] hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Return home
            </Link>
          )}

          {step < 4 ? (
            <Button variant="primary" size="md" onClick={handleNext}>
              Continue
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          ) : (
            <Button variant="primary" size="md" onClick={handleGenerate}>
              Generate My Roadmap
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
