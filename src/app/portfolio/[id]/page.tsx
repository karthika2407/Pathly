import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft, ExternalLink, Globe, Lock } from "lucide-react";
import { getCategoryBySlug } from "@/data/categories";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Portfolio Entry",
  description: "Shared Pathly student portfolio entry.",
};

async function PublicPortfolioContent({
  paramsPromise,
}: {
  paramsPromise: Promise<{ id: string }>;
}) {
  const { id } = await paramsPromise;
  const supabase = await createSupabaseServerClient();

  if (!supabase) {
    return (
      <div className="glass-panel mx-auto max-w-xl rounded-3xl p-8 text-center space-y-4">
        <Lock className="mx-auto h-6 w-6 text-[#7D85A1]" aria-hidden="true" />
        <h1 className="font-display text-2xl font-bold text-[#F4F5F8]">
          Public sharing requires Supabase
        </h1>
        <p className="text-sm text-[#A3AAC2]">
          Configure Supabase credentials to load public portfolio entries.
        </p>
        <ButtonLink href="/portfolio" variant="primary" size="md">
          Back to Portfolio Builder
        </ButtonLink>
      </div>
    );
  }

  const { data, error } = await supabase
    .from("portfolio_entries")
    .select("id, title, summary, category, artifact_url, tools_used, score, is_public, created_at")
    .eq("id", id)
    .maybeSingle();

  const row = data as {
    id: string;
    title: string;
    summary: string;
    category: string;
    artifact_url: string | null;
    tools_used: string[] | null;
    score: number | null;
    is_public: boolean;
    created_at: string;
  } | null;

  if (error || !row) {
    return (
      <div className="glass-panel mx-auto max-w-xl rounded-3xl p-8 text-center space-y-4">
        <Lock className="mx-auto h-6 w-6 text-[#7D85A1]" aria-hidden="true" />
        <h1 className="font-display text-2xl font-bold text-[#F4F5F8]">
          This entry is private or unavailable
        </h1>
        <p className="text-sm text-[#A3AAC2]">
          Only entries marked Public by their owner can be viewed via shared link.
        </p>
        <ButtonLink href="/" variant="secondary" size="md">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Pathly
        </ButtonLink>
      </div>
    );
  }

  const cat = getCategoryBySlug(row.category);

  return (
    <article className="glass-panel mx-auto max-w-3xl rounded-3xl p-8 sm:p-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {cat ? <Badge tone={cat.accent}>{cat.name}</Badge> : null}
          {row.score !== null ? (
            <Badge tone="cyan">Evaluation {row.score}/100</Badge>
          ) : null}
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs text-sky-300">
          <Globe className="h-3.5 w-3.5" aria-hidden="true" />
          Public Portfolio Entry
        </span>
      </div>

      <h1 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-[#F4F5F8] sm:text-4xl">
        {row.title}
      </h1>

      <p className="whitespace-pre-wrap text-base leading-relaxed text-[#CFD5E6]">
        {row.summary}
      </p>

      {(row.tools_used ?? []).length > 0 ? (
        <div className="space-y-2 border-t border-white/[0.08] pt-5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#7D85A1]">
            Tools Used
          </p>
          <div className="flex flex-wrap gap-2">
            {(row.tools_used ?? []).map((tool) => (
              <Badge key={tool} tone="neutral">
                {tool}
              </Badge>
            ))}
          </div>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
        <span className="font-mono text-xs text-[#7D85A1]">
          Published {row.created_at.slice(0, 10)}
        </span>
        {row.artifact_url ? (
          <ButtonLink href={row.artifact_url} external variant="primary" size="md">
            Open Artifact
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        ) : null}
      </div>
    </article>
  );
}

export default function PublicPortfolioPage(
  props: PageProps<"/portfolio/[id]">,
) {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#08090F]">
      <Suspense fallback={<div className="h-[72px]" aria-hidden="true" />}>
        <Navbar />
      </Suspense>
      <main
        id="main-content"
        className="mx-auto w-full max-w-5xl flex-1 px-5 pt-28 pb-20 sm:px-8 sm:pt-32 space-y-6"
      >
        <div className="mx-auto max-w-3xl">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-1.5 text-sm text-[#A3AAC2] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Portfolio Builder
          </Link>
        </div>
        <Suspense
          fallback={
            <div className="glass-panel mx-auto max-w-3xl rounded-3xl p-8 text-sm text-[#A3AAC2]">
              Loading portfolio entry…
            </div>
          }
        >
          <PublicPortfolioContent paramsPromise={props.params} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
