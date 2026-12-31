import type { GeneratedRoadmap, PathlyState, StudentProfile } from "@/types/pathly";

/**
 * Storage repository interface.
 * Phase 2 uses a localStorage adapter; Phase 3 can swap in a Supabase adapter
 * implementing the exact same contract without changing UI components.
 */
export interface PathlyRepository {
  loadState(): Promise<PathlyState>;
  saveProfile(profile: StudentProfile): Promise<void>;
  saveBookmarks(slugs: string[]): Promise<void>;
  saveCompareList(slugs: string[]): Promise<void>;
  saveRoadmap(roadmap: GeneratedRoadmap | null): Promise<void>;
  saveCompletedMilestones(ids: string[]): Promise<void>;
  resetAll(): Promise<void>;
}

export const EMPTY_PATHLY_STATE: PathlyState = {
  profile: null,
  bookmarkedToolSlugs: [],
  compareToolSlugs: [],
  roadmap: null,
  completedMilestoneIds: [],
};
