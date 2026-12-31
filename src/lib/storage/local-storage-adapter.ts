import type { GeneratedRoadmap, PathlyState, StudentProfile } from "@/types/pathly";
import { EMPTY_PATHLY_STATE, type PathlyRepository } from "@/lib/storage/types";

const STORAGE_KEYS = {
  profile: "pathly.v2.profile",
  bookmarks: "pathly.v2.bookmarks",
  compare: "pathly.v2.compare",
  roadmap: "pathly.v2.roadmap",
  completed: "pathly.v2.completedMilestones",
} as const;

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private browsing write failures
  }
}

function removeKey(key: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore storage failures
  }
}

export const localStorageRepository: PathlyRepository = {
  async loadState(): Promise<PathlyState> {
    if (typeof window === "undefined") return EMPTY_PATHLY_STATE;
    return {
      profile: readJson<StudentProfile | null>(STORAGE_KEYS.profile, null),
      bookmarkedToolSlugs: readJson<string[]>(STORAGE_KEYS.bookmarks, []),
      compareToolSlugs: readJson<string[]>(STORAGE_KEYS.compare, []),
      roadmap: readJson<GeneratedRoadmap | null>(STORAGE_KEYS.roadmap, null),
      completedMilestoneIds: readJson<string[]>(STORAGE_KEYS.completed, []),
    };
  },

  async saveProfile(profile: StudentProfile): Promise<void> {
    writeJson(STORAGE_KEYS.profile, profile);
  },

  async saveBookmarks(slugs: string[]): Promise<void> {
    writeJson(STORAGE_KEYS.bookmarks, slugs);
  },

  async saveCompareList(slugs: string[]): Promise<void> {
    writeJson(STORAGE_KEYS.compare, slugs);
  },

  async saveRoadmap(roadmap: GeneratedRoadmap | null): Promise<void> {
    if (!roadmap) {
      removeKey(STORAGE_KEYS.roadmap);
      return;
    }
    writeJson(STORAGE_KEYS.roadmap, roadmap);
  },

  async saveCompletedMilestones(ids: string[]): Promise<void> {
    writeJson(STORAGE_KEYS.completed, ids);
  },

  async resetAll(): Promise<void> {
    Object.values(STORAGE_KEYS).forEach(removeKey);
  },
};
