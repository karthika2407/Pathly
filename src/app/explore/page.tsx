import type { Metadata } from "next";
import { Suspense } from "react";
import { AI_TOOLS, CATALOGUE_VERIFICATION_NOTE } from "@/data/tools";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { PhaseNotice } from "@/components/ui/phase-notice";
import { ExploreClient } from "@/components/app-views/explore-client";

export const metadata: Metadata = {
  title: "Explore AI Tools",
  description:
    "Discover, filter, bookmark, and compare 32 curated AI tools across eight student task categories.",
};

export default function ExplorePage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#08090F]">
      <Navbar />
      <main
        id="main-content"
        className="mx-auto w-full max-w-7xl flex-1 px-5 pt-28 pb-20 sm:px-8 sm:pt-32"
      >
        <div className="max-w-2xl space-y-3">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-sky-300">
            AI Tool Discovery Engine
          </p>
          <h1 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-[#F4F5F8] sm:text-4xl">
            Explore {AI_TOOLS.length} AI tools by task
          </h1>
          <p className="text-base leading-relaxed text-[#A3AAC2]">
            Filter by category, difficulty, or access model. Bookmark favorites to
            your dashboard and compare tools side by side.
          </p>
        </div>

        <PhaseNotice
          phase="Verification Note"
          title="Always verify live plans & limits"
          description={CATALOGUE_VERIFICATION_NOTE}
          className="mt-7 mb-8"
        />

        <Suspense
          fallback={
            <div className="glass-panel rounded-2xl p-8 text-sm text-[#A3AAC2]">
              Loading tool directory…
            </div>
          }
        >
          <ExploreClient />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
