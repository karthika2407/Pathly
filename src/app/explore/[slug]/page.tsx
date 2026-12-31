import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ClipboardCheck,
  Lightbulb,
  Target,
  Terminal,
} from "lucide-react";
import { getCategoryBySlug } from "@/data/categories";
import { AI_TOOLS, getRelatedTools, getToolBySlug } from "@/data/tools";
import { getAccentClasses } from "@/lib/cn";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Badge } from "@/components/ui/badge";
import { CategoryIcon } from "@/components/ui/category-icon";
import { PhaseNotice } from "@/components/ui/phase-notice";
import { ToolDetailActions } from "@/components/app-views/tool-detail-actions";

export function generateStaticParams() {
  return AI_TOOLS.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata(
  props: PageProps<"/explore/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const tool = getToolBySlug(slug);
  if (!tool) {
    return { title: "Tool Not Found" };
  }
  return {
    title: tool.name,
    description: tool.tagline,
  };
}

export default async function ToolDetailsPage(
  props: PageProps<"/explore/[slug]">,
) {
  const { slug } = await props.params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    notFound();
  }

  const category = getCategoryBySlug(tool.category);
  const related = getRelatedTools(tool, 3);
  const tone = getAccentClasses(tool.accent);

  return (
    <div className="relative flex min-h-screen flex-col bg-[#08090F]">
      <Navbar />
      <main
        id="main-content"
        className="mx-auto w-full max-w-6xl flex-1 px-5 pt-28 pb-20 sm:px-8 sm:pt-32 space-y-10"
      >
        <Link
          href="/explore"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#A3AAC2] transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to AI Tool Discovery
        </Link>

        {/* Hero Header Card */}
        <section className="glass-panel rounded-3xl p-7 sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="space-y-5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl border ${tone.border} ${tone.bgSoft} ${tone.text}`}
                >
                  {category ? (
                    <CategoryIcon name={category.iconName} className="h-7 w-7" />
                  ) : null}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-[#F4F5F8] sm:text-4xl">
                      {tool.name}
                    </h1>
                    <Badge
                      tone={
                        tool.pricingModel === "Free"
                          ? "cyan"
                          : tool.pricingModel === "Paid"
                            ? "pink"
                            : "violet"
                      }
                    >
                      {tool.pricingModel}
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm text-[#8E96B2]">
                    By {tool.provider}
                  </p>
                </div>
              </div>

              <p className="text-lg font-medium leading-relaxed text-[#E2E6F2]">
                {tool.tagline}
              </p>

              <p className="text-sm leading-relaxed text-[#A3AAC2]">
                {tool.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {category ? (
                  <Badge tone={tool.accent}>{category.name}</Badge>
                ) : null}
                <Badge tone="neutral">{tool.level}</Badge>
                {tool.tags.map((tag) => (
                  <Badge key={tag} tone="neutral">
                    {tag}
                  </Badge>
                ))}
              </div>

              <p className="text-xs text-[#8E96B2]">
                <span className="font-medium text-[#C8CEE2]">Pricing note:</span>{" "}
                {tool.pricingNote}
              </p>
            </div>

            <ToolDetailActions
              slug={tool.slug}
              toolName={tool.name}
              officialUrl={tool.officialUrl}
            />
          </div>
        </section>

        <PhaseNotice
          phase="Unverified Live Pricing"
          title="Check current terms directly"
          description={tool.verificationNote}
        />

        {/* Guidance Grid */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="glass-card rounded-2xl p-6 lg:col-span-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#F4F5F8]">
              Practical student use cases
            </h2>
            <ul className="space-y-3">
              {tool.studentUseCases.map((useCase) => (
                <li
                  key={useCase}
                  className="flex items-start gap-2.5 text-sm text-[#CFD5E6]"
                >
                  <CheckCircle2
                    className={`mt-0.5 h-4 w-4 shrink-0 ${tone.text}`}
                    aria-hidden="true"
                  />
                  <span>{useCase}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card rounded-2xl p-6 lg:col-span-6 space-y-4">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#F4F5F8]">
              <Target className="h-5 w-5 text-[#38BDF8]" aria-hidden="true" />
              Learning objectives
            </h2>
            <ul className="space-y-3">
              {tool.learningObjectives.map((objective) => (
                <li
                  key={objective}
                  className="flex items-start gap-2.5 text-sm text-[#CFD5E6]"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]"
                    aria-hidden="true"
                  />
                  <span>{objective}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card rounded-2xl p-6 lg:col-span-6 space-y-4">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#F4F5F8]">
              <ClipboardCheck className="h-5 w-5 text-pink-300" aria-hidden="true" />
              Practical tasks to try
            </h2>
            <ul className="space-y-3">
              {tool.practicalTasks.map((task) => (
                <li
                  key={task}
                  className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5 text-sm text-[#E2E6F2]"
                >
                  {task}
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card rounded-2xl p-6 lg:col-span-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#F4F5F8]">
              Recommended starting workflow
            </h2>
            <ol className="space-y-3">
              {tool.recommendedWorkflow.map((step, index) => (
                <li
                  key={step}
                  className="flex items-start gap-3 text-sm text-[#CFD5E6]"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] font-mono text-xs text-[#A3AAC2]">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="glass-panel rounded-2xl p-6 lg:col-span-7 space-y-3">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-sky-300">
              <Terminal className="h-4 w-4" aria-hidden="true" />
              Starter Prompt Example
            </div>
            <blockquote className="rounded-xl border border-white/[0.08] bg-[#08090F]/85 p-4 font-mono text-xs leading-relaxed text-[#E2E6F2]">
              &ldquo;{tool.starterPrompt}&rdquo;
            </blockquote>
          </div>

          <div className="glass-panel rounded-2xl p-6 lg:col-span-5 space-y-3">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-violet-300">
              <Lightbulb className="h-4 w-4" aria-hidden="true" />
              Learning Tip
            </div>
            <p className="text-sm leading-relaxed text-[#CFD5E6]">
              {tool.learningTip}
            </p>
          </div>
        </div>

        {/* Related Tools */}
        {related.length > 0 ? (
          <section className="space-y-5 pt-4">
            <h2 className="font-display text-xl font-bold text-[#F4F5F8]">
              Related tools
            </h2>
            <div className="grid gap-4 md:grid-cols-3">
              {related.map((item) => {
                const relCat = getCategoryBySlug(item.category);
                return (
                  <Link
                    key={item.id}
                    href={`/explore/${item.slug}`}
                    className="glass-card group rounded-2xl p-5"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-base font-bold text-[#F4F5F8] group-hover:text-sky-300 transition-colors">
                        {item.name}
                      </h3>
                      <ArrowUpRight className="h-4 w-4 text-[#7D85A1]" aria-hidden="true" />
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#A3AAC2]">
                      {item.tagline}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {relCat ? <Badge tone={relCat.accent}>{relCat.name}</Badge> : null}
                      <Badge tone="neutral">{item.pricingModel}</Badge>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        ) : null}
      </main>
      <Footer />
    </div>
  );
}
