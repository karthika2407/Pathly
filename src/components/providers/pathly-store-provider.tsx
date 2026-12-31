"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { localStorageRepository } from "@/lib/storage/local-storage-adapter";
import { createSupabaseRepository } from "@/lib/storage/supabase-adapter";
import { EMPTY_PATHLY_STATE, type PathlyRepository } from "@/lib/storage/types";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { generatePersonalizedRoadmap } from "@/lib/roadmap-engine";
import { awardXpOnce } from "@/lib/storage/phase4-client";
import { XP_REWARDS } from "@/lib/analytics";
import type { GeneratedRoadmap, PathlyState, StudentProfile } from "@/types/pathly";

const MAX_COMPARE_TOOLS = 4;

export interface AuthUserSummary {
  id: string;
  email: string;
}

export type SyncStatus = "idle" | "saving" | "saved" | "error";

interface PathlyStoreValue extends PathlyState {
  hydrated: boolean;
  authConfigured: boolean;
  authUser: AuthUserSummary | null;
  syncMode: "supabase" | "local";
  syncStatus: SyncStatus;
  syncError: string | null;
  isBookmarked: (slug: string) => boolean;
  toggleBookmark: (slug: string) => void;
  isInCompare: (slug: string) => boolean;
  toggleCompare: (slug: string) => { added: boolean; limitReached?: boolean };
  clearCompare: () => void;
  saveOnboardingAndGenerate: (profile: Omit<StudentProfile, "updatedAt">) => GeneratedRoadmap;
  regenerateRoadmap: (overrides?: Partial<Omit<StudentProfile, "updatedAt">>) => GeneratedRoadmap | null;
  toggleMilestoneCompletion: (milestoneId: string) => void;
  isMilestoneCompleted: (milestoneId: string) => boolean;
  signOut: () => Promise<void>;
  resetAllData: () => void;
}

const PathlyStoreContext = createContext<PathlyStoreValue | null>(null);

function hasMeaningfulState(s: PathlyState): boolean {
  return Boolean(
    s.profile ||
      s.roadmap ||
      s.completedMilestoneIds.length > 0 ||
      s.bookmarkedToolSlugs.length > 0 ||
      s.compareToolSlugs.length > 0,
  );
}

