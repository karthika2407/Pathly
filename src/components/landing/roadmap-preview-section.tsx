"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";
import { useState } from "react";
import { CAREER_ROADMAPS } from "@/data/roadmaps";
import { getToolBySlug } from "@/data/tools";
import { cn, getAccentClasses } from "@/lib/cn";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";

export function RoadmapPreviewSection() {
  const [activeId, setActiveId] = useState(CAREER_ROADMAPS[0].id);
  const activeRoadmap =
    CAREER_ROADMAPS.find((roadmap) => roadmap.id === activeId) ?? CAREER_ROADMAPS[0];
  const tone = getAccentClasses(activeRoadmap.accent);

  return (
    <section
      id="roadmap-preview"
      aria-labelledby="roadmap-heading"
      className="relative border-t border-white/[0.06] bg-[#0A0C14]/55 py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Personalised Roadmap"
            title="A learning arc built around your target role"
            description="Select your career goal, skill level, and daily pace to generate an interactive roadmap tailored to the work you want to ship."
            accent="cyan"
          />

          <div
            role="tablist"
            aria-label="Sample career roadmap tracks"
            className="flex flex-wrap gap-2 rounded-2xl border border-white/[0.08] bg-[#0D101B]/80 p-1.5"
          >
            {CAREER_ROADMAPS.map((roadmap) => {
              const selected = roadmap.id === activeId;
              return (
                <button
                  key={roadmap.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(roadmap.id)}
                  className={cn(
                    "relative rounded-xl px-4 py-2 text-xs font-medium transition-colors sm:text-sm cursor-pointer",
                    selected
                      ? "bg-white/[0.1] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]"
                      : "text-[#9CA3BC] hover:text-white",
                  )}
                >
                  {roadmap.title}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeRoadmap.id}
            role="tabpanel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 grid gap-6 lg:grid-cols-12"
          >
            {/* Track Summary Panel */}
            <div className="glass-panel flex flex-col justify-between rounded-3xl p-7 lg:col-span-4">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <Badge tone={activeRoadmap.accent}>Blueprint Track</Badge>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#7D85A1]">
                    4 stages
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold tracking-[-0.025em] text-[#F4F5F8]">
                    {activeRoadmap.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#8E96B2]">
                    Designed for: {activeRoadmap.audience}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-[#A3AAC2]">
                  {activeRoadmap.summary}
                </p>

                <div className="space-y-2.5 border-t border-white/[0.08] pt-5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#7D85A1]">
                    Target outcomes
                  </p>
                  <ul className="space-y-2">
                    {activeRoadmap.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-2.5 text-sm text-[#CFD5E6]"
                      >
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${tone.text}`}
                          aria-hidden="true"
                        />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-4">
                <ButtonLink href="/roadmap" variant="secondary" size="md" className="w-full">
                  Explore full roadmap view
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>

            {/* Stage Timeline */}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {activeRoadmap.steps.map((step, index) => (
                <div
                  key={step.id}
                  className="glass-card flex flex-col justify-between rounded-2xl p-6"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[11px] font-semibold uppercase tracking-wider ${tone.text}`}
                      >
                        {step.phase} · {step.durationLabel}
                      </span>
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] font-mono text-[10px] text-[#A3AAC2]">
                        {index + 1}
                      </span>
                    </div>

                    <h4 className="font-display text-lg font-semibold tracking-[-0.02em] text-[#F4F5F8]">
                      {step.title}
                    </h4>

                    <p className="text-sm leading-relaxed text-[#A3AAC2]">
                      {step.focus}
                    </p>
                  </div>

                  <div className="mt-5 space-y-3 border-t border-white/[0.07] pt-4">
                    <div className="flex items-start gap-2 text-xs text-[#C8CEE2]">
                      <Layers
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7D85A1]"
                        aria-hidden="true"
                      />
                      <span>
                        <span className="text-[#7D85A1]">Deliverable: </span>
                        {step.deliverable}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {step.recommendedToolSlugs.map((slug) => {
                        const tool = getToolBySlug(slug);
                        if (!tool) return null;
                        return (
                          <Link
                            key={slug}
                            href={`/explore/${tool.slug}`}
                            className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-[11px] font-medium text-[#D6DBE9] transition-colors hover:border-[#38BDF8]/40 hover:text-white"
                          >
                            {tool.name}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
