"use client";

import Link from "next/link";
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  FolderPlus,
  Globe,
  Lock,
  Plus,
  Trash2,
} from "lucide-react";
import { useEffect, useState } from "react";
import { TOOL_CATEGORIES, getCategoryBySlug } from "@/data/categories";
import { XP_REWARDS } from "@/lib/analytics";
import {
  awardXpOnce,
  createPortfolioEntry,
  deletePortfolioEntry,
  loadPortfolioEntries,
  loadTaskSubmissions,
  updatePortfolioEntry,
} from "@/lib/storage/phase4-client";
import type { PortfolioEntryRecord, TaskSubmissionRecord } from "@/types/phase4";
import { usePathlyStore } from "@/components/providers/pathly-store-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function PortfolioClient() {
  const { authUser, syncMode } = usePathlyStore();

  const [entries, setEntries] = useState<PortfolioEntryRecord[]>([]);
  const [submissions, setSubmissions] = useState<TaskSubmissionRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [category, setCategory] = useState("coding");
  const [artifactUrl, setArtifactUrl] = useState("");
  const [toolsUsedText, setToolsUsedText] = useState("");
  const [isPublic, setIsPublic] = useState(false);

  const [saving, setSaving] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    Promise.all([
      loadPortfolioEntries(authUser?.id),
      loadTaskSubmissions(authUser?.id),
    ]).then(([portRows, subRows]) => {
      if (!active) return;
      setEntries(portRows);
      setSubmissions(subRows.filter((s) => s.passed));
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [authUser?.id]);

  const unlinkedPassedTasks = submissions.filter(
    (sub) => !entries.some((entry) => entry.submissionId === sub.id),
  );

  async function handleCreateManual(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setNotice(null);

    if (!title.trim() || !summary.trim()) {
      setError("Provide both a project title and summary.");
      return;
    }

    setSaving(true);
    const toolsUsed = toolsUsedText
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const res = await createPortfolioEntry(authUser?.id, {
      taskId: null,
      submissionId: null,
      title: title.trim(),
      summary: summary.trim(),
      category,
      artifactUrl: artifactUrl.trim() || null,
      toolsUsed,
      score: null,
      isPublic,
    });

    setSaving(false);
    if (res.error || !res.record) {
      setError(res.error ?? "Failed to create portfolio entry.");
      return;
    }

    if (isPublic) {
      const xp = await awardXpOnce(authUser?.id, {
        eventKey: `portfolio:${res.record.id}`,
        eventType: "portfolio",
        title: `Published portfolio: ${res.record.title}`,
        xpAmount: XP_REWARDS.portfolioPublish,
      });
      if (xp.awarded) {
        setNotice(`Entry published publicly! +${xp.xpAmount} XP awarded.`);
      }
    }

    setEntries((prev) => [res.record!, ...prev]);
    setTitle("");
    setSummary("");
    setArtifactUrl("");
    setToolsUsedText("");
    setIsPublic(false);
    setShowForm(false);
  }

  async function handleConvertSubmission(sub: TaskSubmissionRecord) {
    setError(null);
    setNotice(null);
    const res = await createPortfolioEntry(authUser?.id, {
      taskId: sub.taskId,
      submissionId: sub.id,
      title: sub.taskTitle,
      summary: sub.submissionText.slice(0, 480),
      category: sub.category,
      artifactUrl: sub.artifactUrl,
      toolsUsed: [],
      score: sub.score,
      isPublic: false,
    });
    if (res.error || !res.record) {
      setError(res.error ?? "Failed to convert task.");
      return;
    }
    setEntries((prev) => [res.record!, ...prev]);
    setNotice("Converted completed task into a private portfolio draft.");
  }

  async function handleTogglePrivacy(entry: PortfolioEntryRecord) {
    setError(null);
    setNotice(null);
    const nextPublic = !entry.isPublic;
    const res = await updatePortfolioEntry(authUser?.id, entry.id, {
      isPublic: nextPublic,
    });
    if (!res.ok) {
      setError(res.error ?? "Failed to update privacy setting.");
      return;
    }
    setEntries((prev) =>
      prev.map((item) =>
        item.id === entry.id ? { ...item, isPublic: nextPublic } : item,
      ),
    );
    if (nextPublic) {
      const xp = await awardXpOnce(authUser?.id, {
        eventKey: `portfolio:${entry.id}`,
        eventType: "portfolio",
        title: `Published portfolio: ${entry.title}`,
        xpAmount: XP_REWARDS.portfolioPublish,
      });
      setNotice(
        xp.awarded
          ? `Entry is now public & shareable! +${xp.xpAmount} XP awarded.`
          : "Entry is now public and shareable.",
      );
    } else {
      setNotice("Entry set to Private.");
    }
  }

  async function handleDelete(id: string) {
    setError(null);
    const res = await deletePortfolioEntry(authUser?.id, id);
    if (!res.ok) {
      setError(res.error ?? "Failed to delete entry.");
      return;
    }
    setEntries((prev) => prev.filter((item) => item.id !== id));
  }

  async function handleCopyLink(id: string) {
    const shareUrl = `${window.location.origin}/portfolio/${id}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setNotice(`Share URL: ${shareUrl}`);
    }
  }

  return (
    <div className="space-y-8">
      {/* Header Controls */}
      <div className="glass-panel flex flex-col gap-4 rounded-3xl p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h2 className="font-display text-xl font-bold text-[#F4F5F8]">
            Your Portfolio Entries ({entries.length})
          </h2>
          <p className="text-xs text-[#8E96B2]">
            {syncMode === "supabase"
              ? "Entries are private by default. Toggle Public to enable a shareable /portfolio/[id] URL enforced by Supabase RLS."
              : "Sign in with Supabase to publish shareable public portfolio links across devices."}
          </p>
        </div>

        <Button
          variant="primary"
          size="md"
          onClick={() => setShowForm((prev) => !prev)}
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          {showForm ? "Close Form" : "New Entry"}
        </Button>
      </div>

      {error ? (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl border border-pink-400/35 bg-pink-500/12 px-4 py-3 text-xs text-pink-100"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      ) : null}

      {notice ? (
        <div
          role="status"
          className="rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/12 px-4 py-3 text-xs text-sky-100"
        >
          {notice}
        </div>
      ) : null}

      {/* Manual Create Form */}
      {showForm ? (
        <form
          onSubmit={handleCreateManual}
          className="glass-panel rounded-3xl p-6 sm:p-7 space-y-4"
        >
          <h3 className="font-display text-lg font-bold text-[#F4F5F8]">
            Add Portfolio Project
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="pf-title" className="block text-xs font-medium text-[#C8CEE2]">
                Title
              </label>
              <input
                id="pf-title"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="AI Research Brief Generator"
                className="h-11 w-full rounded-xl border border-white/12 bg-[#08090F]/80 px-3.5 text-sm text-[#F4F5F8] focus:border-[#38BDF8]/60 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="pf-cat" className="block text-xs font-medium text-[#C8CEE2]">
                Category
              </label>
              <select
                id="pf-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="h-11 w-full rounded-xl border border-white/12 bg-[#08090F]/80 px-3.5 text-sm text-[#F4F5F8] focus:border-[#38BDF8]/60 focus:outline-none"
              >
                {TOOL_CATEGORIES.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="pf-summary" className="block text-xs font-medium text-[#C8CEE2]">
              Summary &amp; outcomes
            </label>
            <textarea
              id="pf-summary"
              required
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Explain what problem you solved, the workflow you used, and what you produced..."
              className="w-full rounded-xl border border-white/12 bg-[#08090F]/80 p-3.5 text-sm text-[#F4F5F8] focus:border-[#38BDF8]/60 focus:outline-none"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="pf-url" className="block text-xs font-medium text-[#C8CEE2]">
                Artifact URL (optional)
              </label>
              <input
                id="pf-url"
                type="url"
                value={artifactUrl}
                onChange={(e) => setArtifactUrl(e.target.value)}
                placeholder="https://github.com/..."
                className="h-11 w-full rounded-xl border border-white/12 bg-[#08090F]/80 px-3.5 text-sm text-[#F4F5F8] focus:border-[#38BDF8]/60 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="pf-tools" className="block text-xs font-medium text-[#C8CEE2]">
                Tools used (comma-separated)
              </label>
              <input
                id="pf-tools"
                value={toolsUsedText}
                onChange={(e) => setToolsUsedText(e.target.value)}
                placeholder="Cursor, NotebookLM, Gamma"
                className="h-11 w-full rounded-xl border border-white/12 bg-[#08090F]/80 px-3.5 text-sm text-[#F4F5F8] focus:border-[#38BDF8]/60 focus:outline-none"
              />
            </div>
          </div>

          <label className="inline-flex items-center gap-2.5 text-sm text-[#CFD5E6] cursor-pointer">
            <input
              type="checkbox"
              checked={isPublic}
              onChange={(e) => setIsPublic(e.target.checked)}
              className="h-4 w-4 rounded accent-[#8B5CF6]"
            />
            Make this entry public immediately (shareable link, +{XP_REWARDS.portfolioPublish} XP once)
          </label>

          <div className="flex justify-end gap-2.5 pt-2">
            <Button variant="ghost" size="sm" onClick={() => setShowForm(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="md" disabled={saving}>
              {saving ? "Saving…" : "Save Entry"}
            </Button>
          </div>
        </form>
      ) : null}

      {/* Convert Completed Tasks Quick Strip */}
      {unlinkedPassedTasks.length > 0 ? (
        <section className="glass-panel rounded-2xl p-5 space-y-3">
          <p className="font-mono text-[11px] uppercase tracking-wider text-sky-300">
            Ready to Convert from Completed Tasks
          </p>
          <div className="grid gap-3 md:grid-cols-2">
            {unlinkedPassedTasks.map((sub) => (
              <div
                key={sub.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#F4F5F8]">
                    {sub.taskTitle}
                  </p>
                  <p className="text-xs text-[#8E96B2]">
                    Gemini score: {sub.score}/100
                  </p>
                </div>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => void handleConvertSubmission(sub)}
                >
                  <FolderPlus className="h-3.5 w-3.5" aria-hidden="true" />
                  Add
                </Button>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* Portfolio Entries Grid */}
      {loading ? (
        <div className="glass-panel rounded-2xl p-8 text-sm text-[#A3AAC2]">
          Loading portfolio entries…
        </div>
      ) : entries.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-white/[0.16] bg-white/[0.02] p-12 text-center space-y-3">
          <p className="font-display text-lg font-bold text-[#F4F5F8]">
            No portfolio entries yet
          </p>
          <p className="mx-auto max-w-md text-sm text-[#A3AAC2]">
            Complete a practical task with Gemini evaluation or click &ldquo;New Entry&rdquo; above to showcase your work with privacy controls.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {entries.map((entry) => {
            const cat = getCategoryBySlug(entry.category);
            return (
              <article
                key={entry.id}
                className="glass-card flex flex-col justify-between rounded-2xl p-6 space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {cat ? <Badge tone={cat.accent}>{cat.name}</Badge> : null}
                      {entry.score !== null ? (
                        <Badge tone="cyan">Score {entry.score}/100</Badge>
                      ) : null}
                    </div>

                    <button
                      type="button"
                      onClick={() => void handleTogglePrivacy(entry)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-[#E2E6F2] transition-colors hover:border-[#38BDF8]/45 cursor-pointer"
                    >
                      {entry.isPublic ? (
                        <>
                          <Globe className="h-3 w-3 text-[#38BDF8]" aria-hidden="true" />
                          Public
                        </>
                      ) : (
                        <>
                          <Lock className="h-3 w-3 text-[#8E96B2]" aria-hidden="true" />
                          Private
                        </>
                      )}
                    </button>
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#F4F5F8]">
                    {entry.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#A3AAC2]">
                    {entry.summary}
                  </p>

                  {entry.toolsUsed.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {entry.toolsUsed.map((tool) => (
                        <Badge key={tool} tone="neutral">
                          {tool}
                        </Badge>
                      ))}
                    </div>
                  ) : null}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] pt-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {entry.isPublic ? (
                      <>
                        <button
                          type="button"
                          onClick={() => void handleCopyLink(entry.id)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#38BDF8]/35 bg-[#38BDF8]/12 px-2.5 py-1.5 text-xs font-medium text-sky-200 hover:bg-[#38BDF8]/20 cursor-pointer"
                        >
                          {copiedId === entry.id ? (
                            <>
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              Copy link
                            </>
                          )}
                        </button>
                        <Link
                          href={`/portfolio/${entry.id}`}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#CFD5E6] hover:text-white"
                        >
                          Open
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </Link>
                      </>
                    ) : (
                      <span className="text-[11px] text-[#7D85A1]">
                        Hidden from others until set Public
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => void handleDelete(entry.id)}
                    aria-label={`Delete ${entry.title}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-[#7D85A1] transition-colors hover:border-pink-400/40 hover:text-pink-200 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
