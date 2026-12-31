"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowUpRight,
  Bookmark,
  BookmarkCheck,
  ExternalLink,
  GitCompareArrows,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { TOOL_CATEGORIES, getCategoryBySlug } from "@/data/categories";
import { AI_TOOLS } from "@/data/tools";
import { cn, getAccentClasses } from "@/lib/cn";
import type { CategorySlug, PricingModel, SkillLevel } from "@/types/pathly";
import { usePathlyStore } from "@/components/providers/pathly-store-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CategoryIcon } from "@/components/ui/category-icon";

export function ExploreClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const {
    bookmarkedToolSlugs,
    compareToolSlugs,
    isBookmarked,
    toggleBookmark,
    isInCompare,
    toggleCompare,
    clearCompare,
  } = usePathlyStore();

  const initialCategory = (searchParams.get("category") ?? "all") as
    | CategorySlug
    | "all";
  const initialCompareOpen = searchParams.get("compare") === "1";

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | "all">(
    TOOL_CATEGORIES.some((c) => c.slug === initialCategory)
      ? initialCategory
      : "all",
  );
  const [selectedLevel, setSelectedLevel] = useState<SkillLevel | "All">("All");
  const [selectedPricing, setSelectedPricing] = useState<PricingModel | "All">(
    "All",
  );
  const [savedOnly, setSavedOnly] = useState(
    searchParams.get("saved") === "1",
  );
  const [compareOpen, setCompareOpen] = useState(initialCompareOpen);
  const [compareMessage, setCompareMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!compareOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCompareOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [compareOpen]);

  function handleCategoryChange(next: CategorySlug | "all") {
    setSelectedCategory(next);
    const params = new URLSearchParams(searchParams.toString());
    if (next === "all") {
      params.delete("category");
    } else {
      params.set("category", next);
    }
    const qs = params.toString();
    router.replace(qs ? `/explore?${qs}` : "/explore", { scroll: false });
  }

  function handleToggleCompare(slug: string) {
    const result = toggleCompare(slug);
    if (result.limitReached) {
      setCompareMessage("You can compare up to 4 tools at once.");
      return;
    }
    setCompareMessage(null);
  }

  const comparedTools = useMemo(
    () =>
      compareToolSlugs
        .map((slug) => AI_TOOLS.find((tool) => tool.slug === slug))
        .filter((tool): tool is NonNullable<typeof tool> => Boolean(tool)),
    [compareToolSlugs],
  );

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return AI_TOOLS.filter((tool) => {
      const matchesCategory =
        selectedCategory === "all" ||
        tool.category === selectedCategory ||
        tool.secondaryCategories.includes(selectedCategory);
      const matchesLevel =
        selectedLevel === "All" || tool.level === selectedLevel;
      const matchesPricing =
        selectedPricing === "All" || tool.pricingModel === selectedPricing;
      const matchesSaved =
        !savedOnly || bookmarkedToolSlugs.includes(tool.slug);
      const matchesQuery =
        !q ||
        tool.name.toLowerCase().includes(q) ||
        tool.provider.toLowerCase().includes(q) ||
        tool.tagline.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.tags.some((tag) => tag.toLowerCase().includes(q));
      return (
        matchesCategory &&
        matchesLevel &&
        matchesPricing &&
        matchesSaved &&
        matchesQuery
      );
    });
  }, [
    query,
    selectedCategory,
    selectedLevel,
    selectedPricing,
    savedOnly,
    bookmarkedToolSlugs,
  ]);

  const hasFilters =
    query.trim().length > 0 ||
    selectedCategory !== "all" ||
    selectedLevel !== "All" ||
    selectedPricing !== "All" ||
    savedOnly;

  function resetAllFilters() {
    setQuery("");
    setSelectedLevel("All");
    setSelectedPricing("All");
    setSavedOnly(false);
    handleCategoryChange("all");
  }

  return (
    <div className={cn("space-y-8", comparedTools.length > 0 && "pb-24")}>
      {/* Search + Multi-Facet Filters */}
      <div className="glass-panel rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col gap-3 lg:flex-row">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#7D85A1]"
              aria-hidden="true"
            />
            <label htmlFor="tool-search" className="sr-only">
              Search AI tools
            </label>
            <input
              id="tool-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search 32 tools by name, task, provider, or tag..."
              className="h-11 w-full rounded-xl border border-white/12 bg-[#08090F]/80 pr-4 pl-10 text-sm text-[#F4F5F8] placeholder:text-[#7D85A1] transition-colors focus:border-[#38BDF8]/60 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <SlidersHorizontal
              className="hidden h-4 w-4 shrink-0 text-[#7D85A1] sm:block"
              aria-hidden="true"
            />

            <label htmlFor="level-filter" className="sr-only">
              Filter by difficulty level
            </label>
            <select
              id="level-filter"
              value={selectedLevel}
              onChange={(event) =>
                setSelectedLevel(event.target.value as SkillLevel | "All")
              }
              className="h-11 rounded-xl border border-white/12 bg-[#08090F]/80 px-3.5 text-sm text-[#F4F5F8] focus:border-[#38BDF8]/60 focus:outline-none"
            >
              <option value="All">All levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>

            <label htmlFor="pricing-filter" className="sr-only">
              Filter by pricing model
            </label>
            <select
              id="pricing-filter"
              value={selectedPricing}
              onChange={(event) =>
                setSelectedPricing(event.target.value as PricingModel | "All")
              }
              className="h-11 rounded-xl border border-white/12 bg-[#08090F]/80 px-3.5 text-sm text-[#F4F5F8] focus:border-[#38BDF8]/60 focus:outline-none"
            >
              <option value="All">All pricing</option>
              <option value="Free">Free</option>
              <option value="Freemium">Freemium</option>
              <option value="Paid">Paid</option>
            </select>

            <button
              type="button"
              onClick={() => setSavedOnly((prev) => !prev)}
              aria-pressed={savedOnly}
              className={cn(
                "inline-flex h-11 items-center gap-1.5 rounded-xl border px-3.5 text-sm font-medium transition-colors cursor-pointer",
                savedOnly
                  ? "border-[#8B5CF6]/50 bg-[#8B5CF6]/20 text-white"
                  : "border-white/12 bg-[#08090F]/80 text-[#C5CBE0] hover:border-white/24 hover:text-white",
              )}
            >
              <Bookmark className="h-4 w-4" aria-hidden="true" />
              Saved ({bookmarkedToolSlugs.length})
            </button>

            {hasFilters ? (
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex h-11 items-center gap-1 rounded-xl border border-white/12 bg-white/[0.04] px-3 text-xs font-medium text-[#C5CBE0] hover:bg-white/[0.08] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            ) : null}
          </div>
        </div>

        {/* Category Pills */}
        <div
          role="group"
          aria-label="Filter by AI tool category"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            onClick={() => handleCategoryChange("all")}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
              selectedCategory === "all"
                ? "border-[#8B5CF6]/45 bg-[#8B5CF6]/18 text-white"
                : "border-white/10 bg-white/[0.03] text-[#A3AAC2] hover:border-white/22 hover:text-white",
            )}
          >
            All categories
          </button>
          {TOOL_CATEGORIES.map((category) => {
            const active = selectedCategory === category.slug;
            return (
              <button
                key={category.slug}
                type="button"
                onClick={() => handleCategoryChange(category.slug)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                  active
                    ? "border-[#38BDF8]/45 bg-[#38BDF8]/15 text-white"
                    : "border-white/10 bg-white/[0.03] text-[#A3AAC2] hover:border-white/22 hover:text-white",
                )}
              >
                <CategoryIcon name={category.iconName} className="h-3.5 w-3.5" />
                {category.name}
              </button>
            );
          })}
        </div>
      </div>

      {compareMessage ? (
        <div
          role="status"
          className="rounded-xl border border-amber-300/25 bg-amber-300/10 px-4 py-2.5 text-xs text-amber-100"
        >
          {compareMessage}
        </div>
      ) : null}

      {/* Results Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#8E96B2]">
        <p>
          Showing{" "}
          <span className="font-mono text-[#F4F5F8]">{filteredTools.length}</span>{" "}
          of {AI_TOOLS.length} curated AI tools
        </p>
        <p className="text-[#7D85A1]">
          Bookmark tools or select up to 4 to compare side by side.
        </p>
      </div>

      {/* Results Grid */}
      {filteredTools.length === 0 ? (
        <div className="glass-panel rounded-2xl p-12 text-center">
          <p className="font-display text-lg font-semibold text-[#F4F5F8]">
            No tools match your current filters
          </p>
          <p className="mt-2 text-sm text-[#A3AAC2]">
            {savedOnly && bookmarkedToolSlugs.length === 0
              ? "You haven't bookmarked any tools yet. Toggle Saved off to browse all 32 tools."
              : "Try broadening your search query, pricing model, or difficulty level."}
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="mt-5 inline-flex h-10 items-center rounded-xl border border-white/14 bg-white/[0.06] px-4 text-sm font-medium text-white hover:bg-white/[0.1] cursor-pointer"
          >
            Reset all filters
          </button>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => {
            const category = getCategoryBySlug(tool.category);
            const tone = getAccentClasses(tool.accent);
            const saved = isBookmarked(tool.slug);
            const comparing = isInCompare(tool.slug);

            return (
              <article
                key={tool.id}
                className={cn(
                  "glass-card group flex flex-col rounded-2xl p-6",
                  comparing && "border-[#38BDF8]/45",
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${tone.border} ${tone.bgSoft} ${tone.text}`}
                    >
                      {category ? (
                        <CategoryIcon name={category.iconName} className="h-5 w-5" />
                      ) : null}
                    </span>
                    <div className="min-w-0">
                      <h2 className="truncate font-display text-lg font-bold text-[#F4F5F8]">
                        {tool.name}
                      </h2>
                      <p className="truncate text-xs text-[#7D85A1]">
                        {tool.provider}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleBookmark(tool.slug)}
                    aria-pressed={saved}
                    aria-label={
                      saved
                        ? `Remove ${tool.name} from saved tools`
                        : `Bookmark ${tool.name}`
                    }
                    className={cn(
                      "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors cursor-pointer",
                      saved
                        ? "border-[#8B5CF6]/45 bg-[#8B5CF6]/20 text-violet-200"
                        : "border-white/10 bg-white/[0.03] text-[#8E96B2] hover:border-white/25 hover:text-white",
                    )}
                  >
                    {saved ? (
                      <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Bookmark className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-[#A3AAC2]">
                  {tool.tagline}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {category ? (
                    <Badge tone={tool.accent}>{category.name}</Badge>
                  ) : null}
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
                  <Badge tone="neutral">{tool.level}</Badge>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/[0.07] pt-4">
                  <button
                    type="button"
                    onClick={() => handleToggleCompare(tool.slug)}
                    aria-pressed={comparing}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                      comparing
                        ? "border-[#38BDF8]/45 bg-[#38BDF8]/15 text-sky-200"
                        : "border-white/10 bg-white/[0.03] text-[#A3AAC2] hover:border-white/24 hover:text-white",
                    )}
                  >
                    <GitCompareArrows className="h-3.5 w-3.5" aria-hidden="true" />
                    {comparing ? "Added" : "Compare"}
                  </button>

                  <Link
                    href={`/explore/${tool.slug}`}
                    className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-[#F4F5F8] transition-colors group-hover:text-sky-300"
                  >
                    Details
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Floating Compare Tray */}
      {comparedTools.length > 0 ? (
        <div
          role="region"
          aria-label="Tool comparison tray"
          className="fixed inset-x-4 bottom-5 z-40 mx-auto max-w-4xl"
        >
          <div className="glass-panel flex flex-col gap-3 rounded-2xl border border-[#38BDF8]/30 bg-[#0D1020]/94 p-4 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.85)] sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-sky-300">
                <GitCompareArrows className="h-3.5 w-3.5" aria-hidden="true" />
                Compare ({comparedTools.length}/4):
              </span>
              {comparedTools.map((tool) => (
                <button
                  key={tool.slug}
                  type="button"
                  onClick={() => handleToggleCompare(tool.slug)}
                  className="inline-flex items-center gap-1 rounded-full border border-white/14 bg-white/[0.06] px-2.5 py-1 text-xs text-[#F4F5F8] hover:border-white/30 cursor-pointer"
                >
                  {tool.name}
                  <X className="h-3 w-3 text-[#8E96B2]" aria-hidden="true" />
                </button>
              ))}
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <Button variant="ghost" size="sm" onClick={clearCompare}>
                Clear
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => setCompareOpen(true)}
                disabled={comparedTools.length < 2}
              >
                {comparedTools.length < 2 ? "Pick 1 more" : "Compare side by side"}
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Accessible Compare Dialog */}
      {compareOpen && comparedTools.length >= 2 ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="compare-modal-title"
        >
          <button
            type="button"
            aria-label="Close comparison dialog"
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setCompareOpen(false)}
          />
          <div className="glass-panel relative z-10 max-h-[88vh] w-full max-w-5xl overflow-y-auto rounded-3xl p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div>
                <h2
                  id="compare-modal-title"
                  className="font-display text-2xl font-bold text-[#F4F5F8]"
                >
                  Tool Comparison
                </h2>
                <p className="mt-1 text-xs text-[#8E96B2]">
                  General access models only — verify current pricing & limits on each official site.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCompareOpen(false)}
                aria-label="Close comparison dialog"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05] text-[#F4F5F8] hover:bg-white/[0.1] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-white/[0.08]">
                    <th className="w-36 py-3 pr-4 font-mono text-[11px] uppercase tracking-wider text-[#7D85A1]">
                      Attribute
                    </th>
                    {comparedTools.map((tool) => (
                      <th key={tool.slug} className="px-3 py-3 align-top">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-base font-bold text-[#F4F5F8]">
                            {tool.name}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleToggleCompare(tool.slug)}
                            aria-label={`Remove ${tool.name} from comparison`}
                            className="text-[#7D85A1] hover:text-white cursor-pointer"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <p className="text-xs font-normal text-[#7D85A1]">
                          {tool.provider}
                        </p>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-xs">
                  <tr>
                    <td className="py-3.5 pr-4 font-medium text-[#8E96B2]">Category</td>
                    {comparedTools.map((tool) => {
                      const cat = getCategoryBySlug(tool.category);
                      return (
                        <td key={tool.slug} className="px-3 py-3.5">
                          {cat ? <Badge tone={cat.accent}>{cat.name}</Badge> : tool.category}
                        </td>
                      );
                    })}
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-medium text-[#8E96B2]">Access Model</td>
                    {comparedTools.map((tool) => (
                      <td key={tool.slug} className="px-3 py-3.5 text-[#E2E6F2]">
                        <p className="font-semibold">{tool.pricingModel}</p>
                        <p className="mt-1 text-[11px] text-[#8E96B2]">
                          {tool.pricingNote}
                        </p>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-medium text-[#8E96B2]">Difficulty</td>
                    {comparedTools.map((tool) => (
                      <td key={tool.slug} className="px-3 py-3.5 text-[#E2E6F2]">
                        {tool.level}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-medium text-[#8E96B2]">Key Use Cases</td>
                    {comparedTools.map((tool) => (
                      <td key={tool.slug} className="px-3 py-3.5 align-top text-[#C8CEE2]">
                        <ul className="space-y-1.5 list-disc pl-4">
                          {tool.studentUseCases.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-medium text-[#8E96B2]">Learning Objectives</td>
                    {comparedTools.map((tool) => (
                      <td key={tool.slug} className="px-3 py-3.5 align-top text-[#C8CEE2]">
                        <ul className="space-y-1.5 list-disc pl-4">
                          {tool.learningObjectives.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-medium text-[#8E96B2]">Actions</td>
                    {comparedTools.map((tool) => (
                      <td key={tool.slug} className="px-3 py-3.5">
                        <div className="flex flex-col gap-2">
                          <Link
                            href={`/explore/${tool.slug}`}
                            onClick={() => setCompareOpen(false)}
                            className="inline-flex items-center gap-1 font-medium text-sky-300 hover:text-sky-200"
                          >
                            View details
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                          <a
                            href={tool.officialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#A3AAC2] hover:text-white"
                          >
                            Official site
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
