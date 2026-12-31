import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { OnboardingClient } from "@/components/app-views/onboarding-client";

export const metadata: Metadata = {
  title: "Onboarding",
  description:
    "Personalise your AI learning roadmap by selecting your career goal, skill level, interests, and daily learning time.",
};

export default function OnboardingPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#08090F]">
      <Navbar />
      <main
        id="main-content"
        className="mx-auto w-full max-w-5xl flex-1 px-5 pt-28 pb-20 sm:px-8 sm:pt-32 space-y-8"
      >
        <div className="mx-auto max-w-2xl text-center space-y-3">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-violet-300">
            Student Onboarding
          </p>
          <h1 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-[#F4F5F8] sm:text-4xl">
            Build your personalised roadmap
          </h1>
          <p className="text-base text-[#A3AAC2]">
            Answer four quick questions and Pathly will assemble your tailored
            learning path, tool recommendations, and daily study pace.
          </p>
        </div>

        <OnboardingClient />
      </main>
      <Footer />
    </div>
  );
}
