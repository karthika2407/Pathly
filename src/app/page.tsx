import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/landing/hero-section";
import { CategoriesSection } from "@/components/landing/categories-section";
import { FeaturedToolsSection } from "@/components/landing/featured-tools-section";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";
import { RoadmapPreviewSection } from "@/components/landing/roadmap-preview-section";
import { TutorTasksSection } from "@/components/landing/tutor-tasks-section";
import { PortfolioPreviewSection } from "@/components/landing/portfolio-preview-section";
import { FinalCtaSection } from "@/components/landing/final-cta-section";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#08090F]">
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <CategoriesSection />
        <FeaturedToolsSection />
        <HowItWorksSection />
        <RoadmapPreviewSection />
        <TutorTasksSection />
        <PortfolioPreviewSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
}
