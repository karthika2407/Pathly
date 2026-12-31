import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { EMPTY_PATHLY_STATE, type PathlyRepository } from "@/lib/storage/types";
import type { GeneratedRoadmap, PathlyState, StudentProfile } from "@/types/pathly";

interface LearnerStateRow {
  user_id: string;
  profile: StudentProfile | null;
  roadmap: GeneratedRoadmap | null;
  completed_milestone_ids: string[] | null;
  bookmarked_tool_slugs: string[] | null;
  compare_tool_slugs: string[] | null;
}

export function createSupabaseRepository(
  userId: string,
  onSyncEvent?: (status: "saving" | "saved" | "error", message?: string) => void,
): PathlyRepository {
  async function upsertPatch(patch: Partial<Omit<LearnerStateRow, "user_id">>) {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      onSyncEvent?.("error", "Supabase client is not configured.");
      return;
    }

    onSyncEvent?.("saving");
    const { error } = await supabase
      .from("learner_states")
      .upsert(
        {
          user_id: userId,
          ...patch,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id" },
      );

    if (error) {
      onSyncEvent?.("error", error.message);
      return;
    }
    onSyncEvent?.("saved");
  }

  return {
    async loadState(): Promise<PathlyState> {
      const supabase = getSupabaseBrowserClient();
      if (!supabase) return EMPTY_PATHLY_STATE;

      const { data, error } = await supabase
        .from("learner_states")
        .select(
          "user_id, profile, roadmap, completed_milestone_ids, bookmarked_tool_slugs, compare_tool_slugs",
        )
        .eq("user_id", userId)
        .maybeSingle();

      if (error) {
        onSyncEvent?.("error", error.message);
        return EMPTY_PATHLY_STATE;
      }

      const row = data as LearnerStateRow | null;
      if (!row) return EMPTY_PATHLY_STATE;

      return {
        profile: row.profile ?? null,
        roadmap: row.roadmap ?? null,
        completedMilestoneIds: row.completed_milestone_ids ?? [],
        bookmarkedToolSlugs: row.bookmarked_tool_slugs ?? [],
        compareToolSlugs: row.compare_tool_slugs ?? [],
      };
    },

    async saveProfile(profile: StudentProfile): Promise<void> {
      await upsertPatch({ profile });
    },

    async saveBookmarks(slugs: string[]): Promise<void> {
      await upsertPatch({ bookmarked_tool_slugs: slugs });
    },

    async saveCompareList(slugs: string[]): Promise<void> {
      await upsertPatch({ compare_tool_slugs: slugs });
    },

    async saveRoadmap(roadmap: GeneratedRoadmap | null): Promise<void> {
      await upsertPatch({ roadmap });
    },

    async saveCompletedMilestones(ids: string[]): Promise<void> {
      await upsertPatch({ completed_milestone_ids: ids });
    },

    async resetAll(): Promise<void> {
      const supabase = getSupabaseBrowserClient();
      if (!supabase) return;
      onSyncEvent?.("saving");
      const { error } = await supabase
        .from("learner_states")
        .delete()
        .eq("user_id", userId);
      if (error) {
        onSyncEvent?.("error", error.message);
        return;
      }
      onSyncEvent?.("saved");
    },
  };
}
