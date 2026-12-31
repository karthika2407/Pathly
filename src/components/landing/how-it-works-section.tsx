import { HOW_IT_WORKS_STEPS } from "@/data/platform";
import { getAccentClasses } from "@/lib/cn";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="How Pathly Works"
          title="From tool overload to repeatable skill"
          description="Four connected stages help students move deliberately from discovering an AI workflow to publishing verifiable output."
          align="center"
          accent="violet"
        />

        <div className="relative mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {/* Subtle connecting rail on large screens */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-11 left-[12%] right-[12%] hidden h-px bg-gradient-to-r from-[#8B5CF6]/40 via-[#38BDF8]/40 to-[#EC4899]/40 lg:block"
          />

          {HOW_IT_WORKS_STEPS.map((item, index) => {
            const tone = getAccentClasses(item.accent);
            return (
              <Reveal key={item.step} delay={index * 0.06} className="h-full">
                <div className="glass-card relative flex h-full flex-col rounded-2xl p-6">
                  <div className="relative z-10 flex items-center justify-between">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${tone.border} bg-[#0B0D17] font-mono text-xs font-semibold ${tone.text}`}
                    >
                      {item.step}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${tone.dot}`}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-6 font-display text-lg font-semibold tracking-[-0.02em] text-[#F4F5F8]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A3AAC2]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
