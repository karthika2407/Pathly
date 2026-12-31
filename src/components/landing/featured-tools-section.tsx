import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getCategoryBySlug } from "@/data/categories";
import { AI_TOOLS, getFeaturedTools } from "@/data/tools";
import { getAccentClasses } from "@/lib/cn";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { CategoryIcon } from "@/components/ui/category-icon";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function FeaturedToolsSection() {
  const featuredTools = getFeaturedTools();

  return (
    <section
      id="featured-tools"
      aria-labelledby="featured-tools-heading"
      className="relative border-t border-white/[0.06] bg-[#0A0C14]/55 py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Featured AI Tools"
            title="High-signal tools worth learning deeply"
            description="Every entry pairs practical student use cases, learning objectives, and starting prompts—with honest access-model labels."
            accent="violet"
          />
          <ButtonLink href="/explore" variant="secondary" size="md">
            Browse all {AI_TOOLS.length} tools
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredTools.map((tool, index) => {
            const category = getCategoryBySlug(tool.category);
            const tone = getAccentClasses(tool.accent);
            return (
              <Reveal key={tool.id} delay={index * 0.05} className="h-full">
                <article className="glass-card group relative flex h-full flex-col rounded-2xl p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${tone.border} ${tone.bgSoft} ${tone.text}`}
                      >
                        {category ? (
                          <CategoryIcon name={category.iconName} className="h-5 w-5" />
                        ) : null}
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-[#F4F5F8]">
                          {tool.name}
                        </h3>
                        <p className="text-xs text-[#7D85A1]">{tool.provider}</p>
                      </div>
                    </div>

                    <Badge
                      tone={
                        tool.pricingModel === "Free"
                          ? "cyan"
                          : tool.pricingModel === "Paid"
                            ? "pink"
                            : "neutral"
                      }
                    >
                      {tool.pricingModel}
                    </Badge>
                  </div>

                  <p className="mt-4 flex-1 text-sm leading-relaxed text-[#A3AAC2]">
                    {tool.tagline}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {category ? (
                      <Badge tone={tool.accent}>{category.name}</Badge>
                    ) : null}
                    <Badge tone="neutral">{tool.level}</Badge>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4">
                    <span className="text-xs text-[#7D85A1]">
                      Workflow & prompt inside
                    </span>
                    <Link
                      href={`/explore/${tool.slug}`}
                      className="inline-flex items-center gap-1 text-sm font-medium text-[#F4F5F8] transition-colors group-hover:text-sky-300"
                    >
                      View details
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
