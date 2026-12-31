import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TOOL_CATEGORIES } from "@/data/categories";
import { getAccentClasses } from "@/lib/cn";
import { CategoryIcon } from "@/components/ui/category-icon";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function CategoriesSection() {
  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="relative py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Task-Based Discovery"
            title="Start with the work you need to ship"
            description="Browse eight focused AI tool categories mapped directly to real student workflows—not vague buzzwords."
            accent="cyan"
          />
          <Link
            href="/explore"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-300 transition-colors hover:text-sky-200 whitespace-nowrap"
          >
            Open full directory
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TOOL_CATEGORIES.map((category, index) => {
            const tone = getAccentClasses(category.accent);
            return (
              <Reveal key={category.slug} delay={index * 0.04} className="h-full">
                <Link
                  href={`/explore?category=${category.slug}`}
                  className="glass-card group relative flex h-full flex-col overflow-hidden rounded-2xl p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
                >
                  {/* Subtle corner light on hover */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-gradient-to-br ${tone.glow} opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100`}
                  />

                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${tone.border} ${tone.bgSoft} ${tone.text}`}
                    >
                      <CategoryIcon name={category.iconName} className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7D85A1] group-hover:text-[#C5CBE0] transition-colors">
                      {category.shortLabel}
                    </span>
                  </div>

                  <div className="mt-5 flex-1">
                    <h3 className="flex items-center gap-1.5 font-display text-lg font-semibold tracking-[-0.02em] text-[#F4F5F8]">
                      {category.name}
                      <ArrowUpRight
                        className="h-4 w-4 text-[#7D85A1] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                        aria-hidden="true"
                      />
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A3AAC2]">
                      {category.description}
                    </p>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-4">
                    {category.studentTasks.map((task) => (
                      <li
                        key={task}
                        className="rounded-md bg-white/[0.04] px-2 py-0.5 text-[11px] text-[#B8C0D6]"
                      >
                        {task}
                      </li>
                    ))}
                  </ul>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
