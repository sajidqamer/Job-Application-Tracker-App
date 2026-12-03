/**
 * User profile domain model — Stage 5, roadmap Phase 5.1 (tech-stack.md §6).
 */

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  avatarUrl?: string;
  theme: "light" | "dark" | "system";
  dateFormat: string;
}
