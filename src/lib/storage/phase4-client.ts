import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import type {
  ManagedTaskRecord,
  ManagedToolRecord,
  PortfolioEntryRecord,
  TaskSubmissionRecord,
  XpEventRecord,
} from "@/types/phase4";

const LOCAL_KEYS = {
  submissions: "pathly.v4.submissions",
  xp: "pathly.v4.xpEvents",
  portfolio: "pathly.v4.portfolio",
} as const;

function readLocal<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeLocal<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage write failures
  }
}

function makeLocalId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

// ---------- XP EVENTS (deduplicated) ----------
export async function loadXpEvents(userId?: string | null): Promise<XpEventRecord[]> {
  const supabase = userId ? getSupabaseBrowserClient() : null;
  if (!supabase || !userId) {
    return readLocal<XpEventRecord[]>(LOCAL_KEYS.xp, []);
  }

  const { data, error } = await supabase
    .from("xp_events")
    .select("id, event_key, event_type, title, xp_amount, created_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error || !data) return [];
  return (data as Array<{
    id: string;
    event_key: string;
    event_type: "milestone" | "task" | "portfolio";
    title: string;
    xp_amount: number;
    created_at: string;
  }>).map((row) => ({
    id: row.id,
    eventKey: row.event_key,
    eventType: row.event_type,
    title: row.title,
    xpAmount: row.xp_amount,
    createdAt: row.created_at,
  }));
}

export async function awardXpOnce(
  userId: string | null | undefined,
  input: {
    eventKey: string;
    eventType: "milestone" | "task" | "portfolio";
    title: string;
    xpAmount: number;
  },
): Promise<{ awarded: boolean; xpAmount: number; record?: XpEventRecord }> {
  const supabase = userId ? getSupabaseBrowserClient() : null;

  if (!supabase || !userId) {
    const existing = readLocal<XpEventRecord[]>(LOCAL_KEYS.xp, []);
    if (existing.some((e) => e.eventKey === input.eventKey)) {
      return { awarded: false, xpAmount: 0 };
    }
    const record: XpEventRecord = {
      id: makeLocalId(),
      eventKey: input.eventKey,
      eventType: input.eventType,
      title: input.title,
      xpAmount: input.xpAmount,
      createdAt: new Date().toISOString(),
    };
    writeLocal(LOCAL_KEYS.xp, [record, ...existing]);
    return { awarded: true, xpAmount: input.xpAmount, record };
  }

  const { data, error } = await supabase
    .from("xp_events")
    .insert({
      user_id: userId,
      event_key: input.eventKey,
      event_type: input.eventType,
      title: input.title,
      xp_amount: input.xpAmount,
    })
    .select("id, event_key, event_type, title, xp_amount, created_at")
    .maybeSingle();

  // Unique constraint violation (23505) => already awarded, cleanly ignore duplicate
  if (error) {
    return { awarded: false, xpAmount: 0 };
  }

  const row = data as {
    id: string;
    event_key: string;
    event_type: "milestone" | "task" | "portfolio";
    title: string;
    xp_amount: number;
    created_at: string;
  } | null;

  if (!row) return { awarded: false, xpAmount: 0 };

  return {
    awarded: true,
    xpAmount: row.xp_amount,
    record: {
      id: row.id,
      eventKey: row.event_key,
      eventType: row.event_type,
      title: row.title,
      xpAmount: row.xp_amount,
      createdAt: row.created_at,
    },
  };
}

// ---------- TASK SUBMISSIONS ----------
export async function loadTaskSubmissions(
  userId?: string | null,
): Promise<TaskSubmissionRecord[]> {
  const supabase = userId ? getSupabaseBrowserClient() : null;
  if (!supabase || !userId) {
    return readLocal<TaskSubmissionRecord[]>(LOCAL_KEYS.submissions, []);
  }

  const { data, error } = await supabase
    .from("task_submissions")
    .select(
      "id, task_id, task_title, category, submission_text, artifact_url, score, feedback, strengths, improvements, passed, awarded_xp, created_at",
    )
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error || !data) return [];
  return (data as Array<{
    id: string;
    task_id: string;
    task_title: string;
    category: string;
    submission_text: string;
    artifact_url: string | null;
    score: number;
    feedback: string;
    strengths: string[];
    improvements: string[];
    passed: boolean;
    awarded_xp: number;
    created_at: string;
  }>).map((row) => ({
    id: row.id,
    taskId: row.task_id,
    taskTitle: row.task_title,
    category: row.category,
    submissionText: row.submission_text,
    artifactUrl: row.artifact_url,
    score: row.score,
    feedback: row.feedback,
    strengths: row.strengths ?? [],
    improvements: row.improvements ?? [],
    passed: row.passed,
    awardedXp: row.awarded_xp ?? 0,
    createdAt: row.created_at,
  }));
}

