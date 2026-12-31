import { localStorageRepository } from "@/lib/storage/local-storage-adapter";
import type { PathlyRepository } from "@/lib/storage/types";

/**
 * Single data-access entrypoint for client persistence.
 * Replace `localStorageRepository` with a Supabase adapter in Phase 3.
 */
export function getPathlyRepository(): PathlyRepository {
  return localStorageRepository;
}
