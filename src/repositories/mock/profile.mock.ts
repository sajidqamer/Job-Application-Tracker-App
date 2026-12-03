/**
 * Mock profile repository — Stage 5, roadmap Phase 5.2 (plan Group 4).
 * `profile.mock.ts` naming per tech-stack.md §5.
 */

import type { ProfileRepository } from "@/repositories/interfaces";
import { mockProfile } from "@/lib/mock/data/profile";
import type { UserProfile } from "@/types";

let profile: UserProfile = structuredClone(mockProfile);

export const mockProfileRepository: ProfileRepository = {
  async getProfile() {
    return structuredClone(profile);
  },
};

/** Dev-only: restore fixture state between tests (plan Group 4, D2). */
export function resetProfileRepository(): void {
  profile = structuredClone(mockProfile);
}
