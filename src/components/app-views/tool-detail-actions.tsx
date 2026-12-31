"use client";

import Link from "next/link";
import { ArrowUpRight, Bookmark, BookmarkCheck, GitCompareArrows } from "lucide-react";
import { useState } from "react";
import { usePathlyStore } from "@/components/providers/pathly-store-provider";
import { Button, ButtonLink } from "@/components/ui/button";

interface ToolDetailActionsProps {
  slug: string;
  toolName: string;
  officialUrl: string;
}

export function ToolDetailActions({
  slug,
  toolName,
  officialUrl,
}: ToolDetailActionsProps) {
  const {
    isBookmarked,
    toggleBookmark,
    isInCompare,
    toggleCompare,
    compareToolSlugs,
  } = usePathlyStore();
  const [limitNote, setLimitNote] = useState(false);

  const saved = isBookmarked(slug);
  const comparing = isInCompare(slug);

  function handleCompare() {
    const res = toggleCompare(slug);
    setLimitNote(Boolean(res.limitReached));
  }

  return (
    <div className="flex flex-col gap-3 shrink-0 lg:min-w-[235px]">
      <ButtonLink href={officialUrl} external variant="primary" size="md">
        Visit official site
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </ButtonLink>

      <Button
        variant={saved ? "secondary" : "secondary"}
        size="md"
        onClick={() => toggleBookmark(slug)}
        aria-pressed={saved}
        className={
          saved
            ? "border-[#8B5CF6]/45 bg-[#8B5CF6]/18 text-violet-100 hover:bg-[#8B5CF6]/25"
            : ""
        }
      >
        {saved ? (
          <>
            <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
            Saved to Dashboard
          </>
        ) : (
          <>
            <Bookmark className="h-4 w-4" aria-hidden="true" />
            Bookmark {toolName}
          </>
        )}
      </Button>

      <Button
        variant="ghost"
        size="sm"
        onClick={handleCompare}
        aria-pressed={comparing}
        className={
          comparing
            ? "border border-[#38BDF8]/40 bg-[#38BDF8]/14 text-sky-200"
            : "border border-white/10"
        }
      >
        <GitCompareArrows className="h-4 w-4" aria-hidden="true" />
        {comparing ? "Added to compare" : "Add to compare"}
      </Button>

      {compareToolSlugs.length >= 2 ? (
        <Link
          href="/explore?compare=1"
          className="text-center text-xs font-medium text-sky-300 hover:text-sky-200"
        >
          Open comparison ({compareToolSlugs.length} tools) →
        </Link>
      ) : null}

      {limitNote ? (
        <p className="text-center text-[11px] text-amber-200">
          Compare supports up to 4 tools at once.
        </p>
      ) : (
        <p className="text-center text-[11px] text-[#7D85A1]">
          Verify current pricing & terms on the official site.
        </p>
      )}
    </div>
  );
}
