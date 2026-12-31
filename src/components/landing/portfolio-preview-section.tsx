import { ArrowRight, CheckCircle2, CircleDashed, FolderKanban } from "lucide-react";
import { PORTFOLIO_BLUEPRINT_ITEMS } from "@/data/platform";
import { getAccentClasses } from "@/lib/cn";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const PROGRESS_STRUCTURE = [
  { label: "Goal & track selection", phase: "Step 01" },
  { label: "Saved AI tool stack", phase: "Step 02" },
  { label: "Milestone exercises done", phase: "Step 03" },
  { label: "Portfolio artifacts shared", phase: "Step 04" },
];

export function PortfolioPreviewSection() {
  return (
    <section
      id="portfolio-preview"
      aria-labelledby="portfolio-heading"
      className="relative border-t border-white/[0.06] bg-[#0A0C14]/55 py-20 sm:py-28"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <SectionHeading
            eyebrow="Portfolio & Progress"
            title="Show what you built, not just what you watched"
            description="Pathly turns completed milestones into structured portfolio artifacts—pairing tool choice, prompts, and final deliverables in one clean layout."
            accent="violet"
          />

          <ul className="space-y-3 pt-2">
            {[
              "Pair each artifact with tool choice, prompts, and tradeoffs",
              "Keep cited research memos and captioned 90s demos side by side",
              "Share a dedicated public link with privacy controls",
            ].map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-sm text-[#C8CEE2]"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-3 pt-2">
            <ButtonLink href="/portfolio" variant="primary" size="md">
              Explore portfolio layout
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/dashboard" variant="secondary" size="md">
              Open dashboard
            </ButtonLink>
          </div>
        </div>

        <Reveal className="lg:col-span-7">
          <div className="glass-panel rounded-3xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/12 text-[#38BDF8]">
                  <FolderKanban className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-base font-bold text-[#F4F5F8]">
                    Student Showcase Blueprint
                  </p>
                  <p className="text-xs text-[#7D85A1]">
                    Structured slots ready for your finished project artifacts
                  </p>
                </div>
              </div>
              <Badge tone="neutral">Portfolio Layout</Badge>
            </div>

            {/* Artifact slot blueprint */}
            <div className="mt-6 grid gap-3.5 sm:grid-cols-3">
              {PORTFOLIO_BLUEPRINT_ITEMS.map((item) => {
                const tone = getAccentClasses(item.accent);
                return (
                  <div
                    key={item.slot}
                    className="flex flex-col justify-between rounded-2xl border border-dashed border-white/[0.14] bg-white/[0.02] p-4"
                  >
                    <div>
                      <span
                        className={`font-mono text-[10px] uppercase tracking-wider ${tone.text}`}
                      >
                        {item.slot}
                      </span>
                      <h3 className="mt-2 font-display text-sm font-semibold text-[#F4F5F8]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#8E96B2]">
                        {item.category}
                      </p>
                    </div>
                    <p className="mt-4 border-t border-white/[0.06] pt-2.5 font-mono text-[10px] text-[#7D85A1]">
                      {item.format}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Honest progress checklist (not fake 78% bars!) */}
            <div className="mt-6 rounded-2xl border border-white/[0.08] bg-[#0B0D18]/80 p-5">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#9CA3BC]">
                  Learning Progress Architecture
                </p>
                <span className="font-mono text-[11px] text-[#7D85A1]">
                  4 stages
                </span>
              </div>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {PROGRESS_STRUCTURE.map((step) => (
                  <div
                    key={step.label}
                    className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5 text-xs"
                  >
                    <span className="flex items-center gap-2 text-[#B8C0D6]">
                      <CircleDashed
                        className="h-3.5 w-3.5 text-[#7D85A1]"
                        aria-hidden="true"
                      />
                      {step.label}
                    </span>
                    <span className="font-mono text-[10px] text-[#7D85A1]">
                      {step.phase}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
