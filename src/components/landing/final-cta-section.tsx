import { ArrowRight, Compass } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function FinalCtaSection() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="glass-panel relative overflow-hidden rounded-[2rem] px-6 py-16 text-center sm:px-12 sm:py-20">
            {/* Restrained architectural glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10"
            >
              <div className="pathly-grid pathly-grid-mask absolute inset-0 opacity-50" />
              <div className="absolute -top-28 left-1/4 h-72 w-72 rounded-full bg-[#8B5CF6]/22 blur-[100px]" />
              <div className="absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-[#38BDF8]/18 blur-[100px]" />
              <div className="absolute top-1/2 left-1/2 h-40 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#EC4899]/10 blur-[90px]" />
            </div>

            <span className="inline-flex items-center rounded-full border border-white/14 bg-white/[0.05] px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-sky-300">
              Start with clarity
            </span>

            <h2
              id="cta-heading"
              className="mx-auto mt-6 max-w-2xl font-display text-3xl font-extrabold tracking-[-0.035em] text-[#F4F5F8] sm:text-5xl sm:leading-[1.08]"
            >
              Stop collecting bookmarks.{" "}
              <span className="text-gradient-brand">Start building skill.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#A3AAC2]">
              Explore 32 curated AI tools across eight task categories, generate your
              personalised career roadmap, and turn daily practice into real portfolio work.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <ButtonLink href="/onboarding" variant="primary" size="lg">
                Start Learning
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/explore" variant="secondary" size="lg">
                <Compass className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                Explore AI Tools
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