export async function saveTaskSubmission(
  userId: string | null | undefined,
  input: Omit<TaskSubmissionRecord, "id" | "createdAt">,
): Promise<{ record: TaskSubmissionRecord | null; error?: string }> {
  const supabase = userId ? getSupabaseBrowserClient() : null;
  if (!supabase || !userId) {
    const record: TaskSubmissionRecord = {
      ...input,
      id: makeLocalId(),
      createdAt: new Date().toISOString(),
    };
    const prev = readLocal<TaskSubmissionRecord[]>(LOCAL_KEYS.submissions, []);
    writeLocal(LOCAL_KEYS.submissions, [record, ...prev]);
    return { record };
  }

  const { data, error } = await supabase
    .from("task_submissions")
    .insert({
      user_id: userId,
      task_id: input.taskId,
      task_title: input.taskTitle,
      category: input.category,
      submission_text: input.submissionText,
      artifact_url: input.artifactUrl,
      score: input.score,
      feedback: input.feedback,
      strengths: input.strengths,
      improvements: input.improvements,
      passed: input.passed,
      awarded_xp: input.awardedXp,
    })
    .select(
      "id, task_id, task_title, category, submission_text, artifact_url, score, feedback, strengths, improvements, passed, awarded_xp, created_at",
    )
    .single();

  if (error || !data) {
    return { record: null, error: error?.message ?? "Failed to save submission." };
  }

  const row = data as {
    id: string;
    task_id: string;
    task_title: string;
    category: string;
    submission_text: string;
    artifact_url: string | null;
    score: number;
    feedback: string;
    strengths: string[];
    improvements: string[];
    passed: boolean;
    awarded_xp: number;
    created_at: string;
  };

  return {
    record: {
      id: row.id,
      taskId: row.task_id,
      taskTitle: row.task_title,
      category: row.category,
      submissionText: row.submission_text,
      artifactUrl: row.artifact_url,
      score: row.score,
      feedback: row.feedback,
      strengths: row.strengths ?? [],
      improvements: row.improvements ?? [],
      passed: row.passed,
      awardedXp: row.awarded_xp ?? 0,
      createdAt: row.created_at,
    },
  };
}

// ---------- PORTFOLIO ENTRIES ----------
export async function loadPortfolioEntries(
  userId?: string | null,
): Promise<PortfolioEntryRecord[]> {
  const supabase = userId ? getSupabaseBrowserClient() : null;
  if (!supabase || !userId) {
    return readLocal<PortfolioEntryRecord[]>(LOCAL_KEYS.portfolio, []);
  }

  const { data, error } = await supabase
    .from("portfolio_entries")
    .select(
      "id, task_id, submission_id, title, summary, category, artifact_url, tools_used, score, is_public, created_at, updated_at",
    )
    .eq("user_id", userId)
    .order("updated_at", { ascending: false });

  if (error || !data) return [];
  return (data as Array<{
    id: string;
    task_id: string | null;
    submission_id: string | null;
    title: string;
    summary: string;
    category: string;
    artifact_url: string | null;
    tools_used: string[];
    score: number | null;
    is_public: boolean;
    created_at: string;
    updated_at: string;
  }>).map(mapPortfolioRow);
}

