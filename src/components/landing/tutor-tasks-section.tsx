import Link from "next/link";
import {
  ArrowRight,
  Clock,
  MessageSquareCode,
  Sparkles,
  Wrench,
} from "lucide-react";
import { PRACTICAL_TASKS, TUTOR_PREVIEW_EXCHANGE } from "@/data/platform";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function TutorTasksSection() {
  const previewTasks = PRACTICAL_TASKS.slice(0, 3);

  return (
    <section
      id="tutor-and-tasks"
      aria-labelledby="tutor-heading"
      className="relative py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Tutor & Practical Learning"
          title="Guided coaching paired with real assignments"
          description="Explore how Pathly pairs structured reasoning feedback with hands-on practical briefs designed to build real artifacts."
          accent="pink"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* AI Tutor Preview Card */}
          <Reveal className="lg:col-span-6">
            <div className="glass-panel relative flex h-full flex-col overflow-hidden rounded-3xl p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-[#8B5CF6]/18 blur-[80px]"
              />

              <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-5">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/16 text-violet-200">
                    <MessageSquareCode className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#F4F5F8]">
                      AI Study Tutor
                    </h3>
                    <p className="text-xs text-[#8E96B2]">
                      Guided Socratic coaching · Preview interface
                    </p>
                  </div>
                </div>
                <Badge tone="violet">Interactive Sample</Badge>
              </div>

              <div className="relative mt-6 flex-1 space-y-4">
                {TUTOR_PREVIEW_EXCHANGE.map((entry) => (
                  <div
                    key={entry.role}
                    className={
                      entry.role === "student"
                        ? "ml-auto max-w-[90%] rounded-2xl rounded-tr-sm border border-white/10 bg-white/[0.06] p-4"
                        : "mr-auto max-w-[95%] rounded-2xl rounded-tl-sm border border-[#8B5CF6]/25 bg-gradient-to-br from-[#8B5CF6]/12 via-[#111424]/85 to-[#38BDF8]/8 p-4"
                    }
                  >
                    <p className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#9CA3BC]">
                      {entry.role === "tutor" ? (
                        <Sparkles
                          className="h-3 w-3 text-[#38BDF8]"
                          aria-hidden="true"
                        />
                      ) : null}
                      {entry.label}
                    </p>
                    <p className="text-sm leading-relaxed text-[#E2E6F2]">
                      {entry.message}
                    </p>
                    {"chips" in entry && entry.chips ? (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {entry.chips.map((chip) => (
                          <span
                            key={chip}
                            className="rounded-full border border-[#38BDF8]/25 bg-[#38BDF8]/10 px-2.5 py-0.5 text-[11px] font-medium text-sky-200"
                          >
                            {chip}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>

              <div className="relative mt-6 flex items-center justify-between border-t border-white/[0.08] pt-5">
                <span className="text-xs text-[#7D85A1]">
                  Prompts focus on reasoning, not copy-paste answers.
                </span>
                <ButtonLink href="/tutor" variant="ghost" size="sm">
                  Open Tutor preview
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
          </Reveal>

          {/* Practical Assignments Preview Card */}
          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="glass-panel relative flex h-full flex-col overflow-hidden rounded-3xl p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-[#EC4899]/14 blur-[80px]"
              />

              <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-5">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#EC4899]/35 bg-[#EC4899]/14 text-pink-200">
                    <Wrench className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#F4F5F8]">
                      Practical Assignments
                    </h3>
                    <p className="text-xs text-[#8E96B2]">
                      Hands-on briefs tied to every learning milestone
                    </p>
                  </div>
                </div>
                <Badge tone="pink">Blueprint</Badge>
              </div>

              <div className="relative mt-6 flex-1 space-y-3.5">
                {previewTasks.map((task) => (
                  <Link
                    key={task.id}
                    href="/tasks"
                    className="group block rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 transition-all duration-200 hover:border-white/20 hover:bg-white/[0.05]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="font-display text-[15px] font-semibold text-[#F4F5F8] group-hover:text-pink-200 transition-colors">
                        {task.title}
                      </h4>
                      <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-[#8E96B2]">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {task.estimatedTime}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A3AAC2]">
                      {task.summary}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px]">
                      <Badge tone="neutral">{task.level}</Badge>
                      <span className="text-[#7D85A1]">
                        Output:{" "}
                        <span className="text-[#C8CEE2]">
                          {task.artifactProduced}
                        </span>
                      </span>
                    </div>
                  </Link>
                ))}
              </div>

              <div className="relative mt-6 flex items-center justify-between border-t border-white/[0.08] pt-5">
                <span className="text-xs text-[#7D85A1]">
                  Every task produces a portfolio-ready artifact.
                </span>
                <ButtonLink href="/tasks" variant="ghost" size="sm">
                  Browse task briefs
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