export function PathlyStoreProvider({ children }: { children: ReactNode }) {
  const authConfigured = isSupabaseConfigured();
  const [authUser, setAuthUser] = useState<AuthUserSummary | null>(null);
  const [state, setState] = useState<PathlyState>(EMPTY_PATHLY_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>("idle");
  const [syncError, setSyncError] = useState<string | null>(null);

  const repositoryRef = useRef<PathlyRepository>(localStorageRepository);

  const handleSyncEvent = useCallback(
    (status: "saving" | "saved" | "error", message?: string) => {
      setSyncStatus(status);
      setSyncError(status === "error" ? (message ?? "Sync failed.") : null);
    },
    [],
  );

  // Hydrate auth + state, automatically switching to Supabase when signed in
  useEffect(() => {
    let active = true;
    const supabase = getSupabaseBrowserClient();

    async function hydrateForUser(user: AuthUserSummary | null) {
      if (!active) return;
      setAuthUser(user);

      if (!user) {
        repositoryRef.current = localStorageRepository;
        setSyncStatus("idle");
        setSyncError(null);
        const local = await localStorageRepository.loadState();
        if (!active) return;
        setState(local);
        setHydrated(true);
        return;
      }

      const cloudRepo = createSupabaseRepository(user.id, handleSyncEvent);
      repositoryRef.current = cloudRepo;
      const cloudState = await cloudRepo.loadState();
      if (!active) return;

      // If account row is brand new, migrate any existing localStorage data upward once
      if (!hasMeaningfulState(cloudState)) {
        const localState = await localStorageRepository.loadState();
        if (!active) return;
        if (hasMeaningfulState(localState)) {
          setState(localState);
          await Promise.all([
            localState.profile ? cloudRepo.saveProfile(localState.profile) : Promise.resolve(),
            localState.roadmap ? cloudRepo.saveRoadmap(localState.roadmap) : Promise.resolve(),
            cloudRepo.saveCompletedMilestones(localState.completedMilestoneIds),
            cloudRepo.saveBookmarks(localState.bookmarkedToolSlugs),
            cloudRepo.saveCompareList(localState.compareToolSlugs),
          ]);
          if (!active) return;
          setHydrated(true);
          return;
        }
      }

      setState(cloudState);
      setHydrated(true);
    }

    if (!supabase) {
      void hydrateForUser(null);
      return () => {
        active = false;
      };
    }

    supabase.auth.getUser().then(({ data }: { data: { user: { id: string; email?: string | null } | null } }) => {
      if (!active) return;
      const user = data.user
        ? { id: data.user.id, email: data.user.email ?? "Signed in" }
        : null;
      void hydrateForUser(user);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (_event: string, session: { user: { id: string; email?: string | null } } | null) => {
        const nextUser = session?.user
          ? { id: session.user.id, email: session.user.email ?? "Signed in" }
          : null;
        void hydrateForUser(nextUser);
      },
    );

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [handleSyncEvent]);

  const isBookmarked = useCallback(
    (slug: string) => state.bookmarkedToolSlugs.includes(slug),
    [state.bookmarkedToolSlugs],
  );

  const toggleBookmark = useCallback((slug: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedToolSlugs.includes(slug);
      const next = exists
        ? prev.bookmarkedToolSlugs.filter((item) => item !== slug)
        : [...prev.bookmarkedToolSlugs, slug];
      void repositoryRef.current.saveBookmarks(next);
      return { ...prev, bookmarkedToolSlugs: next };
    });
  }, []);

  const isInCompare = useCallback(
    (slug: string) => state.compareToolSlugs.includes(slug),
    [state.compareToolSlugs],
  );

  const toggleCompare = useCallback(
    (slug: string): { added: boolean; limitReached?: boolean } => {
      let result: { added: boolean; limitReached?: boolean } = { added: false };
      setState((prev) => {
        const exists = prev.compareToolSlugs.includes(slug);
        if (exists) {
          const next = prev.compareToolSlugs.filter((item) => item !== slug);
          void repositoryRef.current.saveCompareList(next);
          result = { added: false };
          return { ...prev, compareToolSlugs: next };
        }
        if (prev.compareToolSlugs.length >= MAX_COMPARE_TOOLS) {
          result = { added: false, limitReached: true };
          return prev;
        }
        const next = [...prev.compareToolSlugs, slug];
        void repositoryRef.current.saveCompareList(next);
        result = { added: true };
        return { ...prev, compareToolSlugs: next };
      });
      return result;
    },
    [],
  );

  const clearCompare = useCallback(() => {
    setState((prev) => {
      void repositoryRef.current.saveCompareList([]);
      return { ...prev, compareToolSlugs: [] };
    });
  }, []);

  const saveOnboardingAndGenerate = useCallback(
    (input: Omit<StudentProfile, "updatedAt">): GeneratedRoadmap => {
      const profile: StudentProfile = {
        ...input,
        updatedAt: new Date().toISOString(),
      };
      const roadmap = generatePersonalizedRoadmap(profile, 0, profile.updatedAt);
      setState((prev) => {
        const validIds = new Set(roadmap.milestones.map((m) => m.id));
        const keptCompleted = prev.completedMilestoneIds.filter((id) =>
          validIds.has(id),
        );
        void repositoryRef.current.saveProfile(profile);
        void repositoryRef.current.saveRoadmap(roadmap);
        void repositoryRef.current.saveCompletedMilestones(keptCompleted);
        return {
          ...prev,
          profile,
          roadmap,
          completedMilestoneIds: keptCompleted,
        };
      });
      return roadmap;
    },
    [],
  );

  const regenerateRoadmap = useCallback(
    (
      overrides?: Partial<Omit<StudentProfile, "updatedAt">>,
    ): GeneratedRoadmap | null => {
      const baseProfile = state.profile;
      if (!baseProfile && !overrides?.careerGoal) return null;

      const merged: StudentProfile = {
        name: overrides?.name ?? baseProfile?.name,
        careerGoal: overrides?.careerGoal ?? baseProfile?.careerGoal ?? "software-development",
        skillLevel: overrides?.skillLevel ?? baseProfile?.skillLevel ?? "Beginner",
        interests: overrides?.interests ?? baseProfile?.interests ?? ["coding"],
        dailyMinutes: overrides?.dailyMinutes ?? baseProfile?.dailyMinutes ?? 30,
        updatedAt: new Date().toISOString(),
      };

      const nextVariant = (state.roadmap?.variant ?? -1) + 1;
      const roadmap = generatePersonalizedRoadmap(merged, nextVariant, merged.updatedAt);

      setState((prev) => {
        const validIds = new Set(roadmap.milestones.map((m) => m.id));
        const keptCompleted = prev.completedMilestoneIds.filter((id) =>
          validIds.has(id),
        );
        void repositoryRef.current.saveProfile(merged);
        void repositoryRef.current.saveRoadmap(roadmap);
        void repositoryRef.current.saveCompletedMilestones(keptCompleted);
        return {
          ...prev,
          profile: merged,
          roadmap,
          completedMilestoneIds: keptCompleted,
        };
      });

      return roadmap;
    },
    [state.profile, state.roadmap?.variant],
  );

  const toggleMilestoneCompletion = useCallback(
    (milestoneId: string) => {
      setState((prev) => {
        const exists = prev.completedMilestoneIds.includes(milestoneId);
        const next = exists
          ? prev.completedMilestoneIds.filter((id) => id !== milestoneId)
          : [...prev.completedMilestoneIds, milestoneId];
        void repositoryRef.current.saveCompletedMilestones(next);

        if (!exists) {
          const milestoneTitle =
            prev.roadmap?.milestones.find((m) => m.id === milestoneId)?.title ??
            "Roadmap milestone";
          void awardXpOnce(authUser?.id, {
            eventKey: `milestone:${milestoneId}`,
            eventType: "milestone",
            title: `Completed: ${milestoneTitle}`,
            xpAmount: XP_REWARDS.milestone,
          });
        }

        return { ...prev, completedMilestoneIds: next };
      });
    },
    [authUser?.id],
  );

  const isMilestoneCompleted = useCallback(
    (milestoneId: string) => state.completedMilestoneIds.includes(milestoneId),
    [state.completedMilestoneIds],
  );

  const signOut = useCallback(async () => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;
    await supabase.auth.signOut();
  }, []);

  const resetAllData = useCallback(() => {
    void repositoryRef.current.resetAll();
    setState(EMPTY_PATHLY_STATE);
  }, []);

  const syncMode = authUser ? "supabase" : "local";

  const value = useMemo<PathlyStoreValue>(
    () => ({
      ...state,
      hydrated,
      authConfigured,
      authUser,
      syncMode,
      syncStatus,
      syncError,
      isBookmarked,
      toggleBookmark,
      isInCompare,
      toggleCompare,
      clearCompare,
      saveOnboardingAndGenerate,
      regenerateRoadmap,
      toggleMilestoneCompletion,
      isMilestoneCompleted,
      signOut,
      resetAllData,
    }),
    [
      state,
      hydrated,
      authConfigured,
      authUser,
      syncMode,
      syncStatus,
      syncError,
      isBookmarked,
      toggleBookmark,
      isInCompare,
      toggleCompare,
      clearCompare,
      saveOnboardingAndGenerate,
      regenerateRoadmap,
      toggleMilestoneCompletion,
      isMilestoneCompleted,
      signOut,
      resetAllData,
    ],
  );

  return (
    <PathlyStoreContext.Provider value={value}>
      {children}
    </PathlyStoreContext.Provider>
  );
}

export function usePathlyStore(): PathlyStoreValue {
  const ctx = useContext(PathlyStoreContext);
  if (!ctx) {
    throw new Error("usePathlyStore must be used inside PathlyStoreProvider");
  }
  return ctx;
}