function mapPortfolioRow(row: {
  id: string;
  task_id: string | null;
  submission_id: string | null;
  title: string;
  summary: string;
  category: string;
  artifact_url: string | null;
  tools_used: string[];
  score: number | null;
  is_public: boolean;
  created_at: string;
  updated_at: string;
}): PortfolioEntryRecord {
  return {
    id: row.id,
    taskId: row.task_id,
    submissionId: row.submission_id,
    title: row.title,
    summary: row.summary,
    category: row.category,
    artifactUrl: row.artifact_url,
    toolsUsed: row.tools_used ?? [],
    score: row.score,
    isPublic: row.is_public,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function createPortfolioEntry(
  userId: string | null | undefined,
  input: Omit<PortfolioEntryRecord, "id" | "createdAt" | "updatedAt">,
): Promise<{ record: PortfolioEntryRecord | null; error?: string }> {
  const supabase = userId ? getSupabaseBrowserClient() : null;
  if (!supabase || !userId) {
    const now = new Date().toISOString();
    const record: PortfolioEntryRecord = {
      ...input,
      id: makeLocalId(),
      createdAt: now,
      updatedAt: now,
    };
    const prev = readLocal<PortfolioEntryRecord[]>(LOCAL_KEYS.portfolio, []);
    writeLocal(LOCAL_KEYS.portfolio, [record, ...prev]);
    return { record };
  }

  const { data, error } = await supabase
    .from("portfolio_entries")
    .insert({
      user_id: userId,
      task_id: input.taskId,
      submission_id: input.submissionId,
      title: input.title,
      summary: input.summary,
      category: input.category,
      artifact_url: input.artifactUrl,
      tools_used: input.toolsUsed,
      score: input.score,
      is_public: input.isPublic,
    })
    .select(
      "id, task_id, submission_id, title, summary, category, artifact_url, tools_used, score, is_public, created_at, updated_at",
    )
    .single();

  if (error || !data) {
    return { record: null, error: error?.message ?? "Failed to create portfolio entry." };
  }

  return {
    record: mapPortfolioRow(
      data as Parameters<typeof mapPortfolioRow>[0],
    ),
  };
}

export async function updatePortfolioEntry(
  userId: string | null | undefined,
  id: string,
  patch: Partial<Pick<PortfolioEntryRecord, "title" | "summary" | "artifactUrl" | "toolsUsed" | "isPublic">>,
): Promise<{ ok: boolean; error?: string }> {
  const supabase = userId ? getSupabaseBrowserClient() : null;
  if (!supabase || !userId) {
    const prev = readLocal<PortfolioEntryRecord[]>(LOCAL_KEYS.portfolio, []);
    const next = prev.map((entry) =>
      entry.id === id
        ? { ...entry, ...patch, updatedAt: new Date().toISOString() }
        : entry,
    );
    writeLocal(LOCAL_KEYS.portfolio, next);
    return { ok: true };
  }

  const updateBody: Record<string, unknown> = {};
  if (patch.title !== undefined) updateBody.title = patch.title;
  if (patch.summary !== undefined) updateBody.summary = patch.summary;
  if (patch.artifactUrl !== undefined) updateBody.artifact_url = patch.artifactUrl;
  if (patch.toolsUsed !== undefined) updateBody.tools_used = patch.toolsUsed;
  if (patch.isPublic !== undefined) updateBody.is_public = patch.isPublic;

  const { error } = await supabase
    .from("portfolio_entries")
    .update(updateBody)
    .eq("id", id)
    .eq("user_id", userId);

  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

export async function deletePortfolioEntry(
  userId: string | null | undefined,
  id: string,
): Promise<{ ok: boolean; error?: string }> {
  const supabase = userId ? getSupabaseBrowserClient() : null;
  if (!supabase || !userId) {
    const prev = readLocal<PortfolioEntryRecord[]>(LOCAL_KEYS.portfolio, []);
    writeLocal(
      LOCAL_KEYS.portfolio,
      prev.filter((entry) => entry.id !== id),
    );
    return { ok: true };
  }

  const { error } = await supabase
    .from("portfolio_entries")
    .delete()
    .eq("id", id)
    .eq("user_id", userId);

  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

// ---------- ADMIN CHECK & MANAGED CONTENT ----------
export async function checkIsAdmin(userId?: string | null): Promise<boolean> {
  if (!userId) return false;
  const supabase = getSupabaseBrowserClient();
  if (!supabase) return false;

  const { data, error } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", userId)
    .maybeSingle();

  if (error || !data) return false;
  return true;
}

export async function loadManagedTools(): Promise<ManagedToolRecord[]> {
  const supabase = getSupabaseBrowserClient();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("managed_tools")
    .select("id, slug, name, provider, tagline, category, pricing_model, level, official_url, is_published, updated_at")
    .order("updated_at", { ascending: false });

  if (error || !data) return [];
  return (data as Array<{
    id: string;
    slug: string;
    name: string;
    provider: string;
    tagline: string;
    category: string;
    pricing_model: "Free" | "Freemium" | "Paid";
    level: "Beginner" | "Intermediate" | "Advanced";
    official_url: string;
    is_published: boolean;
    updated_at: string;
  }>).map((row) => ({
    id: row.id,
    slug: row.slug,
    name: row.name,
    provider: row.provider,
    tagline: row.tagline,
    category: row.category,
    pricingModel: row.pricing_model,
    level: row.level,
    officialUrl: row.official_url,
    isPublished: row.is_published,
    updatedAt: row.updated_at,
  }));
}

export async function upsertManagedTool(
  input: Omit<ManagedToolRecord, "id" | "updatedAt"> & { id?: string },
): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseBrowserClient();
  if (!supabase) return { ok: false, error: "Supabase not configured." };

  const payload = {
    slug: input.slug,
    name: input.name,
    provider: input.provider,
    tagline: input.tagline,
    category: input.category,
    pricing_model: input.pricingModel,
    level: input.level,
    official_url: input.officialUrl,
    is_published: input.isPublished,
  };

  const { error } = input.id
    ? await supabase.from("managed_tools").update(payload).eq("id", input.id)
    : await supabase.from("managed_tools").insert(payload);

  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

export async function deleteManagedTool(id: string): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseBrowserClient();
  if (!supabase) return { ok: false, error: "Supabase not configured." };
  const { error } = await supabase.from("managed_tools").delete().eq("id", id);
  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

export async function loadManagedTasks(): Promise<ManagedTaskRecord[]> {
  const supabase = getSupabaseBrowserClient();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("managed_tasks")
    .select("id, slug, title, category, level, estimated_time, summary, artifact_produced, steps, is_published, updated_at")
    .order("updated_at", { ascending: false });

  if (error || !data) return [];
  return (data as Array<{
    id: string;
    slug: string;
    title: string;
    category: string;
    level: "Beginner" | "Intermediate" | "Advanced";
    estimated_time: string;
    summary: string;
    artifact_produced: string;
    steps: string[];
    is_published: boolean;
    updated_at: string;
  }>).map((row) => ({
    id: row.id,
    slug: row.slug,
    title: row.title,
    category: row.category,
    level: row.level,
    estimatedTime: row.estimated_time,
    summary: row.summary,
    artifactProduced: row.artifact_produced,
    steps: row.steps ?? [],
    isPublished: row.is_published,
    updatedAt: row.updated_at,
  }));
}

export async function upsertManagedTask(
  input: Omit<ManagedTaskRecord, "id" | "updatedAt"> & { id?: string },
): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseBrowserClient();
  if (!supabase) return { ok: false, error: "Supabase not configured." };

  const payload = {
    slug: input.slug,
    title: input.title,
    category: input.category,
    level: input.level,
    estimated_time: input.estimatedTime,
    summary: input.summary,
    artifact_produced: input.artifactProduced,
    steps: input.steps,
    is_published: input.isPublished,
  };

  const { error } = input.id
    ? await supabase.from("managed_tasks").update(payload).eq("id", input.id)
    : await supabase.from("managed_tasks").insert(payload);

  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

export async function deleteManagedTask(id: string): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseBrowserClient();
  if (!supabase) return { ok: false, error: "Supabase not configured." };
  const { error } = await supabase.from("managed_tasks").delete().eq("id", id);
  if (error) return { ok: false, error: error.message };
  return { ok: true };
}
