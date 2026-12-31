"use client";

import { motion } from "framer-motion";
import { ArrowRight, Compass, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { HeroOrbitalVisual } from "@/components/landing/hero-orbital-visual";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32"
    >
      {/* Background atmospheric depth & grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="pathly-grid pathly-grid-mask absolute inset-0 opacity-85" />
        <div className="absolute -top-36 left-[-8%] h-[540px] w-[620px] rounded-full bg-[#8B5CF6]/[0.16] blur-[140px]" />
        <div className="absolute top-12 right-[-6%] h-[480px] w-[580px] rounded-full bg-[#38BDF8]/[0.11] blur-[140px]" />
        <div className="absolute bottom-0 left-1/2 h-[220px] w-[720px] -translate-x-1/2 rounded-full bg-[#EC4899]/[0.07] blur-[120px]" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Copy Column */}
        <div className="space-y-8 lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-md"
          >
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#8B5CF6]/20 text-violet-300">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
            </span>
            <span className="text-xs font-medium text-[#D2D7E8]">
              AI learning platform for students
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5"
          >
            <h1
              id="hero-heading"
              className="font-display text-4xl font-extrabold tracking-[-0.04em] text-[#F4F5F8] sm:text-5xl lg:text-[4.15rem] lg:leading-[1.04]"
            >
              Master AI.{" "}
              <span className="block text-gradient-brand">
                Build Your Future.
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#A3AAC2] sm:text-lg">
              Cut through endless AI directories. Discover practical tools by
              task, follow a structured career roadmap, practice with a guided AI
              tutor, and ship portfolio artifacts that prove what you can build.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <ButtonLink href="/onboarding" variant="primary" size="lg">
              Start Learning
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/explore" variant="secondary" size="lg">
              <Compass className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
              Explore AI Tools
            </ButtonLink>
          </motion.div>

          {/* Grounded platform highlights (no fabricated metrics or user stats) */}
          <motion.dl
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-3 gap-5 border-t border-white/[0.08] pt-6 sm:max-w-lg"
          >
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[#7D85A1]">
                Categories
              </dt>
              <dd className="mt-1 font-display text-xl font-bold text-[#F4F5F8] sm:text-2xl">
                8 tracks
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[#7D85A1]">
                AI Tools
              </dt>
              <dd className="mt-1 font-display text-xl font-bold text-[#F4F5F8] sm:text-2xl">
                32 curated
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[#7D85A1]">
                Focus
              </dt>
              <dd className="mt-1 font-display text-xl font-bold text-[#F4F5F8] sm:text-2xl">
                Artifact-first
              </dd>
            </div>
          </motion.dl>
        </div>

        {/* Visual Column */}
        <div className="relative lg:col-span-6">
          <HeroOrbitalVisual />
        </div>
      </div>
    </section>
  );
}
