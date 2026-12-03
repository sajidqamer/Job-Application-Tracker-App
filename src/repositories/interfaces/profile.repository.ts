/**
 * Profile repository interface — Stage 5, roadmap Phase 5.2 (tech-stack.md §5).
 *
 * Minimal by design: Part A only reads the profile; mutation surface is
 * added when a UI feature needs it.
 */

import type { UserProfile } from "@/types";

export interface ProfileRepository {
  /** The current user's profile. */
  getProfile(): Promise<UserProfile>;
}
